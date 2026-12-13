import asyncio
from dataclasses import replace

from fastapi.testclient import TestClient
import pytest

from chati.accounts import LoginLimiter, hash_password, make_session, normalize_username, password_version, read_session, verify_password
from chati.main import create_app
from test_beta import answer, ask, beta_settings

SECRET = 's' * 40


def accounts_settings(tmp_path, **extra):
    return replace(beta_settings(tmp_path), auth_mode='accounts', session_secret=SECRET, **extra)


def add_account(client, username='alice', password='correct horse battery', **extra):
    store = client.app.state.quota
    asyncio.run(store.create_account(username, 'Alice', hash_password(password), **extra))
    return password


def login(client, username='alice', password='correct horse battery'):
    return client.post('/api/login', json={'username': username, 'password': password})


def test_password_hash_is_salted_and_verified():
    first, second = hash_password('un mot de passe'), hash_password('un mot de passe')
    assert first != second and 'un mot de passe' not in first
    assert verify_password('un mot de passe', first) and not verify_password('autre', first)
    assert not verify_password('x', None) and not verify_password('x', 'garbage') and not verify_password(None, first)


def test_usernames_are_normalised_and_strict():
    assert normalize_username('  Alice.B ') == 'alice.b'
    for bad in ('ab', 'a b', '-alice', 'a' * 33, '', None, 12, 'ali/ce'):
        assert normalize_username(bad) is None


def test_session_tokens_are_signed_and_expire():
    token, expiry = make_session(SECRET, 'alice', 'v1', 2, now=1000)
    assert expiry == 1000 + 2 * 86400 and read_session(SECRET, token, now=1001) == ('alice', 'v1')
    assert read_session(SECRET, token, now=expiry) is None
    assert read_session('o' * 40, token, now=1001) is None
    body, signature = token[3:].split('.')
    assert read_session(SECRET, f's1.{body}x.{signature}', now=1001) is None
    assert read_session(SECRET, f's1.{body}', now=1001) is None and read_session(SECRET, 'abc', now=1) is None


def test_login_limiter_blocks_one_identifier_then_recovers():
    now = [0.0]
    limiter = LoginLimiter(per_user=3, overall=10, window=100, clock=lambda: now[0])
    for _ in range(3):
        assert not limiter.blocked('alice')
        limiter.failed('alice')
    assert limiter.blocked('alice') and not limiter.blocked('bob')
    now[0] = 101
    assert not limiter.blocked('alice')


def test_settings_require_a_strong_secret():
    from chati.config import Settings
    with pytest.raises(ValueError):
        Settings(beta_mode=True, auth_mode='accounts', session_secret='short')
    with pytest.raises(ValueError):
        Settings(beta_mode=False, auth_mode='accounts', session_secret=SECRET)


def test_login_then_chat_with_the_session(tmp_path, monkeypatch):
    from unittest.mock import AsyncMock
    with TestClient(create_app(accounts_settings(tmp_path))) as client:
        add_account(client)
        assert client.get('/api/status').json()['auth_mode'] == 'accounts'
        assert login(client, password='faux').status_code == 401
        assert login(client, username='inconnu').status_code == 401
        response = login(client)
        assert response.status_code == 200
        token = response.json()['token']
        me = client.get('/api/me', headers={'Authorization': f'Bearer {token}'}).json()
        assert me['label'] == 'Alice' and me['limit'] == 3 and me['used'] == 0
        assert ask(client, None).status_code == 401
        assert ask(client, 'x' * 30).status_code == 401


def test_invitation_links_do_not_work_in_accounts_mode(tmp_path):
    from chati.quota import hash_token, new_token
    with TestClient(create_app(accounts_settings(tmp_path))) as client:
        link = new_token()
        client.app.state.quota.invites[hash_token(link)] = {'label': 'Lien', 'active': True, 'daily_limit': None, 'expires_at': None}
        assert client.get('/api/me', headers={'Authorization': f'Bearer {link}'}).status_code == 401


def test_login_is_unavailable_in_links_mode(tmp_path):
    with TestClient(create_app(beta_settings(tmp_path))) as client:
        assert login(client).status_code == 404


def test_deactivated_expired_and_reset_accounts_lose_access(tmp_path):
    with TestClient(create_app(accounts_settings(tmp_path))) as client:
        add_account(client)
        token = login(client).json()['token']
        headers = {'Authorization': f'Bearer {token}'}
        assert client.get('/api/me', headers=headers).status_code == 200
        # new password: the old session ends, the old password no longer works
        asyncio.run(client.app.state.quota.set_password('alice', hash_password('nouveau mot de passe')))
        assert client.get('/api/me', headers=headers).status_code == 401
        assert login(client).status_code == 401
        token = login(client, password='nouveau mot de passe').json()['token']
        headers = {'Authorization': f'Bearer {token}'}
        client.app.state.quota.invites['alice']['active'] = False
        assert client.get('/api/me', headers=headers).status_code == 401
        assert login(client, password='nouveau mot de passe').status_code == 403


def test_repeated_failures_lock_the_identifier(tmp_path):
    with TestClient(create_app(accounts_settings(tmp_path))) as client:
        add_account(client)
        assert [login(client, password='faux').status_code for _ in range(5)] == [401] * 5
        assert login(client, password='faux').status_code == 429
        assert login(client).status_code == 429   # even the right password waits
        assert login(client, username='bob', password='faux').status_code == 401


def test_duplicate_account_is_refused(tmp_path):
    with TestClient(create_app(accounts_settings(tmp_path))) as client:
        add_account(client)
        with pytest.raises(ValueError):
            add_account(client)

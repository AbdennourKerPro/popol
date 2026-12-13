"""Reports sent from an account (bugs, wrong answers, suggestions), processed by administrators."""
import asyncio
import uuid

from fastapi.testclient import TestClient

from chati.main import create_app
from test_accounts import accounts_settings, add_account, login


def session(client, username, admin=False):
    add_account(client, username, admin=admin)
    return {'Authorization': f"Bearer {login(client, username).json()['token']}"}


def report(client, headers, **extra):
    return client.post('/api/reports', headers=headers, json={'category': 'bug', 'message': 'Le bouton copier ne fait rien.', **extra})


def test_an_account_sends_a_report_and_sees_its_status(tmp_path):
    with TestClient(create_app(accounts_settings(tmp_path))) as client:
        alice = session(client, 'alice')
        assert client.get('/api/me', headers=alice).json()['admin'] is False
        context = {'question': 'Le SMIC ?', 'answer': 'Porter le SMIC à 1 700 €.', 'request_id': str(uuid.uuid4()),
                   'source_ids': ['p2c02-ss01-m003', 'inconnu']}
        sent = report(client, alice, category='reponse', context=context)
        assert sent.status_code == 201
        body = sent.json()
        assert body['status'] == 'nouveau' and body['context']['source_ids'] == ['p2c02-ss01-m003']
        assert 'author' not in body and 'user_agent' not in body
        mine = client.get('/api/reports', headers=alice).json()['reports']
        assert [r['id'] for r in mine] == [body['id']] and mine[0]['context']['question'] == 'Le SMIC ?'


def test_only_administrators_see_and_process_every_report(tmp_path):
    with TestClient(create_app(accounts_settings(tmp_path))) as client:
        alice, bob, admin = session(client, 'alice'), session(client, 'bob'), session(client, 'chef', admin=True)
        first = report(client, alice).json()
        report(client, bob, category='suggestion', message='Ajouter un mode sombre.')
        assert client.get('/api/reports', headers=bob).json()['reports'][0]['category'] == 'suggestion'
        assert len(client.get('/api/reports', headers=bob).json()['reports']) == 1
        assert client.get('/api/admin/reports', headers=alice).status_code == 403
        assert client.patch(f"/api/admin/reports/{first['id']}", headers=alice, json={'status': 'resolu'}).status_code == 403
        listed = client.get('/api/admin/reports', headers=admin).json()['reports']
        assert len(listed) == 2 and {r['author'] for r in listed} == {'alice', 'bob'}
        done = client.patch(f"/api/admin/reports/{first['id']}", headers=admin, json={'status': 'resolu', 'reply': 'Corrigé, merci !'})
        assert done.status_code == 200 and done.json()['updated_by'] == 'chef'
        mine = client.get('/api/reports', headers=alice).json()['reports'][0]
        assert mine['status'] == 'resolu' and mine['reply'] == 'Corrigé, merci !'
        assert client.patch('/api/admin/reports/absent', headers=admin, json={'status': 'resolu'}).status_code == 404
        assert client.patch(f"/api/admin/reports/{first['id']}", headers=admin, json={'status': 'archive'}).status_code == 422


def test_admin_rights_apply_without_signing_in_again(tmp_path):
    with TestClient(create_app(accounts_settings(tmp_path))) as client:
        alice = session(client, 'alice')
        assert client.get('/api/admin/reports', headers=alice).status_code == 403
        asyncio.run(client.app.state.quota.set_admin('alice', True))
        assert client.get('/api/me', headers=alice).json()['admin'] is True
        assert client.get('/api/admin/reports', headers=alice).status_code == 200


def test_reports_need_a_session_and_are_limited(tmp_path):
    with TestClient(create_app(accounts_settings(tmp_path))) as client:
        assert report(client, {}).status_code == 401
        alice = session(client, 'alice')
        assert report(client, alice, message='abc').status_code == 422
        for _ in range(20):
            assert report(client, alice).status_code == 201
        assert report(client, alice).status_code == 429

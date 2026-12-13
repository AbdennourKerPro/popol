"""Accounts created by the administrator only (no sign-up): identifier + password.

The password is stored as a salted scrypt hash. A successful login returns a signed, stateless
session token (HMAC-SHA256 with SESSION_SECRET). The token carries the identifier, an expiry and a
version of the password: changing the password or deactivating the account ends every session at the
next request, because the account document is read for the quota anyway.
"""
import base64
from collections import deque
import hashlib
import hmac
import json
import re
import secrets
import time

USERNAME = re.compile(r'^[a-z0-9][a-z0-9._-]{2,31}$')
SESSION_PREFIX = 's1.'
MIN_PASSWORD = 10
_N, _R, _P = 2 ** 14, 8, 1
# Verified when the identifier is unknown, so that timing does not reveal which identifiers exist.
_DUMMY = None


def normalize_username(value):
    username = value.strip().lower() if isinstance(value, str) else ''
    return username if USERNAME.match(username) else None


def new_password():
    return secrets.token_urlsafe(12)


def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    digest = hashlib.scrypt(password.encode(), salt=salt, n=_N, r=_R, p=_P, dklen=32)
    return f'scrypt${_N}${_R}${_P}${base64.b64encode(salt).decode()}${base64.b64encode(digest).decode()}'


def verify_password(password, stored) -> bool:
    global _DUMMY
    if not isinstance(password, str) or len(password) > 200:
        return False
    if not stored:
        _DUMMY = _DUMMY or hash_password('dummy-password-for-timing')
        _check(password, _DUMMY)
        return False
    return _check(password, stored)


def _check(password, stored) -> bool:
    try:
        _, n, r, p, salt, digest = stored.split('$')
        expected = base64.b64decode(digest)
        actual = hashlib.scrypt(password.encode(), salt=base64.b64decode(salt), n=int(n), r=int(r), p=int(p), dklen=len(expected))
        return hmac.compare_digest(actual, expected)
    except (ValueError, TypeError):
        return False


def password_version(stored_hash: str) -> str:
    return hashlib.sha256(stored_hash.encode()).hexdigest()[:16]


def _b64(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).decode().rstrip('=')


def _unb64(text: str) -> bytes:
    return base64.urlsafe_b64decode(text + '=' * (-len(text) % 4))


def _sign(secret: str, body: str) -> str:
    return _b64(hmac.new(secret.encode(), body.encode(), hashlib.sha256).digest())


def make_session(secret: str, username: str, version: str, days: int, now: float = None) -> tuple:
    """Returns (token, expiry as epoch seconds)."""
    expiry = int((now if now is not None else time.time()) + days * 86400)
    body = _b64(json.dumps({'u': username, 'v': version, 'e': expiry}, separators=(',', ':')).encode())
    return f'{SESSION_PREFIX}{body}.{_sign(secret, body)}', expiry


def read_session(secret: str, token, now: float = None):
    """Returns (username, password version) for a genuine, unexpired token; otherwise None."""
    if not isinstance(token, str) or not token.startswith(SESSION_PREFIX) or len(token) > 400:
        return None
    try:
        body, signature = token[len(SESSION_PREFIX):].split('.')
        if not hmac.compare_digest(signature, _sign(secret, body)):
            return None
        data = json.loads(_unb64(body))
        if data['e'] <= (now if now is not None else time.time()) or not USERNAME.match(data['u']):
            return None
        return data['u'], str(data['v'])
    except (ValueError, KeyError, TypeError):
        return None


class LoginLimiter:
    """Slows down password guessing: failures per identifier and overall, in a sliding window."""

    def __init__(self, per_user=5, overall=60, window=900, clock=time.monotonic):
        self.per_user, self.overall, self.window, self.clock = per_user, overall, window, clock
        self.by_user, self.all = {}, deque()

    def _trim(self, events):
        now = self.clock()
        while events and now - events[0] > self.window:
            events.popleft()

    def blocked(self, username) -> bool:
        self._trim(self.all)
        events = self.by_user.get(username)
        if events is not None:
            self._trim(events)
            if not events:
                del self.by_user[username]
        return len(self.all) >= self.overall or (events is not None and len(events) >= self.per_user)

    def failed(self, username):
        now = self.clock()
        self.all.append(now)
        self.by_user.setdefault(username or '', deque()).append(now)
        if len(self.by_user) > 5000:  # bounded memory under a flood of random identifiers
            self.by_user.pop(next(iter(self.by_user)))

    def succeeded(self, username):
        self.by_user.pop(username, None)

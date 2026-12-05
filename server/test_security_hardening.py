import unittest

from sqlalchemy import create_engine

from app import app
from config import db
from models import PublicSubmissionAttempt, User


class SecurityHardeningTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.app_context = app.app_context()
        cls.app_context.push()
        cls.original_engine = db.engines[None]
        cls.test_engine = create_engine('sqlite://')
        db.engines[None] = cls.test_engine
        db.create_all()
        app.config['TESTING'] = True

    @classmethod
    def tearDownClass(cls):
        db.session.remove()
        db.drop_all()
        cls.test_engine.dispose()
        db.engines[None] = cls.original_engine
        cls.app_context.pop()

    def setUp(self):
        db.session.query(PublicSubmissionAttempt).delete()
        db.session.query(User).delete()
        db.session.commit()
        app.config['AUTH_ATTEMPT_LIMIT'] = 2
        app.config['AUTH_ATTEMPT_WINDOW_SECONDS'] = 900
        self.client = app.test_client()

    def test_security_headers_are_applied(self):
        response = self.client.get('/check_session')
        self.assertEqual(response.status_code, 401)
        self.assertEqual(response.headers['X-Content-Type-Options'], 'nosniff')
        self.assertEqual(response.headers['X-Frame-Options'], 'DENY')
        self.assertEqual(
            response.headers['Referrer-Policy'],
            'strict-origin-when-cross-origin',
        )
        self.assertIn("frame-ancestors 'none'", response.headers['Content-Security-Policy'])
        self.assertEqual(response.headers['Cache-Control'], 'no-store')

    def test_login_is_rate_limited_by_ip(self):
        user = User(username='member', email='member@example.test', is_staff=True)
        user.set_password('secure-test-password')
        db.session.add(user)
        db.session.commit()

        for _ in range(2):
            response = self.client.post('/login', json={
                'username': 'member',
                'password': 'wrong-password',
            })
            self.assertEqual(response.status_code, 401)

        blocked = self.client.post('/login', json={
            'username': 'member',
            'password': 'secure-test-password',
        })
        self.assertEqual(blocked.status_code, 429)

    def test_production_cookie_policy_is_safe_for_same_origin_api(self):
        self.assertTrue(app.config['SESSION_COOKIE_HTTPONLY'])
        self.assertEqual(app.config['SESSION_COOKIE_SAMESITE'], 'Lax')


if __name__ == '__main__':
    unittest.main()

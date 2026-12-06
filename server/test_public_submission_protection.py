import unittest

from sqlalchemy import create_engine

from app import app
from config import db
from models import Announcement, PrayerRequest, PublicSubmissionAttempt, User


class PublicSubmissionProtectionTest(unittest.TestCase):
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
        db.session.query(Announcement).delete()
        db.session.query(PrayerRequest).delete()
        db.session.query(User).delete()
        db.session.commit()
        app.config['PUBLIC_SUBMISSION_LIMIT'] = 5
        self.client = app.test_client()

    def login_staff(self):
        staff = User(username='reviewer', email='reviewer@example.test', is_staff=True)
        staff.set_password('secure-test-password')
        db.session.add(staff)
        db.session.commit()
        with self.client.session_transaction() as session:
            session['user_id'] = staff.id
            session['session_version'] = staff.session_version
        return staff

    def login_admin(self):
        admin = User(username='admin', email='admin@example.test', is_admin=True)
        admin.set_password('secure-test-password')
        db.session.add(admin)
        db.session.commit()
        with self.client.session_transaction() as session:
            session['user_id'] = admin.id
            session['session_version'] = admin.session_version
        return admin

    def test_announcement_is_published_immediately(self):
        created = self.client.post('/announcements', json={
            'name': 'Visitor',
            'content': 'Community announcement',
            'website': '',
        })
        self.assertEqual(created.status_code, 201)
        self.assertEqual(created.get_json()['status'], 'approved')
        self.assertEqual(len(self.client.get('/announcements').get_json()), 1)

    def test_rate_limit_is_enforced_per_form_and_ip(self):
        app.config['PUBLIC_SUBMISSION_LIMIT'] = 2
        payload = {'request_text': 'Please pray.', 'publication_consent': True}
        self.assertEqual(self.client.post('/prayer-requests', json=payload).status_code, 201)
        self.assertEqual(self.client.post('/prayer-requests', json=payload).status_code, 201)
        self.assertEqual(self.client.post('/prayer-requests', json=payload).status_code, 429)

    def test_honeypot_rejects_bots_without_saving_content(self):
        response = self.client.post('/announcements', json={
            'content': 'Spam',
            'website': 'https://spam.example',
        })
        self.assertEqual(response.status_code, 400)
        self.assertEqual(Announcement.query.count(), 0)

    def test_admin_can_edit_and_delete_any_public_announcement(self):
        announcement = Announcement(
            title='Visitor',
            content='Original content',
            status='approved',
        )
        db.session.add(announcement)
        db.session.commit()
        announcement_id = announcement.id

        self.login_admin()
        updated = self.client.patch(
            f'/announcements/{announcement_id}',
            json={'content': 'Updated by admin'},
        )
        self.assertEqual(updated.status_code, 200)
        self.assertEqual(updated.get_json()['content'], 'Updated by admin')

        deleted = self.client.delete(f'/announcements/{announcement_id}')
        self.assertEqual(deleted.status_code, 200)
        self.assertIsNone(db.session.get(Announcement, announcement_id))


if __name__ == '__main__':
    unittest.main()

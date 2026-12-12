from django.test import TestCase


class AuthenticationTests(TestCase):
    def test_register_login_and_session(self):
        register = self.client.post(
            "/api/v1/auth/register/",
            {"name": "Asha Ali", "email": "asha@example.com", "password": "Zanzibar123!"},
            content_type="application/json",
        )
        self.assertEqual(register.status_code, 201)

        session = self.client.get("/api/v1/auth/session/")
        self.assertEqual(session.status_code, 200)
        self.assertTrue(session.json()["authenticated"])

        self.client.post("/api/v1/auth/logout/")
        login = self.client.post(
            "/api/v1/auth/login/",
            {"username": "asha@example.com", "password": "Zanzibar123!", "remember": True},
            content_type="application/json",
        )
        self.assertEqual(login.status_code, 200)

    def test_duplicate_email_is_rejected(self):
        payload = {"name": "Asha Ali", "email": "asha@example.com", "password": "Zanzibar123!"}
        first = self.client.post("/api/v1/auth/register/", payload, content_type="application/json")
        self.assertEqual(first.status_code, 201)
        duplicate = self.client.post("/api/v1/auth/register/", payload, content_type="application/json")
        self.assertEqual(duplicate.status_code, 409)

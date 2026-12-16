import os
from unittest.mock import patch

from django.core.management import call_command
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

    def test_staff_user_can_login_with_case_insensitive_email(self):
        from django.contrib.auth import get_user_model

        User = get_user_model()
        User.objects.create_user(
            username="admin@gmail.com",
            email="admin@gmail.com",
            password="StrongPassphrase!42",
            is_staff=True,
        )

        response = self.client.post(
            "/api/v1/auth/login/",
            {"username": "Admin@gmail.com", "password": "StrongPassphrase!42"},
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()["user"]["is_staff"])
        dashboard = self.client.get("/api/v1/admin/overview/")
        self.assertEqual(dashboard.status_code, 200)

    def test_admin_bootstrap_creates_staff_user_from_environment(self):
        password = "TestOnly-AdminPass-42!"
        with patch.dict(os.environ, {"ADMIN_PASSWORD": password}):
            call_command("create_admin_user", email="admin@example.com", noinput=True)

        from django.contrib.auth import get_user_model

        admin = get_user_model().objects.get(email="admin@example.com")
        self.assertTrue(admin.is_staff)
        self.assertTrue(admin.is_superuser)
        self.assertTrue(admin.check_password(password))

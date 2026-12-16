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


class AdminCrudTests(TestCase):
    def setUp(self):
        from django.contrib.auth import get_user_model
        from .models import Destination

        self.admin = get_user_model().objects.create_user(
            username="staff-admin",
            email="staff@example.com",
            password="StrongPassphrase!42",
            is_staff=True,
        )
        self.destination = Destination.objects.create(
            slug="nungwi",
            name="Nungwi",
            region="North",
            price_usd="75.00",
        )
        self.client.force_login(self.admin)

    def test_staff_can_create_update_and_delete_destination(self):
        created = self.client.post(
            "/api/v1/admin/destinations/",
            {"slug": "paje", "name": "Paje", "region": "South East", "price_usd": "60.00"},
            content_type="application/json",
        )
        self.assertEqual(created.status_code, 201)
        destination_id = created.json()["id"]

        updated = self.client.patch(
            f"/api/v1/admin/destinations/{destination_id}/",
            {"is_active": False},
            content_type="application/json",
        )
        self.assertEqual(updated.status_code, 200)
        self.assertFalse(updated.json()["is_active"])

        deleted = self.client.delete(f"/api/v1/admin/destinations/{destination_id}/")
        self.assertEqual(deleted.status_code, 204)

    def test_staff_can_create_update_and_delete_booking(self):
        created = self.client.post(
            "/api/v1/admin/bookings/",
            {
                "full_name": "Asha Ali",
                "email": "asha@example.com",
                "destination_slug": self.destination.slug,
                "travel_date": "2030-01-15",
                "guests": 2,
                "package_name": "Island escape",
            },
            content_type="application/json",
        )
        self.assertEqual(created.status_code, 201)
        booking_id = created.json()["id"]

        updated = self.client.patch(
            f"/api/v1/admin/bookings/{booking_id}/",
            {"status": "confirmed"},
            content_type="application/json",
        )
        self.assertEqual(updated.status_code, 200)
        self.assertEqual(updated.json()["status"], "confirmed")

        deleted = self.client.delete(f"/api/v1/admin/bookings/{booking_id}/")
        self.assertEqual(deleted.status_code, 204)

    def test_destination_with_bookings_cannot_be_deleted(self):
        from .models import Booking

        Booking.objects.create(
            full_name="Asha Ali",
            email="asha@example.com",
            destination=self.destination,
            travel_date="2030-01-15",
            guests=1,
        )

        response = self.client.delete(f"/api/v1/admin/destinations/{self.destination.id}/")
        self.assertEqual(response.status_code, 409)

    def test_non_staff_cannot_access_admin_crud(self):
        from django.contrib.auth import get_user_model

        customer = get_user_model().objects.create_user(username="customer", password="Passphrase!123")
        self.client.force_login(customer)
        response = self.client.get("/api/v1/admin/destinations/")
        self.assertEqual(response.status_code, 403)

import os
from getpass import getpass

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand, CommandError


class Command(BaseCommand):
    help = "Create or update a staff administrator account."

    def add_arguments(self, parser):
        parser.add_argument("--email", required=True, help="Administrator email address")
        parser.add_argument("--noinput", action="store_true", help="Use ADMIN_PASSWORD without prompting")

    def handle(self, *args, **options):
        email = options["email"].strip()
        if not email:
            raise CommandError("An email address is required.")

        password = os.environ.get("ADMIN_PASSWORD") if options["noinput"] else getpass("Administrator password: ")
        if not password:
            raise CommandError("Set ADMIN_PASSWORD or run without --noinput to enter a password interactively.")
        if not options["noinput"]:
            confirmation = getpass("Confirm password: ")
            if password != confirmation:
                raise CommandError("The passwords do not match.")

        User = get_user_model()
        matches = User.objects.filter(email__iexact=email)
        if matches.count() > 1:
            raise CommandError("More than one account uses this email; resolve duplicates first.")

        user = matches.first()
        if user is None:
            user = User(username=email, email=email)
            user.set_password(password)
        elif not options["noinput"]:
            user.set_password(password)
        user.is_active = True
        user.is_staff = True
        user.is_superuser = True
        user.save()

        self.stdout.write(self.style.SUCCESS(f"Administrator account ready for {user.email}."))

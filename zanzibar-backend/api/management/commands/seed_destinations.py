from django.core.management.base import BaseCommand
from api.models import Destination


class Command(BaseCommand):
    help = "Seed Zanzibar destinations"

    def handle(self, *args, **options):
        destinations = [
            ("nungwi", "Nungwi", "North", "120.00", "https://images.pexels.com/photos/29889182/pexels-photo-29889182.jpeg"),
            ("kendwa", "Kendwa", "North", "110.00", "https://images.pexels.com/photos/5859089/pexels-photo-5859089.jpeg"),
            ("paje", "Paje", "South", "95.00", "https://images.pexels.com/photos/34231432/pexels-photo-34231432.jpeg"),
            ("stonetown", "Stone Town", "Stone Town", "75.00", "https://images.pexels.com/photos/17732689/pexels-photo-17732689.jpeg"),
            ("jozani", "Jozani", "South", "55.00", "https://images.pexels.com/photos/1108115/pexels-photo-1108115.jpeg"),
            ("prison", "Prison Island", "Stone Town", "65.00", "https://images.pexels.com/photos/27920721/pexels-photo-27920721.jpeg"),
        ]

        for slug, name, region, price, image_url in destinations:
            Destination.objects.update_or_create(
                slug=slug,
                defaults={
                    "name": name,
                    "region": region,
                    "price_usd": price,
                    "image_url": image_url,
                    "is_active": True,
                },
            )

        self.stdout.write(self.style.SUCCESS("Zanzibar destinations seeded."))

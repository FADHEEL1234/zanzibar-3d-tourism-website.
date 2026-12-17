from django.db import models


class Destination(models.Model):
    slug = models.SlugField(unique=True)
    name = models.CharField(max_length=100)
    region = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    price_usd = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    image_url = models.URLField(blank=True)
    rating = models.DecimalField(max_digits=2, decimal_places=1, default=5)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ("name",)

    def __str__(self):
        return self.name


class Booking(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        CONFIRMED = "confirmed", "Confirmed"
        CANCELLED = "cancelled", "Cancelled"
        COMPLETED = "completed", "Completed"

    full_name = models.CharField(max_length=150)
    email = models.EmailField()
    destination = models.ForeignKey(Destination, on_delete=models.PROTECT, related_name="bookings")
    travel_date = models.DateField()
    guests = models.PositiveIntegerField(default=1)
    package_name = models.CharField(max_length=150, blank=True)
    activities = models.JSONField(default=list, blank=True)
    total_usd = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ("-created_at",)

    def __str__(self):
        return f"{self.full_name} - {self.destination.name}"


class NewsletterSubscription(models.Model):
    email = models.EmailField(unique=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.email


class TravelInquiry(models.Model):
    name = models.CharField(max_length=150)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at",)

    def __str__(self):
        return f"{self.name}: {self.subject}"


class WebsiteImage(models.Model):
    class Section(models.TextChoices):
        GALLERY = "gallery", "Gallery"
        DESTINATION = "destination", "Destination"
        HERO = "hero", "Hero"

    section = models.CharField(max_length=20, choices=Section.choices, default=Section.GALLERY)
    slug = models.SlugField(blank=True, help_text="Destination ID or other unique placement key")
    title = models.CharField(max_length=150, blank=True)
    image = models.FileField(upload_to="website-images/")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at",)

    def __str__(self):
        return self.title or f"{self.section} image"

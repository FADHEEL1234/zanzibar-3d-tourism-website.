from django.contrib import admin

from .models import Destination, Booking, NewsletterSubscription, TravelInquiry, WebsiteImage


@admin.register(Destination)
class DestinationAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "region", "price_usd", "is_active")
    list_filter = ("is_active", "region")
    search_fields = ("name", "slug")


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ("full_name", "destination", "travel_date", "guests", "status", "created_at")
    list_filter = ("status", "travel_date")
    search_fields = ("full_name", "email")


@admin.register(NewsletterSubscription)
class NewsletterSubscriptionAdmin(admin.ModelAdmin):
    list_display = ("email", "subscribed_at")


@admin.register(TravelInquiry)
class TravelInquiryAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "subject", "created_at")
    search_fields = ("name", "email", "subject")


@admin.register(WebsiteImage)
class WebsiteImageAdmin(admin.ModelAdmin):
    list_display = ("title", "section", "slug", "is_active", "created_at")
    list_filter = ("section", "is_active")
    search_fields = ("title", "slug")

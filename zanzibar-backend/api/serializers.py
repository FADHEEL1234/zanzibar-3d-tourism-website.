from rest_framework import serializers
from .models import Destination, Booking, NewsletterSubscription, TravelInquiry


class DestinationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Destination
        fields = "__all__"


class BookingSerializer(serializers.ModelSerializer):
    destination_slug = serializers.SlugRelatedField(
        source="destination",
        slug_field="slug",
        queryset=Destination.objects.all(),
        write_only=True,
    )
    destination = DestinationSerializer(read_only=True)

    class Meta:
        model = Booking
        fields = (
            "id", "full_name", "email", "destination", "destination_slug",
            "travel_date", "guests", "package_name", "activities", "total_usd",
            "status", "created_at", "updated_at",
        )
        read_only_fields = ("status", "created_at", "updated_at")

    def validate_guests(self, value):
        if value < 1:
            raise serializers.ValidationError("At least one guest is required.")
        return value

    def validate_travel_date(self, value):
        from django.utils import timezone
        if value < timezone.localdate():
            raise serializers.ValidationError("Travel date cannot be in the past.")
        return value

    def create(self, validated_data):
        destination = validated_data["destination"]
        guests = validated_data["guests"]
        validated_data["total_usd"] = destination.price_usd * guests
        return super().create(validated_data)


class AdminBookingSerializer(BookingSerializer):
    class Meta(BookingSerializer.Meta):
        read_only_fields = ("created_at", "updated_at")

    def update(self, instance, validated_data):
        destination = validated_data.get("destination", instance.destination)
        guests = validated_data.get("guests", instance.guests)
        validated_data["total_usd"] = destination.price_usd * guests
        return super().update(instance, validated_data)


class NewsletterSubscriptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsletterSubscription
        fields = ("id", "email", "subscribed_at")
        read_only_fields = ("subscribed_at",)


class TravelInquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = TravelInquiry
        fields = "__all__"
        read_only_fields = ("created_at",)

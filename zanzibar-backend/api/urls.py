from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import (
    DestinationViewSet,
    BookingViewSet,
    NewsletterSubscriptionViewSet,
    TravelInquiryViewSet,
    health_check,
)

router = DefaultRouter()
router.register("destinations", DestinationViewSet, basename="destination")
router.register("bookings", BookingViewSet, basename="booking")
router.register("newsletter", NewsletterSubscriptionViewSet, basename="newsletter")
router.register("inquiries", TravelInquiryViewSet, basename="inquiry")

urlpatterns = [path("health/", health_check, name="health-check")]
urlpatterns += router.urls

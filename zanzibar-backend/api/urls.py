from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import (
    DestinationViewSet,
    BookingViewSet,
    NewsletterSubscriptionViewSet,
    TravelInquiryViewSet,
    health_check,
    login_view,
    logout_view,
    session_view,
    register_view,
    admin_overview,
    website_images,
)

router = DefaultRouter()
router.register("destinations", DestinationViewSet, basename="destination")
router.register("bookings", BookingViewSet, basename="booking")
router.register("newsletter", NewsletterSubscriptionViewSet, basename="newsletter")
router.register("inquiries", TravelInquiryViewSet, basename="inquiry")

urlpatterns = [
    path("health/", health_check, name="health-check"),
    path("auth/login/", login_view, name="auth-login"),
    path("auth/logout/", logout_view, name="auth-logout"),
    path("auth/session/", session_view, name="auth-session"),
    path("auth/register/", register_view, name="auth-register"),
    path("admin/overview/", admin_overview, name="admin-overview"),
    path("admin/images/", website_images, name="website-images"),
    path("admin/images/<int:image_id>/", website_images, name="website-image-delete"),
]
urlpatterns += router.urls

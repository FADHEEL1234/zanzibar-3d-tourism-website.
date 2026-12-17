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
    csrf_token_view,
    register_view,
    admin_overview,
    admin_destinations,
    admin_destination_detail,
    admin_bookings,
    admin_booking_detail,
    website_images,
    user_bookings,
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
    path("auth/csrf/", csrf_token_view, name="auth-csrf"),
    path("auth/register/", register_view, name="auth-register"),
    path("admin/overview/", admin_overview, name="admin-overview"),
    path("admin/destinations/", admin_destinations, name="admin-destinations"),
    path("admin/destinations/<int:destination_id>/", admin_destination_detail, name="admin-destination-detail"),
    path("admin/bookings/", admin_bookings, name="admin-bookings"),
    path("admin/bookings/<int:booking_id>/", admin_booking_detail, name="admin-booking-detail"),
    path("admin/images/", website_images, name="website-images"),
    path("admin/images/<int:image_id>/", website_images, name="website-image-delete"),
    path("auth/bookings/", user_bookings, name="user-bookings"),
]
urlpatterns += router.urls

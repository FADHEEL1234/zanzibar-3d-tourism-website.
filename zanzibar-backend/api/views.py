from django.db import IntegrityError
from django.http import JsonResponse, Http404
from rest_framework import mixins, status, viewsets
from rest_framework.response import Response
from django.shortcuts import render
from django.contrib.auth import authenticate, login, logout, get_user_model
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
import json
from django.db.models import Sum
from django.contrib.auth.models import User
from datetime import timedelta
from django.utils import timezone
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAdminUser
from .serializers import AdminBookingSerializer

from .models import Destination, Booking, NewsletterSubscription, TravelInquiry, WebsiteImage
from .serializers import (
    DestinationSerializer,
    BookingSerializer,
    NewsletterSubscriptionSerializer,
    TravelInquirySerializer,
)


def health_check(request):
    return JsonResponse({"status": "ok", "service": "zanzibar-backend"})


class DestinationViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Destination.objects.filter(is_active=True)
    serializer_class = DestinationSerializer
    lookup_field = "slug"


class BookingViewSet(mixins.CreateModelMixin,
                    mixins.ListModelMixin,
                    mixins.RetrieveModelMixin,
                    viewsets.GenericViewSet):
    authentication_classes = []
    queryset = Booking.objects.select_related("destination")
    serializer_class = BookingSerializer


class NewsletterSubscriptionViewSet(mixins.CreateModelMixin,
                                    mixins.ListModelMixin,
                                    viewsets.GenericViewSet):
    authentication_classes = []
    queryset = NewsletterSubscription.objects.all()
    serializer_class = NewsletterSubscriptionSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        try:
            subscription = serializer.save()
        except IntegrityError:
            subscription = self.queryset.get(email=serializer.validated_data["email"])
            return Response(self.get_serializer(subscription).data, status=status.HTTP_200_OK)
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)


class TravelInquiryViewSet(mixins.CreateModelMixin,
                           mixins.ListModelMixin,
                           viewsets.GenericViewSet):
    authentication_classes = []
    queryset = TravelInquiry.objects.all()
    serializer_class = TravelInquirySerializer


@csrf_exempt
def login_view(request):
    if request.method != "POST":
        return JsonResponse({"detail": "Method not allowed"}, status=405)

    try:
        data = json.loads(request.body or "{}")
    except json.JSONDecodeError:
        data = request.POST

    username = str(data.get("username") or "").strip()
    password = str(data.get("password") or "")
    remember = bool(data.get("remember", True))

    user = authenticate(request, username=username, password=password)
    if user is None:
        User = get_user_model()
        email_user = User.objects.filter(email__iexact=username).first()
        if email_user:
            user = authenticate(request, username=email_user.username, password=password)

    if user is None:
        return JsonResponse({"detail": "Invalid email or password."}, status=400)

    login(request, user)
    if not remember:
        request.session.set_expiry(0)

    return JsonResponse({
        "detail": "Signed in successfully.",
        "user": {"id": user.id, "name": user.get_full_name() or user.username, "email": user.email, "is_staff": user.is_staff, "is_superuser": user.is_superuser},
    })


@csrf_exempt
def logout_view(request):
    logout(request)
    return JsonResponse({"detail": "Signed out successfully."})


def current_user(request):
    if request.user.is_authenticated:
        return JsonResponse({"status": "ok", "user": request.user.username})
    return JsonResponse({"status": "error", "message": "User not authenticated"}, status=400)


def session_view(request):
    if not request.user.is_authenticated:
        return JsonResponse({"authenticated": False, "user": None})
    user = request.user
    return JsonResponse({
        "authenticated": True,
        "user": {"id": user.id, "name": user.get_full_name() or user.username, "email": user.email, "is_staff": user.is_staff, "is_superuser": user.is_superuser},
    })


def csrf_token_view(request):
    from django.middleware.csrf import get_token

    return JsonResponse({"csrfToken": get_token(request)})


@csrf_exempt
def register_view(request):
    if request.method != "POST":
        return JsonResponse({"detail": "Method not allowed"}, status=405)

    try:
        data = json.loads(request.body or "{}")
    except json.JSONDecodeError:
        data = request.POST

    name = str(data.get("name") or "").strip()
    email = str(data.get("email") or "").strip().lower()
    password = str(data.get("password") or "")

    if not name:
        return JsonResponse({"detail": "Please enter your name."}, status=400)
    if len(name) > 150:
        return JsonResponse({"detail": "Name must be 150 characters or fewer."}, status=400)
    if not email:
        return JsonResponse({"detail": "Please enter an email address."}, status=400)

    try:
        validate_email(email)
    except ValidationError:
        return JsonResponse({"detail": "Invalid email address."}, status=400)

    User = get_user_model()
    if User.objects.filter(email__iexact=email).exists():
        return JsonResponse({"detail": "An account with this email already exists."}, status=409)

    try:
        validate_password(password)
    except ValidationError as exc:
        return JsonResponse({"detail": exc.messages[0] if exc.messages else "Please choose a stronger password."}, status=400)

    username = email
    if User.objects.filter(username=username).exists():
        username = f"{email}-{User.objects.count() + 1}"

    try:
        user = User.objects.create_user(username=username, email=email, password=password)
    except IntegrityError:
        return JsonResponse({"detail": "An account with this email already exists."}, status=409)

    parts = name.split(None, 1)
    user.first_name = parts[0]
    if len(parts) > 1:
        user.last_name = parts[1]
    user.save(update_fields=["first_name", "last_name"])

    login(request, user)
    return JsonResponse({
        "detail": "Account created successfully.",
        "user": {"id": user.id, "name": user.get_full_name() or user.username, "email": user.email},
    }, status=201)

def dashboard_overview(request):
    if not request.user.is_authenticated:
        return JsonResponse({"detail": "Not authenticated"}, status=401)

    if not request.user.is_staff:
        return JsonResponse({"detail": "Insufficient permissions"}, status=403)

    total_bookings = Booking.objects.aggregate(Sum('total_price'))['total_price__sum'] or 0
    total_inquiries = TravelInquiry.objects.count()
    total_subscriptions = NewsletterSubscription.objects.count()

    # Calculate trends
    today = timezone.now()
    last_7_days = today - timedelta(days=7)
    last_30_days = today - timedelta(days=30)

    weekly_booking_trend = Booking.objects.filter(created_at__gte=last_7_days).aggregate(Sum('total_price'))['total_price__sum'] or 0
    monthly_booking_trend = Booking.objects.filter(created_at__gte=last_30_days).aggregate(Sum('total_price'))['total_price__sum'] or 0

    return JsonResponse({
        "total_bookings": total_bookings,
        "total_inquiries": total_inquiries,
        "total_subscriptions": total_subscriptions,
        "weekly_booking_trend": weekly_booking_trend,
        "monthly_booking_trend": monthly_booking_trend,
    })


@csrf_exempt
def admin_overview(request):
    if not request.user.is_authenticated or not request.user.is_staff:
        return JsonResponse({"detail": "Admin access required."}, status=403)

    now = timezone.now()
    seven_days_ago = now - timedelta(days=7)

    recent_bookings = Booking.objects.select_related("destination").order_by("-created_at")[:8]
    recent_inquiries = TravelInquiry.objects.order_by("-created_at")[:6]

    return JsonResponse({
        "counts": {
            "bookings": Booking.objects.count(),
            "pending": Booking.objects.filter(status=Booking.Status.PENDING).count(),
            "confirmed": Booking.objects.filter(status=Booking.Status.CONFIRMED).count(),
            "destinations": Destination.objects.filter(is_active=True).count(),
            "inquiries": TravelInquiry.objects.count(),
            "subscribers": NewsletterSubscription.objects.count(),
            "users": get_user_model().objects.count(),
        },
        "revenue": {
            "total": str(Booking.objects.aggregate(total=Sum("total_usd"))["total"] or 0),
            "last_7_days": str(Booking.objects.filter(created_at__gte=seven_days_ago).aggregate(total=Sum("total_usd"))["total"] or 0),
        },
        "recent_bookings": [{
            "id": booking.id,
            "guest": booking.full_name,
            "email": booking.email,
            "destination": booking.destination.name,
            "date": booking.travel_date.isoformat(),
            "guests": booking.guests,
            "total": str(booking.total_usd or 0),
            "status": booking.status,
            "created_at": booking.created_at.isoformat(),
        } for booking in recent_bookings],
        "recent_inquiries": [{
            "id": inquiry.id,
            "name": inquiry.name,
            "email": inquiry.email,
            "subject": inquiry.subject,
            "created_at": inquiry.created_at.isoformat(),
        } for inquiry in recent_inquiries],
    })


@api_view(["GET", "POST"])
@permission_classes([IsAdminUser])
def admin_destinations(request):
    if request.method == "GET":
        destinations = Destination.objects.all()
        return Response(DestinationSerializer(destinations, many=True).data)

    serializer = DestinationSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(["GET", "PUT", "PATCH", "DELETE"])
@permission_classes([IsAdminUser])
def admin_destination_detail(request, destination_id):
    destination = get_object_or_404(Destination, pk=destination_id)
    if request.method == "GET":
        return Response(DestinationSerializer(destination).data)
    if request.method in ("PUT", "PATCH"):
        serializer = DestinationSerializer(
            destination,
            data=request.data,
            partial=request.method == "PATCH",
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)
    if destination.bookings.exists():
        return Response(
            {"detail": "This destination has bookings and cannot be deleted. Deactivate it instead."},
            status=status.HTTP_409_CONFLICT,
        )
    destination.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(["GET", "POST"])
@permission_classes([IsAdminUser])
def admin_bookings(request):
    if request.method == "GET":
        bookings = Booking.objects.select_related("destination").all()
        return Response(AdminBookingSerializer(bookings, many=True).data)

    serializer = AdminBookingSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(["GET", "PUT", "PATCH", "DELETE"])
@permission_classes([IsAdminUser])
def admin_booking_detail(request, booking_id):
    booking = get_object_or_404(Booking.objects.select_related("destination"), pk=booking_id)
    if request.method == "GET":
        return Response(AdminBookingSerializer(booking).data)
    if request.method in ("PUT", "PATCH"):
        serializer = AdminBookingSerializer(
            booking,
            data=request.data,
            partial=request.method == "PATCH",
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)
    booking.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)


@csrf_exempt
def website_images(request, image_id=None):
    if request.method == "GET":
        section = request.GET.get("section")
        slug = request.GET.get("slug")
        queryset = WebsiteImage.objects.filter(is_active=True)
        if section:
            queryset = queryset.filter(section=section)
        if slug:
            queryset = queryset.filter(slug=slug)
        return JsonResponse({"images": [{
            "id": image.id,
            "section": image.section,
            "slug": image.slug,
            "title": image.title,
            "image": request.build_absolute_uri(image.image.url),
            "created_at": image.created_at.isoformat(),
        } for image in queryset]}, safe=False)

    if not request.user.is_authenticated or not request.user.is_staff:
        return JsonResponse({"detail": "Admin access required."}, status=403)

    if request.method == "POST":
        uploaded = request.FILES.get("image")
        if not uploaded:
            return JsonResponse({"detail": "Please select an image file."}, status=400)
        content_type = getattr(uploaded, "content_type", "")
        if not content_type.startswith("image/"):
            return JsonResponse({"detail": "Only image files are allowed."}, status=400)
        if uploaded.size > 10 * 1024 * 1024:
            return JsonResponse({"detail": "The picture must be smaller than 10 MB."}, status=400)
        section = request.POST.get("section", "gallery")
        if section not in (choice[0] for choice in WebsiteImage.Section.choices):
            return JsonResponse({"detail": "Invalid image section."}, status=400)
        image = WebsiteImage.objects.create(
            section=section,
            slug=request.POST.get("slug", "").strip(),
            title=request.POST.get("title", "").strip(),
            image=uploaded,
        )
        return JsonResponse({
            "id": image.id,
            "section": image.section,
            "slug": image.slug,
            "title": image.title,
            "image": request.build_absolute_uri(image.image.url),
            "created_at": image.created_at.isoformat(),
        }, status=201)

    if request.method == "DELETE" and image_id:
        try:
            image = WebsiteImage.objects.get(id=image_id)
        except WebsiteImage.DoesNotExist:
            raise Http404
        if image.image:
            image.image.delete(save=False)
        image.delete()
        return JsonResponse({"detail": "Image deleted."})

    return JsonResponse({"detail": "Method not allowed."}, status=405)

@api_view(["GET"])
def user_bookings(request):
    if not request.user.is_authenticated:
        return Response({"detail": "Sign in to view your bookings."}, status=status.HTTP_401_UNAUTHORIZED)

    email = (request.user.email or "").strip()
    if not email:
        return Response([], status=status.HTTP_200_OK)

    bookings = Booking.objects.select_related("destination").filter(email__iexact=email)
    return Response(BookingSerializer(bookings, many=True).data)

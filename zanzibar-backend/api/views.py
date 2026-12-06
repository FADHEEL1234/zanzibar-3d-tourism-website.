from django.db import IntegrityError
from django.http import JsonResponse
from rest_framework import mixins, status, viewsets
from rest_framework.response import Response
from django.shortcuts import render

from .models import Destination, Booking, NewsletterSubscription, TravelInquiry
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
    queryset = Booking.objects.select_related("destination")
    serializer_class = BookingSerializer


class NewsletterSubscriptionViewSet(mixins.CreateModelMixin,
                                    mixins.ListModelMixin,
                                    viewsets.GenericViewSet):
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
    queryset = TravelInquiry.objects.all()
    serializer_class = TravelInquirySerializer

# Create your views here.

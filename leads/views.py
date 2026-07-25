
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Lead
from .serializers import LeadSerializer


class LeadViewSet(viewsets.ModelViewSet):

    serializer_class = LeadSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [AllowAny()]
        return [IsAuthenticated()]

    def get_queryset(self):
        user = self.request.user

        if user.is_staff:
            return Lead.objects.all().order_by('-created_at')

        return Lead.objects.filter(
            assigned_to=user
        ).order_by('-created_at')
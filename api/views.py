# api/views.py

from rest_framework import viewsets, permissions
from .models import Category, Transaction
from .serializers import CategorySerializer, TransactionSerializer
from .permissions import IsOwner # Import our custom permission
# api/views.py

from rest_framework import generics, permissions # <-- Make sure generics is imported
from django.contrib.auth.models import User
from .serializers import UserSerializer # <-- Import the new UserSerializer

# ... (keep your other viewsets) ...
# api/views.py

from rest_framework.views import APIView # <-- Import APIView
from rest_framework.response import Response # <-- Import Response
from django.db.models import Sum, Q
from django.utils import timezone
from datetime import timedelta

# ... (keep all your existing imports and views) ...

class MonthlySummaryView(APIView):
    """
    Provides a summary of total income and expenses for the last 6 months.
    """
    permission_classes = [permissions.IsAuthenticated] # Ensures the user is logged in

    def get(self, request, *args, **kwargs):
        # 1. Determine the date range: today and 6 months ago
        end_date = timezone.now().date()
        start_date = end_date - timedelta(days=180)

        # 2. Filter transactions for the current user within the date range
        user_transactions = Transaction.objects.filter(
            user=request.user,
            date__range=[start_date, end_date]
        )

        # 3. Aggregate the data
        summary = user_transactions.values('transaction_type').annotate(
            total_amount=Sum('amount')
        )

        # 4. Format the data for the frontend
        report = {
            'income': 0,
            'expense': 0
        }
        for item in summary:
            if item['transaction_type'] == 'income':
                report['income'] = item['total_amount'] or 0
            elif item['transaction_type'] == 'expense':
                report['expense'] = item['total_amount'] or 0
        
        return Response(report)
class UserCreateView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.AllowAny] # <-- Allow any user to access this endpoint
class CategoryViewSet(viewsets.ModelViewSet):
    """
    API endpoint that allows categories to be viewed or edited.
    Users can only manage their own categories.
    """
    serializer_class = CategorySerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner] # Apply both permissions

    def get_queryset(self):
        """
        This view should return a list of all the categories
        for the currently authenticated user.
        """
        return Category.objects.filter(user=self.request.user).order_by('name')

    def perform_create(self, serializer):
        """
        Save the category with the current authenticated user as the owner.
        """
        serializer.save(user=self.request.user)


class TransactionViewSet(viewsets.ModelViewSet):
    """
    API endpoint that allows transactions to be viewed or edited.
    Users can only manage their own transactions.
    """
    serializer_class = TransactionSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner] # Apply both permissions

    def get_queryset(self):
        """
        This view should return a list of all the transactions
        for the currently authenticated user.
        """
        return Transaction.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        """
        Save the transaction with the current authenticated user as the owner.
        """
        serializer.save(user=self.request.user)
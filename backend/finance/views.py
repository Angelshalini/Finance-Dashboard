from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from accounts.models import User
from .models import Account, Transaction, Bill, Budget
from .serializers import (
    AccountSerializer, TransactionSerializer,
    BillSerializer, BudgetSerializer,
)


def get_user(request):
    """Get user from user_id query param or request body."""
    user_id = request.query_params.get('user_id') or request.data.get('user_id')
    if not user_id:
        return None, Response({'detail': 'user_id is required.'}, status=status.HTTP_400_BAD_REQUEST)
    try:
        return User.objects.get(id=user_id), None
    except User.DoesNotExist:
        return None, Response({'detail': 'User not found.'}, status=status.HTTP_404_NOT_FOUND)


# ══════════════════════════════════════
#  ACCOUNTS
# ══════════════════════════════════════

class AccountListCreateView(APIView):
    """GET /api/finance/accounts/?user_id=1   POST /api/finance/accounts/"""

    def get(self, request):
        user, err = get_user(request)
        if err:
            return err
        accounts = Account.objects.filter(user=user)
        return Response(AccountSerializer(accounts, many=True).data)

    def post(self, request):
        user, err = get_user(request)
        if err:
            return err
        serializer = AccountSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class AccountDetailView(APIView):
    """GET/PUT/DELETE /api/finance/accounts/<id>/?user_id=1"""

    def _get_obj(self, pk, user):
        try:
            return Account.objects.get(id=pk, user=user), None
        except Account.DoesNotExist:
            return None, Response({'detail': 'Account not found.'}, status=status.HTTP_404_NOT_FOUND)

    def get(self, request, pk):
        user, err = get_user(request)
        if err: return err
        obj, err = self._get_obj(pk, user)
        if err: return err
        return Response(AccountSerializer(obj).data)

    def put(self, request, pk):
        user, err = get_user(request)
        if err: return err
        obj, err = self._get_obj(pk, user)
        if err: return err
        serializer = AccountSerializer(obj, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        user, err = get_user(request)
        if err: return err
        obj, err = self._get_obj(pk, user)
        if err: return err
        obj.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


# ══════════════════════════════════════
#  TRANSACTIONS
# ══════════════════════════════════════

class TransactionListCreateView(APIView):
    """GET /api/finance/transactions/?user_id=1   POST /api/finance/transactions/"""

    def get(self, request):
        user, err = get_user(request)
        if err: return err
        txns = Transaction.objects.filter(user=user)
        # Optional filters
        txn_type = request.query_params.get('type')
        category = request.query_params.get('category')
        if txn_type:
            txns = txns.filter(type=txn_type)
        if category:
            txns = txns.filter(category=category)
        return Response(TransactionSerializer(txns, many=True).data)

    def post(self, request):
        user, err = get_user(request)
        if err: return err
        serializer = TransactionSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class TransactionDetailView(APIView):
    """GET/PUT/DELETE /api/finance/transactions/<id>/?user_id=1"""

    def _get_obj(self, pk, user):
        try:
            return Transaction.objects.get(id=pk, user=user), None
        except Transaction.DoesNotExist:
            return None, Response({'detail': 'Transaction not found.'}, status=status.HTTP_404_NOT_FOUND)

    def get(self, request, pk):
        user, err = get_user(request)
        if err: return err
        obj, err = self._get_obj(pk, user)
        if err: return err
        return Response(TransactionSerializer(obj).data)

    def put(self, request, pk):
        user, err = get_user(request)
        if err: return err
        obj, err = self._get_obj(pk, user)
        if err: return err
        serializer = TransactionSerializer(obj, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        user, err = get_user(request)
        if err: return err
        obj, err = self._get_obj(pk, user)
        if err: return err
        obj.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


# ══════════════════════════════════════
#  BILLS
# ══════════════════════════════════════

class BillListCreateView(APIView):
    """GET /api/finance/bills/?user_id=1   POST /api/finance/bills/"""

    def get(self, request):
        user, err = get_user(request)
        if err: return err
        bills = Bill.objects.filter(user=user)
        bill_status = request.query_params.get('status')
        if bill_status:
            bills = bills.filter(status=bill_status)
        return Response(BillSerializer(bills, many=True).data)

    def post(self, request):
        user, err = get_user(request)
        if err: return err
        serializer = BillSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class BillDetailView(APIView):
    """GET/PUT/DELETE /api/finance/bills/<id>/?user_id=1"""

    def _get_obj(self, pk, user):
        try:
            return Bill.objects.get(id=pk, user=user), None
        except Bill.DoesNotExist:
            return None, Response({'detail': 'Bill not found.'}, status=status.HTTP_404_NOT_FOUND)

    def get(self, request, pk):
        user, err = get_user(request)
        if err: return err
        obj, err = self._get_obj(pk, user)
        if err: return err
        return Response(BillSerializer(obj).data)

    def put(self, request, pk):
        user, err = get_user(request)
        if err: return err
        obj, err = self._get_obj(pk, user)
        if err: return err
        serializer = BillSerializer(obj, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        user, err = get_user(request)
        if err: return err
        obj, err = self._get_obj(pk, user)
        if err: return err
        obj.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


# ══════════════════════════════════════
#  BUDGETS
# ══════════════════════════════════════

class BudgetListCreateView(APIView):
    """GET /api/finance/budgets/?user_id=1   POST /api/finance/budgets/"""

    def get(self, request):
        user, err = get_user(request)
        if err: return err
        budgets = Budget.objects.filter(user=user)
        return Response(BudgetSerializer(budgets, many=True).data)

    def post(self, request):
        user, err = get_user(request)
        if err: return err
        serializer = BudgetSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class BudgetDetailView(APIView):
    """GET/PUT/DELETE /api/finance/budgets/<id>/?user_id=1"""

    def _get_obj(self, pk, user):
        try:
            return Budget.objects.get(id=pk, user=user), None
        except Budget.DoesNotExist:
            return None, Response({'detail': 'Budget not found.'}, status=status.HTTP_404_NOT_FOUND)

    def get(self, request, pk):
        user, err = get_user(request)
        if err: return err
        obj, err = self._get_obj(pk, user)
        if err: return err
        return Response(BudgetSerializer(obj).data)

    def put(self, request, pk):
        user, err = get_user(request)
        if err: return err
        obj, err = self._get_obj(pk, user)
        if err: return err
        serializer = BudgetSerializer(obj, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        user, err = get_user(request)
        if err: return err
        obj, err = self._get_obj(pk, user)
        if err: return err
        obj.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


# ══════════════════════════════════════
#  DASHBOARD SUMMARY
# ══════════════════════════════════════

class DashboardSummaryView(APIView):
    """GET /api/finance/dashboard/?user_id=1"""

    def get(self, request):
        user, err = get_user(request)
        if err: return err

        from django.db.models import Sum
        from decimal import Decimal

        txns = Transaction.objects.filter(user=user)
        total_income  = txns.filter(type='income').aggregate(s=Sum('amount'))['s'] or Decimal('0')
        total_expense = txns.filter(type='expense').aggregate(s=Sum('amount'))['s'] or Decimal('0')
        total_balance = total_income - total_expense
        savings_rate  = round((total_balance / total_income * 100), 1) if total_income > 0 else 0

        accounts = Account.objects.filter(user=user)
        account_balance = accounts.aggregate(s=Sum('balance'))['s'] or Decimal('0')

        # Upcoming bills (pending, next 30 days)
        from datetime import date, timedelta
        upcoming = Bill.objects.filter(
            user=user, status='pending',
            due_date__gte=date.today(),
            due_date__lte=date.today() + timedelta(days=30)
        ).order_by('due_date')[:3]

        recent_txns = TransactionSerializer(txns[:5], many=True).data

        return Response({
            'total_balance':        float(account_balance),
            'total_income':         float(total_income),
            'total_expense':        float(total_expense),
            'savings_rate':         savings_rate,
            'recent_transactions':  recent_txns,
            'upcoming_bills':       BillSerializer(upcoming, many=True).data,
        })


# ══════════════════════════════════════
#  REPORTS
# ══════════════════════════════════════

class ReportsSummaryView(APIView):
    """
    GET /api/finance/reports/?user_id=1&range=this_month
    range options: this_month | last_month | last_3_months | this_year
    """

    def get(self, request):
        user, err = get_user(request)
        if err: return err

        from django.db.models import Sum
        from decimal import Decimal
        from datetime import date
        from collections import defaultdict

        date_range = request.query_params.get('range', 'this_month')
        today = date.today()

        if date_range == 'last_month':
            first_day = (today.replace(day=1) - __import__('datetime').timedelta(days=1)).replace(day=1)
            last_day  = today.replace(day=1) - __import__('datetime').timedelta(days=1)
        elif date_range == 'last_3_months':
            first_day = (today.replace(day=1) - __import__('datetime').timedelta(days=90)).replace(day=1)
            last_day  = today
        elif date_range == 'this_year':
            first_day = today.replace(month=1, day=1)
            last_day  = today
        else:  # this_month
            first_day = today.replace(day=1)
            last_day  = today

        txns = Transaction.objects.filter(user=user, date__gte=first_day, date__lte=last_day)

        total_income  = txns.filter(type='income').aggregate(s=Sum('amount'))['s'] or Decimal('0')
        total_expense = txns.filter(type='expense').aggregate(s=Sum('amount'))['s'] or Decimal('0')
        net_savings   = total_income - total_expense
        savings_rate  = round((net_savings / total_income * 100), 1) if total_income > 0 else 0

        # Category breakdown (expenses only)
        cat_data = (
            txns.filter(type='expense')
            .values('category')
            .annotate(total=Sum('amount'))
            .order_by('-total')
        )
        total_exp_float = float(total_expense) or 1
        category_breakdown = [
            {
                'category': c['category'],
                'amount':   float(c['total']),
                'percent':  round(float(c['total']) / total_exp_float * 100, 1),
            }
            for c in cat_data
        ]

        # Monthly trend (last 7 days grouped by day)
        from datetime import timedelta
        trend = []
        for i in range(6, -1, -1):
            day = today - timedelta(days=i)
            day_txns = txns.filter(date=day)
            income  = day_txns.filter(type='income').aggregate(s=Sum('amount'))['s'] or Decimal('0')
            expense = day_txns.filter(type='expense').aggregate(s=Sum('amount'))['s'] or Decimal('0')
            trend.append({'day': day.strftime('%b %d'), 'income': float(income), 'expense': float(expense)})

        # Top spending transactions
        top_spending = txns.filter(type='expense').order_by('-amount')[:5]

        return Response({
            'range':               date_range,
            'total_income':        float(total_income),
            'total_expense':       float(total_expense),
            'net_savings':         float(net_savings),
            'savings_rate':        savings_rate,
            'category_breakdown':  category_breakdown,
            'trend':               trend,
            'top_spending':        TransactionSerializer(top_spending, many=True).data,
        })

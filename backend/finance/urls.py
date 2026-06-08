from django.urls import path
from .views import (
    AccountListCreateView, AccountDetailView,
    TransactionListCreateView, TransactionDetailView,
    BillListCreateView, BillDetailView,
    BudgetListCreateView, BudgetDetailView,
    DashboardSummaryView,
    ReportsSummaryView,
)

urlpatterns = [
    # Dashboard
    path('dashboard/',             DashboardSummaryView.as_view(),      name='dashboard-summary'),

    # Reports
    path('reports/',               ReportsSummaryView.as_view(),        name='reports-summary'),

    # Accounts
    path('accounts/',              AccountListCreateView.as_view(),     name='account-list-create'),
    path('accounts/<int:pk>/',     AccountDetailView.as_view(),         name='account-detail'),

    # Transactions
    path('transactions/',          TransactionListCreateView.as_view(), name='transaction-list-create'),
    path('transactions/<int:pk>/', TransactionDetailView.as_view(),     name='transaction-detail'),

    # Bills
    path('bills/',                 BillListCreateView.as_view(),        name='bill-list-create'),
    path('bills/<int:pk>/',        BillDetailView.as_view(),            name='bill-detail'),

    # Budgets
    path('budgets/',               BudgetListCreateView.as_view(),      name='budget-list-create'),
    path('budgets/<int:pk>/',      BudgetDetailView.as_view(),          name='budget-detail'),
]

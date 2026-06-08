from django.contrib import admin
from .models import Account, Transaction, Bill, Budget


@admin.register(Account)
class AccountAdmin(admin.ModelAdmin):
    list_display = ['user', 'type', 'provider', 'account_number', 'balance', 'created_at']
    list_filter  = ['type', 'provider']
    search_fields = ['user__name', 'user__email', 'provider', 'account_number']


@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = ['user', 'title', 'amount', 'type', 'category', 'date']
    list_filter  = ['type', 'category']
    search_fields = ['user__name', 'title']


@admin.register(Bill)
class BillAdmin(admin.ModelAdmin):
    list_display = ['user', 'name', 'amount', 'due_date', 'status']
    list_filter  = ['status', 'category']
    search_fields = ['user__name', 'name']


@admin.register(Budget)
class BudgetAdmin(admin.ModelAdmin):
    list_display = ['user', 'category', 'amount', 'spent', 'start_date', 'end_date']
    list_filter  = ['category']
    search_fields = ['user__name', 'category']

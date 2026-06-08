from rest_framework import serializers
from .models import Account, Transaction, Bill, Budget


class AccountSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Account
        fields = ['id', 'type', 'holder_name', 'account_type', 'account_number',
                  'provider', 'balance', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class TransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Transaction
        fields = ['id', 'account', 'title', 'amount', 'type', 'category',
                  'date', 'note', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class BillSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Bill
        fields = ['id', 'name', 'category', 'amount', 'due_date', 'status',
                  'bill_id', 'auto_pay', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class BudgetSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Budget
        fields = ['id', 'category', 'amount', 'spent', 'start_date',
                  'end_date', 'alert', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']

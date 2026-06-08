from django.db import models
from accounts.models import User


class Account(models.Model):
    ACCOUNT_TYPES = [
        ('Bank', 'Bank'),
        ('Credit Card', 'Credit Card'),
        ('UPI', 'UPI'),
        ('Wallet', 'Wallet'),
    ]

    user         = models.ForeignKey(User, on_delete=models.CASCADE, related_name='accounts')
    type         = models.CharField(max_length=20, choices=ACCOUNT_TYPES)
    holder_name  = models.CharField(max_length=150)
    account_type = models.CharField(max_length=100, blank=True)
    account_number = models.CharField(max_length=100)
    provider     = models.CharField(max_length=100)
    balance      = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    created_at   = models.DateTimeField(auto_now_add=True)
    updated_at   = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'fintrack_accounts'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.name} — {self.provider} ({self.type})"


class Transaction(models.Model):
    TYPE_CHOICES = [
        ('income', 'Income'),
        ('expense', 'Expense'),
    ]
    CATEGORY_CHOICES = [
        ('Food & Dining', 'Food & Dining'),
        ('Transportation', 'Transportation'),
        ('Entertainment', 'Entertainment'),
        ('Shopping', 'Shopping'),
        ('Bills & Utilities', 'Bills & Utilities'),
        ('Health & Fitness', 'Health & Fitness'),
        ('Education', 'Education'),
        ('Salary', 'Salary'),
        ('Others', 'Others'),
    ]

    user        = models.ForeignKey(User, on_delete=models.CASCADE, related_name='transactions')
    account     = models.ForeignKey(Account, on_delete=models.SET_NULL, null=True, blank=True, related_name='transactions')
    title       = models.CharField(max_length=200)
    amount      = models.DecimalField(max_digits=12, decimal_places=2)
    type        = models.CharField(max_length=10, choices=TYPE_CHOICES)
    category    = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='Others')
    date        = models.DateField()
    note        = models.TextField(blank=True)
    created_at  = models.DateTimeField(auto_now_add=True)
    updated_at  = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'fintrack_transactions'
        ordering = ['-date', '-created_at']

    def __str__(self):
        return f"{self.user.name} — {self.title} ₹{self.amount}"


class Bill(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('paid', 'Paid'),
        ('expired', 'Expired'),
    ]
    CATEGORY_CHOICES = [
        ('Electricity', 'Electricity'),
        ('Water', 'Water'),
        ('Gas', 'Gas'),
        ('Internet', 'Internet'),
        ('Mobile Recharge', 'Mobile Recharge'),
        ('Insurance', 'Insurance'),
        ('Rent', 'Rent'),
        ('Others', 'Others'),
    ]

    user        = models.ForeignKey(User, on_delete=models.CASCADE, related_name='bills')
    name        = models.CharField(max_length=200)
    category    = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='Others')
    amount      = models.DecimalField(max_digits=12, decimal_places=2)
    due_date    = models.DateField()
    status      = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    bill_id     = models.CharField(max_length=100, blank=True)
    auto_pay    = models.BooleanField(default=False)
    created_at  = models.DateTimeField(auto_now_add=True)
    updated_at  = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'fintrack_bills'
        ordering = ['due_date']

    def __str__(self):
        return f"{self.user.name} — {self.name} ₹{self.amount}"


class Budget(models.Model):
    CATEGORY_CHOICES = [
        ('Food & Dining', 'Food & Dining'),
        ('Transportation', 'Transportation'),
        ('Entertainment', 'Entertainment'),
        ('Shopping', 'Shopping'),
        ('Bills & Utilities', 'Bills & Utilities'),
        ('Health & Fitness', 'Health & Fitness'),
        ('Education', 'Education'),
        ('Others', 'Others'),
    ]
    ALERT_CHOICES = [
        ('25%', '25%'),
        ('50%', '50%'),
        ('75%', '75%'),
        ('90%', '90%'),
    ]

    user        = models.ForeignKey(User, on_delete=models.CASCADE, related_name='budgets')
    category    = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    amount      = models.DecimalField(max_digits=12, decimal_places=2)
    spent       = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    start_date  = models.DateField()
    end_date    = models.DateField()
    alert       = models.CharField(max_length=5, choices=ALERT_CHOICES, default='50%')
    created_at  = models.DateTimeField(auto_now_add=True)
    updated_at  = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'fintrack_budgets'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.name} — {self.category} ₹{self.amount}"

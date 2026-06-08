from django.db import models
from django.contrib.auth.hashers import make_password


class User(models.Model):
    """
    Custom User model for Vetri FinTrack.
    Stores registration data with hashed password.
    """
    name = models.CharField(max_length=150)
    phone_number = models.CharField(max_length=20, blank=True)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)
    last_login = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = 'fintrack_users'
        ordering = ['-created_at']
        verbose_name = 'User'
        verbose_name_plural = 'Users'

    def __str__(self):
        return f"{self.name} <{self.email}>"

    def save(self, *args, **kwargs):
        # Hash password only if it hasn't been hashed yet
        if self.password and not self.password.startswith('pbkdf2_'):
            self.password = make_password(self.password)
        super().save(*args, **kwargs)


class LoginHistory(models.Model):
    """
    Tracks every login attempt — saved to DB on each successful login.
    """
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='login_history'
    )
    logged_in_at = models.DateTimeField(auto_now_add=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.TextField(blank=True)

    class Meta:
        db_table = 'fintrack_login_history'
        ordering = ['-logged_in_at']
        verbose_name = 'Login History'
        verbose_name_plural = 'Login Histories'

    def __str__(self):
        return f"{self.user.email} — {self.logged_in_at}"


class UserSettings(models.Model):
    """
    Stores per-user settings: currency, 2FA, notification toggles.
    One-to-one with User.
    """
    CURRENCY_CHOICES = [
        ('INR ₹', 'INR ₹'),
        ('USD $', 'USD $'),
        ('EUR €', 'EUR €'),
        ('SGD $', 'SGD $'),
    ]

    user                  = models.OneToOneField(User, on_delete=models.CASCADE, related_name='settings')
    currency              = models.CharField(max_length=10, choices=CURRENCY_CHOICES, default='INR ₹')
    two_factor_enabled    = models.BooleanField(default=False)
    bill_reminders        = models.BooleanField(default=True)
    budget_alerts         = models.BooleanField(default=True)
    transaction_alerts    = models.BooleanField(default=False)
    upi_connected         = models.BooleanField(default=True)
    bank_account_connected = models.BooleanField(default=True)
    updated_at            = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'fintrack_user_settings'
        verbose_name = 'User Settings'
        verbose_name_plural = 'User Settings'

    def __str__(self):
        return f"Settings — {self.user.name}"


class OnboardingProfile(models.Model):
    """
    Stores onboarding answers: income type, goals, monthly income, initial accounts.
    """
    INCOME_TYPE_CHOICES = [
        ('Salary', 'Salary'),
        ('Business', 'Business'),
        ('Both', 'Both'),
    ]

    user            = models.OneToOneField(User, on_delete=models.CASCADE, related_name='onboarding')
    income_type     = models.CharField(max_length=20, choices=INCOME_TYPE_CHOICES, blank=True)
    monthly_income  = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    goals           = models.JSONField(default=list, blank=True)   # e.g. ["Save Money", "Track Expenses"]
    completed       = models.BooleanField(default=False)
    completed_at    = models.DateTimeField(null=True, blank=True)
    created_at      = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'fintrack_onboarding'
        verbose_name = 'Onboarding Profile'
        verbose_name_plural = 'Onboarding Profiles'

    def __str__(self):
        return f"Onboarding — {self.user.name} ({'done' if self.completed else 'pending'})"

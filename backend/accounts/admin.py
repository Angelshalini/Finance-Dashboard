from django.contrib import admin
from .models import User, LoginHistory, UserSettings, OnboardingProfile


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'email', 'phone_number', 'created_at', 'last_login']
    list_filter = ['created_at', 'last_login']
    search_fields = ['name', 'email', 'phone_number']
    readonly_fields = ['created_at', 'last_login', 'password']
    ordering = ['-created_at']


@admin.register(LoginHistory)
class LoginHistoryAdmin(admin.ModelAdmin):
    list_display = ['id', 'user', 'logged_in_at', 'ip_address']
    list_filter = ['logged_in_at']
    search_fields = ['user__email', 'user__name', 'ip_address']
    readonly_fields = ['user', 'logged_in_at', 'ip_address', 'user_agent']
    ordering = ['-logged_in_at']


@admin.register(UserSettings)
class UserSettingsAdmin(admin.ModelAdmin):
    list_display = ['user', 'currency', 'two_factor_enabled', 'bill_reminders',
                    'budget_alerts', 'transaction_alerts', 'updated_at']
    search_fields = ['user__name', 'user__email']


@admin.register(OnboardingProfile)
class OnboardingProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'income_type', 'monthly_income', 'completed', 'completed_at']
    list_filter  = ['completed', 'income_type']
    search_fields = ['user__name', 'user__email']

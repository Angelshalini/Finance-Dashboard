from rest_framework import serializers
from .models import User, UserSettings, OnboardingProfile


class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only=True, min_length=8,
        error_messages={'min_length': 'Password must be at least 8 characters long.', 'blank': 'Password is required.'}
    )
    name         = serializers.CharField(max_length=150)
    email        = serializers.EmailField()
    phone_number = serializers.CharField(max_length=20, required=False, allow_blank=True)

    class Meta:
        model  = User
        fields = ['id', 'name', 'phone_number', 'email', 'password', 'created_at']
        read_only_fields = ['id', 'created_at']

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError('An account with this email already exists.')
        return value.lower()

    def validate_phone_number(self, value):
        if value:
            cleaned = value.replace(' ', '').replace('-', '').replace('+', '')
            if not cleaned.isdigit():
                raise serializers.ValidationError('Enter a valid phone number.')
            if len(cleaned) < 10 or len(cleaned) > 15:
                raise serializers.ValidationError('Phone number must be between 10 and 15 digits.')
        return value

    def validate_name(self, value):
        if not value.strip():
            raise serializers.ValidationError('Name cannot be empty.')
        return value.strip()

    def create(self, validated_data):
        return User.objects.create(**validated_data)


class UserResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model  = User
        fields = ['id', 'name', 'phone_number', 'email', 'created_at']
        read_only_fields = fields


class ProfileUpdateSerializer(serializers.ModelSerializer):
    """PATCH /api/profile/ — update name, phone, email"""
    class Meta:
        model  = User
        fields = ['name', 'phone_number', 'email']

    def validate_email(self, value):
        user = self.instance
        if User.objects.filter(email__iexact=value).exclude(id=user.id).exists():
            raise serializers.ValidationError('This email is already in use.')
        return value.lower()


class UserSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model  = UserSettings
        fields = [
            'currency', 'two_factor_enabled',
            'bill_reminders', 'budget_alerts', 'transaction_alerts',
            'upi_connected', 'bank_account_connected', 'updated_at',
        ]
        read_only_fields = ['updated_at']


class OnboardingSerializer(serializers.ModelSerializer):
    class Meta:
        model  = OnboardingProfile
        fields = ['income_type', 'monthly_income', 'goals', 'completed', 'completed_at', 'created_at']
        read_only_fields = ['completed_at', 'created_at']

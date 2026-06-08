from django.utils import timezone
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.hashers import check_password, make_password

from .models import User, LoginHistory, UserSettings, OnboardingProfile
from .serializers import (
    UserRegistrationSerializer, UserResponseSerializer,
    ProfileUpdateSerializer, UserSettingsSerializer, OnboardingSerializer,
)


def get_client_ip(request):
    x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded_for:
        return x_forwarded_for.split(',')[0].strip()
    return request.META.get('REMOTE_ADDR')


def get_user_by_id(user_id):
    try:
        return User.objects.get(id=user_id), None
    except User.DoesNotExist:
        return None, Response({'detail': 'User not found.'}, status=status.HTTP_404_NOT_FOUND)


# ══════════════════════════════════════
#  AUTH
# ══════════════════════════════════════

class RegisterView(APIView):
    """POST /api/register/"""

    def post(self, request):
        serializer = UserRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            # Auto-create settings + onboarding rows
            UserSettings.objects.get_or_create(user=user)
            OnboardingProfile.objects.get_or_create(user=user)
            return Response(
                {'success': True, 'message': 'Account created successfully!', 'user': UserResponseSerializer(user).data},
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LoginView(APIView):
    """POST /api/login/"""

    def post(self, request):
        email    = request.data.get('email', '').strip().lower()
        password = request.data.get('password', '')

        if not email or not password:
            return Response({'detail': 'Email and password are required.'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            user = User.objects.get(email__iexact=email)
        except User.DoesNotExist:
            return Response({'detail': 'No account found with this email address.'}, status=status.HTTP_404_NOT_FOUND)

        if not check_password(password, user.password):
            return Response({'detail': 'Incorrect password. Please try again.'}, status=status.HTTP_401_UNAUTHORIZED)

        user.last_login = timezone.now()
        user.save(update_fields=['last_login'])
        LoginHistory.objects.create(
            user=user,
            ip_address=get_client_ip(request),
            user_agent=request.META.get('HTTP_USER_AGENT', '')[:500],
        )
        # Ensure settings + onboarding exist
        UserSettings.objects.get_or_create(user=user)
        onboarding, _ = OnboardingProfile.objects.get_or_create(user=user)

        return Response({
            'success': True,
            'message': f'Welcome back, {user.name}!',
            'user': UserResponseSerializer(user).data,
            'onboarding_completed': onboarding.completed,
        }, status=status.HTTP_200_OK)


# ══════════════════════════════════════
#  PROFILE
# ══════════════════════════════════════

class ProfileView(APIView):
    """
    GET  /api/profile/?user_id=1   — get profile
    PATCH /api/profile/            — update name/phone/email  (body: user_id)
    """

    def get(self, request):
        user_id = request.query_params.get('user_id')
        user, err = get_user_by_id(user_id)
        if err: return err
        return Response(UserResponseSerializer(user).data)

    def patch(self, request):
        user_id = request.data.get('user_id')
        user, err = get_user_by_id(user_id)
        if err: return err
        serializer = ProfileUpdateSerializer(user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({'success': True, 'user': UserResponseSerializer(user).data})
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ChangePasswordView(APIView):
    """
    POST /api/change-password/
    Body: { user_id, current_password, new_password }
    """

    def post(self, request):
        user_id          = request.data.get('user_id')
        current_password = request.data.get('current_password', '')
        new_password     = request.data.get('new_password', '')

        user, err = get_user_by_id(user_id)
        if err: return err

        if not check_password(current_password, user.password):
            return Response({'detail': 'Current password is incorrect.'}, status=status.HTTP_400_BAD_REQUEST)

        if len(new_password) < 6:
            return Response({'detail': 'New password must be at least 6 characters.'}, status=status.HTTP_400_BAD_REQUEST)

        user.password = make_password(new_password)
        user.save(update_fields=['password'])
        return Response({'success': True, 'message': 'Password changed successfully.'})


# ══════════════════════════════════════
#  SETTINGS
# ══════════════════════════════════════

class UserSettingsView(APIView):
    """
    GET   /api/settings/?user_id=1
    PATCH /api/settings/           body: { user_id, currency, two_factor_enabled, ... }
    """

    def _get_settings(self, user):
        obj, _ = UserSettings.objects.get_or_create(user=user)
        return obj

    def get(self, request):
        user_id = request.query_params.get('user_id')
        user, err = get_user_by_id(user_id)
        if err: return err
        return Response(UserSettingsSerializer(self._get_settings(user)).data)

    def patch(self, request):
        user_id = request.data.get('user_id')
        user, err = get_user_by_id(user_id)
        if err: return err
        obj = self._get_settings(user)
        serializer = UserSettingsSerializer(obj, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({'success': True, 'settings': serializer.data})
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ══════════════════════════════════════
#  ONBOARDING
# ══════════════════════════════════════

class OnboardingView(APIView):
    """
    GET   /api/onboarding/?user_id=1
    POST  /api/onboarding/   body: { user_id, income_type, monthly_income, goals, completed }
    """

    def _get_onboarding(self, user):
        obj, _ = OnboardingProfile.objects.get_or_create(user=user)
        return obj

    def get(self, request):
        user_id = request.query_params.get('user_id')
        user, err = get_user_by_id(user_id)
        if err: return err
        return Response(OnboardingSerializer(self._get_onboarding(user)).data)

    def post(self, request):
        user_id = request.data.get('user_id')
        user, err = get_user_by_id(user_id)
        if err: return err
        obj = self._get_onboarding(user)
        serializer = OnboardingSerializer(obj, data=request.data, partial=True)
        if serializer.is_valid():
            instance = serializer.save()
            # Mark completed timestamp
            if instance.completed and not instance.completed_at:
                instance.completed_at = timezone.now()
                instance.save(update_fields=['completed_at'])
            return Response({'success': True, 'onboarding': OnboardingSerializer(instance).data})
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ══════════════════════════════════════
#  MISC
# ══════════════════════════════════════

class UserListView(APIView):
    """GET /api/users/"""

    def get(self, request):
        users = User.objects.all()
        return Response({'count': users.count(), 'users': UserResponseSerializer(users, many=True).data})


class LoginHistoryView(APIView):
    """GET /api/login-history/"""

    def get(self, request):
        history = LoginHistory.objects.select_related('user').all()
        data = [
            {'id': h.id, 'user_name': h.user.name, 'email': h.user.email,
             'logged_in_at': h.logged_in_at, 'ip_address': h.ip_address}
            for h in history
        ]
        return Response({'count': len(data), 'history': data})

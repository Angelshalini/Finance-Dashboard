from django.urls import path
from .views import (
    RegisterView, LoginView,
    ProfileView, ChangePasswordView,
    UserSettingsView, OnboardingView,
    UserListView, LoginHistoryView,
)

urlpatterns = [
    # Auth
    path('register/',         RegisterView.as_view(),        name='register'),
    path('login/',            LoginView.as_view(),           name='login'),

    # Profile & Password
    path('profile/',          ProfileView.as_view(),         name='profile'),
    path('change-password/',  ChangePasswordView.as_view(),  name='change-password'),

    # Settings
    path('settings/',         UserSettingsView.as_view(),    name='user-settings'),

    # Onboarding
    path('onboarding/',       OnboardingView.as_view(),      name='onboarding'),

    # Misc
    path('users/',            UserListView.as_view(),        name='user-list'),
    path('login-history/',    LoginHistoryView.as_view(),    name='login-history'),
]

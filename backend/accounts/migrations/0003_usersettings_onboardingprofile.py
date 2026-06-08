from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):

    dependencies = [
        ('accounts', '0002_user_last_login_loginhistory'),
    ]

    operations = [
        migrations.CreateModel(
            name='UserSettings',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('currency', models.CharField(
                    choices=[('INR ₹', 'INR ₹'), ('USD $', 'USD $'), ('EUR €', 'EUR €'), ('SGD $', 'SGD $')],
                    default='INR ₹', max_length=10)),
                ('two_factor_enabled',     models.BooleanField(default=False)),
                ('bill_reminders',         models.BooleanField(default=True)),
                ('budget_alerts',          models.BooleanField(default=True)),
                ('transaction_alerts',     models.BooleanField(default=False)),
                ('upi_connected',          models.BooleanField(default=True)),
                ('bank_account_connected', models.BooleanField(default=True)),
                ('updated_at',             models.DateTimeField(auto_now=True)),
                ('user', models.OneToOneField(
                    on_delete=django.db.models.deletion.CASCADE,
                    related_name='settings',
                    to='accounts.user',
                )),
            ],
            options={'db_table': 'fintrack_user_settings', 'verbose_name': 'User Settings', 'verbose_name_plural': 'User Settings'},
        ),
        migrations.CreateModel(
            name='OnboardingProfile',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('income_type', models.CharField(
                    choices=[('Salary', 'Salary'), ('Business', 'Business'), ('Both', 'Both')],
                    blank=True, max_length=20)),
                ('monthly_income', models.DecimalField(decimal_places=2, default=0, max_digits=12)),
                ('goals',          models.JSONField(blank=True, default=list)),
                ('completed',      models.BooleanField(default=False)),
                ('completed_at',   models.DateTimeField(blank=True, null=True)),
                ('created_at',     models.DateTimeField(auto_now_add=True)),
                ('user', models.OneToOneField(
                    on_delete=django.db.models.deletion.CASCADE,
                    related_name='onboarding',
                    to='accounts.user',
                )),
            ],
            options={'db_table': 'fintrack_onboarding', 'verbose_name': 'Onboarding Profile', 'verbose_name_plural': 'Onboarding Profiles'},
        ),
    ]

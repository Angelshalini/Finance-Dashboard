"""
Management command to seed sample finance data for Lilly.
Run: python manage.py seed_data
"""
from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import date, timedelta
from decimal import Decimal

from accounts.models import User, UserSettings, OnboardingProfile
from finance.models import Account, Transaction, Bill, Budget


class Command(BaseCommand):
    help = 'Seed sample data — User, Onboarding, Settings, Accounts, Transactions, Bills, Budgets'

    def handle(self, *args, **kwargs):

        # ══════════════════════════════
        #  USER
        # ══════════════════════════════
        user, created = User.objects.get_or_create(
            email='lilly@gmail.com',
            defaults={
                'name': 'Lilly',
                'phone_number': '12345678800',
                'password': 'Lilly@1234',
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'✓ Created user: {user.email}'))
        else:
            self.stdout.write(f'  Using existing user: {user.email}')

        # ══════════════════════════════
        #  ONBOARDING PROFILE
        # ══════════════════════════════
        onboarding, _ = OnboardingProfile.objects.get_or_create(user=user)
        onboarding.income_type    = 'Salary'
        onboarding.monthly_income = Decimal('50000.00')
        onboarding.goals          = [
            'Save Money',
            'Track Expenses',
            'Pay Bills on Time',
            'Reduce Debt',
        ]
        onboarding.completed    = True
        onboarding.completed_at = timezone.now()
        onboarding.save()
        self.stdout.write(self.style.SUCCESS('✓ Onboarding profile set'))

        # ══════════════════════════════
        #  USER SETTINGS
        # ══════════════════════════════
        settings, _ = UserSettings.objects.get_or_create(user=user)
        settings.currency               = 'INR ₹'
        settings.two_factor_enabled     = False
        settings.bill_reminders         = True
        settings.budget_alerts          = True
        settings.transaction_alerts     = False
        settings.upi_connected          = True
        settings.bank_account_connected = True
        settings.save()
        self.stdout.write(self.style.SUCCESS('✓ User settings saved'))

        # ── Clear old finance data ──
        Account.objects.filter(user=user).delete()
        Transaction.objects.filter(user=user).delete()
        Bill.objects.filter(user=user).delete()
        Budget.objects.filter(user=user).delete()
        self.stdout.write('  Cleared old finance data.')

        # ══════════════════════════════
        #  ACCOUNTS
        # ══════════════════════════════
        sbi = Account.objects.create(
            user=user, type='Bank',
            holder_name='Lilly', account_type='Saving Account',
            account_number='xxxxxxxxxx12', provider='SBI',
            balance=Decimal('25000.00'),
        )
        iob_card = Account.objects.create(
            user=user, type='Credit Card',
            holder_name='Lilly', account_type='Savings Account',
            account_number='xxxxxxxxx32', provider='IOB',
            balance=Decimal('28000.00'),
        )
        iob_upi = Account.objects.create(
            user=user, type='UPI',
            holder_name='Lilly', account_type='Savings Account',
            account_number='1234567890@ybl', provider='IOB',
            balance=Decimal('28000.00'),
        )
        self.stdout.write(self.style.SUCCESS('✓ 3 Accounts created (SBI Bank, IOB Credit Card, IOB UPI)'))

        # ══════════════════════════════
        #  TRANSACTIONS
        # ══════════════════════════════
        today = date.today()
        transactions = [
            # Income
            dict(title='Salary',               amount='50000.00', type='income',  category='Salary',            date=today - timedelta(days=15), note='Monthly salary credit'),
            dict(title='Freelance Payment',    amount='8000.00',  type='income',  category='Others',            date=today - timedelta(days=10), note='Web design project'),
            # Food & Dining
            dict(title='Swiggy Order',         amount='250.00',   type='expense', category='Food & Dining',     date=today - timedelta(days=1),  note='Dinner'),
            dict(title='Zomato Order',         amount='320.00',   type='expense', category='Food & Dining',     date=today - timedelta(days=3),  note='Lunch'),
            dict(title='Grocery Shopping',     amount='680.00',   type='expense', category='Food & Dining',     date=today - timedelta(days=5),  note='Weekly groceries'),
            # Bills
            dict(title='Electricity Bill',     amount='1200.00',  type='expense', category='Bills & Utilities', date=today - timedelta(days=2),  note='May electricity bill'),
            dict(title='Mobile Recharge',      amount='319.00',   type='expense', category='Bills & Utilities', date=today - timedelta(days=4),  note='Jio 84 days plan'),
            # Transport
            dict(title='Public Transport',     amount='120.00',   type='expense', category='Transportation',    date=today - timedelta(days=1),  note='Bus pass'),
            dict(title='Uber Ride',            amount='140.00',   type='expense', category='Transportation',    date=today - timedelta(days=6),  note='Office commute'),
            # Entertainment
            dict(title='Movie Tickets',        amount='300.00',   type='expense', category='Entertainment',     date=today - timedelta(days=7),  note='Weekend movie'),
            dict(title='Netflix Subscription', amount='149.00',   type='expense', category='Entertainment',     date=today - timedelta(days=8),  note='Monthly plan'),
            # Shopping
            dict(title='Clothing',             amount='1200.00',  type='expense', category='Shopping',          date=today - timedelta(days=9),  note='T-shirts and jeans'),
            # Education
            dict(title='Books',                amount='450.00',   type='expense', category='Education',         date=today - timedelta(days=12), note='Python programming book'),
        ]
        for t in transactions:
            Transaction.objects.create(user=user, account=sbi, **t)
        self.stdout.write(self.style.SUCCESS(f'✓ {len(transactions)} Transactions created'))

        # ══════════════════════════════
        #  BILLS
        # ══════════════════════════════
        bills = [
            dict(name='Electricity Bill-123456',      category='Electricity',     amount='1200.00', due_date=today + timedelta(days=7),  status='pending', bill_id='EB-123456'),
            dict(name='Mobile Recharge - xxxxxxxx98', category='Mobile Recharge', amount='319.00',  due_date=today + timedelta(days=1),  status='pending', bill_id='MR-98'),
            dict(name='Mobile Recharge - xxxxxxxx99', category='Mobile Recharge', amount='319.00',  due_date=today - timedelta(days=10), status='expired', bill_id='MR-99'),
            dict(name='Internet Bill',                category='Internet',        amount='799.00',  due_date=today + timedelta(days=15), status='pending', bill_id='IB-001'),
            dict(name='Gas Bill',                     category='Gas',             amount='450.00',  due_date=today - timedelta(days=2),  status='paid',    bill_id='GB-001'),
            dict(name='Water Bill',                   category='Water',           amount='200.00',  due_date=today + timedelta(days=20), status='pending', bill_id='WB-001'),
        ]
        for b in bills:
            Bill.objects.create(user=user, **b)
        self.stdout.write(self.style.SUCCESS(f'✓ {len(bills)} Bills created'))

        # ══════════════════════════════
        #  BUDGETS
        # ══════════════════════════════
        month_start = today.replace(day=1)
        month_end   = (month_start + timedelta(days=32)).replace(day=1) - timedelta(days=1)

        budgets = [
            dict(category='Food & Dining',    amount='1500.00', spent='1250.00', start_date=month_start, end_date=month_end, alert='50%'),
            dict(category='Transportation',   amount='500.00',  spent='260.00',  start_date=month_start, end_date=month_end, alert='75%'),
            dict(category='Entertainment',    amount='300.00',  spent='160.00',  start_date=month_start, end_date=month_end, alert='50%'),
            dict(category='Shopping',         amount='2000.00', spent='1200.00', start_date=month_start, end_date=month_end, alert='75%'),
            dict(category='Bills & Utilities',amount='2500.00', spent='1519.00', start_date=month_start, end_date=month_end, alert='90%'),
        ]
        for b in budgets:
            Budget.objects.create(user=user, **b)
        self.stdout.write(self.style.SUCCESS(f'✓ {len(budgets)} Budgets created'))

        # ══════════════════════════════
        #  SUMMARY
        # ══════════════════════════════
        self.stdout.write('')
        self.stdout.write(self.style.SUCCESS('═══════════════════════════════════════'))
        self.stdout.write(self.style.SUCCESS('  ✅  Seed data loaded successfully!'))
        self.stdout.write(self.style.SUCCESS('───────────────────────────────────────'))
        self.stdout.write(self.style.SUCCESS('  User     : lilly@gmail.com'))
        self.stdout.write(self.style.SUCCESS('  Password : Lilly@1234'))
        self.stdout.write(self.style.SUCCESS('───────────────────────────────────────'))
        self.stdout.write(self.style.SUCCESS('  Onboarding : Salary | ₹50,000/month'))
        self.stdout.write(self.style.SUCCESS('  Goals      : Save, Track, Bills, Debt'))
        self.stdout.write(self.style.SUCCESS('  Currency   : INR ₹'))
        self.stdout.write(self.style.SUCCESS('  2FA        : Off'))
        self.stdout.write(self.style.SUCCESS('  Reminders  : Bill ✓  Budget ✓'))
        self.stdout.write(self.style.SUCCESS('═══════════════════════════════════════'))

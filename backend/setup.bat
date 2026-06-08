@echo off
echo Setting up Vetri FinTrack Backend...

:: Create virtual environment
python -m venv venv
call venv\Scripts\activate

:: Install dependencies
pip install -r requirements.txt

:: Run migrations
python manage.py makemigrations accounts
python manage.py migrate

:: Create superuser (optional)
echo.
echo Setup complete! Run: python manage.py runserver
echo Admin: python manage.py createsuperuser

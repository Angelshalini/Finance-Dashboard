# Vetri FinTrack — Signup Page

Pixel-perfect Finance Dashboard Signup Page built with React.js + Django REST Framework.

## Project Structure

```
finance/
├── images/                    ← Source images (Figma assets)
├── frontend/                  ← React.js app
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── pages/
│   │   │   ├── SignupPage.jsx  ← Main signup page
│   │   │   ├── SignupPage.css
│   │   │   ├── LoginPage.jsx
│   │   │   └── LoginPage.css
│   │   ├── services/
│   │   │   └── api.js          ← Axios API service
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── backend/                   ← Django REST Framework
    ├── fintrack/
    │   ├── settings.py
    │   ├── urls.py
    │   └── wsgi.py
    ├── accounts/
    │   ├── models.py           ← User model
    │   ├── serializers.py      ← DRF serializers
    │   ├── views.py            ← API views
    │   ├── urls.py             ← URL routing
    │   └── admin.py
    ├── manage.py
    └── requirements.txt
```

## Quick Start

### Backend (Django)

```bash
cd backend

# Create & activate virtual environment
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py makemigrations accounts
python manage.py migrate

# (Optional) Create admin user
python manage.py createsuperuser

# Start server on port 8000
python manage.py runserver
```

### Frontend (React)

```bash
cd frontend

# Install dependencies
npm install

# Start dev server on port 3000
npm start
```

Open http://localhost:3000 — the signup page loads automatically.

## API Endpoints

| Method | Endpoint        | Description          |
|--------|-----------------|----------------------|
| POST   | /api/register/  | Register new user    |
| POST   | /api/login/     | Login existing user  |
| GET    | /api/users/     | List all users       |

### POST /api/register/

**Request:**
```json
{
  "name": "John Doe",
  "phone_number": "9876543210",
  "email": "john@example.com",
  "password": "securepass123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Account created successfully! Welcome to Vetri FinTrack.",
  "user": {
    "id": 1,
    "name": "John Doe",
    "phone_number": "9876543210",
    "email": "john@example.com",
    "created_at": "2026-05-31T14:50:00Z"
  }
}
```

**Error Response (400):**
```json
{
  "email": ["An account with this email already exists."]
}
```

## Design Specs

- **Font:** Poppins (Google Fonts)
- **Primary:** #6C4CF1
- **Secondary:** #F43F5E
- **Accent:** #10B981
- **Card:** White, border-radius 30px, max-width 1300px
- **Inputs:** Height 60px, border-radius 12px
- **Button:** Gradient #6C4CF1 → #9747FF, 200×55px

## Features

- ✅ Pixel-perfect Figma design match
- ✅ Framer Motion animations (fade-in, slide-up, floating illustration)
- ✅ Password show/hide toggle
- ✅ Client-side + server-side validation
- ✅ Toast notifications (success/error)
- ✅ Loading spinner on submit
- ✅ Responsive (desktop / tablet / mobile)
- ✅ Django REST Framework with SQLite
- ✅ Password hashing (PBKDF2)
- ✅ CORS configured for local dev

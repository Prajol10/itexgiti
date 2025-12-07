ITEXGITI - AI-Powered Git-Based Learning Platform
Status: Week 1 Complete
Overview
ITEXGITI is a comprehensive learning platform that enables developers to learn through building real projects while receiving AI-powered feedback and personalized guidance. The platform tracks progress through Git commits, analyzes code quality, and generates customized learning roadmaps based on individual skill levels and learning patterns.
Vision
To replace passive tutorial consumption with hands-on, project-based learning guided by AI mentorship, providing developers with measurable progress tracking and real-world coding experience.
Current Features
Week 1 implementation includes:

User authentication and authorization using JWT tokens
User registration and login system
Profile management with skill level tracking
PostgreSQL database integration
RESTful API backend
Modern responsive frontend dashboard
Protected routes and automatic token refresh

Technology Stack
Backend

Django 5.x
Django REST Framework
PostgreSQL
JWT Authentication
Python 3.11+

Frontend

React 18+
Vite
Tailwind CSS v4
Axios
React Router DOM
Lucide React Icons

Installation
Prerequisites

Python 3.11 or higher
Node.js 18 or higher
PostgreSQL

Backend Setup
Navigate to the backend directory:
bashcd backend
Create and activate virtual environment:
bashpython3 -m venv venv
source venv/bin/activate  # On Mac/Linux
venv\Scripts\activate     # On Windows
Install dependencies:
bashpip install -r requirements.txt
Configure environment variables:
bashcp .env.example .env
Edit the .env file with your database credentials.
Run migrations:
bashpython manage.py migrate
Create superuser account:
bashpython manage.py createsuperuser
Start development server:
bashpython manage.py runserver
Frontend Setup
Navigate to the frontend directory:
bashcd frontend
Install dependencies:
bashnpm install
Start development server:
bashnpm run dev
```

Access Points

- Frontend Application: http://localhost:5173
- Backend API: http://127.0.0.1:8000
- Admin Panel: http://127.0.0.1:8000/admin

Project Structure
```
itexgiti/
├── backend/
│   ├── itexgiti_backend/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── users/
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── serializers.py
│   │   └── urls.py
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

 Development Roadmap

### Phase 1: Foundation (Weeks 1-3)
Current phase focusing on core authentication and user management infrastructure.

Completed:
- User authentication system
- Dashboard interface
- Database schema

Pending:
- Profile editing functionality
- Email verification
- Password reset workflow

Phase 2: Git Integration (Weeks 4-6)
Implementation of Git repository management and commit tracking.

Planned features:
- Project creation and management
- Git repository initialization
- Commit tracking and parsing
- Code diff visualization

 Phase 3: AI Integration (Weeks 7-10)
Integration of AI-powered code review and feedback systems.

Planned features:
- Automated code review
- Feedback generation
- Interactive AI chat interface
- Debugging assistance

 Phase 4: Analytics Dashboard (Weeks 11-14)
Development of progress tracking and visualization tools.

Planned features:
- Progress metrics dashboard
- Skill graph visualization
- Learning statistics
- Performance insights

 Phase 5: Personalized Learning (Weeks 15-18)
Creation of adaptive learning path generation system.

Planned features:
- AI-powered roadmap generation
- Task generation engine
- Project template library
- Assessment quizzes

Phase 6: Advanced Features (Weeks 19-24)
Implementation of professional development tools.

Planned features:
- Resume generation
- Portfolio automation
- Job matching system
- Team collaboration tools

 Cost Structure

The platform is built using entirely free-tier services:

- DeepSeek API for AI functionality
- Neon PostgreSQL for database hosting
- Render.com for backend deployment
- Vercel for frontend deployment
- Cloudflare R2 for file storage

Total development cost: Zero

 API Documentation

 Authentication Endpoints

Register new user:
```
POST /api/users/register/
```

User login:
```
POST /api/users/login/
```

Token refresh:
```
POST /api/users/token/refresh/
```

Get user profile:
```
GET /api/users/profile/
```

Update user profile:
```
PATCH /api/users/profile/
Contributing
This is a personal learning project. Contributions and suggestions are welcome through issues and pull requests.
License
MIT License
Author
Prajjwal Ghimire
Acknowledgments
Built as a comprehensive learning project to demonstrate full-stack development capabilities and AI integration patterns.








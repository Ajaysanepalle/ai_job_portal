# AI Job Portal - Full Architecture Guide

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    USER BROWSER                             │
└─────────────────────────────────────────────────────────────┘
                             ↓ HTTP/HTTPS
┌─────────────────────────────────────────────────────────────┐
│              FRONTEND (React + Vite)                        │
│              Deployed on Render.com                        │
│  - User Interface                                          │
│  - Client-side routing (React Router)                     │
│  - API calls via axios                                   │
└─────────────────────────────────────────────────────────────┘
                             ↓ REST API
┌─────────────────────────────────────────────────────────────┐
│           BACKEND (FastAPI Python)                         │
│           Deployed on Render.com                          │
│  - Authentication (JWT tokens)                           │
│  - Job management                                        │
│  - Resume analysis with AI                              │
│  - User management                                       │
└─────────────────────────────────────────────────────────────┘
                             ↓ HTTP API Calls
┌─────────────────────────────────────────────────────────────┐
│        DATABASE (Cloudflare D1 - SQLite)                   │
│        Free tier: 3 databases, 1GB each                    │
│  - Users table                                            │
│  - Jobs table                                            │
│  - Resumes table                                         │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow - Step by Step

### 1️⃣ USER SIGNUP/LOGIN FLOW

```
Frontend                          Backend                      Database
   ↓                                ↓                             ↓
User fills              POST /auth/register            INSERT INTO users
signup form      →      with email & password      →   (email, password, role)
   ↓
Stores JWT token
in localStorage
```

**Frontend Code:**
```javascript
// frontend/src/pages/Signup.jsx
const handleSignup = async (email, password) => {
  const response = await API.post("/auth/register", {
    email,
    password
  });
  localStorage.setItem("token", response.data.token);
};
```

**Backend Code:**
```python
# backend/app/routes/auth.py
@router.post("/register")
def register(data: dict, db: Session = Depends(get_db)):
    user = models.User(
        email=data["email"],
        password=pwd.hash(data["password"])
    )
    db.add(user)
    db.commit()
    return {"token": create_token({"id": user.id, "role": user.role})}
```

### 2️⃣ API REQUEST WITH AUTHENTICATION

```
Frontend                          Backend
   ↓                                ↓
GET /jobs with              Receives JWT token
Authorization header  →     Validates token (JWT decode)
                            Returns jobs list
   ↓
Display jobs to user
```

**Frontend Interceptor:**
```javascript
// frontend/src/api.js
API.interceptors.request.use(req => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});
```

**Backend Security:**
```python
# backend/app/deps.py
def get_user(token=Depends(security)):
    try:
        return jwt.decode(token.credentials, SECRET, algorithms=["HS256"])
    except:
        raise HTTPException(401, "Invalid token")
```

### 3️⃣ RESUME UPLOAD & AI ANALYSIS FLOW

```
Frontend                Backend                   AI Model          Database
   ↓                      ↓                          ↓                 ↓
User uploads          POST /resume/upload      Extract text    Query all jobs
PDF resume      →     Parse PDF            →   Analyze with   →  Find best match
                       ↓                      SentenceTransformer
                       ↓                          ↓                 ↓
                    Calculate match         Return match score
                    score with each job
                       ↓
                    Return best job match
                       ↓
Display result
to user
```

**Backend Resume Analysis:**
```python
# backend/app/routes/resume.py
@router.post("/upload")
def upload(file: UploadFile, db: Session = Depends(get_db)):
    # 1. Extract text from PDF
    text = extract(file)
    
    # 2. Get all jobs from database
    jobs = db.query(models.Job).all()
    
    # 3. AI matching
    best = None
    score = 0
    for j in jobs:
        s = match_score(text, j.description)  # AI model
        if s > score:
            score = s
            best = j
    
    # 4. Return result
    return {
        "score": score,
        "job": best.title if best else None
    }
```

## Environment Variables Setup

### Frontend (.env - Render)
```
VITE_API_URL=https://your-backend.onrender.com
```

### Backend (.env - Render)
```
# Cloudflare D1
CLOUDFLARE_ACCOUNT_ID=your-account-id
CLOUDFLARE_D1_DATABASE_ID=your-database-id
CLOUDFLARE_API_TOKEN=your-api-token

# Security
SECRET_KEY=your-secret-key-here

# CORS
FRONTEND_URL=https://your-frontend.onrender.com
```

## Database Schema

### users table
```sql
id (Primary Key)
email (Unique)
password (hashed with bcrypt)
status (pending, approved, rejected)
role (user, admin)
created_at
```

### jobs table
```sql
id (Primary Key)
title
description (Used for AI matching)
company
created_at
updated_at
```

### resumes table
```sql
id (Primary Key)
user_id (Foreign Key → users.id)
filename
content
created_at
```

## Request/Response Examples

### 1. LOGIN Request
```
POST https://backend.onrender.com/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "user"
}
```

### 2. GET JOBS Request
```
GET https://backend.onrender.com/jobs/
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

Response:
[
  {
    "id": 1,
    "title": "Senior Python Developer",
    "description": "5+ years experience...",
    "company": "Tech Corp"
  },
  {
    "id": 2,
    "title": "Full Stack Engineer",
    "description": "React + Python...",
    "company": "StartUp Inc"
  }
]
```

### 3. UPLOAD RESUME Request
```
POST https://backend.onrender.com/resume/upload
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: multipart/form-data

[resume.pdf file]

Response:
{
  "score": 0.87,
  "job": "Senior Python Developer"
}
```

## Page-by-Page Frontend Flow

### Login.jsx
- User enters email & password
- Sends POST to `/auth/login`
- Stores JWT token
- Redirects to Dashboard

### Dashboard.jsx
- Fetches GET `/jobs`
- Shows all available jobs
- Has upload button

### Upload.jsx
- Allows file selection
- Sends POST to `/resume/upload` with file
- Displays matching job & score

### Search.jsx
- Filter/search jobs
- Shows details

### Admin.jsx
- Create new jobs (POST `/jobs`)
- Delete jobs (DELETE `/jobs/{id}`)
- Approve users (requires admin role)

## How Token Authentication Works

```
1. User logs in → Backend generates JWT token
   └─ Contains: user_id, role, expiration

2. Frontend stores token in localStorage

3. Every API request includes token:
   Authorization: Bearer <token>

4. Backend validates token:
   └─ Decode JWT
   └─ Check expiration
   └─ Verify signature
   └─ Extract user info
   └─ Allow/deny request

5. Token expires → User must login again
```

## Cloudflare D1 Connection Flow

```
Backend (Render)
    ↓
    └─→ HTTPS Request to Cloudflare API
            POST https://api.cloudflare.com/client/v4/accounts/{id}/d1/database/{id}/query
            
            Headers:
            Authorization: Bearer <CLOUDFLARE_API_TOKEN>
            
            Body:
            {
              "sql": "SELECT * FROM users WHERE id = ?",
              "params": [1]
            }
    ↓
Cloudflare D1 (SQLite)
    ↓
Returns JSON response
    ↓
Backend processes data
    ↓
Frontend receives response
```

## Deployment Checklist

- [ ] Frontend deployed on Render
- [ ] Backend deployed on Render
- [ ] Cloudflare D1 database created
- [ ] D1 schema initialized (create tables)
- [ ] Environment variables set on Render
- [ ] Frontend `VITE_API_URL` points to backend
- [ ] Backend `CLOUDFLARE_*` env vars configured
- [ ] Test signup/login flow
- [ ] Test job fetch
- [ ] Test resume upload

## Key Technologies

- **Frontend:** React 19, Vite, Axios, React Router, Tailwind CSS
- **Backend:** FastAPI, SQLAlchemy (ORM), JWT, bcrypt, SentenceTransformers
- **Database:** Cloudflare D1 (SQLite)
- **Hosting:** Render.com (frontend + backend)
- **Authentication:** JWT tokens, password hashing
- **AI:** SentenceTransformers for resume-job matching

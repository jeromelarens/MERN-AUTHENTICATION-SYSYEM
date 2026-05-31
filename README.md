# MERN Authentication System

A full stack Login Authentication System built using the MERN Stack with JWT Authentication, Protected Routes, Redux State Management, and Secure Backend Architecture.

---

# 🚀 Features

* User Registration
* User Login
* JWT Authentication
* Password Hashing using bcryptjs
* Protected Routes
* Redux Toolkit State Management
* User Profile Page
* Logout Functionality
* REST API Integration
* MongoDB Database Integration
* Error Handling Middleware
* Secure Authentication Flow

---

# 🛠️ Tech Stack

## Frontend

* React.js
* Redux Toolkit
* React Router DOM
* Axios

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

## Authentication & Security

* JWT (JSON Web Token)
* bcryptjs

---

# 📂 Project Structure

## Frontend

frontend/

* src/
* components/
* pages/
* features/
* routes/
* api/
* hooks/

## Backend

backend/

* controllers/
* services/
* middleware/
* models/
* routes/
* utils/
* config/

---

# 🔐 Authentication Flow

## Register

1. User enters credentials
2. Password hashed using bcryptjs
3. User stored in MongoDB
4. JWT token generated

## Login

1. User enters email and password
2. Backend validates credentials
3. JWT token generated
4. Token stored in localStorage

## Protected Routes

* JWT token verified
* Unauthorized users blocked

---

# 📸 Pages

* Login Page
* Register Page
* Dashboard Page
* Profile Page

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/jeromelarens/MERN-AUTHENTICATION-SYSYEM.git
```

---

# Backend Setup

```bash
cd backend

npm install

npm run dev
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

# 🔑 Environment Variables

Create `.env` file inside backend folder.

```env
PORT=5000

MONGO_URI=your_mongodb_url

JWT_SECRET=your_secret_key
```

---

# 📌 API Endpoints

## Authentication Routes

### Register User

POST /api/auth/register

### Login User

POST /api/auth/login

### Get Current User

GET /api/auth/me

---

# 🧠 What I Learned

* MERN Stack Architecture
* JWT Authentication
* Redux Toolkit
* Protected Routes
* REST API Development
* MongoDB Integration
* Backend Middleware
* Authentication Flow
* Full Stack Debugging

---

# 🔥 Future Improvements

* Refresh Token Authentication
* Forgot Password
* Email Verification
* Google OAuth Login
* Role-Based Authentication
* Tailwind CSS UI

---

# 👨‍💻 Author

Jerome Larens

GitHub:
https://github.com/jeromelarens

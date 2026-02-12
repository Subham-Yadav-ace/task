# Task Manager - Full Stack Application

A complete full-stack application with REST API backend and React frontend, featuring JWT authentication and role-based access control.

## Project Overview

This project consists of:

- Backend: Node.js + Express + MongoDB REST API
- Frontend: React + Tailwind CSS + React Router

## Features

### Backend

- User registration and login with JWT authentication
- Password hashing with bcrypt
- Role-based access control (User vs Admin)
- CRUD operations for tasks
- Input validation and error handling
- API versioning (v1)
- Swagger API documentation
- Security with Helmet and CORS

### Frontend

- User authentication (Login/Register)
- Protected routes
- Task management with CRUD operations
- Filter tasks by status and priority
- Responsive design with Tailwind CSS
- Toast notifications
- Role-based UI

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Quick Start

### 1. Install MongoDB

Option A: Local MongoDB (Windows)
Download and install MongoDB Community Server from https://www.mongodb.com/try/download/community

Start MongoDB service:

```cmd
net start MongoDB
```

Option B: MongoDB Atlas (Cloud)
Sign up at https://www.mongodb.com/cloud/atlas and create a free cluster. Get your connection string and update backend/.env with your connection string.

### 2. Setup Backend

```cmd
cd backend
npm install
copy .env.example .env
npm start
```

Backend will run on http://localhost:5000
API Documentation: http://localhost:5000/api-docs

### 3. Setup Frontend

```cmd
cd frontend
npm run dev
```

Frontend will run on http://localhost:5173

## API Endpoints

### Authentication

- POST /api/v1/auth/register - Register new user
- POST /api/v1/auth/login - Login user
- GET /api/v1/auth/profile - Get user profile (Protected)

### Tasks

- POST /api/v1/tasks - Create task (Protected)
- GET /api/v1/tasks - Get all tasks (Protected)
- GET /api/v1/tasks/:id - Get task by ID (Protected)
- PUT /api/v1/tasks/:id - Update task (Protected)
- DELETE /api/v1/tasks/:id - Delete task (Protected)

## Test Users

You can create test users by registering through the UI or using API:

**Admin User:**

````json
{
  "email": "admin@example.com",
  GET /api/v1/auth/profile - Get user profile (Protected)

### Tasks
- POST /api/v1/tasks - Create task (Protected)
- GET /api/v1/tasks - Get all tasks (Protected)
- GET /api/v1/tasks/:id - Get task by ID (Protected)
- PUT /api/v1/tasks/:id - Update task (Protected)
- DELETE /api/v1/tasks/:id - Delete task (Protected)

## Test Users

You can create test users by registering through the UI or using API.

Admin User:
```json
{
  "email": "admin@example.com",
  "password": "admin123",
  "role": "admin"
}
````

Regular User:

```json
{
  "email": "user@example.com",
  "password": "user123",
  "role": "user"
}
```

## Project Structure

```
task/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── app.js
│   ├── server.js
│   ├── package.json
│   └── README.md
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── services/
    │   ├── context/
    │   ├── utils/
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── README.md
```

## Technology Stack

### Backend

- Express - Web framework
- MongoDB - Database
- Mongoose - ODM
- JWT - Authentication
- bcryptjs - Password hashing
- express-validator - Input validation
- Swagger - API documentation
- **Helmet** - Security headers
- **Morgan** - Logging

### Frontend

- **React** - UI library
- **React Router** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Vite** - Build tool

## 🧪 Testing the Application

1. Register a new user at /register
2. Login with your credentials at /login
3. View dashboard - You'll be redirected to /dashboard
4. Create tasks - Go to /tasks and create new tasks
5. Filter tasks - Use status and priority filters
6. Edit/Delete tasks - Use action buttons on task cards

## API Documentation

Visit http://localhost:5000/api-docs to access the interactive Swagger documentation.

## Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT token authentication
- Input validation and sanitization
- MongoDB injection prevention
- Security headers with Helmet
- CORS configuration
- Token expiration handling

## Deployment

### Backend Deployment (Example: Heroku)

1. Set environment variables
2. Use MongoDB Atlas for database
3. Update CORS settings

### Frontend Deployment (Example: Vercel/Netlify)

1. Update API base URL in .env
2. Build: npm run build
3. Deploy dist/ folder

## Environment Variables

Backend (.env):

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/task_manager
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

Frontend (.env):

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

## Troubleshooting

MongoDB Connection Error:

- Ensure MongoDB is running: net start MongoDB
- Check connection string in backend/.env

CORS Error:

- Verify FRONTEND_URL in backend .env matches frontend URL
- Check if backend is running

Port Already in Use:

- Change PORT in backend .env
- Change port in Vite config for frontend

## License

MIT

## Assignment Information

Position: Backend Developer Intern
Expected Time: 2 hours
Focus: Secure, scalable backend with authentication and CRUD operations

Created by: Backend Developer Intern Candidate
Date: February 2026

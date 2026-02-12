# Installation Guide - Task Manager Application

Complete step-by-step installation instructions for Windows using Command Prompt.

## Prerequisites Checklist

Before starting, ensure you have:

- Node.js (v18 or higher) - Download from https://nodejs.org/
- MongoDB Community Server - Download from https://www.mongodb.com/try/download/community
- Git (optional) - Download from https://git-scm.com/downloads

## Part 1: Install Prerequisites

### Install Node.js

1. Download Node.js from https://nodejs.org/
2. Run the installer
3. Verify installation:

```cmd
node --version
npm --version
```

### Install MongoDB

1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Run the installer (choose "Complete" installation)
3. Install as Windows Service (check the box during installation)
4. Verify MongoDB is running:

```cmd
net start MongoDB
```

## Part 2: Backend Setup

### Step 1: Navigate to Backend Directory

```cmd
cd C:\Users\Shubham\Desktop\task\backend
```

### Step 2: Install Backend Dependencies

```cmd
npm install
```

This will install all required packages:

- express
- mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- cors
- express-validator
- helmet
- morgan
- swagger-ui-express
- swagger-jsdoc

### Step 3: Verify Environment Variables

The .env file is already created. You can view it:

```cmd
type .env
```

Default configuration:

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/task_manager
JWT_SECRET=my_super_secret_jwt_key_for_development_only_2024
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

### Step 4: Start Backend Server

```cmd
npm start
```

Backend should now be running on http://localhost:5000
API Documentation available at http://localhost:5000/api-docs
Health check: http://localhost:5000/health

Keep this terminal open!

## Part 3: Frontend Setup

### Step 1: Open New Command Prompt

Open a new Command Prompt window (don't close the backend terminal)

### Step 2: Navigate to Frontend Directory

```cmd
cd C:\Users\Shubham\Desktop\task\frontend
```

### Step 3: Install Frontend Dependencies (if needed)

Dependencies are already installed, but if needed:

```cmd
npm install
```

This includes:

- react
- react-dom
- react-router-dom
- axios
- tailwindcss
- vite

### Step 4: Verify Environment Variables

The .env file is already created:

```cmd
type .env
```

Should show:

```
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

### Step 5: Start Frontend Server

```cmd
npm run dev
```

Frontend should now be running on http://localhost:5173

Keep this terminal open too!

## Part 4: Test the Application

### Open Browser

Navigate to: http://localhost:5173

### Test Flow:

1. Register a New User
   - Click "Register here"
   - Email: test@example.com
   - Password: test123
   - Role: user or admin
   - Click "Register"

2. Login
   - Use the credentials you just created
   - Click "Login"

3. Dashboard
   - You'll see a welcome message
   - Your role badge
   - Quick actions

4. Create Task
   - Click "Tasks" in navbar or "Manage Tasks"
   - Click "+ New Task"
   - Fill in details
   - Click "Create Task"

5. View Tasks
   - See your created task in the list
   - Try filters (status, priority)

6. Edit Task
   - Click "Edit" button on a task
   - Change status to "in-progress"
   - Click "Update Task"

7. Delete Task
   - Click "Delete" button
   - Confirm deletion

## Part 5: Troubleshooting

### Backend Issues

Problem: "MongoDB connection error"

```cmd
:: Check if MongoDB is running
net start MongoDB

:: If not installed as service, start manually
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath "C:\data\db"
```

**Problem: "Port 5000 already in use"**

```cmd
:: Find what's using port 5000
netstat -ano | findstr :5000

:: Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

:: Or change port in backend\.env
```

**Problem: "Cannot find module"**

```cmd
:: Reinstall dependencies
cd C:\Users\Shubham\Desktop\task\backend
rmdir /s /q node_modules
del package-lock.json
npm install
```

### Frontend Issues

**Problem: "CORS error in browser console"**

- Check backend `.env` file: `FRONTEND_URL=http://localhost:5173`
- Restart backend server

**Problem: "Cannot connect to API"**

- Verify backend is running on port 5000
- Check frontend `.env` file: `VITE_API_BASE_URL=http://localhost:5000/api/v1`

**Problem: "Module not found"**

```cmd
:: Reinstall dependencies
cd C:\Users\Shubham\Desktop\task\frontend
rmdir /s /q node_modules
del package-lock.json
npm install
```

### General Issues

**Problem: "npm command not found"**

```cmd
:: Restart Command Prompt after Node.js installation
:: Or add Node.js to PATH manually
```

**Problem: "Port already in use"**

```cmd
:: For backend (port 5000)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

:: For frontend (port 5173)
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

---

## 📊 Part 6: Verify Installation

### Check Backend

```cmd
:: Health check
curl http://localhost:5000/health

:: Or open in browser
start http://localhost:5000/api-docs
```

Expected response:

```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2026-02-12T..."
}
```

### Check Frontend

```cmd
:: Open in browser
start http://localhost:5173
```

You should see the login page with:

- "Welcome Back" heading
- Email and password fields
- Login button
- Register link

---

## 🎯 Part 7: Quick Commands Reference

### Start Everything

```cmd
:: Terminal 1 - Backend
cd C:\Users\Shubham\Desktop\task\backend
npm start

:: Terminal 2 - Frontend
cd C:\Users\Shubham\Desktop\task\frontend
npm run dev
```

### Stop Everything

- Press `Ctrl + C` in each terminal
- Or close the terminal windows

### View Logs

```cmd
:: Backend logs appear in backend terminal
:: Frontend logs appear in frontend terminal
:: Browser console (F12) shows frontend errors
```

---

## 📚 Part 8: API Testing with Swagger

1. Open `http://localhost:5000/api-docs`
2. You'll see all API endpoints
3. Click "Try it out" on any endpoint
4. For protected endpoints:
   - First, register/login via UI
   - Get your JWT token from browser localStorage
   - Click "Authorize" button
   - Enter: `Bearer <your-token>`
   - Now you can test protected endpoints

---

## 🎓 Part 9: Understanding the Flow

### Authentication Flow:

```
User Registration
    ↓
Password Hashed (bcrypt)
    ↓
User Saved to MongoDB
    ↓
JWT Token Generated
    ↓
Token Sent to Frontend
    ↓
Token Stored in localStorage
    ↓
Token Attached to All API Requests
```

### Task Management Flow:

```
Create Task
    ↓
POST /api/v1/tasks
    ↓
JWT Verified
    ↓
Task Saved with userId
    ↓
Response Sent
    ↓
Frontend Updates UI
```

---

## ✅ Success Checklist

- [ ] Node.js installed and verified
- [ ] MongoDB installed and running
- [ ] Backend dependencies installed
- [ ] Backend server running on port 5000
- [ ] API documentation accessible
- [ ] Frontend dependencies installed
- [ ] Frontend server running on port 5173
- [ ] Can access login page
- [ ] Can register new user
- [ ] Can login successfully
- [ ] Can create tasks
- [ ] Can view tasks
- [ ] Can edit tasks
- [ ] Can delete tasks

---

## 🆘 Need Help?

### Check Logs

- Backend logs in backend terminal
- Frontend logs in frontend terminal
- Browser console (F12) for frontend errors

### Common Error Messages

**"EADDRINUSE"**

- Port already in use
- Kill the process or change port

**"ECONNREFUSED"**

- MongoDB not running
- Start MongoDB service

**"401 Unauthorized"**

- Token expired or invalid
- Logout and login again

**"CORS error"**

- Backend FRONTEND_URL mismatch
- Update .env and restart backend

---

## 🎉 Success!

If you've completed all steps and checked all boxes, your Task Manager application is now fully functional!

**Next Steps:**

1. Explore the API documentation at `http://localhost:5000/api-docs`
2. Test all CRUD operations
3. Try both user and admin roles
4. Experiment with filters

**Happy Coding! 🚀**

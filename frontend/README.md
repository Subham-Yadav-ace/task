# Task Manager Frontend

A modern React application with JWT authentication and task management features.

## Features

- User authentication (Login/Register)
- Protected routes
- Task CRUD operations
- Filter tasks by status and priority
- Responsive design with Tailwind CSS
- Role-based UI
- Toast notifications

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running (see backend README)

## Installation

### 1. Navigate to frontend directory

```cmd
cd frontend
```

### 2. Install dependencies (already done, but if needed)

```cmd
npm install
```

### 3. Setup environment variables

Copy .env.example to .env:

```cmd
copy .env.example .env
```

Edit .env file if your backend runs on a different port:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

### 4. Run the development server

```cmd
npm run dev
```

The application will be available at http://localhost:5173

## Pages

- / - Redirects to dashboard
- /login - User login page
- /register - User registration page
- /dashboard - Protected dashboard (requires authentication)
- /tasks - Protected task management page

## UI Components

### Authentication

- Login form with validation
- Register form with role selection
- Password confirmation

### Task Management

- Task list with filtering
- Create/Edit task form
- Task cards with status badges
- Delete confirmation

### Common Components

- Navbar with user info
- Protected route wrapper
- Alert/Toast notifications
- Loading spinners

## Authentication Flow

1. User registers or logs in
2. JWT token is stored in localStorage
3. Token is automatically attached to all API requests
4. Protected routes check for valid token
5. Expired tokens redirect to login page

## Features by Role

### User

- Create own tasks
- View own tasks
- Edit own tasks
- Delete own tasks

### Admin

- Create tasks
- View ALL tasks (from all users)
- Edit own tasks
- Delete own tasks

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── dashboard/
│   │   │   └── Dashboard.jsx
│   │   ├── tasks/
│   │   │   ├── TaskList.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskItem.jsx
│   │   ├── common/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── Alert.jsx
│   │   └── layout/
│   │       └── Layout.jsx
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   └── taskService.js
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── utils/
│   │   └── tokenManager.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── .env
└── README.md
```

## Security Features

- JWT token stored in localStorage
- Automatic token attachment to requests
- Token expiration handling
- Protected routes
- Automatic redirect on unauthorized access

## Styling

Built with Tailwind CSS for:

- Responsive design
- Modern UI components
- Custom color schemes
- Smooth transitions
- Loading states

## Available Scripts

```cmd
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

## 🚀 Production Build

Production Build

```cmd
npm run build
```

The build files will be in the dist/ directory.

## Configuration

### Tailwind CSS

Configured with Tailwind CSS v4 for modern styling.

### Vite

Configured for React with fast refresh and optimized builds.

## License

MIT

##

Backend Developer Intern Assignment

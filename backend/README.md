# Task Manager REST API

A secure, scalable REST API with JWT authentication and role-based access control, built with Node.js, Express, and MongoDB.

## Features

- User registration and login with JWT authentication
- Password hashing with bcrypt
- Role-based access control (User vs Admin)
- CRUD operations for tasks
- Input validation and sanitization
- API versioning (v1)
- Error handling
- Security headers with Helmet
- CORS configuration
- API documentation with Swagger

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

### 1. Navigate to backend directory

```cmd
cd backend
```

### 2. Install dependencies

```cmd
npm install
```

### 3. Setup environment variables

Copy .env.example to .env and update the values:

```cmd
copy .env.example .env
```

Edit .env file:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/task_manager
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

### 4. Start MongoDB

Make sure MongoDB is running on your system.

### 5. Run the server

```cmd
npm start
```

For development with auto-reload:

```cmd
npm run dev
```

## API Endpoints

### Authentication

| Method | Endpoint                | Description       | Access  |
| ------ | ----------------------- | ----------------- | ------- |
| POST   | `/api/v1/auth/register` | Register new user | Public  |
| POST   | `/api/v1/auth/login`    | Login user        | Public  |
| GET    | `/api/v1/auth/profile`  | Get user profile  | Private |

### Tasks

| Method | Endpoint            | Description    | Access  |
| ------ | ------------------- | -------------- | ------- |
| POST   | `/api/v1/tasks`     | Create task    | Private |
| GET    | `/api/v1/tasks`     | Get all tasks  | Private |
| GET    | `/api/v1/tasks/:id` | Get task by ID | Private |
| PUT    | `/api/v1/tasks/:id` | Update task    | Private |
| DELETE | `/api/v1/tasks/:id` | Delete task    | Private |

### Documentation

- Swagger UI: http://localhost:5000/api-docs
- Health Check: http://localhost:5000/health

## Authentication

All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Example Requests

### Register User

```bash
POST http://localhost:5000/api/v1/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "role": "user"
}
```

### Login

```bash
POST http://localhost:5000/api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Create Task

```bash
POST http://localhost:5000/api/v1/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the backend API",
  "status": "pending",
  "priority": "high"
}
```

## 🗄️ Database Schema

Database Schema

### User

- email (String, unique, required)
- password (String, hashed, required)
- role (String, enum: ['user', 'admin'], default: 'user')
- createdAt (Date)

### Task

- title (String, required)
- description (String)
- status (String, enum: ['pending', 'in-progress', 'completed'])
- priority (String, enum: ['low', 'medium', 'high'])
- userId (ObjectId, ref: User)
- createdAt (Date)
- updatedAt (Date)

##

- Password hashing with bcrypt
- JWT token authentication
- Input validation with express-validator
- Security headers with Helmet
- CORS configuration
- MongoDB injection prevention

## 📦 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.js
│   │   ├── jwt.js
│   │   └── swagger.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── roleCheck.js
│   │   ├── validation.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── v1/
│   │   │   ├── authRoutes.js
│   │   │   └── taskRoutes.js
│   │   └── index.js
│   ├── utils/
│   │   └── validators.js
│   └── app.js
├── server.js
├── package.json
├── .env
└── README.md
```

## Deployment

For production:

1. Set NODE_ENV=production in .env
2. Use a strong JWT_SECRET
3. Use MongoDB Atlas or production database
4. Enable rate limiting
5. Setup proper logging

## License

MIT

## Author

Backend Developer Intern Assignment

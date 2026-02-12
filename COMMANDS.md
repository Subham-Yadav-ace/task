# INSTALLATION COMMANDS - Command Prompt Only

Complete list of commands to run in Command Prompt for Windows.

## BACKEND INSTALLATION

Open Command Prompt and run these commands:

```cmd
cd C:\Users\Shubham\Desktop\task\backend
npm install
npm start
```

Backend Dependencies Installed:

- express (^4.18.2)
- mongoose (^8.0.3)
- bcryptjs (^2.4.3)
- jsonwebtoken (^9.0.2)
- dotenv (^16.3.1)
- cors (^2.8.5)
- express-validator (^7.0.1)
- helmet (^7.1.0)
- morgan (^1.10.0)
- swagger-ui-express (^5.0.0)
- swagger-jsdoc (^6.2.8)

Backend will run on: http://localhost:5000

## FRONTEND INSTALLATION

Open a NEW Command Prompt window and run:

```cmd
cd C:\Users\Shubham\Desktop\task\frontend
npm install
npm run dev
```

Frontend Dependencies Already Installed:

- react (^19.2.0)
- react-dom (^19.2.0)
- react-router-dom (^7.13.0)
- axios (^1.13.5)
- tailwindcss (^4.1.18)
- vite (^7.3.1)

Frontend will run on: http://localhost:5173

## MONGODB SETUP

If MongoDB is not running:

```cmd
net start MongoDB
```

If MongoDB is not installed as a service:

```cmd
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath "C:\data\db"
```

## COMPLETE SETUP (Copy & Paste)

Terminal 1 (Backend):

```cmd
cd C:\Users\Shubham\Desktop\task\backend && npm install && npm start
```

Terminal 2 (Frontend):

```cmd
cd C:\Users\Shubham\Desktop\task\frontend && npm run dev
```

## VERIFICATION COMMANDS

Check if servers are running:

```cmd
curl http://localhost:5000/health
```

Or use browser:

- http://localhost:5000/api-docs
- http://localhost:5173

Check Node.js and npm versions:

```cmd
node --version
npm --version
```

Check MongoDB status:

```cmd
net start MongoDB
```

## STOP SERVERS

Stop backend:

- Press Ctrl + C in backend terminal

Stop frontend:

- Press Ctrl + C in frontend terminal

Stop MongoDB service:

```cmd
net stop MongoDB
```

## RESTART SERVERS

Restart backend:

```cmd
cd C:\Users\Shubham\Desktop\task\backend
npm start
```

Restart frontend:

```cmd
cd C:\Users\Shubham\Desktop\task\frontend
npm run dev
```

## TROUBLESHOOTING COMMANDS

Kill process on specific port:

Backend (port 5000):

```cmd
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

Frontend (port 5173):

```cmd
netstat -ano | findstr :5173
taskkill /PID <PID_NUMBER> /F
```

Reinstall dependencies:

Backend:

```cmd
cd C:\Users\Shubham\Desktop\task\backend
rmdir /s /q node_modules
del package-lock.json
npm install
```

Frontend:

```cmd
cd C:\Users\Shubham\Desktop\task\frontend
rmdir /s /q node_modules
del package-lock.json
npm install
```

## PRODUCTION BUILD

Build frontend for production:

```cmd
cd C:\Users\Shubham\Desktop\task\frontend
npm run build
```

Preview production build:

```cmd
npm run preview
```

## QUICK START (3 Commands Only)

1. Start MongoDB:

```cmd
net start MongoDB
```

2. Start Backend (Terminal 1):

```cmd
cd C:\Users\Shubham\Desktop\task\backend && npm start
```

3. Start Frontend (Terminal 2):

```cmd
cd C:\Users\Shubham\Desktop\task\frontend && npm run dev
```

Done! Open browser: http://localhost:5173

## ALL COMMANDS AT A GLANCE

```cmd
net start MongoDB

cd C:\Users\Shubham\Desktop\task\backend
npm install
npm start

cd C:\Users\Shubham\Desktop\task\frontend
npm install
npm run dev
```

Note: Always run backend first, then frontend!

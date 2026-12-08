# StudyCircle
Full-stack student collaboration MVP: React + Express + MongoDB + JWT.

## Run in VS Code
1. Extract the ZIP and open the `StudyCircle` folder.
2. Start MongoDB locally, or use a MongoDB Atlas connection string.
3. In terminal 1:
   ```powershell
   cd backend
   npm install
   Copy-Item .env.example .env
   ```
   Edit `backend/.env`: set `MONGODB_URI` and a random `JWT_SECRET` of at least 32 characters.
   ```powershell
   npm run dev
   ```
4. In terminal 2:
   ```powershell
   cd frontend
   npm install
   npm run dev
   ```
5. Open the Vite URL, usually http://localhost:5173.

Backend health check: http://localhost:5000/api/health

## Features
- Student registration/login (bcrypt password hashing + JWT)
- Student profile
- Create, browse, join and leave study groups
- Create discussions and post answers
- Share learning resource links
- Schedule study sessions
- Helmet, CORS, rate limiting and request validation
- Docker Compose configuration

## Important
This is an educational MVP. Resource sharing stores URLs (not file uploads). JWT is stored in localStorage for simplicity; production systems should use stronger session handling, authorization checks and deployment hardening. Never commit `.env`.

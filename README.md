# ResearchHub

Faculty + Student Research Management Platform — MERN full-stack application.

## Stack
- React + Vite
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcryptjs
- Axios, Recharts

## Features
- Faculty/student authentication and backend RBAC
- Research projects and members
- Milestones and progress calculation
- Kanban task board with drag-and-drop
- Structured research updates and faculty feedback
- Faculty/student dashboards and charts
- Activity/project history
- Validation, centralized errors, responsive UI

## Run
1. Start MongoDB locally or use MongoDB Atlas.
2. `cp server/.env.example server/.env`
3. Set `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL`.
4. `npm run install:all`
5. `npm run dev`

The development frontend is normally `http://localhost:5173`. The backend defaults to port `5001` because macOS ControlCenter/AirTunes can occupy port 5000.

## Demo data
After creating an account, faculty can create projects and add registered students by email. A seed script is provided in `server/src/utils/seed.js`.

## API
See `docs/API.md` and `docs/DATABASE.md`.

# ResearchHub API

Base URL: `/api`

## Auth
- POST `/auth/register` — `{name,email,password,role,department}`
- POST `/auth/login` — `{email,password}`
- GET `/auth/me` — Bearer token

## Projects
- GET `/projects`
- POST `/projects` — faculty
- GET `/projects/:id`
- PATCH `/projects/:id` — faculty
- DELETE `/projects/:id` — faculty
- POST `/projects/:id/members` — `{email}` faculty
- DELETE `/projects/:id/members/:userId` faculty

## Milestones
- GET `/projects/:id/milestones`
- POST `/projects/:id/milestones` faculty
- PATCH `/projects/milestones/:milestoneId` faculty
- DELETE `/projects/milestones/:milestoneId` faculty

## Tasks
- GET `/projects/:id/tasks`
- POST `/projects/:id/tasks` faculty
- PATCH `/projects/tasks/:taskId` — students may update their own status; faculty may edit fields
- DELETE `/projects/tasks/:taskId` faculty

## Research updates / feedback
- GET `/projects/:id/updates`
- POST `/projects/:id/updates` student
- GET `/projects/updates/:updateId/feedback`
- POST `/projects/updates/:updateId/feedback` faculty

## Other
- GET `/dashboard`
- GET `/users/students` faculty
- PATCH `/users/profile`
- GET `/health`

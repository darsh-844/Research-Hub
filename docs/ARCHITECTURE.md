# Architecture

Browser → React/Vite → Axios REST client → Express routes → controllers/services/models → MongoDB.

Authentication uses JWT in the Authorization header. `protect` authenticates the user and `roles` enforces FACULTY/STUDENT permissions on the backend. Project-level access is checked in `getProjectForUser`, so hiding frontend controls is not the security boundary.

The frontend uses route guards and role-aware UI. The Kanban board uses native browser drag/drop and persists status through the task PATCH endpoint. Dashboard charts are computed from project/task/milestone/update data returned by the API.

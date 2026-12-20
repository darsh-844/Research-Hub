# Database design

Collections/models:

- User: identity, role, department, profile
- Project: research project, supervisor, members, dates, status
- Milestone: project stage, dates, status
- Task: project/milestone, assignee, creator, priority, status, due date
- ResearchUpdate: student progress update and review status
- Feedback: one faculty review per update
- Activity: project timeline event, user and timestamp

Relationships are represented with Mongoose ObjectId references. Projects own milestones/tasks/updates; users supervise or belong to projects; updates can have feedback; activities provide the project history.

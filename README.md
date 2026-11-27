# Student Management System (CIS 3339 Homework 1)

A full-stack app for managing students, courses and enrollments, built with Vue 3 (Composition API), Vue Router, Pinia, Express and MongoDB.

The original assignment instructions are in [ASSIGNMENT.md](ASSIGNMENT.md).

## Required software

- Node.js 20.19 or newer in the 20.x line, or 22.12 or newer (includes npm)
- MongoDB Community Edition, running locally
- A modern web browser

## Environment variables

They are in `backend/.env`, which is included in the repository. It contains no passwords or secrets.

| Variable | Value | Purpose |
|---|---|---|
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/cis3339_homework1` | Local MongoDB connection string |
| `PORT` | `3000` | Port for the Express server |

## Start MongoDB Community Edition

**Windows** (installed as a service): check the service, and start it from an Administrator PowerShell if it is stopped.

```powershell
Get-Service MongoDB
Start-Service MongoDB
```

**macOS or Linux:** start the MongoDB service the way your installation provides, so that it listens on `127.0.0.1:27017`.

No database setup, migration or seed command is needed. The app creates its collections and indexes when it starts.

## Install, build and start

Run these from the project's root folder:

```bash
npm install
npm run build
npm start
```

- `npm install` also installs the `backend` and `client` dependencies.
- `npm run build` builds the Vue app into `client/dist`.
- `npm start` starts Express, which serves both the API and the built app.

Then open **http://localhost:3000**

Press `Ctrl+C` to stop the server.

## Development mode (optional)

Run `npm start` in one terminal. In a second terminal:

```bash
npm run dev --prefix client
```

Open the address Vite prints (usually http://localhost:5173). Requests to `/api` are forwarded to port 3000. If you change `PORT`, also change the proxy address in `client/vite.config.js`.

## Project structure

```
backend/
  models/       Mongoose schemas for Student, Course and Enrollment
  routes/       REST API routes
  middleware/   Error handling
  utils/        Small shared helpers
  server.js     Connects to MongoDB, serves the API and the built app
client/src/
  api/          HTTP requests to the backend
  components/   Reusable Vue components
  composables/  Shared form and message logic
  router/       Vue Router routes
  stores/       Pinia stores for students and courses
  views/        Students, Courses and Enrollments pages
```

## REST API

| Method and path | Purpose |
|---|---|
| `GET /api/students?name=` | List all students, or search by part of a name |
| `POST /api/students` | Add a student: `name`, `studentId`, `phone`, `zip` |
| `DELETE /api/students/:id` | Delete a student and their enrollments |
| `GET /api/courses` | List courses |
| `POST /api/courses` | Add a course: `courseId`, `courseName` |
| `DELETE /api/courses/:id` | Delete a course and its enrollments |
| `GET /api/courses/:id/students` | List the students in a course |
| `POST /api/enrollments` | Enroll: `student` and `course` record IDs |

`:id` is the MongoDB `_id` of the record.

Status codes: `200` success, `201` created, `400` invalid input, `404` not found, `409` duplicate, `500` server error, `503` database unavailable.

When a request is rejected (for example, a duplicate), the browser console also lists the failed request. The app shows the reason on the page.

## Data rules

- Student IDs and course IDs are unique. Course IDs are saved in uppercase.
- A student can be enrolled in a course only once (unique index on both fields).
- An enrollment is created only if the student and course exist.
- Deleting a student or course also deletes the related enrollments.

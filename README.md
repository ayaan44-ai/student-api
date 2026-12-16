```markdown
# Student API — BASDLI507

Backend REST API built with **Node.js, Express, MongoDB Atlas, Mongoose, and JWT authentication**. Replaces a department Excel sheet with a single source of truth for student records.

## Live API
**Base URL:** https://student-apii.vercel.app

## Tech Stack
- Node.js + Express
- MongoDB Atlas + Mongoose
- JWT (jsonwebtoken) + bcryptjs
- express-validator
- cors, dotenv
- Deployed on Vercel

## Endpoints

| Method | Endpoint | Auth | Purpose | Status |
|---|---|---|---|---|
| GET | `/health` | No | Health check | 200 |
| POST | `/api/auth/register` | No | Register user | 201 |
| POST | `/api/auth/login` | No | Login, returns JWT | 200 |
| GET | `/api/students` | Yes | List with pagination/search/sort | 200 |
| GET | `/api/students/:id` | Yes | Get one student | 200 / 404 |
| POST | `/api/students` | Yes | Create student | 201 |
| PUT | `/api/students/:id` | Yes | Full update | 200 / 404 |
| PATCH | `/api/students/:id` | Yes | Partial update | 200 / 404 |
| DELETE | `/api/students/:id` | Yes | Delete student | 204 |

### Query parameters for `GET /api/students`
- `?page=1&limit=10` — pagination
- `?search=name` — filter by name (case-insensitive)
- `?sort=marks&order=desc` — sort by field

### Response shape
```json
{
  "success": true,
  "data": [ ... ],
  "total": 42,
  "page": 1,
  "limit": 10,
  "totalPages": 5
}
```

## Run Locally

1. Clone the repo:
   ```bash
   git clone https://github.com/ayaan44-ai/student-api.git
   cd student-api
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` in the project root:
   ```
   PORT=3001
   MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/student_api?retryWrites=true&w=majority&authSource=admin
   JWT_SECRET=your_secret_here
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
5. Test:
   ```bash
   curl localhost:3001/health
   ```

## Project Structure
```
student-api/
├── api/
│   └── index.js           # Vercel serverless entry
├── middleware/
│   └── authMiddleware.js  # JWT verification
├── models/
│   ├── Student.js
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   └── studentRoutes.js
├── server.js              # Local dev server
├── vercel.json
├── package.json
└── .gitignore
```

## Deploy to Vercel
1. Push repo to GitHub
2. Import on https://vercel.com
3. Add env vars: `MONGO_URI`, `JWT_SECRET`, `PORT`
4. Deploy

## Lab Information
- Course: BASDLI507 — AI Assisted Software Development Lab
- Institution: Atria Institute of Technology
- Exercise coverage: B1 (server), B2 (model), B3 (CRUD), B4 (pagination/filter), B5 (JWT auth)
```
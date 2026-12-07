# UniBuddy backend — Week 6

Node.js + Express API. Passwords are hashed with bcrypt; sessions are JWT bearer tokens
carrying the user id and role. Every data query is scoped to the user id from the token,
and a row belonging to another student is reported as `404`, never `403`.

## Run

```bash
npm install
cp .env.example .env   # or use the repository-level .env.example
npm run seed           # optional: demo account and sample data
npm start              # http://localhost:5000/api
```

`DB_DRIVER=sqlite` needs no external service. To use Supabase/PostgreSQL later, set
`DB_DRIVER=postgres` and `DATABASE_URL`; `database/schema.postgresql.sql` creates all eight
tables and requires the `vector` extension.

## Routes

| Module | Endpoints |
|---|---|
| Auth | `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`, `POST /auth/password` |
| Profile | `GET /profile`, `PUT /profile` |
| Courses | `GET/POST /courses`, `GET/PUT/DELETE /courses/:id` |
| Assessments | `GET/POST /courses/:id/assessments`, `PUT /assessments/:id`, `PATCH /assessments/:id/status`, `DELETE /assessments/:id` |
| Documents | `POST/GET /courses/:id/documents`, `GET /documents/:id`, `GET /documents/:id/status`, `DELETE /documents/:id` |
| Dashboard | `GET /dashboard` |
| AI | `POST /ai/ask` (501 until Week 8), `GET/DELETE /ai/sessions/:id` |

All paths are relative to `/api`. Errors use one envelope:
`{ "error": { "code", "message", "field" } }`.

## Tests

```bash
npm start                                             # terminal 1
API_BASE_URL=http://localhost:5000 node tests/smoke.js # terminal 2
```

The 30 checks cover success, validation, authentication, ownership, conflict and error
responses. Results are written to `Week 6/evidence/api-results.json`; `node
tests/build-postman.js` then generates the Postman collection.

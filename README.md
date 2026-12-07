# UniBuddy

**An AI study companion that answers questions from a student's own lecture material, and cites the page it came from.**

CSE 4104 · Software Development III · Section 7C · Fall 2026
Northern University of Business and Technology, Khulna

![status](https://img.shields.io/badge/status-week%2006%20backend-17365D)
![course](https://img.shields.io/badge/CSE%204104-Software%20Development%20III-2E7D6B)

> **Status:** Week 6: a working Express API with JWT/bcrypt authentication, the eight-table
> database, course and assessment CRUD, PDF upload and per-user error handling. 30 API
> smoke checks pass. AI generation remains scheduled for Week 8; `POST /api/ai/ask`
> returns an explicit 501 until provider keys are available.

---

## Team

| Name | Student ID | Role |
|---|---|---|
| Md Nafew Yeasin | 11230321355 | Team Leader |
| Mujibur Rahman Fahad | 11230321568 | AI Integration Lead |
| Abid Hasan | 11230321553 | Frontend Developer |
| M R Russell | 11230321545 | Backend Developer |

**Team:** `CSE4104-7C-T09` · **Section:** 7C · **Institution:** NUBT Khulna
**Course instructor:** Md. Riaz Mahmud, Assistant Professor

---

## Project documents

Formal submissions are kept in `documentation/` so the repository records what was
handed in, not only what was built.

| Week | Document | File |
|---|---|---|
| 1 | Initial project vision | `documentation/01-project-vision.pdf` |
| 1 | Team formation and initial project idea | `documentation/02-week01-submission.pdf` |
| 2 | Project proposal | `documentation/03-week02-proposal.pdf` |
| 2 | Team information sheet | `documentation/04-week02-team-info.pdf` |
| 3 | Software Requirement Specification | `documentation/05-week03-srs.pdf` |
| 3 | Use case diagram | `documentation/06-week03-usecase-diagram.pdf` |
| 3 | ER diagram | `documentation/07-week03-er-diagram.pdf` |
| 3 | Architecture diagram | `documentation/08-week03-architecture-diagram.pdf` |
| 4 | System design and software architecture | `documentation/09-week04-system-design.pdf` |
| 4 | Activity diagram, AI question answering | `documentation/10-week04-activity-diagram.pdf` |
| 5 | Week 5 combined design package | `design/week05-submission/CSE4104-7C-T09_Week05-Combined.docx` |
| 5 | UI/UX design document | `design/week05-submission/CSE4104-7C-T09_UIDesign.docx` |
| 5 | User flow document | `design/week05-submission/CSE4104-7C-T09_UserFlow.docx` |
| 5 | Development plan | `design/week05-submission/CSE4104-7C-T09_DevelopmentPlan.docx` |

---

## The problem

A university student carries five or six courses at once. Each has its own handout, its
own deadline pattern, and its own exam date, spread across printed sheets, photographed
whiteboards, and PDFs in a group chat. Nothing is in one place and nothing is searchable.

The harder half arrives at exam time. Four hundred pages of lecture PDFs, and no
efficient way to find the paragraph that answers the question you are stuck on. Re-reading
everything is too slow. Asking a general chatbot does not work either: it has never seen
the handout, so it answers confidently and wrongly.

## What UniBuddy does

A student registers, adds the courses they are taking, and uploads the PDFs handed out in
class. UniBuddy indexes those documents and answers questions about them in plain
language, **using only the uploaded material, and returning the page number the answer
came from** so it can be checked against the original.

Alongside that, it tracks what each course requires: assignment deadlines, quiz and exam
dates, and their status. The dashboard shows what is due this week, so the student reaches
the tutor already knowing which course needs attention.

**One-line pitch:** *your own lecture PDFs, turned into a tutor that cites its sources.*

## Why the AI is load-bearing

Three things here cannot be done without it:

1. **Semantic search.** A question rarely shares words with its answer. "Why does TCP need
   a three-way handshake" does not keyword-match "both hosts must agree on initial
   sequence numbers". Meaning-matching requires embeddings.
2. **Grounding in a closed document set.** A general model has not read the student's
   course pack. Retrieval-augmented generation restricts the answer to retrieved passages,
   which is what makes citations possible at all.
3. **Explanation at the right level.** The same passage must serve a first-year and a
   final-year student; adapting the explanation is a language task.

The course organizer requires none of this; it is ordinary CRUD. If the AI were removed,
UniBuddy would be a to-do list. That is the test we used to decide what this project is.

---

## Features

### First working release (V1)

- [x] Registration, login, and logout with private per-user data
- [x] Student profile: university, department, semester
- [x] Course management (add / edit / delete)
- [x] Assignment, quiz, and exam tracking with deadlines and status
- [x] Dashboard showing what is due this week
- [x] Upload lecture PDFs, organised by course (text extraction and embeddings follow in Week 8)
- [ ] **AI question answering grounded in uploaded documents, with page references**
- [ ] Responsive layout for desktop, tablet, and mobile
- [ ] Persistent storage of all data

### Deliberately deferred

Scope is cut on purpose so the core can be made reliable first. These remain part of the
project's direction:

- [ ] Quiz and flashcard generation from uploaded material
- [ ] GPA / CGPA and attendance tracking
- [ ] Helpdesk over institutional documents (handbooks, notices)
- [ ] Group project collaboration
- [ ] Bangla-language explanations

---

## Technology stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | Plain HTML, CSS and JavaScript | No build step and no framework to learn. The team is confident in browser JavaScript, and handbook section 39 permits any stack |
| Backend | Node.js + Express | One language across the stack; direct access to AI SDKs |
| Database | PostgreSQL on Supabase | Relational fits courses → assignments → documents; `pgvector` stores embeddings in the same database |
| AI | OpenRouter for generation, Google Gemini for embeddings | Matches the SRS and progress document; OpenAI kept as a fallback behind one interface |
| Retrieval | Chunking + `pgvector` similarity search | Grounds answers in the student's own material and yields page numbers for citation |
| Auth | JWT + bcrypt | Named in the course handbook; stateless sessions, unrecoverable passwords |
| File storage | Supabase Storage (private bucket) | Uploaded handouts are personal; per-user access policies |
| Deployment | Vercel · Render · Supabase | Free tiers sufficient for a semester; secrets via environment variables |
| Version control | Git + GitHub | Mandatory for the course |

---

## Repository structure

```
.
├── frontend/          Static HTML, CSS and JavaScript
├── backend/           Express API server
├── database/          SQLite and PostgreSQL schemas, seed data
├── postman/           Week 6 API collection
├── documentation/     Project vision, SRS, design, final report
├── design/            UI concept sheets, user flow and Week 5 documents
├── testing/           Test plans, test cases, bug reports
├── screenshots/       UI captures for the README and submissions
├── presentation/      Slide decks and demo assets
└── README.md
```

---

## Getting started

The backend runs locally with SQLite today. A PostgreSQL/Supabase connection can be used
later by changing `DB_DRIVER` and `DATABASE_URL`; the API code does not change.

```bash
git clone https://github.com/hey-naf/cse4104-7c-t09-unibuddy.git
cd cse4104-7c-t09-unibuddy/backend
npm install
cp .env.example .env          # then set JWT_SECRET and DB_DRIVER=sqlite
npm run seed                  # optional demo account and sample rows
npm run dev

# API smoke test, in a second terminal
API_BASE_URL=http://localhost:5000 node tests/smoke.js
```

Demo seed login: `demo@unibuddy.test` / `Demo12345!` (development only).

Health check: `GET http://localhost:5000/api/health`. Full request list:
`postman/CSE4104-7C-T09_APICollection.json`.

### Environment variables

Copy `.env.example` to `.env` and fill in real values. **Never commit `.env`.**

| Variable | Purpose |
|---|---|
| `DB_DRIVER` | `sqlite` (default) or `postgres` |
| `DATABASE_URL` | PostgreSQL connection string, required when `DB_DRIVER=postgres` |
| `SQLITE_FILE` | Filename in `database/` for the local database |
| `JWT_SECRET` | Signing key for auth tokens |
| `GEMINI_API_KEY` | AI provider key |
| `SUPABASE_URL` / `SUPABASE_SERVICE_KEY` | File storage |

---

## Branch strategy

| Branch | Purpose |
|---|---|
| `main` | Stable, always deployable |
| `development` | Integration branch; feature work merges here first |
| `frontend` | UI work |
| `backend` | API and database work |
| `ai-integration` | Retrieval and AI feature work |

Work lands on a feature branch, merges to `development` after review, and reaches `main`
only when it is deployable.

### Commit messages

Describe what changed, in the imperative. The course handbook marks commit quality
directly.

```
Added JWT authentication
Implemented PDF chunking and embedding pipeline
Fixed dashboard responsiveness below 480px
```

Not `update`, `done`, `work`, or `final`.

---

## Roadmap

| Weeks | Milestone |
|---|---|
| 1-2 | Idea, research, proposal, repository setup (complete) |
| 3-4 | SRS, architecture, ER diagram, API contract (complete) |
| 5 | UI/UX screens, user flow and development plan (complete) |
| 6 | Backend: auth, schema, CRUD APIs (complete) |
| 7 | Frontend: browser app on live APIs |
| 8 | AI: ingestion, chunking, embeddings, retrieval, cited answers |
| 9 | Feature completion against the course checklist |
| 10 | Testing: functional, API, UI, AI-response quality |
| 11 | Deployment |
| 12-14 | Documentation, presentation, viva |

---

## Deployment

_No live deployment yet._ Link will be added in Week 11.

## Screenshots

Week 5 produced twelve UI comparison sheets in `design/ui-concept-sheets/png/`: six screens
(Home, Register, Dashboard, Profile, AI and Admin) in mobile and desktop layouts, each shown
in five clean visual directions. The user flow diagram is `design/ui-concept-sheets/png/user-flow.png`.

The selected theme is **Slate and Teal**. The twelve final screenshots are in
`design/ui-concept-sheets/png-final/` and are inserted into the Week 5 documents in
`design/week05-submission/`.

---

## Academic integrity

This project is built by the team named above for CSE 4104. AI assistance is used as a
development tool; every member understands and can explain the code they submit. No code
or text has been copied from the comparable products reviewed in our research; those are
cited as prior art only.

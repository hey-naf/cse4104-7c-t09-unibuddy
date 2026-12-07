-- UniBuddy Week 6 schema - SQLite
-- Mirrors database/schema.postgresql.sql and the Week 4 ER diagram.
-- Eight tables. Every table except users has an owner path back to users.id.

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name         TEXT    NOT NULL,
  email             TEXT    NOT NULL UNIQUE,
  password_hash     TEXT    NOT NULL,
  role              TEXT    NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  university        TEXT,
  department        TEXT,
  semester          TEXT,
  preferred_language TEXT   NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'bn')),
  created_at        TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS courses (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_code TEXT    NOT NULL,
  course_title TEXT   NOT NULL,
  section     TEXT,
  instructor  TEXT,
  semester    TEXT    NOT NULL,
  created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  UNIQUE (user_id, course_code, semester)
);

CREATE TABLE IF NOT EXISTS assessments (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id  INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title      TEXT    NOT NULL,
  type       TEXT    NOT NULL CHECK (type IN ('assignment', 'quiz', 'exam')),
  due_at     TEXT    NOT NULL,
  priority   TEXT    NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  status     TEXT    NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'submitted', 'graded')),
  marks      REAL,
  created_at TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS documents (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id   INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  file_name   TEXT    NOT NULL,
  storage_path TEXT   NOT NULL,
  mime_type   TEXT    NOT NULL DEFAULT 'application/pdf',
  page_count  INTEGER NOT NULL DEFAULT 0,
  status      TEXT    NOT NULL DEFAULT 'uploaded' CHECK (status IN ('uploaded', 'indexing', 'ready', 'failed')),
  error       TEXT,
  created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS document_chunks (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  document_id  INTEGER NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  chunk_index  INTEGER NOT NULL,
  text         TEXT    NOT NULL,
  page_number  INTEGER NOT NULL,
  token_count  INTEGER NOT NULL DEFAULT 0,
  embedding    TEXT,
  created_at   TEXT    NOT NULL DEFAULT (datetime('now')),
  UNIQUE (document_id, chunk_index)
);

CREATE TABLE IF NOT EXISTS chat_sessions (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id  INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title      TEXT    NOT NULL DEFAULT 'New conversation',
  created_at TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS chat_messages (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id INTEGER NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
  role       TEXT    NOT NULL CHECK (role IN ('user', 'assistant')),
  content    TEXT    NOT NULL,
  created_at TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS citations (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  message_id  INTEGER NOT NULL REFERENCES chat_messages(id) ON DELETE CASCADE,
  chunk_id    INTEGER NOT NULL REFERENCES document_chunks(id) ON DELETE CASCADE,
  page_number INTEGER NOT NULL,
  similarity  REAL,
  created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_courses_user        ON courses(user_id);
CREATE INDEX IF NOT EXISTS idx_assessments_course  ON assessments(course_id);
CREATE INDEX IF NOT EXISTS idx_documents_course    ON documents(course_id);
CREATE INDEX IF NOT EXISTS idx_chunks_document     ON document_chunks(document_id);
CREATE INDEX IF NOT EXISTS idx_sessions_user       ON chat_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_messages_session    ON chat_messages(session_id);
CREATE INDEX IF NOT EXISTS idx_citations_message   ON citations(message_id);

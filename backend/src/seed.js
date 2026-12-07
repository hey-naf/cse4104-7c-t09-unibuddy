'use strict';

// Demo seed for Week 6 testing. Never use these credentials in production.
const { initDb, query, queryOne } = require('./db');
const { hashPassword } = require('./auth');

const DEMO_EMAIL = 'demo@unibuddy.test';
const DEMO_PASSWORD = 'Demo12345!';

async function seed() {
  await initDb();
  const existing = await queryOne('SELECT id FROM users WHERE email = ?', [DEMO_EMAIL]);
  if (existing) {
    console.log(`Seed skipped: ${DEMO_EMAIL} already exists.`);
    return;
  }

  const hash = await hashPassword(DEMO_PASSWORD);
  const { rows: userRows } = await query(
    `INSERT INTO users (full_name, email, password_hash, university, department, semester)
     VALUES (?, ?, ?, ?, ?, ?)
     RETURNING id, full_name, email, university, department, semester`,
    ['Demo Student', DEMO_EMAIL, hash, 'NUBT Khulna', 'Computer Science and Engineering', 'Fall 2026']
  );
  const userId = userRows[0].id;

  const { rows: courseRows } = await query(
    `INSERT INTO courses (user_id, course_code, course_title, section, instructor, semester)
     VALUES (?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?)
     RETURNING id, course_code`,
    [
      userId, 'CSE4104', 'Software Development III', '7C', 'Md. Riaz Mahmud', 'Fall 2026',
      userId, 'CSE4103', 'Database Systems', '7A', 'Test Instructor', 'Fall 2026'
    ]
  );
  const softwareCourse = courseRows.find((row) => row.course_code === 'CSE4104').id;

  const due = (days) => new Date(Date.now() + days * 86400000).toISOString();
  await query(
    `INSERT INTO assessments (course_id, title, type, due_at, priority, status, marks)
     VALUES (?, ?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?, ?)`,
    [
      softwareCourse, 'Week 6 backend implementation', 'assignment', due(2), 'high', 'pending', 20,
      softwareCourse, 'Midterm exam', 'exam', due(12), 'high', 'pending', 40,
      softwareCourse, 'Requirements quiz', 'quiz', due(-3), 'medium', 'graded', 10
    ]
  );

  const { rows: documentRows } = await query(
    `INSERT INTO documents (course_id, user_id, file_name, storage_path, mime_type, page_count, status)
     VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id`,
    [softwareCourse, userId, 'week-06-backend-brief.pdf', 'seed/week-06-backend-brief.pdf', 'application/pdf', 6, 'uploaded']
  );
  const documentId = documentRows[0].id;

  const { rows: chunkRows } = await query(
    `INSERT INTO document_chunks (document_id, chunk_index, text, page_number, token_count, embedding)
     VALUES (?, ?, ?, ?, ?, ?) RETURNING id`,
    [documentId, 0, 'This week focuses on backend development and database implementation.', 1, 14, JSON.stringify(Array(768).fill(0))]
  );
  const chunkId = chunkRows[0].id;

  const { rows: sessionRows } = await query(
    `INSERT INTO chat_sessions (user_id, course_id, title) VALUES (?, ?, ?) RETURNING id`,
    [userId, softwareCourse, 'Week 6 backend questions']
  );
  const sessionId = sessionRows[0].id;

  const { rows: messageRows } = await query(
    `INSERT INTO chat_messages (session_id, role, content) VALUES (?, ?, ?) RETURNING id`,
    [sessionId, 'user', 'What does the Week 6 brief ask us to implement?']
  );
  const messageId = messageRows[0].id;

  await query(
    `INSERT INTO citations (message_id, chunk_id, page_number, similarity)
     VALUES (?, ?, ?, ?)`,
    [messageId, chunkId, 1, 0.91]
  );

  console.log('Seed complete.');
  console.log(`  Login: ${DEMO_EMAIL} / ${DEMO_PASSWORD}`);
  console.log(`  User id: ${userId}; courses: ${courseRows.length}; document: ${documentId}; session: ${sessionId}`);
}

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});

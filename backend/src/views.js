'use strict';

// Never let password_hash or an internal storage path leak through the API.
const publicUser = (row) => ({
  id: row.id,
  fullName: row.full_name,
  email: row.email,
  role: row.role,
  university: row.university || null,
  department: row.department || null,
  semester: row.semester || null,
  preferredLanguage: row.preferred_language || 'en',
  createdAt: row.created_at
});

const courseView = (row) => ({
  id: row.id,
  courseCode: row.course_code,
  courseTitle: row.course_title,
  section: row.section || null,
  instructor: row.instructor || null,
  semester: row.semester,
  createdAt: row.created_at
});

const assessmentView = (row) => ({
  id: row.id,
  courseId: row.course_id,
  title: row.title,
  type: row.type,
  dueAt: row.due_at,
  priority: row.priority,
  status: row.status,
  marks: row.marks ?? null,
  createdAt: row.created_at
});

const documentView = (row) => ({
  id: row.id,
  courseId: row.course_id,
  fileName: row.file_name,
  mimeType: row.mime_type,
  pageCount: row.page_count,
  status: row.status,
  error: row.error || null,
  createdAt: row.created_at
});

module.exports = { publicUser, courseView, assessmentView, documentView };

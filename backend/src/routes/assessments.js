'use strict';

const { Router } = require('express');
const { authenticate } = require('../auth');
const { query, queryOne } = require('../db');
const { asyncRoute, notFound } = require('../errors');
const { oneOf, positiveId, isoDate, requiredString, optionalString } = require('../validate');
const { assessmentView } = require('../views');
const { ownedCourse } = require('./courses');

const router = Router();
router.use(authenticate);

const SELECT = `SELECT a.id, a.course_id, a.title, a.type, a.due_at, a.priority,
                       a.status, a.marks, a.created_at
                FROM assessments a JOIN courses c ON c.id = a.course_id`;

const ownedAssessment = async (req) => {
  const id = positiveId(req.params.id);
  const row = await queryOne(`${SELECT} WHERE a.id = ? AND c.user_id = ?`, [id, req.user.id]);
  if (!row) throw notFound('Assessment');
  return row;
};

const fields = (body, current = {}) => ({
  title: body.title === undefined ? current.title : requiredString(body, 'title', { min: 2, max: 120 }),
  type: body.type === undefined ? current.type : oneOf(body, 'type', ['assignment', 'quiz', 'exam']),
  dueAt: body.dueAt === undefined ? current.due_at : isoDate(body, 'dueAt'),
  priority: body.priority === undefined ? current.priority : oneOf(body, 'priority', ['low', 'medium', 'high']),
  marks: body.marks === undefined ? (current.marks ?? null) : Number(body.marks)
});

router.get('/courses/:id/assessments', asyncRoute(async (req, res) => {
  const course = await ownedCourse(req);
  const { rows } = await query(`${SELECT} WHERE a.course_id = ? ORDER BY a.due_at`, [course.id]);
  res.json({ assessments: rows.map(assessmentView) });
}));

router.post('/courses/:id/assessments', asyncRoute(async (req, res) => {
  const course = await ownedCourse(req);
  const input = fields(req.body);
  if (!Number.isFinite(input.marks) && input.marks !== null) {
    throw new (require('../errors').ApiError)(422, 'VALIDATION_ERROR', 'marks must be a number.', 'marks');
  }
  const { rows } = await query(
    `INSERT INTO assessments (course_id, title, type, due_at, priority, marks)
     VALUES (?, ?, ?, ?, ?, ?) RETURNING id, course_id, title, type, due_at, priority, status, marks, created_at`,
    [course.id, input.title, input.type, input.dueAt, input.priority, input.marks]
  );
  res.status(201).json({ assessment: assessmentView(rows[0]) });
}));

router.put('/assessments/:id', asyncRoute(async (req, res) => {
  const current = await ownedAssessment(req);
  const input = fields(req.body, current);
  const { rows } = await query(
    `UPDATE assessments SET title = ?, type = ?, due_at = ?, priority = ?, marks = ?
     WHERE id = ? RETURNING id, course_id, title, type, due_at, priority, status, marks, created_at`,
    [input.title, input.type, input.dueAt, input.priority, input.marks, current.id]
  );
  res.json({ assessment: assessmentView(rows[0]) });
}));

router.patch('/assessments/:id/status', asyncRoute(async (req, res) => {
  const current = await ownedAssessment(req);
  const status = oneOf(req.body, 'status', ['pending', 'submitted', 'graded']);
  const { rows } = await query(
    `UPDATE assessments SET status = ? WHERE id = ?
     RETURNING id, course_id, title, type, due_at, priority, status, marks, created_at`,
    [status, current.id]
  );
  res.json({ assessment: assessmentView(rows[0]) });
}));

router.delete('/assessments/:id', asyncRoute(async (req, res) => {
  const current = await ownedAssessment(req);
  await query('DELETE FROM assessments WHERE id = ?', [current.id]);
  res.status(204).end();
}));

module.exports = router;

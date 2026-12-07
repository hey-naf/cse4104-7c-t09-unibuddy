'use strict';

const { Router } = require('express');
const { authenticate } = require('../auth');
const { query, queryOne } = require('../db');
const { asyncRoute, conflict, notFound } = require('../errors');
const { requiredString, optionalString, positiveId } = require('../validate');
const { courseView } = require('../views');

const router = Router();
router.use(authenticate);

const SELECT = `SELECT id, user_id, course_code, course_title, section, instructor, semester, created_at
                FROM courses`;

const ownedCourse = async (req) => {
  const id = positiveId(req.params.id);
  const course = await queryOne(`${SELECT} WHERE id = ? AND user_id = ?`, [id, req.user.id]);
  if (!course) throw notFound('Course');
  return course;
};

router.get('/', asyncRoute(async (req, res) => {
  const { rows } = await query(`${SELECT} WHERE user_id = ? ORDER BY id`, [req.user.id]);
  res.json({ courses: rows.map(courseView) });
}));

router.post('/', asyncRoute(async (req, res) => {
  const courseCode = requiredString(req.body, 'courseCode', { min: 2, max: 20 });
  const courseTitle = requiredString(req.body, 'courseTitle', { min: 2, max: 120 });
  const semester = requiredString(req.body, 'semester', { min: 2, max: 40 });
  const section = optionalString(req.body, 'section', { max: 20 });
  const instructor = optionalString(req.body, 'instructor', { max: 120 });

  const duplicate = await queryOne(
    'SELECT id FROM courses WHERE user_id = ? AND course_code = ? AND semester = ?',
    [req.user.id, courseCode, semester]
  );
  if (duplicate) throw conflict('This course already exists for that semester.', 'courseCode');

  const { rows } = await query(
    `INSERT INTO courses (user_id, course_code, course_title, section, instructor, semester)
     VALUES (?, ?, ?, ?, ?, ?) RETURNING id, user_id, course_code, course_title, section,
                                        instructor, semester, created_at`,
    [req.user.id, courseCode, courseTitle, section, instructor, semester]
  );
  res.status(201).json({ course: courseView(rows[0]) });
}));

router.get('/:id', asyncRoute(async (req, res) => {
  res.json({ course: courseView(await ownedCourse(req)) });
}));

router.put('/:id', asyncRoute(async (req, res) => {
  const current = await ownedCourse(req);
  const pick = (field, column, currentValue, options) =>
    req.body[field] === undefined ? currentValue : requiredString(req.body, field, options);

  const { rows } = await query(
    `UPDATE courses SET course_code = ?, course_title = ?, section = ?, instructor = ?, semester = ?
     WHERE id = ? RETURNING id, user_id, course_code, course_title, section, instructor, semester, created_at`,
    [
      pick('courseCode', 'course_code', current.course_code, { min: 2, max: 20 }),
      pick('courseTitle', 'course_title', current.course_title, { min: 2, max: 120 }),
      req.body.section === undefined ? current.section : optionalString(req.body, 'section', { max: 20 }),
      req.body.instructor === undefined ? current.instructor : optionalString(req.body, 'instructor', { max: 120 }),
      pick('semester', 'semester', current.semester, { min: 2, max: 40 }),
      current.id
    ]
  );
  res.json({ course: courseView(rows[0]) });
}));

router.delete('/:id', asyncRoute(async (req, res) => {
  const course = await ownedCourse(req);
  await query('DELETE FROM courses WHERE id = ?', [course.id]);
  res.status(204).end();
}));

module.exports = { router, ownedCourse };

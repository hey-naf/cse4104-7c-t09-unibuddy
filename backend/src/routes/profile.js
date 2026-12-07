'use strict';

const { Router } = require('express');
const { authenticate } = require('../auth');
const { query, queryOne } = require('../db');
const { asyncRoute, notFound } = require('../errors');
const { optionalString, requiredString, oneOf } = require('../validate');
const { publicUser } = require('../views');

const router = Router();
router.use(authenticate);

router.get('/', asyncRoute(async (req, res) => {
  const user = await queryOne('SELECT * FROM users WHERE id = ?', [req.user.id]);
  if (!user) throw notFound('Account');
  res.json(publicUser(user));
}));

router.put('/', asyncRoute(async (req, res) => {
  const user = await queryOne('SELECT * FROM users WHERE id = ?', [req.user.id]);
  if (!user) throw notFound('Account');

  const fullName = req.body.fullName === undefined
    ? user.full_name
    : requiredString(req.body, 'fullName', { min: 2, max: 80 });
  const university = req.body.university === undefined ? user.university : optionalString(req.body, 'university');
  const department = req.body.department === undefined ? user.department : optionalString(req.body, 'department');
  const semester = req.body.semester === undefined ? user.semester : optionalString(req.body, 'semester');
  const preferredLanguage = req.body.preferredLanguage === undefined
    ? user.preferred_language
    : oneOf(req.body, 'preferredLanguage', ['en', 'bn']);

  const { rows } = await query(
    `UPDATE users SET full_name = ?, university = ?, department = ?, semester = ?,
       preferred_language = ? WHERE id = ?
     RETURNING id, full_name, email, role, university, department, semester,
               preferred_language, created_at`,
    [fullName, university, department, semester, preferredLanguage, req.user.id]
  );
  res.json(publicUser(rows[0]));
}));

module.exports = router;

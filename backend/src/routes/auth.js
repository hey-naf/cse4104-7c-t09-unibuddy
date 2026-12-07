'use strict';

const { Router } = require('express');
const { query, queryOne } = require('../db');
const { hashPassword, passwordMatches, signToken, authenticate } = require('../auth');
const { asyncRoute, conflict, unauthorized, validation, notFound } = require('../errors');
const { email, password, requiredString } = require('../validate');
const { publicUser } = require('../views');

const router = Router();
const sessionFor = (user) => ({ ...signToken(user), user: publicUser(user) });

router.post('/register', asyncRoute(async (req, res) => {
  const fullName = requiredString(req.body, 'fullName', { min: 2, max: 80 });
  const emailAddress = email(req.body);
  const plain = password(req.body);

  const existing = await queryOne('SELECT id FROM users WHERE email = ?', [emailAddress]);
  if (existing) throw conflict('An account with this email already exists.', 'email');

  const hash = await hashPassword(plain);
  const { rows } = await query(
    `INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)
     RETURNING id, full_name, email, role, university, department, semester,
               preferred_language, created_at`,
    [fullName, emailAddress, hash]
  );
  res.status(201).json(sessionFor(rows[0]));
}));

router.post('/login', asyncRoute(async (req, res) => {
  const emailAddress = email(req.body);
  const plain = requiredString(req.body, 'password', { min: 1, max: 128 });

  const user = await queryOne('SELECT * FROM users WHERE email = ?', [emailAddress]);
  if (!user || !(await passwordMatches(plain, user.password_hash))) {
    throw unauthorized('Email or password is incorrect.');
  }
  res.json(sessionFor(user));
}));

// Tokens are stateless: logout is acknowledged here and the client discards its token.
router.post('/logout', (_req, res) => res.status(204).end());

router.get('/me', authenticate, (req, res) => {
  res.json({ user: { id: req.user.id, role: req.user.role } });
});

router.post('/password', authenticate, asyncRoute(async (req, res) => {
  const current = requiredString(req.body, 'currentPassword', { min: 1, max: 128 });
  const next = password(req.body, 'newPassword');

  const user = await queryOne('SELECT id, password_hash FROM users WHERE id = ?', [req.user.id]);
  if (!user) throw notFound('Account');
  if (!(await passwordMatches(current, user.password_hash))) {
    throw validation('The current password is incorrect.', 'currentPassword');
  }
  await query('UPDATE users SET password_hash = ? WHERE id = ?', [await hashPassword(next), req.user.id]);
  res.status(204).end();
}));

module.exports = router;

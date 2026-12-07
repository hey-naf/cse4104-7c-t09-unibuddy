'use strict';

const { Router } = require('express');
const { authenticate } = require('../auth');
const { query, queryOne } = require('../db');
const { asyncRoute, notFound, ApiError } = require('../errors');
const { positiveId } = require('../validate');

const router = Router();
router.use(authenticate);

// The Week 4 contract fixes these paths. Generation and embeddings need provider keys,
// which are not available in Week 6; the route fails explicitly instead of pretending.
router.post('/ask', (_req, _res, next) => next(new ApiError(
  501,
  'AI_NOT_CONFIGURED',
  'Grounded question answering is scheduled for Week 8 once provider keys are available.'
)));

const ownedSession = async (req) => {
  const id = positiveId(req.params.id);
  const session = await queryOne(
    `SELECT s.id, s.user_id, s.course_id, s.title, s.created_at
     FROM chat_sessions s JOIN courses c ON c.id = s.course_id
     WHERE s.id = ? AND c.user_id = ?`,
    [id, req.user.id]
  );
  if (!session) throw notFound('Chat session');
  return session;
};

router.get('/sessions/:id', asyncRoute(async (req, res) => {
  const session = await ownedSession(req);
  const { rows } = await query(
    'SELECT id, role, content, created_at FROM chat_messages WHERE session_id = ? ORDER BY id',
    [session.id]
  );
  res.json({ session, messages: rows });
}));

router.delete('/sessions/:id', asyncRoute(async (req, res) => {
  const session = await ownedSession(req);
  await query('DELETE FROM chat_sessions WHERE id = ?', [session.id]);
  res.status(204).end();
}));

module.exports = router;

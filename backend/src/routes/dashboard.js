'use strict';

const { Router } = require('express');
const { authenticate } = require('../auth');
const { query, queryOne } = require('../db');
const { asyncRoute } = require('../errors');
const { assessmentView, documentView } = require('../views');

const router = Router();
router.use(authenticate);

router.get('/', asyncRoute(async (req, res) => {
  const userId = req.user.id;
  const [counts, due, recent] = await Promise.all([
    queryOne(
      `SELECT (SELECT count(*) FROM courses WHERE user_id = ?) AS courses,
              (SELECT count(*) FROM assessments a JOIN courses c ON c.id = a.course_id
               WHERE c.user_id = ?) AS assessments,
              (SELECT count(*) FROM documents WHERE user_id = ?) AS documents`,
      [userId, userId, userId]
    ),
    query(
      `SELECT a.id, a.course_id, a.title, a.type, a.due_at, a.priority, a.status, a.marks, a.created_at
       FROM assessments a JOIN courses c ON c.id = a.course_id
       WHERE c.user_id = ? ORDER BY a.due_at`,
      [userId]
    ),
    query(
      `SELECT id, course_id, user_id, file_name, storage_path, mime_type, page_count, status, error, created_at
       FROM documents WHERE user_id = ? ORDER BY id DESC LIMIT 5`,
      [userId]
    )
  ]);

  res.json({
    counts: {
      courses: Number(counts.courses),
      assessments: Number(counts.assessments),
      documents: Number(counts.documents)
    },
    dueThisWeek: due.rows
      .filter((row) => {
        const at = new Date(row.due_at).getTime();
        return at >= Date.now() && at <= Date.now() + 7 * 24 * 60 * 60 * 1000;
      })
      .slice(0, 20)
      .map(assessmentView),
    recentDocuments: recent.rows.map(documentView)
  });
}));

module.exports = router;

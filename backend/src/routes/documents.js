'use strict';

const { randomUUID } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { Router } = require('express');
const multer = require('multer');
const config = require('../config');
const { authenticate } = require('../auth');
const { query, queryOne } = require('../db');
const { asyncRoute, notFound, validation } = require('../errors');
const { positiveId } = require('../validate');
const { documentView } = require('../views');
const { ownedCourse } = require('./courses');

const router = Router();
router.use(authenticate);

fs.mkdirSync(config.uploadDir, { recursive: true });
const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, done) => done(null, config.uploadDir),
    filename: (_req, file, done) => done(null, `${Date.now()}-${randomUUID()}.pdf`)
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, done) => {
    if (file.mimetype !== 'application/pdf' || !/\.pdf$/i.test(file.originalname)) {
      return done(validation('Only PDF files are accepted.', 'file'));
    }
    return done(null, true);
  }
});

const SELECT = `SELECT id, course_id, user_id, file_name, storage_path, mime_type,
                       page_count, status, error, created_at FROM documents`;

const ownedDocument = async (req) => {
  const id = positiveId(req.params.id);
  const doc = await queryOne(`${SELECT} WHERE id = ? AND user_id = ?`, [id, req.user.id]);
  if (!doc) throw notFound('Document');
  return doc;
};

router.post('/courses/:id/documents', upload.single('file'), asyncRoute(async (req, res) => {
  const course = await ownedCourse(req);
  if (!req.file) throw validation('A PDF file is required.', 'file');

  const { rows } = await query(
    `INSERT INTO documents (course_id, user_id, file_name, storage_path, mime_type, status)
     VALUES (?, ?, ?, ?, ?, 'uploaded')
     RETURNING id, course_id, user_id, file_name, storage_path, mime_type, page_count, status, error, created_at`,
    [course.id, req.user.id, req.file.originalname, path.relative(config.uploadDir, req.file.path), req.file.mimetype]
  );
  const document = documentView(rows[0]);
  res.status(202).json({ document, jobId: `ingest-document-${document.id}` });
}));

router.get('/courses/:id/documents', asyncRoute(async (req, res) => {
  const course = await ownedCourse(req);
  const { rows } = await query(`${SELECT} WHERE course_id = ? ORDER BY id`, [course.id]);
  res.json({ documents: rows.map(documentView) });
}));

router.get('/documents/:id', asyncRoute(async (req, res) => {
  res.json({ document: documentView(await ownedDocument(req)) });
}));

router.get('/documents/:id/status', asyncRoute(async (req, res) => {
  const doc = await ownedDocument(req);
  res.json({
    status: doc.status,
    pages: doc.page_count,
    chunks: 0,
    error: doc.error || null,
    note: 'Text extraction and embeddings are scheduled for Week 8; uploads are stored and listed now.'
  });
}));

router.delete('/documents/:id', asyncRoute(async (req, res) => {
  const doc = await ownedDocument(req);
  await query('DELETE FROM documents WHERE id = ?', [doc.id]);
  const absolute = path.join(config.uploadDir, doc.storage_path);
  if (absolute.startsWith(config.uploadDir)) fs.rmSync(absolute, { force: true });
  res.status(204).end();
}));

module.exports = router;

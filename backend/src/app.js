'use strict';

const express = require('express');
const cors = require('cors');
const config = require('./config');
const { ApiError, errorHandler } = require('./errors');

const app = express();
app.disable('x-powered-by');
app.use(cors({ origin: config.clientOrigin }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'unibuddy-api', database: config.dbDriver });
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/profile', require('./routes/profile'));
app.use('/api/courses', require('./routes/courses').router);
app.use('/api', require('./routes/assessments'));
app.use('/api', require('./routes/documents'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/ai', require('./routes/ai'));

app.use('/api', (_req, _res, next) => next(new ApiError(404, 'ROUTE_NOT_FOUND', 'No such endpoint.')));
app.use(errorHandler);

module.exports = app;

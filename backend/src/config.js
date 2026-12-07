'use strict';

const path = require('node:path');

// Local .env wins over the repository .env.example. No secrets are committed.
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
require('dotenv').config({ path: path.join(__dirname, '..', '..', '.env') });

const isProduction = process.env.NODE_ENV === 'production';
const jwtSecret = process.env.JWT_SECRET || 'dev-only-secretchange-me-week06';

if (isProduction && !process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET must be set in production.');
}

module.exports = {
  isProduction,
  port: Number(process.env.PORT || 5000),
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  dbDriver: (process.env.DB_DRIVER || 'sqlite').toLowerCase(),
  databaseUrl: process.env.DATABASE_URL || '',
  sqlitePath: path.resolve(
    __dirname,
    '..',
    '..',
    'database',
    path.basename(process.env.SQLITE_FILE || 'unibuddy.sqlite')
  ),
  uploadDir: path.resolve(__dirname, '..', 'uploads'),
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '24h'
};

'use strict';

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('./config');
const { unauthorized, forbidden } = require('./errors');

const hashPassword = (plain) => bcrypt.hash(plain, 12);
const passwordMatches = (plain, hash) => bcrypt.compare(plain, hash);

function signToken(user) {
  const payload = { sub: String(user.id), role: user.role || 'student' };
  const token = jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
  const decoded = jwt.decode(token);
  const expiresAt = new Date(decoded.exp * 1000).toISOString();
  return { token, expiresAt };
}

function authenticate(req, _res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) return next(unauthorized());

  try {
    const payload = jwt.verify(token, config.jwtSecret);
    req.user = { id: Number(payload.sub), role: payload.role };
    return next();
  } catch {
    return next(unauthorized('The token is invalid or has expired.'));
  }
}

function requireAdmin(req, _res, next) {
  if (req.user.role !== 'admin') return next(forbidden('Admin access is required.'));
  return next();
}

module.exports = { hashPassword, passwordMatches, signToken, authenticate, requireAdmin };

'use strict';

const { validation } = require('./errors');

function requiredString(body, field, { min = 1, max = 200, pattern = null } = {}) {
  const value = typeof body?.[field] === 'string' ? body[field].trim() : '';
  if (!value || value.length < min || value.length > max) {
    throw validation(`${field} must be ${min}-${max} characters long.`, field);
  }
  if (pattern && !pattern.test(value)) throw validation(`${field} has an invalid format.`, field);
  return value;
}

function optionalString(body, field, { max = 200 } = {}) {
  const value = body?.[field];
  if (value === undefined || value === null || value === '') return null;
  if (typeof value !== 'string' || value.trim().length > max) {
    throw validation(`${field} must be a string of at most ${max} characters.`, field);
  }
  return value.trim();
}

function email(body) {
  return requiredString(body, 'email', {
    max: 254,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  }).toLowerCase();
}

function password(body, field = 'password') {
  return requiredString(body, field, { min: 8, max: 128 });
}

function oneOf(body, field, allowed, defaultValue = undefined) {
  const value = body?.[field];
  if (value === undefined || value === null || value === '') {
    if (defaultValue !== undefined) return defaultValue;
    throw validation(`${field} is required.`, field);
  }
  if (!allowed.includes(value)) throw validation(`${field} must be one of: ${allowed.join(', ')}.`, field);
  return value;
}

function positiveId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) throw validation('A valid numeric id is required.', 'id');
  return id;
}

function isoDate(body, field) {
  const value = requiredString(body, field, { max: 40 });
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) throw validation(`${field} must be a valid date.`, field);
  return date.toISOString();
}

module.exports = { requiredString, optionalString, email, password, oneOf, positiveId, isoDate };

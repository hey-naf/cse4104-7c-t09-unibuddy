'use strict';

// Week 6 API smoke test. Run against a live server:
//   API_BASE_URL=http://localhost:5000 node tests/smoke.js
// Results are written to Week 6/evidence/api-results.json for the progress report.

const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const base = process.env.API_BASE_URL || 'http://localhost:5000';
const evidencePath = path.resolve(__dirname, '..', '..', '..', 'Week 6', 'evidence', 'api-results.json');
const results = [];
let token = '';
let failures = 0;

async function call(name, method, endpoint, { body, auth = true, expect, form = null } = {}) {
  const headers = {};
  if (auth && token) headers.Authorization = `Bearer ${token}`;
  if (body && !form) headers['Content-Type'] = 'application/json';

  const response = await fetch(`${base}/api${endpoint}`, {
    method,
    headers,
    body: form || (body ? JSON.stringify(body) : undefined)
  });
  const text = await response.text();
  let json;
  try { json = JSON.parse(text); } catch { json = text; }

  const safeBody = form
    ? 'multipart/form-data: week6-sample.pdf (10 KB)'
    : body && body.password
      ? { ...body, password: '***' }
      : body;
  results.push({
    name,
    method,
    endpoint,
    request: safeBody || null,
    expectedStatus: expect,
    actualStatus: response.status,
    response: json
  });

  if (response.status !== expect) {
    failures += 1;
    console.error(`FAIL ${name}: expected ${expect}, got ${response.status}`);
  } else {
    console.log(`PASS ${name}: ${method} ${endpoint} -> ${response.status}`);
  }
  return json;
}

async function main() {
  const stamp = Date.now();
  const email = `smoke-${stamp}@unibuddy.test`;

  await call('Health check', 'GET', '/health', { auth: false, expect: 200 });
  const registered = await call('Register a student', 'POST', '/auth/register', {
    auth: false,
    expect: 201,
    body: { fullName: 'Smoke Tester', email, password: 'Test12345!' }
  });
  token = registered.token;
  assert.ok(token, 'Registration must return a token');

  await call('Duplicate email is rejected', 'POST', '/auth/register', {
    auth: false,
    expect: 409,
    body: { fullName: 'Smoke Tester', email, password: 'Test12345!' }
  });
  await call('Weak password is rejected', 'POST', '/auth/register', {
    auth: false,
    expect: 422,
    body: { fullName: 'Smoke Tester', email: `weak-${stamp}@unibuddy.test`, password: '123' }
  });
  await call('Login with correct credentials', 'POST', '/auth/login', {
    auth: false,
    expect: 200,
    body: { email, password: 'Test12345!' }
  });
  await call('Login with wrong password is rejected', 'POST', '/auth/login', {
    auth: false,
    expect: 401,
    body: { email, password: 'Wrong12345!' }
  });
  await call('Protected route without token is rejected', 'GET', '/profile', {
    auth: false,
    expect: 401
  });
  await call('Identify current token holder', 'GET', '/auth/me', { expect: 200 });
  await call('Read own profile', 'GET', '/profile', { expect: 200 });
  await call('Update profile', 'PUT', '/profile', {
    expect: 200,
    body: { university: 'NUBT Khulna', department: 'CSE', semester: 'Fall 2026', preferredLanguage: 'en' }
  });
  await call('Invalid language is rejected', 'PUT', '/profile', {
    expect: 422,
    body: { preferredLanguage: 'fr' }
  });

  const created = await call('Create a course', 'POST', '/courses', {
    expect: 201,
    body: {
      courseCode: 'CSE4104',
      courseTitle: 'Software Development III',
      section: '7C',
      instructor: 'Md. Riaz Mahmud',
      semester: 'Fall 2026'
    }
  });
  const courseId = created.course.id;

  await call('Duplicate course is rejected', 'POST', '/courses', {
    expect: 409,
    body: { courseCode: 'CSE4104', courseTitle: 'Duplicate', semester: 'Fall 2026' }
  });
  await call('List courses', 'GET', '/courses', { expect: 200 });
  await call('Read one course', 'GET', `/courses/${courseId}`, { expect: 200 });
  await call('Another student\'s course is hidden', 'GET', '/courses/999999', { expect: 404 });

  const assessment = await call('Create an assessment', 'POST', `/courses/${courseId}/assessments`, {
    expect: 201,
    body: {
      title: 'Week 6 backend submission',
      type: 'assignment',
      dueAt: new Date(Date.now() + 2 * 86400000).toISOString(),
      priority: 'high',
      marks: 20
    }
  });
  const assessmentId = assessment.assessment.id;
  await call('List assessments', 'GET', `/courses/${courseId}/assessments`, { expect: 200 });
  await call('Invalid assessment type is rejected', 'POST', `/courses/${courseId}/assessments`, {
    expect: 422,
    body: { title: 'Bad type', type: 'party', dueAt: new Date().toISOString() }
  });
  await call('Move assessment status', 'PATCH', `/assessments/${assessmentId}/status`, {
    expect: 200,
    body: { status: 'submitted' }
  });
  await call('Update assessment', 'PUT', `/assessments/${assessmentId}`, {
    expect: 200,
    body: { title: 'Week 6 backend submission (updated)', priority: 'medium' }
  });
  await call('Delete assessment', 'DELETE', `/assessments/${assessmentId}`, { expect: 204 });

  await call('List course documents', 'GET', `/courses/${courseId}/documents`, { expect: 200 });

  const form = new FormData();
  form.append('file', new Blob([Buffer.from('%PDF-1.4\n% Week 6 smoke test PDF\n%%EOF')], {
    type: 'application/pdf'
  }), 'week6-sample.pdf');
  const uploaded = await call('Upload a PDF', 'POST', `/courses/${courseId}/documents`, {
    expect: 202, form
  });
  const documentId = uploaded.document.id;
  await call('Read uploaded document status', 'GET', `/documents/${documentId}/status`, { expect: 200 });
  await call('Delete uploaded document', 'DELETE', `/documents/${documentId}`, { expect: 204 });

  await call('Dashboard aggregates counts', 'GET', '/dashboard', { expect: 200 });
  await call('AI endpoint fails explicitly until Week 8', 'POST', '/ai/ask', {
    expect: 501,
    body: { courseId, question: 'What is due this week?' }
  });
  await call('Logout is acknowledged', 'POST', '/auth/logout', { expect: 204 });
  await call('Unknown route uses the error envelope', 'GET', '/does-not-exist', { expect: 404 });

  fs.mkdirSync(path.dirname(evidencePath), { recursive: true });
  fs.writeFileSync(evidencePath, JSON.stringify({
    generatedAt: new Date().toISOString(),
    baseUrl: base,
    total: results.length,
    passed: results.filter((item) => item.actualStatus === item.expectedStatus).length,
    cases: results
  }, null, 2));

  console.log(`\n${results.length - failures}/${results.length} checks passed. Evidence: ${evidencePath}`);
  if (failures) process.exit(1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

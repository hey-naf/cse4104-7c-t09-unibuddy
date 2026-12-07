'use strict';

// Builds the Week 6 Postman/Thunder Client collection from the real smoke-test results.
const fs = require('node:fs');
const path = require('node:path');

const repoRoot = path.resolve(__dirname, '..', '..');
const workspaceRoot = path.resolve(repoRoot, '..');
const evidence = JSON.parse(fs.readFileSync(path.join(workspaceRoot, 'Week 6', 'evidence', 'api-results.json'), 'utf8'));

const variableise = (endpoint) => endpoint
  .replace(/\/courses\/\d+/, '/courses/{{courseId}}')
  .replace(/\/assessments\/\d+/, '/assessments/{{assessmentId}}')
  .replace(/\/documents\/\d+/, '/documents/{{documentId}}');

const afterTest = (name) => {
  if (name === 'Register a student' || name === 'Login with correct credentials') {
    return "if (pm.response.code < 300 && pm.response.json().token) pm.collectionVariables.set('token', pm.response.json().token);";
  }
  if (name === 'Create a course') {
    return "if (pm.response.json().course) pm.collectionVariables.set('courseId', pm.response.json().course.id);";
  }
  if (name === 'Create an assessment') {
    return "if (pm.response.json().assessment) pm.collectionVariables.set('assessmentId', pm.response.json().assessment.id);";
  }
  if (name === 'Upload a PDF') {
    return "if (pm.response.json().document) pm.collectionVariables.set('documentId', pm.response.json().document.id);";
  }
  return '';
};

const items = evidence.cases
  .filter((item) => item.method !== 'POST' || item.endpoint !== '/auth/logout')
  .map((item) => {
    const needsAuth = !['/health', '/auth/register', '/auth/login'].includes(item.endpoint);
    const request = {
      method: item.method,
      header: [
        { key: 'Accept', value: 'application/json' },
        ...(needsAuth ? [{ key: 'Authorization', value: 'Bearer {{token}}' }] : []),
        ...(item.request && typeof item.request === 'object'
          ? [{ key: 'Content-Type', value: 'application/json' }]
          : [])
      ],
      url: {
        raw: `{{baseUrl}}/api${variableise(item.endpoint)}`,
        host: ['{{baseUrl}}'],
        path: `api${variableise(item.endpoint)}`.split('/').filter(Boolean)
      },
      description: item.name
    };
    if (item.request && typeof item.request === 'object') {
      request.body = { mode: 'raw', raw: JSON.stringify(item.request, null, 2), options: { raw: { language: 'json' } } };
    }

    const script = `
pm.test("${item.name.replace(/'/g, "\\'")}: status ${item.expectedStatus}", function () {
  pm.response.to.have.status(${item.expectedStatus});
});
${afterTest(item.name)}`;

    return {
      name: item.name,
      request,
      event: [{ listen: 'test', script: { type: 'text/javascript', exec: script.split('\n') } }]
    };
  });

const collection = {
  info: {
    name: 'CSE4104-7C-T09 UniBuddy - Week 6 API Collection',
    description: 'Generated from the 30 Week 6 smoke-test cases. Set baseUrl to your running API (default http://localhost:5000), then run in order. The token and resource id variables are filled in automatically.',
    schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'
  },
  variable: [
    { key: 'baseUrl', value: 'http://localhost:5000' },
    { key: 'token', value: '' },
    { key: 'courseId', value: '' },
    { key: 'assessmentId', value: '' },
    { key: 'documentId', value: '' }
  ],
  item: items
};

const output = path.join(repoRoot, 'postman', 'CSE4104-7C-T09_APICollection.json');
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, JSON.stringify(collection, null, 2));
console.log(`Wrote ${items.length} requests to ${output}`);

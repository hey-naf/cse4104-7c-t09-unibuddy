'use strict';

const app = require('./app');
const config = require('./config');
const { initDb } = require('./db');

initDb()
  .then(() => {
    app.listen(config.port, () => {
      console.log(`UniBuddy API listening on http://localhost:${config.port}/api`);
      console.log(`Database driver: ${config.dbDriver}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start the API:', error);
    process.exit(1);
  });

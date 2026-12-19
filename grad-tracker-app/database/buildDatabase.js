const path = require('path');
const Database = require('./db');

const db = new Database(
    path.join(__dirname, '..', 'grad-tracker.db'),
    path.join(__dirname, 'GradTracker.sql')
);
db.close();
console.log('Database built');

const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database/university.db', (err) => {
  if (err) {
    console.error('Error creating database:', err.message);
    return;
  }
  console.log('Connected to university.db');
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    courseCode TEXT NOT NULL,
    title TEXT NOT NULL,
    credits INTEGER NOT NULL,
    description TEXT,
    semester TEXT NOT NULL
  )`, (err) => {
    if (err) {
      console.error('Error creating table:', err.message);
    } else {
      console.log('Database successfully created with courses table');
    }
  });
});

db.close((err) => {
  if (err) {
    console.error('Error closing database:', err.message);
  }
});


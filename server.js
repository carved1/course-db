const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = 3000;

app.use(express.json());

const db = new sqlite3.Database('./database/university.db', (err) => {
  if (err) {
    console.error('Error connecting to database:', err.message);
  } else {
    console.log('Connected to university.db');
  }
});

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'University Courses API',
    endpoints: {
      'GET /api/courses': 'Get all courses',
      'GET /api/courses/:id': 'Get course by ID',
      'POST /api/courses': 'Create new course',
      'PUT /api/courses/:id': 'Update course',
      'DELETE /api/courses/:id': 'Delete course'
    }
  });
});

// GET /api/courses - SELECT all courses
app.get('/api/courses', (req, res) => {
  const sql = 'SELECT * FROM courses';
  
  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({
      message: 'success',
      data: rows
    });
  });
});

// GET /api/courses/:id - SELECT course by ID
app.get('/api/courses/:id', (req, res) => {
  const sql = 'SELECT * FROM courses WHERE id = ?';
  const params = [req.params.id];
  
  db.get(sql, params, (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Course not found' });
      return;
    }
    res.json({
      message: 'success',
      data: row
    });
  });
});

// POST /api/courses - INSERT new course
app.post('/api/courses', (req, res) => {
  const { courseCode, title, credits, description, semester } = req.body;
  
  if (!courseCode || !title || !credits || !semester) {
    res.status(400).json({ error: 'Missing required fields: courseCode, title, credits, semester' });
    return;
  }
  
  const sql = 'INSERT INTO courses (courseCode, title, credits, description, semester) VALUES (?, ?, ?, ?, ?)';
  const params = [courseCode, title, credits, description, semester];
  
  db.run(sql, params, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(201).json({
      message: 'Course created successfully',
      data: {
        id: this.lastID,
        courseCode,
        title,
        credits,
        description,
        semester
      }
    });
  });
});

// PUT /api/courses/:id - UPDATE existing course
app.put('/api/courses/:id', (req, res) => {
  const { courseCode, title, credits, description, semester } = req.body;
  
  if (!courseCode || !title || !credits || !semester) {
    res.status(400).json({ error: 'Missing required fields: courseCode, title, credits, semester' });
    return;
  }
  
  const sql = 'UPDATE courses SET courseCode = ?, title = ?, credits = ?, description = ?, semester = ? WHERE id = ?';
  const params = [courseCode, title, credits, description, semester, req.params.id];
  
  db.run(sql, params, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Course not found' });
      return;
    }
    res.json({
      message: 'Course updated successfully',
      data: {
        id: req.params.id,
        courseCode,
        title,
        credits,
        description,
        semester
      }
    });
  });
});

// DELETE /api/courses/:id - DELETE course
app.delete('/api/courses/:id', (req, res) => {
  const sql = 'DELETE FROM courses WHERE id = ?';
  const params = [req.params.id];
  
  db.run(sql, params, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Course not found' });
      return;
    }
    res.json({
      message: 'Course deleted successfully',
      id: req.params.id
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


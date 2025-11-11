const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database/university.db', (err) => {
  if (err) {
    console.error('Error connecting to database:', err.message);
    return;
  }
  console.log('Connected to university.db');
});

const courses = [
  { courseCode: 'CS101', title: 'Intro Programming', credits: 3, description: 'Learn Python basics', semester: 'Fall 2024' },
  { courseCode: 'BIO120', title: 'General Biology', credits: 3, description: 'Introduction to biological principles', semester: 'Fall 2024' },
  { courseCode: 'MATH150', title: 'Calculus I', credits: 4, description: 'Basic calculus', semester: 'Fall 2024' },
  { courseCode: 'ENG101', title: 'Composition I', credits: 3, description: 'Academic writing and critical thinking', semester: 'Spring 2025' },
  { courseCode: 'ME210', title: 'Thermodynamics', credits: 3, description: 'Principles of thermodynamics and heat transfer', semester: 'Spring 2025' },
  { courseCode: 'CS301', title: 'Database Systems', credits: 3, description: 'Design and implementation of database systems', semester: 'Fall 2024' },
  { courseCode: 'PHYS201', title: 'Physics II', credits: 4, description: 'Electricity, magnetism, and modern physics', semester: 'Spring 2025' },
  { courseCode: 'CS201', title: 'Data Structures', credits: 4, description: 'Study of fundamental data structures and algorithms', semester: 'Spring 2025' }
];

db.serialize(() => {
  const stmt = db.prepare('INSERT INTO courses (courseCode, title, credits, description, semester) VALUES (?, ?, ?, ?, ?)');
  
  courses.forEach(course => {
    stmt.run(course.courseCode, course.title, course.credits, course.description, course.semester);
  });
  
  stmt.finalize((err) => {
    if (err) {
      console.error('Error inserting data:', err.message);
    } else {
      console.log('Values successfully added to the database');
    }
  });
});

db.close((err) => {
  if (err) {
    console.error('Error closing database:', err.message);
  }
});


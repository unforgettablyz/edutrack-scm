// EDU-SRC-003 Assessment route (v1.0)
// FR-03: a lecturer can create an assessment and record marks for each student.
// FR-04: a student can view their own marks and feedback.
// NFR-03: only the owner and lecturers can see a student's marks.
const express = require('express');
const db = require('../db');
const { requireAuth, requireRole } = require('../middleware/requireAuth');

const router = express.Router();

// Any logged-in user can see the list of assessments.
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const result = await db.query(
      'SELECT id, title, lecturer_id, due_date FROM assessments ORDER BY due_date'
    );
    return res.json(result.rows);
  } catch (err) {
    return next(err);
  }
});

router.post('/', requireAuth, requireRole('lecturer'), async (req, res, next) => {
  try {
    const { title, due_date: dueDate } = req.body || {};
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }
    const result = await db.query(
      `INSERT INTO assessments (title, lecturer_id, due_date)
       VALUES ($1, $2, $3) RETURNING id, title, lecturer_id, due_date`,
      [title, req.user.id, dueDate || null]
    );
    return res.status(201).json(result.rows[0]);
  } catch (err) {
    return next(err);
  }
});

// Record or update one student's mark for an assessment.
router.post('/:id/marks', requireAuth, requireRole('lecturer'), async (req, res, next) => {
  try {
    const { student_id: studentId, score, feedback } = req.body || {};
    const value = Number(score);
    if (!studentId || score === undefined || Number.isNaN(value) || value < 0 || value > 100) {
      return res.status(400).json({ error: 'student_id and a score from 0 to 100 are required' });
    }
    const result = await db.query(
      `INSERT INTO marks (assessment_id, student_id, score, feedback)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (assessment_id, student_id)
       DO UPDATE SET score = EXCLUDED.score, feedback = EXCLUDED.feedback
       RETURNING *`,
      [req.params.id, studentId, value, feedback || null]
    );
    return res.status(201).json(result.rows[0]);
  } catch (err) {
    return next(err);
  }
});

// A student's marks with the assessment title.
// Students always get their own; lecturers pass ?student_id=.
router.get('/marks', requireAuth, async (req, res, next) => {
  try {
    let studentId = req.user.id;
    if (req.user.role === 'lecturer') {
      studentId = Number(req.query.student_id);
      if (!studentId) {
        return res.status(400).json({ error: 'student_id is required for lecturers' });
      }
    }
    const result = await db.query(
      `SELECT m.id, m.assessment_id, a.title, m.score, m.feedback
       FROM marks m JOIN assessments a ON a.id = m.assessment_id
       WHERE m.student_id = $1 ORDER BY a.due_date`,
      [studentId]
    );
    return res.json(result.rows);
  } catch (err) {
    return next(err);
  }
});

module.exports = router;

// EDU-SRC-002 Portfolio route (v1.0)
// FR-02: a student can add, edit and view portfolio items.
// Lecturers can view any student's items with ?student_id=.
const express = require('express');
const db = require('../db');
const { requireAuth, requireRole } = require('../middleware/requireAuth');

async function listItems(studentId, database = db) {
  const result = await database.query(
    'SELECT * FROM portfolio_items WHERE student_id = $1 ORDER BY created_at DESC',
    [studentId]
  );
  return result.rows;
}

const router = express.Router();

router.get('/', requireAuth, async (req, res, next) => {
  try {
    let studentId = req.user.id;
    if (req.user.role === 'lecturer') {
      studentId = Number(req.query.student_id);
      if (!studentId) {
        return res.status(400).json({ error: 'student_id is required for lecturers' });
      }
    }
    return res.json(await listItems(studentId));
  } catch (err) {
    return next(err);
  }
});

router.post('/', requireAuth, requireRole('student'), async (req, res, next) => {
  try {
    const { title, description, link } = req.body || {};
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }
    const result = await db.query(
      `INSERT INTO portfolio_items (student_id, title, description, link)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [req.user.id, title, description || null, link || null]
    );
    return res.status(201).json(result.rows[0]);
  } catch (err) {
    return next(err);
  }
});

router.put('/:id', requireAuth, requireRole('student'), async (req, res, next) => {
  try {
    const { title, description, link } = req.body || {};
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }
    // The student_id check stops a student editing someone else's item.
    const result = await db.query(
      `UPDATE portfolio_items SET title = $1, description = $2, link = $3
       WHERE id = $4 AND student_id = $5 RETURNING *`,
      [title, description || null, link || null, req.params.id, req.user.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    return res.json(result.rows[0]);
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
module.exports.listItems = listItems;

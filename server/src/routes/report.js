// EDU-SRC-004 PDF report route (v1.0 - new in CR-002)
// FR-05: a lecturer can export a student's assessment report as PDF.
// NFR-03: lecturer-only; the PDF holds only that one student's marks.
const express = require('express');
const PDFDocument = require('pdfkit');
const db = require('../db');
const { requireAuth, requireRole } = require('../middleware/requireAuth');

// Loads the student and their marks. Returns null if the student does not exist.
async function loadReport(studentId, database = db) {
  const student = await database.query(
    "SELECT id, name, email FROM users WHERE id = $1 AND role = 'student'",
    [studentId]
  );
  if (student.rows.length === 0) return null;

  const marks = await database.query(
    `SELECT a.title, a.due_date, m.score, m.feedback
     FROM marks m JOIN assessments a ON a.id = m.assessment_id
     WHERE m.student_id = $1 ORDER BY a.due_date`,
    [studentId]
  );
  return { student: student.rows[0], marks: marks.rows };
}

// Writes the report into a PDF stream (kept separate so it can be tested).
function writeReport(doc, { student, marks }, generatedBy) {
  doc.fontSize(18).text('EduTrack - Assessment Report', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Student: ${student.name} (${student.email})`);
  doc.text(`Generated: ${new Date().toISOString().slice(0, 10)} by lecturer #${generatedBy}`);
  doc.moveDown();

  if (marks.length === 0) {
    doc.text('No marks recorded yet.');
    return;
  }

  let total = 0;
  marks.forEach((m, i) => {
    total += Number(m.score);
    doc.fontSize(12).text(`${i + 1}. ${m.title}${m.due_date ? ` (due ${m.due_date})` : ''}`);
    doc.fontSize(11).text(`   Score: ${m.score} / 100`);
    if (m.feedback) doc.text(`   Feedback: ${m.feedback}`);
    doc.moveDown(0.5);
  });
  doc.moveDown();
  doc.fontSize(12).text(`Average: ${(total / marks.length).toFixed(2)} / 100`);
}

const router = express.Router();

router.get('/:studentId.pdf', requireAuth, requireRole('lecturer'), async (req, res, next) => {
  try {
    const studentId = Number(req.params.studentId);
    if (!studentId) {
      return res.status(400).json({ error: 'Invalid student id' });
    }
    const report = await loadReport(studentId);
    if (!report) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="report-student-${studentId}.pdf"`);
    const doc = new PDFDocument({ margin: 50 });
    doc.pipe(res);
    writeReport(doc, report, req.user.id);
    doc.end();
    return undefined;
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
module.exports.loadReport = loadReport;
module.exports.writeReport = writeReport;

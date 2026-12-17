// EduTrack - lecturer page (part of EDU-SRC v1.0)
// FR-03: a lecturer can create an assessment and record marks for each student.
// FR-05 (CR-002): a lecturer can export a student's report as PDF.
import { useEffect, useState } from 'react';
import { api, downloadPdf } from '../api.js';

export default function Lecturer({ token }) {
  const [assessments, setAssessments] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [mark, setMark] = useState({ assessmentId: '', studentId: '', score: '', feedback: '' });
  const [message, setMessage] = useState('');
  const [reportStudentId, setReportStudentId] = useState('');

  async function load() {
    try {
      setAssessments(await api('/assessments', { token }));
    } catch (err) {
      setMessage(err.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function createAssessment(event) {
    event.preventDefault();
    try {
      await api('/assessments', {
        token,
        method: 'POST',
        body: { title: newTitle, due_date: dueDate || null },
      });
      setNewTitle('');
      setDueDate('');
      setMessage('Assessment created');
      load();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function recordMark(event) {
    event.preventDefault();
    try {
      await api(`/assessments/${mark.assessmentId}/marks`, {
        token,
        method: 'POST',
        body: { student_id: Number(mark.studentId), score: Number(mark.score), feedback: mark.feedback },
      });
      setMessage('Mark saved');
      setMark({ ...mark, studentId: '', score: '', feedback: '' });
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function exportPdf(event) {
    event.preventDefault();
    try {
      await downloadPdf(
        `/report/${reportStudentId}.pdf`,
        token,
        `report-student-${reportStudentId}.pdf`
      );
      setMessage('Report downloaded');
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <section>
      <h2>Assessments</h2>
      <ul>
        {assessments.map((a) => (
          <li key={a.id}>
            #{a.id} {a.title} {a.due_date && `(due ${a.due_date})`}
          </li>
        ))}
      </ul>

      <form onSubmit={createAssessment}>
        <h3>Create assessment</h3>
        <input placeholder="Title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} required />{' '}
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />{' '}
        <button type="submit">Create</button>
      </form>

      <form onSubmit={recordMark}>
        <h3>Record a mark</h3>
        <select
          value={mark.assessmentId}
          onChange={(e) => setMark({ ...mark, assessmentId: e.target.value })}
          required
        >
          <option value="">Assessment…</option>
          {assessments.map((a) => (
            <option key={a.id} value={a.id}>
              {a.title}
            </option>
          ))}
        </select>{' '}
        <input
          placeholder="Student ID"
          value={mark.studentId}
          onChange={(e) => setMark({ ...mark, studentId: e.target.value })}
          required
        />{' '}
        <input
          placeholder="Score (0-100)"
          value={mark.score}
          onChange={(e) => setMark({ ...mark, score: e.target.value })}
          required
        />{' '}
        <input
          placeholder="Feedback"
          value={mark.feedback}
          onChange={(e) => setMark({ ...mark, feedback: e.target.value })}
        />{' '}
        <button type="submit">Save mark</button>
      </form>
      <form onSubmit={exportPdf}>
        <h3>Export student report (PDF)</h3>
        <input
          placeholder="Student ID"
          value={reportStudentId}
          onChange={(e) => setReportStudentId(e.target.value)}
          required
        />{' '}
        <button type="submit">Download PDF</button>
      </form>
      {message && <p>{message}</p>}
    </section>
  );
}

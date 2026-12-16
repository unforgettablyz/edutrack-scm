// EduTrack - student marks page (part of EDU-SRC v1.0)
// FR-04: a student can view their own marks and feedback.
import { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function Marks({ token }) {
  const [marks, setMarks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/assessments/marks', { token })
      .then(setMarks)
      .catch((err) => setError(err.message));
  }, [token]);

  return (
    <section>
      <h2>My marks</h2>
      {marks.length === 0 && !error && <p>No marks yet.</p>}
      <table cellPadding="6">
        <tbody>
          {marks.map((m) => (
            <tr key={m.id}>
              <td>{m.title}</td>
              <td>
                <strong>{m.score}</strong>
              </td>
              <td>{m.feedback}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
    </section>
  );
}

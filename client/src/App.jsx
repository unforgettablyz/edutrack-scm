// EduTrack - React app shell (v1.0)
// Shows the login page, then the student or lecturer pages by role.
import { useState } from 'react';
import Login from './pages/Login.jsx';
import Portfolio from './pages/Portfolio.jsx';
import Marks from './pages/Marks.jsx';
import Lecturer from './pages/Lecturer.jsx';

export default function App() {
  const [session, setSession] = useState(null);
  const [page, setPage] = useState('portfolio');

  if (!session) {
    return (
      <main style={{ fontFamily: 'sans-serif', padding: '2rem', maxWidth: 520 }}>
        <h1>EduTrack</h1>
        <p>Student portfolio and assessment tracker.</p>
        <Login onLogin={setSession} />
      </main>
    );
  }

  const { token, user } = session;

  return (
    <main style={{ fontFamily: 'sans-serif', padding: '2rem', maxWidth: 900 }}>
      <header>
        <h1>EduTrack</h1>
        <p>
          Logged in as <strong>{user.name}</strong> ({user.role}){' '}
          <button type="button" onClick={() => setSession(null)}>
            Log out
          </button>
        </p>
        {user.role === 'student' && (
          <nav>
            <button type="button" onClick={() => setPage('portfolio')}>
              Portfolio
            </button>{' '}
            <button type="button" onClick={() => setPage('marks')}>
              My marks
            </button>
          </nav>
        )}
      </header>

      {user.role === 'lecturer' && <Lecturer token={token} />}
      {user.role === 'student' && page === 'portfolio' && <Portfolio token={token} />}
      {user.role === 'student' && page === 'marks' && <Marks token={token} />}
    </main>
  );
}

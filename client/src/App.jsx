// EduTrack - React app shell (placeholder v1.0)
import { useEffect, useState } from 'react';
import Login from './pages/Login.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function App() {
  const [apiStatus, setApiStatus] = useState('checking...');

  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then((res) => res.json())
      .then((data) => setApiStatus(data.status))
      .catch(() => setApiStatus('offline'));
  }, []);

  return (
    <main style={{ fontFamily: 'sans-serif', padding: '2rem', maxWidth: 480 }}>
      <h1>EduTrack</h1>
      <p>Student portfolio and assessment tracker (placeholder v1.0).</p>
      <p>
        API status: <strong>{apiStatus}</strong>
      </p>
      <Login apiUrl={API_URL} />
    </main>
  );
}

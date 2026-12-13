// EDU-SRC-005 React login page (placeholder v1.0)
// Sends email and password to /api/auth/login. Real login is added in v1.0.0.
import { useState } from 'react';

export default function Login({ apiUrl }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const res = await fetch(`${apiUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      setMessage(data.error || 'Logged in');
    } catch {
      setMessage('Cannot reach the API');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Log in</h2>
      <p>
        <label>
          Email
          <br />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
      </p>
      <p>
        <label>
          Password
          <br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
      </p>
      <button type="submit">Log in</button>
      {message && <p>{message}</p>}
    </form>
  );
}

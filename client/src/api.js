// EduTrack - small helper for calling the API (part of EDU-SRC v1.0)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export { API_URL };

export async function api(path, { token, method = 'GET', body } = {}) {
  const res = await fetch(`${API_URL}/api${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

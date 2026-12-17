// EduTrack - student portfolio page (part of EDU-SRC v1.0)
// FR-02: a student can add, edit and view portfolio items.
import { useEffect, useState } from 'react';
import { api } from '../api.js';

const empty = { title: '', description: '', link: '' };

export default function Portfolio({ token }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  async function load() {
    try {
      setItems(await api('/portfolio', { token }));
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function save(event) {
    event.preventDefault();
    setError('');
    try {
      if (editingId) {
        await api(`/portfolio/${editingId}`, { token, method: 'PUT', body: form });
      } else {
        await api('/portfolio', { token, method: 'POST', body: form });
      }
      setForm(empty);
      setEditingId(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(item) {
    setEditingId(item.id);
    setForm({ title: item.title, description: item.description || '', link: item.link || '' });
  }

  return (
    <section>
      <h2>My portfolio</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <strong>{item.title}</strong>
            {item.description && ` - ${item.description}`}
            {item.link && (
              <>
                {' '}
                (<a href={item.link}>link</a>)
              </>
            )}{' '}
            <button type="button" onClick={() => startEdit(item)}>
              Edit
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={save}>
        <h3>{editingId ? 'Edit item' : 'Add item'}</h3>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />{' '}
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />{' '}
        <input
          placeholder="File link"
          value={form.link}
          onChange={(e) => setForm({ ...form, link: e.target.value })}
        />{' '}
        <button type="submit">{editingId ? 'Save' : 'Add'}</button>
      </form>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
    </section>
  );
}

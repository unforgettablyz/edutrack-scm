// EDU-TST-002 Automated Jest tests - CR-001 regression test (TC-01b)
// FR-01: a user whose valid password has upper-case letters must be able to log in.
// NFR-02: the check still goes through bcrypt; no plaintext passwords are stored.
const bcrypt = require('bcryptjs');
const { authenticate } = require('../src/routes/auth');

function fakeDb(user) {
  return { query: async () => ({ rows: user ? [user] : [] }) };
}

describe('authenticate() - CR-001', () => {
  let user;

  beforeAll(async () => {
    user = {
      id: 3,
      name: 'Siti',
      email: 'siti@edutrack.test',
      role: 'student',
      password_hash: await bcrypt.hash('Student@2026', 10),
    };
  });

  test('TC-01b: accepts a valid mixed-case password', async () => {
    const result = await authenticate('siti@edutrack.test', 'Student@2026', fakeDb(user));
    expect(result).not.toBeNull();
    expect(result.email).toBe('siti@edutrack.test');
  });

  test('rejects the same password typed in a different case', async () => {
    const result = await authenticate('siti@edutrack.test', 'student@2026', fakeDb(user));
    expect(result).toBeNull();
  });

  test('rejects an unknown email', async () => {
    const result = await authenticate('nobody@edutrack.test', 'Student@2026', fakeDb(null));
    expect(result).toBeNull();
  });
});

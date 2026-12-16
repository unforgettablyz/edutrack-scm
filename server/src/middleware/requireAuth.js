// EduTrack - login check for protected routes (part of EDU-SRC-001 v1.0)
const jwt = require('jsonwebtoken');

function secret() {
  return process.env.JWT_SECRET || 'dev-only-secret';
}

// Reads "Authorization: Bearer <token>" and puts { id, role } in req.user.
function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Login required' });
  }

  try {
    req.user = jwt.verify(token, secret());
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// Use after requireAuth, e.g. requireRole('lecturer').
function requireRole(role) {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({ error: `Only a ${role} can do this` });
    }
    return next();
  };
}

module.exports = { requireAuth, requireRole, secret };

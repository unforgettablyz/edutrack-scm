-- EDU-DB-002 Seed data script (v1.0)
-- Demo data for EduTrack. Run after schema.sql:
--   psql -U postgres -d edutrack -f db/seed.sql
--
-- Demo logins (passwords are stored only as bcrypt hashes, NFR-02):
--   lecturer@edutrack.test  / lecturer123
--   ali@edutrack.test       / student123
--   siti@edutrack.test      / Student@2026

INSERT INTO users (name, email, password_hash, role) VALUES
  ('Dr. Lecturer', 'lecturer@edutrack.test', '$2a$10$.9BBSayqObaGePTmF/.PQuqehM9FJxFq68f.Z0szBZN2G.c2pTXDm', 'lecturer'),
  ('Ali Ahmad',    'ali@edutrack.test',      '$2a$10$RbS2lmT7g6ibVsv/Lp/x7uQLmeu8tbFhRVqctoZGKRXG.cTTeMSyC', 'student'),
  ('Siti Aminah',  'siti@edutrack.test',     '$2a$10$PDbjwB2GF95BFHLPKDpMIu0siMqYBRp31IoTGo0HmUBWXlcAmOama', 'student');

INSERT INTO portfolio_items (student_id, title, description, link) VALUES
  (2, 'Library Booking App', 'Group mobile app project for booking library rooms.', 'https://github.com/example/library-booking'),
  (2, 'Database Design Report', 'ERD and normalisation for a clinic system.', NULL),
  (3, 'Portfolio Website', 'Personal site built with React.', 'https://example.com/siti');

INSERT INTO assessments (title, lecturer_id, due_date) VALUES
  ('Assignment 1: SCM Plan', 1, '2026-12-11'),
  ('Quiz 1: Version Control', 1, '2026-12-04');

INSERT INTO marks (assessment_id, student_id, score, feedback) VALUES
  (1, 2, 78.50, 'Good baseline plan. Add more detail on change control.'),
  (2, 2, 90.00, 'Excellent understanding of branching.'),
  (2, 3, 85.00, 'Well done.');

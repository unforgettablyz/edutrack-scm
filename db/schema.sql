-- EDU-DB-001 Database schema (v1.0)
-- EduTrack - PostgreSQL. Matches docs/design/ERD.png (EDU-DES-002 v1.0).
-- Run: psql -U postgres -d edutrack -f db/schema.sql

DROP TABLE IF EXISTS marks;
DROP TABLE IF EXISTS assessments;
DROP TABLE IF EXISTS portfolio_items;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role          VARCHAR(10)  NOT NULL CHECK (role IN ('student', 'lecturer')),
  created_at    TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE portfolio_items (
  id          SERIAL PRIMARY KEY,
  student_id  INT          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title       VARCHAR(150) NOT NULL,
  description TEXT,
  link        VARCHAR(255),
  created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE assessments (
  id          SERIAL PRIMARY KEY,
  title       VARCHAR(150) NOT NULL,
  lecturer_id INT          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  due_date    DATE,
  created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE marks (
  id            SERIAL PRIMARY KEY,
  assessment_id INT          NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
  student_id    INT          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  score         NUMERIC(5,2) NOT NULL CHECK (score >= 0 AND score <= 100),
  feedback      TEXT,
  UNIQUE (assessment_id, student_id)
);

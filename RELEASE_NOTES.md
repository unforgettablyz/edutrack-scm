# EduTrack Release Notes

Owner: Lead Developer (Danish). Every release lists its Configuration Items (CIs) and the
Change Requests (CRs) it includes. Version numbers follow SemVer.

---

## v1.0.0 - Product Baseline (v1.0.0-prod)

First working release of EduTrack: Student Portfolio & Assessment Management System
(React, Express, PostgreSQL).

### Features

| Requirement | What works in v1.0.0 |
|---|---|
| FR-01 Login | Students and lecturers log in with email and password; a 2-hour login token is issued. |
| FR-02 Portfolio | A student can add, edit and view their own portfolio items (title, description, file link). |
| FR-03 Assessment | A lecturer can create assessments and record or update a mark (0-100) and feedback per student. |
| FR-04 Marks | A student can view their own marks and feedback. |
| NFR-02 Hashing | Passwords are stored and checked only as bcrypt hashes. |
| NFR-03 Privacy | Students only see their own items and marks; lecturers can view any student's. |

### Configuration Items in this release

| CI ID | Item | Version |
|---|---|---|
| EDU-SRC-001 | server/src/routes/auth.js | 1.0 |
| EDU-SRC-002 | server/src/routes/portfolio.js | 1.0 |
| EDU-SRC-003 | server/src/routes/assessment.js | 1.0 |
| EDU-SRC-005 | client/src/pages/Login.jsx | 1.0 |
| EDU-DB-001 | db/schema.sql | 1.0 |
| EDU-DB-002 | db/seed.sql | 1.0 |
| EDU-CFG-001 | .env.example | 1.0 |
| EDU-CFG-003 | server/package.json | 1.0 |
| EDU-CFG-004 | client/package.json | 1.0 |

### How to run

1. Create a PostgreSQL database `edutrack`, then run `db/schema.sql` and `db/seed.sql`.
2. Copy `.env.example` to `.env` and set `DB_PASSWORD` and `JWT_SECRET`.
3. `cd server && npm ci && npm start` (API on port 5000).
4. `cd client && npm ci && npm run dev` (app on port 5173).

### Not included

- FR-05 PDF report export - planned for a later release (see CR-002).

### Testing

QA (Amar) tested `develop` at commit `a6d959c` on 2026-12-17: **5 of 5 test cases passed**
(TC-01 to TC-05, covering FR-01, FR-02, FR-03, NFR-02 and NFR-03). The automated Jest test
for `/api/health` also passes in CI.

Full results: `docs/qa/Test_Results_v1.0.0.md` (EDU-TST-001 v1.0).

# EduTrack Release Notes

Owner: Lead Developer (Danish). Every release lists its Configuration Items (CIs) and the
Change Requests (CRs) it includes. Version numbers follow SemVer.

---

## v1.1.0 - 18 Dec 2026

Second release. Contains only Change Requests approved under docs/scm/Change_Control_Policy.md.

### Approved changes

| CR | Issue | Type | Change | CIs changed |
|---|---|---|---|---|
| CR-001 | #24 | Fixed | Valid mixed-case passwords were rejected at login (FR-01). The password is no longer lower-cased before the bcrypt check. Regression test TC-01b added. | EDU-SRC-001 1.0 -> 1.1, EDU-TST-002 1.0 -> 1.1 |
| CR-003 | #25 | Improved | Indexes on users.email, portfolio_items(student_id) and marks(student_id); the login lookup uses the email index and selects only the columns it needs (NFR-01). | EDU-DB-001 1.0 -> 1.1, EDU-SRC-001 1.1 -> 1.2 |
| CR-002 | #22 | Added | Lecturers can export a student's assessment report as PDF (new FR-05). Lecturer-only; the PDF holds only that student's marks (NFR-03). | EDU-SRC-004 1.0 (new), EDU-CFG-003 1.0 -> 1.1, EDU-REQ-001 1.0 -> 1.1, EDU-DES-004 1.0 -> 1.1 |

### Not included

- CR-004 (#23) - Deferred to v2.0 by the CCB.

### Merge conflict note

CR-001 and CR-003 were approved at the same time (PM fast-track, 17 Dec 2026) and both changed `authenticate()` in
`server/src/routes/auth.js`. The conflict was resolved on `perf/CR-003-db-index`, keeping
CR-001's fix (no lower-casing) and CR-003's leaner query and public-user return
(EDU-SRC-001 v1.2).

### Upgrade steps from v1.0.0

1. Run `db/schema.sql` again on a test database, or run only the three new `CREATE INDEX` lines on an existing one.
2. `cd server && npm ci` (adds `pdfkit`).

### Testing

QA (Amar) ran the regression suite on develop after each CR on 18 Dec 2026: 4 of 4 tests
passed for CR-001, CR-002 and CR-003 (GitHub Actions run #44). See `docs/qa/Regression_Log.md`.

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

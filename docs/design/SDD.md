# Software Design Description (SDD)
## EduTrack: Student Portfolio & Assessment Management System

| Field | Value |
|---|---|
| CI ID | EDU-DES-004 |
| Version | 1.1 |
| Baseline | v1.0.0-des (v1.0); updated by CR-002 for release v1.1.0 |
| Course | DEQ3093 Software Configuration Management, Group Assignment 1 |
| File | docs/design/SDD.md |
| Related CIs | EDU-REQ-001 (SRS), EDU-DES-001 (Architecture diagram), EDU-DES-002 (ERD) |
| Prepared by | System/Security Architect |
| Date | 9 December 2026 |

### Revision history

| Version | Date | Change |
|---|---|---|
| 1.0 | 09/12/2026 | First issue for Design Baseline v1.0.0-des |
| 1.1 | 17/12/2026 | Report module (FR-05) designed by CR-002 (approved by CCB) for v1.1.0 |

> After v1.0.0-des, this document changes only through an approved Change Request, following docs/scm/Change_Control_Policy.md (EDU-DOC-002).

---

## 1. Purpose

This document describes how EduTrack is designed to meet the requirements in the SRS (EDU-REQ-001). Each module names the requirement IDs it satisfies, so the traceability matrix can link Requirement to Design to Code to Test to CR. A simplified prototype is used to demonstrate the SCM process.

---

## 2. Architecture Overview

![EduTrack System Architecture](architecture.png)

*Figure 1: EduTrack System Architecture (EDU-DES-001, docs/design/architecture.png)*

EduTrack has three tiers:

| Tier | Technology | Contents |
|---|---|---|
| Client | React (Vite) | pages/Login.jsx; pages/Portfolio.jsx (planned for v1.0.0) |
| Server | Express REST API | Modules: auth, portfolio, assessment, report (added by CR-002) |
| Data | PostgreSQL | db/schema.sql, db/seed.sql |

The CI pipeline runs on GitHub Actions (.github/workflows/ci.yml) and checks the code on Pull Requests. The server also has a health check route, `GET /api/health`, which the Jest test and the CI pipeline use.

The Express app (server/src/app.js) mounts the routers at `/api/auth`, `/api/portfolio` and `/api/assessments`.

---

## 3. Module Design

### 3.1 routes/auth.js (Auth module)
- Route: `POST /api/auth/login`
- Satisfies: FR-01, NFR-02
- Lets a registered user (student, lecturer) log in with email and password. Passwords are stored hashed with bcrypt.

### 3.2 routes/portfolio.js (Portfolio module, EDU-SRC-002)
- Route: `GET /api/portfolio`
- Satisfies: FR-02
- Lets a student add, edit and view portfolio items (title, description, file link).

### 3.3 routes/assessment.js (Assessment module, EDU-SRC-003)
- Route: `GET /api/assessments`
- Satisfies: FR-03, FR-04, NFR-03
- Lets a lecturer create an assessment and record marks for each student, and lets a student view their own marks and feedback. Only the owner and lecturers can see a student's marks.

### 3.4 routes/report.js (Report module, EDU-SRC-004, added by CR-002)
- Route: `GET /api/report/:studentId.pdf`
- Satisfies: FR-05, NFR-03
- Lets a lecturer export one student's assessment report as a PDF file: student name and email, each assessment with score and feedback, and the average score. Uses the pdfkit library (EDU-CFG-003).
- Access: lecturers only (login required, then a lecturer role check). The PDF contains only the requested student's marks; no password data is included.
- Client: a "Download PDF" button on the lecturer page.

---

## 4. Data Design

The data model is defined in the ERD (EDU-DES-002, docs/design/ERD.png). The database is PostgreSQL, created by db/schema.sql and filled with sample data by db/seed.sql.

| Table | Purpose | Requirement |
|---|---|---|
| users | Students and lecturers, with unique email, password_hash and role (student / lecturer) | FR-01, NFR-02, NFR-03 |
| portfolio_items | A student's portfolio items: title, description, link | FR-02 |
| assessments | Assessments created by a lecturer | FR-03 |
| marks | Score (0–100) and feedback per student per assessment; one mark per student per assessment | FR-03, FR-04 |

Relationships (all one-to-many): a student owns portfolio items; a lecturer creates assessments; an assessment has marks; a student receives marks.

---

## 5. Security Design

| ID | Security point | Requirement | Module |
|---|---|---|---|
| S1 | Passwords stored hashed (bcrypt), never in plain text | NFR-02 | auth |
| S2 | Session cookie after login | FR-01 | auth |
| S3 | Role check: only the owner and lecturers can see a student's marks; only lecturers can export PDF reports | NFR-03 | assessment, report |
| S4 | Real .env is never committed; only .env.example with fake values is a CI | – | Repository |

---

## 6. Performance Design

| Requirement | Design target |
|---|---|
| NFR-01 | Portfolio and marks pages respond in under 2 seconds with 500 students. |

---

## 7. Traceability (Requirement → Design)

| Req ID | Design element |
|---|---|
| FR-01 | 3.1 routes/auth.js, S2, users table |
| FR-02 | 3.2 routes/portfolio.js, portfolio_items table |
| FR-03 | 3.3 routes/assessment.js, assessments and marks tables |
| FR-04 | 3.3 routes/assessment.js, marks table |
| FR-05 | 3.4 routes/report.js (CR-002) |
| NFR-01 | Section 6 |
| NFR-02 | 3.1 routes/auth.js, S1 |
| NFR-03 | 3.3 routes/assessment.js, 3.4 routes/report.js, S3 |

# Software Requirements Specification (SRS)
## EduTrack: Student Portfolio & Assessment Management System

| Field | Value |
|---|---|
| CI ID | EDU-REQ-001 |
| Version | 1.1 |
| Baseline | v1.0.0-req (v1.0); updated by CR-002 for release v1.1.0 |
| Course | DEQ3093 Software Configuration Management, Group Assignment 1 |
| File | docs/requirements/SRS.md |
| Prepared by | Project Manager |
| Date | 9 December 2026 |

### Revision history

| Version | Date | Change |
|---|---|---|
| 1.0 | 09/12/2026 | First issue for Requirement Baseline v1.0.0-req |
| 1.1 | 17/12/2026 | FR-05 added to scope by CR-002 (approved by CCB) for v1.1.0 |

> After v1.0.0-req, this document changes only through an approved Change Request, following docs/scm/Change_Control_Policy.md (EDU-DOC-002).

---

## 1. Introduction

### 1.1 Purpose
This document lists the functional, non-functional and user requirements for EduTrack. Every requirement has an ID so that the traceability matrix can link each one from Requirement to Design to Code to Test to CR.

### 1.2 Scope
EduTrack is a Student Portfolio & Assessment Management System. It uses React, Express and PostgreSQL. A simplified prototype is used to demonstrate the SCM process.

### 1.3 Users
- Student
- Lecturer

---

## 2. Functional Requirements

| ID | Requirement | Type |
|---|---|---|
| FR-01 | A registered user (student, lecturer) can log in with email and password. | Functional |
| FR-02 | A student can add, edit and view portfolio items (title, description, file link). | Functional |
| FR-03 | A lecturer can create an assessment and record marks for each student. | Functional |
| FR-04 | A student can view their own marks and feedback. | Functional |
| FR-05 | A lecturer can export a student's assessment report as PDF. Added by CR-002 for v1.1.0. | Functional |

---

## 3. Non-Functional Requirements

| ID | Requirement | Type |
|---|---|---|
| NFR-01 | Portfolio and marks pages respond in under 2 seconds with 500 students. | Performance |
| NFR-02 | Passwords are stored hashed (bcrypt), never in plain text. | Security |
| NFR-03 | Only the owner and lecturers can see a student's marks. | Security |

---

## 4. User Requirements

| ID | Requirement | Type |
|---|---|---|
| UR-01 | As a student, I want one place to keep evidence of my work for my portfolio. | User |
| UR-02 | As a lecturer, I want to grade quickly and give written feedback. | User |

---

## 5. Traceability

To be completed in later baselines and in the CSA Report v1.1.0.

| Req ID | Design | Code | Test | CR |
|---|---|---|---|---|
| FR-01 | | | | |
| FR-02 | | | | |
| FR-03 | | | | |
| FR-04 | | | | |
| FR-05 | | | | CR-002 |
| NFR-01 | | | | |
| NFR-02 | | | | |
| NFR-03 | | | | |
| UR-01 | | | | |
| UR-02 | | | | |

---

## 6. References

- IEEE. (2012). *IEEE standard for configuration management in systems and software engineering* (IEEE Std 828-2012).

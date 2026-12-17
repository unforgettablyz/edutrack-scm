# EduTrack QA Test Results — Baseline v1.0.0

- **Date:** 2026-12-17
- **Branch Tested:** `develop`
- **Commit Hash:** `a6d959c`
- **Tester:** Amar (QA Lead)

## Summary

| TC ID | Requirement | Status | Notes |
|---|---|---|---|
| TC-01 | FR-01 | PASS | Lowercase password login (`ali@edu.my`) succeeded |
| TC-02 | NFR-02 | PASS | Wrong password rejected with HTTP 401 |
| TC-03 | FR-02 | PASS | Student portfolio item added and listed |
| TC-04 | NFR-03 | PASS | Cross-student portfolio isolation verified |
| TC-05 | FR-03 | PASS | Lecturer mark recording verified |

## Note on Coverage
`TC-01b` (mixed-case password login) is **not** included in v1.0.0 test coverage. Automated checks passed on `develop` prior to the `v1.0.0-prod` baseline freeze.

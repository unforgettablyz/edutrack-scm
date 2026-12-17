# EduTrack Test Case Specification (`EDU-TST-001` v1.0)

| TC ID | Requirement | Steps / Input | Expected Result | Added By |
|---|---|---|---|---|
| TC-01 | FR-01 | `authenticate('ali@edu.my', 'abc12345')` | `true` | v1.0.0 |
| TC-02 | NFR-02 | `POST /api/auth/login` with a wrong password | HTTP 401 | v1.0.0 |
| TC-03 | FR-02 | `addItem('ali', 'Essay')` then `listItems('ali')` | List contains `Essay` | v1.0.0 |
| TC-04 | NFR-03 | `listItems('siti')` after Ali adds an item | Empty list (cannot see Ali's) | v1.0.0 |
| TC-05 | FR-03 | `recordMark('ali', 'Quiz 1', 85)` then `getMarks('ali')` | Contains `85` | v1.0.0 |

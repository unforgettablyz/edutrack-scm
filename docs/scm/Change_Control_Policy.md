# EduTrack Change Control Policy

| Field | Value |
|---|---|
| CI ID | EDU-DOC-002 |
| Version | 1.0 |
| Course | DEQ3093 Software Configuration Management, Group Assignment 1 |
| File | docs/scm/Change_Control_Policy.md |
| Prepared by | Project Manager |

### Revision history

| Version | Date | Change |
|---|---|---|
| 1.0 | 16/12/2026 | First issue |

---

## 1. Purpose

This policy sets out how changes to baselined Configuration Items (CIs) are requested, analysed, approved and tracked. Every change after a baseline goes through a Change Request (CR).

---

## 2. Change Control Board (CCB)

| Member | Role |
|---|---|
| Project Manager + System/Security Architect | CCB chair |
| Configuration Manager | Member |
| Lead Developer | Member |
| QA Lead | Member |

- Quorum: 3 of 4 members.
- Decision by simple majority. The chair breaks ties.

---

## 3. Approval Tiers

### Tier 1: PM fast-track approval (decision within 4 hours)
Used when **all** of these are true:
- effort ≤ 8 person-hours, and touches ≤ 3 CIs
- no new requirement and no change to the requirement baseline
- risk rated Low or Medium by the Architect

**Or** it is an emergency fix for a Critical defect. The CCB is informed afterwards.

### Tier 2: CCB review and vote
Used when **any** of these is true:
- new requirement or scope change (changes v1.0.0-req)
- effort > 8 person-hours, or cost > RM 500
- risk rated High (technical or security)

Each CCB member posts their own vote as a comment on the CR Issue from their own GitHub account. The chair then posts the result.

---

## 4. Change Request Process

1. **Submitted:** The CR is opened as a GitHub Issue using the change request template, with CR ID, requester, submission date, affected CIs, description, justification and priority.
2. **Evaluated:** Impact analysis covers four dimensions: Cost, Time (Schedule), Risk (Technical/Security) and Functionality. It is posted as a comment on the CR Issue and saved as `docs/scm/impact/CR-00X.md`.
3. **Decided:** Approved, Rejected or Deferred, by the PM (Tier 1) or the CCB (Tier 2).
4. **Implemented:** Work is done on a `hotfix/` or `feature/` branch and merged into `develop` through a reviewed Pull Request.
5. **Verified:** QA runs the tests on `develop`.
6. **Closed:** The CR Issue is closed.

Each CR is tracked through these six statuses on the GitHub Projects board **EduTrack CSA Board**.

---

## 5. Recording Decisions

Decisions are recorded as an Issue comment plus labels.

**Labels**

| Group | Labels |
|---|---|
| Type | `change-request` |
| Priority | `priority:critical`, `priority:high`, `priority:medium`, `priority:low` |
| Approval tier | `tier:pm`, `tier:ccb` |
| Decision | `decision:approved`, `decision:rejected`, `decision:deferred` |

**Decision record format**

```
DECISION RECORD - CR-00X
Approval tier : PM fast-track / CCB vote
Decision      : APPROVED / REJECTED / DEFERRED by <PM or CCB> on <date, time>
Conditions    : <conditions, if any>
Target version: <version>
CCB informed  : <yes / not applicable>
```

---

## 6. Rules

- Rejected and deferred CRs are kept in the log and never deleted.
- Pull Request descriptions use "Refs #<issue>", not "Closes #<issue>", so the CR is not auto-closed before it is Verified.
- Every commit message names the CI or CR it touches.
- Nobody pushes directly to `main`. Changes reach `main` only through a reviewed release Pull Request from `develop`, approved by the PM.

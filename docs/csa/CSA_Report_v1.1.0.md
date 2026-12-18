# Configuration Status Accounting Report: EduTrack v1.1.0

Disediakan oleh: Aiman (Configuration Manager)
Tarikh: 2026-12-18
Repo: https://github.com/unforgettablyz/edutrack-scm

## 1. Skop dan baseline

| Tag | Jenis | Tarikh tag | Commit | Kandungan |
|---|---|---|---|---|
| v1.0.0-req | Requirement | 2026-12-15 00:53 | c5ea9fd | SRS v1.0 (EDU-REQ-001) |
| v1.0.0-des | Design | 2026-12-16 23:45 | 590ea7c | EDU-DES-001 hingga 004 v1.0 (architecture, ERD, use case, SDD) |
| v1.0.0-prod | Product | 2026-12-17 20:26 | 886f723 | Kod, skrip DB, konfigurasi, test cases, test results dan release notes v1.0.0 |
| v1.1.0 | Release | 2026-12-18 15:32 | d2fd779 | CR-001, CR-002, CR-003 (CR-004 ditangguhkan ke v2.0) |

Nota: tag v1.1.0 dibuat oleh Danish pada commit merge PR #36 (15:17), jadi ada jurang 15 minit antara commit dan tag. Tag v1.0.0-prod dibuat pada 2026-12-17 20:26, sebelum Issue CR pertama dibuka (CR-002 pada 20:44), jadi semua CR dibuka selepas produk dibekukan.

## 2. Status Configuration Item

| CI ID | Nama | Versi v1.0.0 | Versi v1.1.0 | Status | CR berkaitan |
|---|---|---|---|---|---|
| EDU-REQ-001 | SRS | 1.0 | 1.1 | Changed | CR-002 |
| EDU-DES-001 | Architecture diagram | 1.0 | 1.0 | Baselined | - |
| EDU-DES-002 | ERD | 1.0 | 1.0 | Baselined | - |
| EDU-DES-003 | Use case diagram | 1.0 | 1.0 | Baselined | - |
| EDU-DES-004 | SDD | 1.0 | 1.1 | Changed | CR-002 |
| EDU-SRC-001 | Auth route | 1.0 | 1.2 | Changed | CR-001, CR-003 |
| EDU-SRC-002 | Portfolio route | 1.0 | 1.0 | Baselined | - |
| EDU-SRC-003 | Assessment route | 1.0 | 1.0 | Baselined | - |
| EDU-SRC-004 | PDF report route | - | 1.0 | New | CR-002 |
| EDU-SRC-005 | Login page | 1.0 | 1.0 | Baselined | - |
| EDU-DB-001 | Database schema | 1.0 | 1.1 | Changed | CR-003 |
| EDU-DB-002 | Seed data | 1.0 | 1.0 | Baselined | - |
| EDU-CFG-001 | .env.example | 1.0 | 1.0 | Baselined | - |
| EDU-CFG-002 | CI workflow | 1.0 | 1.0 | Baselined | - |
| EDU-CFG-003 | server/package.json | 1.0 | 1.1 | Changed | CR-002 |
| EDU-CFG-004 | client/package.json | 1.0 | 1.0 | Baselined | - |
| EDU-TST-001 | Test cases | 1.0 | 1.0 | Baselined | - |
| EDU-TST-002 | Jest tests | 1.0 | 1.1 | Changed | CR-001 |
| EDU-DOC-002 | Change Control Policy | - | 1.0 | New | - |

## 3. Change log

Disalin daripada docs/csa/CR_Log.md (develop). Lajur Implemented merekodkan masa PR kod digabungkan ke develop.

| CR ID | Tajuk | Jenis | Priority | Tier | Keputusan | Submitted | Evaluated | Decided | Implemented | Verified | Closed | PR | Verified oleh |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| CR-001 | Login rejects valid passwords | Critical defect | Critical | PM | Approved | 2026-12-17 21:19, Amar | 2026-12-17 21:38, Cuna | 2026-12-17 21:44, Cuna (PM) | 2026-12-17 22:46 | belum direkod | belum direkod | #28 | belum direkod |
| CR-002 | PDF report export for lecturers | New requirement | Medium | CCB | Approved | 2026-12-17 20:44, Cuna (PM) | 2026-12-17 21:38, Cuna | 2026-12-17 21:56, CCB (direkod oleh Cuna) | 2026-12-17 23:29 | belum direkod | belum direkod | #27, #29, #31 | belum direkod |
| CR-003 | Slow portfolio and mark queries | Performance / environment | Medium | PM | Approved | 2026-12-17 21:20, Danish | 2026-12-17 21:38, Cuna | 2026-12-17 21:45, Cuna (PM) | 2026-12-17 23:10 | belum direkod | belum direkod | #30 | belum direkod |
| CR-004 | Native mobile app with offline sync | Enhancement | Low | CCB | Deferred | 2026-12-17 21:19, Aiman | 2026-12-17 21:38, Cuna | 2026-12-17 22:05, CCB (direkod oleh Cuna) | N/A (deferred) | N/A (deferred) | 2026-12-17 22:06, Cuna | - | - |

Nota:

- CR-002 melibatkan tiga PR: #27 (SRS v1.1), #29 (kod PDF export) dan #31 (SDD v1.1). Implemented ialah masa PR terakhir (#31) digabungkan.
- CR-001 dan CR-003 menyentuh fungsi `authenticate()` yang sama. Conflict diselesaikan pada commit d8ffea1 (2026-12-17 23:01), sebelum PR #30 digabungkan.
- CR-001 dan CR-003 diluluskan Project Manager melalui PM fast-track (rekod keputusan dalam Issue #24 dan #25). CR-002 dan CR-004 melalui undian CCB.
- Undian CCB CR-004 (Issue #23): Cuna Defer (22:00), Danish Defer (22:01), Aiman Defer (22:01), Amar Reject (22:02). Keputusan Deferred (3 Defer, 1 Reject), ditutup sebagai not planned pada 22:06 dan kekal dalam log.
- Regression_Log.md (Amar) dicommit pada 2026-12-18 01:56 dan digabungkan melalui PR #34 pada 02:08.

## 4. Statistik CR

- Jumlah CR: 4
- Approved / Rejected / Deferred: 3 / 0 / 1
- Tier PM / CCB: 2 (CR-001, CR-003) / 2 (CR-002, CR-004)
- Mengikut priority: Critical 1, Medium 2, Low 1
- Undian CCB CR-004: 3 Defer, 1 Reject (keputusan Deferred secara majoriti)
- Purata masa Submitted ke Closed: CR-004 sahaja setakat ini, 47 minit (2026-12-17 21:19 hingga 22:06). CR-001 hingga CR-003 belum ditutup.
- PR merged: 34 (setakat 2026-12-18 (-))
- Pipeline run lulus / gagal: 57 / 1 (daripada 58 run EduTrack CI, #1 hingga #58, setakat 2026-12-18 (-))

## 5. Traceability matrix

ID keperluan diambil daripada SRS.md v1.1 dan ID test daripada Test_Cases.md v1.0.

| Requirement | Design | Code | Test | CR | Status |
|---|---|---|---|---|---|
| FR-01 Login | SDD (-) | auth.js (EDU-SRC-001) | TC-01 (dan ujian regresi CR-001) | CR-001, CR-003 | Changed v1.1.0 |
| FR-02 Portfolio | SDD (-), ERD | portfolio.js (EDU-SRC-002) | TC-03 | - | Baselined v1.0.0 |
| FR-03 Assessment | SDD (-), ERD | assessment.js (EDU-SRC-003) | TC-05 | - | Baselined v1.0.0 |
| FR-04 Lihat markah | SDD (-) | (-) | Tiada TC pada v1.0.0 | - | Baselined v1.0.0 |
| FR-05 Eksport PDF | SDD (modul report, v1.1) | report.js (EDU-SRC-004) | (-) | CR-002 | New v1.1.0 |
| NFR-01 Prestasi | SDD (-) | schema.sql (EDU-DB-001) | (-) | CR-003 | Changed v1.1.0 |
| NFR-02 Kata laluan hashed | SDD (-) | auth.js | TC-02 | CR-001 | Baselined v1.0.0 |
| NFR-03 Akses data | SDD (-) | portfolio.js | TC-04 | - | Baselined v1.0.0 |
| UR-01 Portfolio pelajar | SDD (-) | portfolio.js | Tiada TC pada v1.0.0 | - | Baselined v1.0.0 |
| UR-02 Gred dan maklum balas | SDD (-) | assessment.js | Tiada TC pada v1.0.0 | - | Baselined v1.0.0 |

## 6. Pengesahan pipeline

| Run | Pencetus | Keputusan | Pautan |
|---|---|---|---|
| #1, PR #7 (2026-12-14 00:56) | Amar | Gagal: lint-and-test (skrip "lint" tiada dalam package.json) dan db-scripts (db/schema.sql tidak ditemui); client-build lulus | https://github.com/unforgettablyz/edutrack-scm/actions/runs/49137190913 |
| -, PR #7 selepas pembetulan | - | Lulus | - |
| -, merge PR #36 ke main (release v1.1.0) | - | Lulus | - |
| #56, PR #39 (sync register dan log ke main) | Danish | Lulus | - |
| #58, merge PR #40 ke develop (commit a7a83ae) | Aiman | Lulus | - |

Satu-satunya run gagal (#1) berlaku semasa penyediaan pipeline pada PR #7, sebelum baseline v1.0.0-req, dan menunjukkan pipeline menangkap konfigurasi yang tidak lengkap sebelum ia masuk ke develop. Selebihnya, 57 run lulus.

## 7. Item terbuka

- CR-004 (aplikasi mudah alih) ditangguhkan ke v2.0 oleh CCB (3 Defer, 1 Reject) dan kekal dalam log.
- Verified dan Closed untuk CR-001 hingga CR-003 belum direkod dalam log; dikemas kini selepas Amar mengesahkan setiap CR dalam Issue atau papan projek.
- FR-04, UR-01 dan UR-02 tiada test case dalam Test_Cases.md pada v1.0.0.
- Register dalam tag v1.1.0 tidak termasuk kemas kini EDU-SRC-001 (1.2), EDU-SRC-004 dan EDU-DOC-002, kerana PR #37 digabungkan ke develop selepas PR #36. Disegerakkan ke main melalui PR #(-). Tag tidak diubah.
- Rajah use case (EDU-DES-003 v1.0) perlu disemak: jika masih memaparkan "Export report as PDF", ia mendahului FR-05 yang ditambah oleh CR-002 dan perlu diselaraskan.

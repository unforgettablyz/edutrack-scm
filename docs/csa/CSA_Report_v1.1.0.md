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

(Salin daripada docs/csa/CR_Log.md selepas log lengkap)

## 4. Statistik CR

- Jumlah CR: 4
- Approved / Rejected / Deferred: 3 / 0 / 1
- Tier PM / CCB: 2 (CR-001, CR-003) / 2 (CR-002, CR-004)
- Mengikut priority: Critical 1, Medium 2, Low 1
- Purata masa Submitted ke Closed: (isi selepas CR ditutup)
- PR merged: (isi daripada tab Pull requests)
- Pipeline run lulus / gagal: (isi daripada tab Actions)

## 5. Traceability matrix

| Requirement | Design | Code | Test | CR | Status |
|---|---|---|---|---|---|

## 6. Pengesahan pipeline

| Run | Pencetus | Keputusan | Pautan |
|---|---|---|---|

## 7. Item terbuka

- CR-004 (aplikasi mudah alih) ditangguhkan ke v2.0 oleh CCB dan kekal dalam log.
- FR-04, UR-01 dan UR-02 tiada test case dalam Test_Cases.md pada v1.0.0.
- Register dalam tag v1.1.0 tidak termasuk kemas kini EDU-SRC-001 (1.2), EDU-SRC-004 dan EDU-DOC-002, kerana PR #37 merge ke develop selepas PR #36. Disegerakkan ke main melalui PR #(isi nombor). Tag tidak diubah.
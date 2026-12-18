# EduTrack Change Request Log (CSA)

Satu baris setiap CR. Kemas kini dan commit setiap kali kad CR bergerak. CR yang ditolak atau ditangguhkan TIDAK dipadam.

Format masa: YYYY-MM-DD HH:MM (Malaysia). Setiap sel status: tarikh/masa + siapa yang alihkan. Lajur Implemented merekodkan masa PR kod digabungkan ke develop.

| CR ID | Tajuk | Jenis | Priority | Tier | Keputusan | Submitted | Evaluated | Decided | Implemented | Verified | Closed | PR | Verified oleh |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| CR-001 | Login rejects valid passwords | Critical defect | Critical | PM | Approved | 2026-12-17 21:19, Amar | 2026-12-17 21:38, Cuna | 2026-12-17 HH:MM, Nama | 2026-12-17 22:46 | | | #28 | |
| CR-002 | PDF report export for lecturers | New requirement | Medium | CCB | Approved | 2026-12-17 20:44, Cuna (PM) | 2026-12-17 21:38, Cuna | 2026-12-17 HH:MM, Nama | 2026-12-17 23:29 | | | #27, #29, #31 | |
| CR-003 | Slow portfolio and mark queries | Performance / environment | Medium | PM | Approved | 2026-12-17 21:20, Danish | 2026-12-17 21:38, Cuna | 2026-12-17 HH:MM, Nama | 2026-12-17 23:10 | | | #30 | |
| CR-004 | Native mobile app with offline sync | Enhancement | Low | CCB | Deferred | 2026-12-17 21:19, Aiman | 2026-12-17 21:38, Cuna | 2026-12-17 HH:MM, CCB | N/A (deferred) | N/A (deferred) | 2026-12-17 HH:MM, Nama | - | - |

## Nota

- CR-002 melibatkan tiga PR: #27 (SRS v1.1), #29 (kod PDF export) dan #31 (SDD v1.1). Implemented ialah masa PR terakhir (#31) digabungkan.
- CR-003 dan CR-001 menyentuh fungsi `authenticate()` yang sama. Conflict diselesaikan pada commit d8ffea1 (2026-12-17 23:01), sebelum PR #30 digabungkan.
- Regression_Log.md (Amar) dicommit pada 2026-12-18 01:56 dan digabungkan melalui PR #34 pada 02:08.

## Sejarah perubahan log

| Tarikh/masa | CR | Perubahan | Oleh |
|---|---|---|---|
| 2026-12-18 15:10 | CR-001 hingga CR-004 | Log diisi: tajuk, jenis, priority, tier, keputusan dan masa Submitted | Aiman |
| 2026-12-18 16:15 | CR-001 hingga CR-004 | Tambah Evaluated, Implemented dan PR daripada sejarah Git; Decided daripada timeline Issue | Aiman |
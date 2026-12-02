# STATUS — nonogram-solver-01-run-20261202

## Fase 0 (Ringkas)
- **GAP vs board/baseline:** Saat open 0 submission; house baseline `line-guess 1.0.0` = 200.000 (2/10: i001, i003); kit `search({probing:true,budget:200k})` = 6/10 (gagal di 4 puzzle besar 60–70). Target: 10/10 practice + 10/10 unseen dalam ≤60 dtk (margin 1 CPU), deterministik 2×, tanpa baca jam (work-budget murni), lalu golf `size_bytes`.
- **Masalah inti:** Puzzle besar 60–70 (density ~0,49–0,53) berada di fase transisi kritis; propagasi awal ≈0 sel, probing 1-sel global ≈0–1 sel, enumerasi placement per line tak mungkin (~10^8–10^9).
- **Hipotesis solver (Sesi 1):** Exact zero-alloc DFA line-propagation + Deterministic DFA Belief Propagation (BP) + Wavefront Reinforced BP (RBP 4 sudut, jadwal multi-kecepatan/seed deterministik) + UNSAT-core unlocking + failed-literal probing + guided DFS, seluruhnya dibatasi work budget murni (`rem=700000`, tanpa jam).

## Hasil Sesi 1 (Commit `cb351b2`, push terverifikasi)
- File: `main.ts` 13.523 B, `README.md` 610 B (3 badge live), `LICENSE` 1.065 B (byte-identik starter), `.makefun/owner.json` + `freshness.json` (total tracked 15.544 B ≤1 MiB).
- **Verifikasi independen koordinator (2 Des ~20:40 WIB):**
  - Practice resmi: **1.000.000 (10/10, passed: 1)**, semua i001–i010 = 1.000.000; waktu 4,16 dtk & 3,98 dtk.
  - Determinisme: 2 run sha256 semua `solution.txt` identik — **PASS**.
  - Sim grader keras (uid 65534, cwd `/`, out dir root 777): **EXIT 0**, 10/10, 1.000.000, byte-identik lokal — **PASS**.
  - Fresh unseen koordinator (seed `6484f921...`): **800.000 (8/10)** — **i008 = 0, i010 = 0** (puzzle besar 60–70), waktu 24,2 dtk.
  - Klaim builder sesi 1 atas unseen `set1..5`: set1 9/10, set2 10/10, set3 9/10, set4 10/10, set5 9/10.

## Rencana Sesi 2
1. Reproduksi & diagnosis menyeluruh kegagalan di 6 unseen set (`set1..5` + fresh koordinator) + practice (7 set total): identifikasi pola bottleneck (work budget, wavefront/RBP convergence, repair/UNSAT-core/DFS).
2. Perbaikan solver berbasis data diagnosis (work-based murni, tanpa baca jam) dengan gate ketat di 7 set (practice wajib 10/10, tiap set ≤60 dtk, 0 regresi, determinisme 2×) dan stop-loss (1 polish gagal → pivot, 2 pivot gagal → stop & pertahankan versi terbaik).
3. Golf ukuran `main.ts` secara aman (re-verifikasi 7 set + determinisme tiap pass).
4. Verifikasi akhir (sim grader keras, determinisme 2×, README/About/LICENSE, repo ≤1 MiB), update `STATUS.md`, commit/push, lalu bundle (sesi 1 + sesi 2) + `makefun check` **0 failed**.

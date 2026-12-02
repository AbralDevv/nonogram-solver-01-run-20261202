# STATUS — nonogram-solver-01-run-20261202

## Ringkasan Fase 0 & Sesi 1
- **Baseline & target:** `line-guess 1.0.0` 2/10 (200.000); kit `search` 6/10. Target: 10/10 practice + perbaikan unseen (≤60 dtk/set, deterministik 2×, work-budget murni tanpa jam, golf `size_bytes`).
- **Baseline Sesi 1 (`cb351b2`, 13.523 B):** Practice 10/10 (1.000.000; 4,16/3,98 dtk), determinisme PASS, sim grader keras EXIT 0; unseen 65/70 (`set1` 9/10, `set2` 10/10, `set3` 9/10, `set4` 10/10, `set5` 9/10, `koord` 8/10 dalam 23,5 dtk — gagal di `set1/i010`, `set3/i010`, `set5/i010`, `koord/i008`, `koord/i010`).

## Upgrade Sesi 2 (v2, `main.ts` 16.484 B)
- **Arsitektur (work-budget `rm=720000`, 0 baca jam):** Mempertahankan Stage 0 (DFA prop + `dfs0`), Stage 1 (BP + lock + DFS), Stage 3 (Wavefront RBP 8 jadwal + UNSAT-core `repair` `cb351b2`), dan menyisipkan 3 mekanisme deterministik setelah Wavefront `si=0` + `repair(c0)`:
  1. **Warm-Started Exact Viterbi RRR** (`rR`, `beta=0,5`, 200 iter, aktif saat `cMB≤6`): memecahkan local minimum defek kecil (`koord/i008` dalam ~0,07 dtk).
  2. **Wavefront-RBP Exact Decimation** (`wB`, sudut `1`, `cap=32k`): menyelesaikan `set1/i010` (~0,8 dtk).
  3. **Progressive BP-Guided Exact Decimation** (`bpd`, `sc=1,0` `35k` & `sc=0,9` `24k`, adaptive batch-halving + 1-step lookahead + bounded backtrack): menyelesaikan `koord/i010` (~1,1 dtk, 0 backtrack) & `koord/i008`.
- **Pivot gagal & stop-loss:** `scale>1`, Max-Sum BP, dynamic line-weight, async/annealed BP, dan Anchored-RRR menurunkan `minBad` (`set3/i010`→3, `set5/i010`→28) tetapi tidak menutup 0 dalam budget; sesuai aturan stop-loss, dihentikan tanpa merusak 0-regresi.
- **Golf aman:** `18.810 B → 16.484 B` dengan re-verifikasi penuh 12 set + determinisme 2×.

## Hasil Verifikasi Akhir (Scorer Resmi Kit)
| Set | Skor | Pass | Waktu (run1 / run2) | Det 2× (sha12) | Gagal |
|---|---:|:---:|:---:|:---:|:---:|
| `practice` | **1.000.000** (10/10) | 1 | 4,49s / 4,34s | PASS `13e105c324b4` | — |
| `set1` | **1.000.000** (10/10) | 1 | 9,26s / 8,08s | PASS `5a013cc93a41` | — (+1) |
| `set2` | **1.000.000** (10/10) | 1 | 1,51s / 1,58s | PASS `934dceb65db7` | — |
| `set3` | **900.000** (9/10) | 1 | 23,19s / 22,55s | PASS `625dc1906801` | `i010` |
| `set4` | **1.000.000** (10/10) | 1 | 1,86s / 2,64s | PASS `5c7d9c895d85` | — |
| `set5` | **900.000** (9/10) | 1 | 15,19s / 14,93s | PASS `df36b9effd79` | `i010` |
| `koord` | **1.000.000** (10/10) | 1 | 6,23s / 6,41s | PASS `b4a400eee1cc` | — (+2) |
| **Total 7 Set** | **68/70** (+3 vs `cb351b2`) | 7/7 | max **23,19s** (≤60s) | **7/7 PASS** | 0 regresi |
| `hold1..5` (ekstra) | **50/50** (5× 1.000.000) | 5/5 | 1,28–4,51s | — | — |

- **Grand total 12 set:** **118/120 (98,3%)**, 0 regresi, 0 `forbidden_hits` (tanpa jam/RNG/`cwd`/network).
- **Sim grader keras (2×, uid 65534, cwd `/`, out root 0777):** EXIT 0, 10/10 (`1.000.000`), sha256 `13e105c324b49a4ee6ef961797a5615715eed042f74ffaff62b1125855001508` identik lokal, mode `0644`.
- **Repo & kepatuhan:** `LICENSE` byte-identik starter, `README.md` 3 badge live, GitHub About & topic `makefun` terverifikasi, bundle + `makefun check` diverifikasi pada commit ini.

# Truco: decisions and history

Moved out of `CLAUDE.md` on 2026-12-19.

## 2026-08-29: stats rolled back

Two separate stats efforts existed and both were removed at Pablo's request. The app keeps no persistent stats.

* Remote PRs #4/#5/#6 (July 2026) added StatsModal, TeamPicker player presets, and `src/lib/store.ts` syncing to the legacy `truco_games`/`truco_players` tables in the Life OS Supabase project (`qhvmpbkgzbnislbfjlue`). Cut out surgically; retrievable from git history before the rollback commit. Those two tables were dropped from Life OS on 2026-10-13; a JSON dump of their rows is at `Documents\Z_Old\truco-lifeos-tables-backup-2026-10-13.json`.
* A local only, never pushed Supabase branch (dedicated project `eieaajvcdmldeacjksan`, normalized schema, react-router tabs) is archived on branch `supabase-stats-archive`.

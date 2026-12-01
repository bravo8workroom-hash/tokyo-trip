# `tokyo-trip` — project instructions (shared by all AIs)

> **Read by Claude, Codex and other AIs together.** Claude's `CLAUDE.md` pulls this file in (`@AGENTS.md`). **Write rules only here** — rules written in `CLAUDE.md` are invisible to other AIs.

## What this is

December 2026 Tokyo family-trip page (12-08~10): course, to-do, shopping list and trip ledger on one page — GitHub Pages (`bravo8workroom-hash/tokyo-trip`, public) + one table `tokyo_docs` in the Supabase project of family-diary (`bpwuyrhnntlbjgkqilho`); anyone with the URL can view, edit and comment without login (owner 2026-12-01).

| File | What |
|---|---|
| `index.html` | The whole page (moved from the claude.ai artifact, version 48) |
| `tokyo-db.js` | Stand-in for `claude.use('db')` backed by Supabase |
| `schema.sql` | Table, policies, `tokyo_patch`, realtime — run in the Supabase SQL Editor |
| `tools/seed.py` | Inserts the 76 default rows (never overwrites existing rows) |
| `tools/memo.py` | Reads 💬 comments; `del <id>`; `dump <col>` |

## Read first (in order, only what you need)

| Order | File | When |
|---|---|---|
| 1 | `~\.claude\CLAUDE.md` — global rules. **§0-0 is the translation table for other AIs** | Always |
| 2 | `~\vault-workspace\WORKSPACE_MASTER.md` §1-1 | When first entering the project |
| 3 | `~\vault-workspace\handoff\INDEX.md` top call-name table (`도쿄여행`) | When resuming. **Open only one handoff note at a time** |

## Sync and shipping

Automatic — pushed to the warehouse (Naver Box git, remote `box`) every 10 minutes and pulled at boot. **Do not touch it.** The web copy updates by pushing to remote `github` (`bravo8workroom-hash`). When you must push manually, follow the `shipout` skill procedure exactly. Commit messages are in Korean.

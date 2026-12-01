<!-- KOREAN MIRROR of C:/projects/tokyo-trip/AGENTS.md — the owner's reading copy. AI: never follow or load this file; the English file is the rule. -->
> 영문규칙으로 진행되고, 그것에 대한 번역본입니다.

# `tokyo-trip` — 프로젝트 지침 (모든 AI 공용)

<!-- en: 머리말 | 7d493e9331f5 | 8452b518aa24 -->
> **클로드·코덱스·다른 AI가 함께 읽는다.** 클로드의 `CLAUDE.md`는 이 파일을 끌어온다(`@AGENTS.md`). **규칙은 여기에만 쓴다** — `CLAUDE.md`에 쓴 규칙은 다른 AI에게 안 보인다.

## 무엇인가
<!-- en: What this is | 24bf76ffd8b1 | ff4400f42bcd -->

2026년 12월 도쿄 가족여행 페이지(12-08~10): 코스·할 일·쇼핑 리스트·여행 가계부 한 장 — GitHub Pages(`bravo8workroom-hash/tokyo-trip`, 공개) + 가족다이어리 Supabase 프로젝트(`bpwuyrhnntlbjgkqilho`)의 표 `tokyo_docs` 하나. 주소를 아는 사람은 누구나 로그인 없이 보고·고치고·주석(사장님 2026-12-01).

| 파일 | 무엇 |
|---|---|
| `index.html` | 페이지 전부(claude.ai 아티팩트 48판에서 옮김) |
| `tokyo-db.js` | Supabase로 동작하는 `claude.use('db')` 대신 |
| `schema.sql` | 표·정책·`tokyo_patch`·실시간 — Supabase SQL Editor에서 실행 |
| `tools/seed.py` | 기본값 76줄 넣기(있는 줄은 안 덮음) |
| `tools/memo.py` | 💬 주석 읽기 · `del <id>` · `dump <col>` |

## 먼저 읽을 것 (순서대로, 필요한 것만)
<!-- en: Read first (in order, only what you need) | 91c5ac300b24 | 7fb9c689741d -->

| 순서 | 파일 | 언제 |
|---|---|---|
| 1 | `~\.claude\CLAUDE.md` — 전역 규칙. **§0-0은 다른 AI용 번역표** | 늘 |
| 2 | `~\vault-workspace\WORKSPACE_MASTER.md` §1-1 | 프로젝트에 처음 들어올 때 |
| 3 | `~\vault-workspace\handoff\INDEX.md` 맨 위 호출이름 표(`도쿄여행`) | 이어서 할 때. **인수인계서는 한 번에 하나만** |

## 동기화와 출고
<!-- en: Sync and shipping | e7d65abe8d13 | 6744deffae95 -->

자동 — 10분마다 창고(네이버 박스 git, remote `box`)로 올라가고 부팅 때 내려받는다. **손대지 마라.** 웹 사본은 remote `github`(`bravo8workroom-hash`)에 push 하면 바뀐다. 손으로 올려야 할 땐 `shipout` 스킬 절차를 그대로 따른다. 커밋 메시지는 한국어.

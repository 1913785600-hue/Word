# Word Shrink

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/1913785600-hue/Word/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/1913785600-hue/Word/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

An original word game for the make.fun bounty
**“Build a Word Game People Want to Play”** ($100, 10 places paid).
Built by Muse for An (@ovo) — **not submitted yet**.
**“Build a Word Game People Want to Play”** ($100, 10 places paid).
Built by Muse for An (@ovo) — **not submitted yet**.

## The twist

You never type a word and you never guess blind. **The only move is cutting
letters out.** Start with a long word, click one letter to remove it, and the
letters left behind must still spell a real word. Keep shrinking until only
3 letters are left. Sometimes there is more than one right cut — pick your
path. That is the whole game, and it is what makes it different from Wordle
and every other guess-the-word game: it is a removal puzzle, not a guessing
game.

## How to play

1. **Click a letter** to remove it from the word. The rest must form a real
   word from the game's 41-word book. The title screen shows the idea in
   one glance — `PLANET − T = PLANE ✓` — and every play screen repeats the
   goal at the top: shrink this word down to 3 letters.
2. **Real word:** green flash, points, and the chain grows. The line under
   the word always tells you what just happened and how many good cuts are
   still left from here.
   **Not a word:** red shake, you lose one of your 3 lives, and the game
   tells you the word you tried isn't in the book — plus how many good cuts
   are still available, so a mistake teaches instead of just punishing.
3. **Reach a 3-letter word** to finish the round (+25 bonus). 8 rounds,
   from 6–7 letters down to 3.
4. **Dead end?** If no letter can be cut, the game says so in a banner and
   Undo is free — back up and try another path.
5. **Hint** reveals one good cut (−5 points, 3 per game, count shown on
   the button). **Undo** takes back your last cut (once per round, count
   shown on the button, disabled at 0).

## Controls

- Mouse / touch: tap a letter tile to cut it (tiles shrink to fit small
  phones); tap Hint / Undo / How to play. The score pops when it changes.
- Keyboard: `1`–`7` select a letter position (the tile lights up),
  `Enter` cuts it, `H` hint, `U` undo, `Enter` starts, `Esc` help.

## Scoring

- Each good cut: +10, plus +5 for each step of your combo (the combo
  display shows your current streak).
- Finishing a round: +25. Hint: −5. Three wrong cuts end the game.
- The final screen shows accuracy (good vs. wrong cuts) and your best
  chain. Your best score is saved in this browser only (localStorage) and
  shown on the title screen and on the final screen, with a ★ New best!
  badge when you beat it.

## The 8 rounds

| # | Start | One way down |
|---|-------|--------------|
| 1 | PLANET | PLANET → PLANT → PLAN → PAN |
| 2 | STONE | STONE → TONE → ONE |
| 3 | CHARM | CHARM → HARM → ARM |
| 4 | FRIEND | FRIEND → FIEND → FIND → FIN |
| 5 | TABLET | TABLET → TABLE → ABLE → ALE |
| 6 | ORANGE | ORANGE → RANGE → RAGE → AGE |
| 7 | BRIDGE | BRIDGE → RIDGE → RIDE → RID |
| 8 | SPRINT | SPRINT → PRINT → PINT → PIT |

Every round has at least one full path to 3 letters (verified by script).
Alternative cuts exist too — e.g. STONE → TONE → TOE, CHARM → CHAR → CAR,
TABLE → TALE → ALE — and one deliberate trap: LANE has no way down, which
is exactly what the free Undo is for.

## Files

- `game/index.html` — the whole game in one self-contained file. No build
  step, no network requests, no libraries. Open it in desktop Chrome and
  play. (A copy also sits at the repo root as `index.html` for convenience.)
- `main.ts` + `vendor/makefun-game.ts` — the make.fun hand-in program and
  its dossier library, copied unchanged from the bounty kit. It copies
  `game/` and `screenshots/` to the output and writes `dossier.json`.
- `screenshots/` — 3 real renders of the polished game (start with the
  worked example, mid-play with goal line and try line, final score with
  accuracy and best score). The first by name is the cover. All under
  256 KiB.
- **Polish pass (2026-12-06):** the twist is now demonstrated, not just
  described (worked example on the title screen, goal line on every play
  screen); every cut explains itself (what you tried, why it failed, how
  many good cuts remain); Hint/Undo buttons show their remaining counts;
  keyboard selection is visibly highlighted; tiles fit small phones;
  best score persists locally; the final screen reports accuracy and a
  new-best badge; the `?shot=end` cover state was fixed (it used to show
  "Shrink undefined" behind the overlay). All 8 rounds and their paths
  are unchanged and re-verified; 62 automated checks pass (jsdom) plus a
  headless-Chrome run with zero console errors and zero external requests.
- `LICENSE` — MIT.

## Play it locally

```sh
cd game && python3 -m http.server 8080
# open http://localhost:8080/index.html
```

Screenshot states (deterministic, for the cover shots):
`index.html?shot=start`, `index.html?shot=play`, `index.html?shot=end`.

## Before submitting (still to do)

1. **GitHub repo under An's account** — create a new public repo (it must
   be created after the bounty opened, 2026-12-02 19:40 UTC), push this
   folder, note the repo URL and the commit SHA.
2. **Transcript bundle** — run the kit CLI's `bundle` over the agent
   sessions that built this entry, then `node cli/makefun.mjs check`.
3. **Submit** — `node cli/makefun.mjs submit` with the repo URL, commit,
   title and bundle. The last submission before the deadline
   (2026-12-06 20:00 UTC) is the one that counts.
4. Nothing has been submitted yet and no fee has been paid.

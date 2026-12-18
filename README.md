# Ember & Tide

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/zxlgi/ember-and-tide/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/zxlgi/ember-and-tide/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

![The battle table: the Keeper's wet hand, the bell between you, and six cards of your own](screenshots/01-battle.jpg)

You are the cartographer who drew the drowned coast back onto the map. Two
hundred years after the town went under, its church bell has started ringing
again — and **the Drowned Bell Keeper** has come up with the tide to take
every shore of it back.

*Ember & Tide* is a complete card duel in **one HTML file**: no account, no
libraries, no fonts or images to fetch, no network at all. Every portrait,
card and wave is drawn in code, and the bell itself is struck from
oscillators. Open it on a train with no signal and it plays exactly the same.
A duel takes about five minutes.

## How to play

Two duelists, **30 health** apiece, five cards each, and identical 33-card
decks built from **17 card types** — nothing is in the Keeper's hand that
could not be in yours. Bring it to zero first.

- **Energy rises like the tide.** Your first turn is worth 2, then one more
  each turn until it stands at 5. The number in the ember at a card's corner
  is its cost. Star cards can push a single turn past five; that is usually
  the turn that wins.
- **One card a turn, seven in hand.** Anything more goes back to the water,
  which is why drawing is worth paying for and a heal spent on a scratch is
  a heal you will want at six health.
- **Shield stands in front of health** and takes every point of damage
  first. It is water, though: whatever is left slips away when your next
  turn begins, so Tide is a question of timing, not a wall you build once.
  One card, *Glass Kiln*, ignores it altogether.

| Suit | What it does | Cards |
| --- | --- | --- |
| **Ember** | Fire off a sinking ship — straight damage, and one kiln-hot shard that slips past any shield | Spark Dart, Cinder Lash, Glass Kiln, Bellfire, Furnace Heart |
| **Tide** | The sea standing in front of you — shields that soak the blow, water that carries new cards in | Low Water, Second Tide, Salt Veil, Undertow, Harbour Wall |
| **Thorn** | Hedgerow medicine — stitches, tonics, and one bargain that takes its payment out of the other side | Briar Stitch, Rosehip Tonic, Thorn Bargain, Orchard Sleep |
| **Star** | Navigation by a sky that no longer matches the chart — more cards, more energy, better turns | Chart the Dark, Lantern Bearing, Northbound |

### The Keeper is not rolling dice

It re-reads the table after every card it plays, so a *Lantern Bearing* can
open a turn it could not otherwise afford and a tonic that was worthless at
full health becomes the only thing that matters at six. It takes a killing
blow the moment one exists, breathes when it is drowning, knows what a
shield is worth when you are holding fire, widens its turn with Star cards
before spending it, and otherwise plays its biggest sensible fire.

The numbers were tuned by simulation rather than by hope — the rules are kept
free of the DOM precisely so they can be lifted out and played thousands of
times. An early version let shield last forever, and four duels in ten were
still going at turn sixty. As shipped, over 4,000 AI-versus-AI duels the
first player wins **48.6%**, the median duel ends on **turn 9**, none fail to
finish, and a player choosing cards at random beats the Keeper only about a
third of the time. Decisions are the game.

## Controls

| | |
| --- | --- |
| **Click** a card, or **1–7** | Play that card |
| **Enter** | End your turn (also starts a duel, and starts the next one) |
| **M** | Mute the bell |
| **Esc** | Leave the rules page |

Cards you cannot afford are dimmed, the last card played stays on the table
beside the bell, and the log keeps the last four things that were said —
including how much of a blow the shield actually stopped.

## Running it

Open `game/index.html` in any modern browser. That is the whole procedure;
it works from a folder, offline, with no server and no install.

Three tableaus are built in, from the same state the game plays with, if you
want to see the table without first winning four turns of it:
`game/index.html#battle`, `#victory` and `#defeat` (plus `#how`).

To rebuild the make.fun entry — `game/`, `screenshots/` and `dossier.json` —
with Node 22 or newer, no dependencies:

```sh
node main.ts                              # writes to /output
MAKEFUN_OUTPUT_DIR=/tmp/ember-out node main.ts
```

## What's in here

```
game/index.html        the entire game: rules, artwork, sound, interface
main.ts                hands in game/ + screenshots/ and writes dossier.json
vendor/makefun-game.ts make.fun's own browser-game library, copied verbatim
screenshots/           three real renders: the table, the title, the ending
```

MIT licensed — see [LICENSE](LICENSE). Take the bell, take the coastline.

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>

# Skylark Run II — Storm Courier

[![make.fun](https://img.shields.io/badge/make.fun-best--flight--game-ffd76a)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![repo](https://img.shields.io/badge/github-makefun--flight--game--2b-8fb3e8)](https://github.com/dreamfieldddd/makefun-flight-game-2b)
[![license](https://img.shields.io/badge/license-MIT-7ee787)](LICENSE)

A one-file canvas flight game. You are the storm courier: thread **18 rings**
through three legs — dawn coast past the lighthouse, a gusting storm band full
of balloons, and a night city with crossing traffic — then land your grade.

## Play

Open `game/index.html` in any browser. No build step, no dependencies.

| Key | Action |
| --- | --- |
| ← → ↑ ↓ / WASD | Steer |
| Shift | Boost (watch the meter) |
| C | Cockpit / chase camera |
| P | Pause |
| M | Mute |

## Scoring

- Ring: 100 pts · dead-centre **PERFECT**: 250 pts · near miss: 25 pts
- Combos multiply ring points up to ×4; missing a ring or taking a hit resets
- Balloons and traffic cost 34% hull; three hits end the run
- Final grade S/A/B/C/D from score, rings threaded and hull remaining
- Best score is kept in `localStorage`

## Screenshots

![Dawn coast](screenshots/1-dawn.jpg)
![Storm band combo](screenshots/2-storm.jpg)
![Night cockpit](screenshots/3-cockpit.jpg)
![Results](screenshots/4-results.jpg)

All art and sound are generated in code at runtime — gradients, canvas shapes
and a small WebAudio synth. No external assets.

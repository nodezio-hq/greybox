# Genres

What must be right first, and the slop version of each. Read only your genre. Blends inherit the first requirement of both.

| Genre | Get this right before anything else | Slop version | Prove it with |
| --- | --- | --- | --- |
| Platformer | Jump arc, landing visibility, coyote time and buffer | Floating boxes at random heights | One screen that is fun to cross twenty times |
| Top-down or arena shooter | Enemy roles that force movement; readable bullets | One chaser enemy with growing health | Three enemy types in one room, each needing a different answer |
| Survivors-like | Density, build synergy, a readable swarm | Damage percentage upgrades and particle soup | Two builds that play differently by minute five |
| Racing | Steering response, sense of speed, racing line | Rail-smooth car on a flat ribbon | One corner with a fast risky line and a slow safe one |
| Puzzle | Rules clear without text; each level teaches one idea | Same trick with a bigger grid | Every level solved by a solver or by hand, with its idea named |
| Horror | Information withheld, sound, safe versus unsafe space | Dark corridor and jump-scare timer | A tense minute in which nothing happens |
| RPG | Choices with cost; encounters that use the build | Kill ten rats, linear stats, filler dialogue | One quest where two builds take different routes |
| Roguelike | Runs differ in decisions, not just layout | Random rooms in random order | Two seeds that lead to different plans |
| Strategy or tower defense | Meaningful placement; counterplay | One tower type wins | Two viable openings, and a wave that punishes each |
| Simulation or tycoon | A bottleneck the player can see and shift | Numbers that only go up | A mistake the player can diagnose alone |
| Idle or clicker | Changing decisions between resets | Exponential counters with new names | A reset that changes what you do, not only how fast |
| Rhythm | Audio-clock timing, calibration, fair judgement windows | Visual timer drifting away from the song | Three minutes with no drift; offset setting works |
| Open world | Something worth noticing from any spot | Huge empty terrain with map icons | Three minutes' walk with two unprompted detours |
| Cozy or sandbox | Pleasant core action, player-made goals, no nagging | Chore checklist with pastel filter | A tester sets a goal nobody told them about |
| Card or deckbuilder | Card interactions, clear order of resolution | Attack 5, attack 7, attack 9 | A weak card that becomes strong in the right deck |
| Fighting | Startup, active and recovery frames; hit confirmation | Button mashing with ragdolls | Whiffed heavy attacks are punishable every time |
| Visual novel | Voice, pacing, choices remembered later | Three answers with the same reply | A choice referenced two scenes later |

Notes that cause real bugs:

- **Rhythm:** schedule from the audio clock (`AudioContext.currentTime`, `AudioSettings.dspTime` or the engine equivalent), never from accumulated frame time.
- **Roguelike and puzzle:** store the seed and show it in debug, so a broken layout can be reproduced.
- **Racing:** raise speed perception with near-track objects, sound and mild FOV change before raising speed.
- **Idle:** compute offline progress from a saved timestamp, cap it, and survive a clock set backwards.

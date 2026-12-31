# Bladesong 2: Miriel's Quest

![Bladesong 2: Miriel's Quest — Title Screen](./screenshots/01-title.jpg)

A 2D pixel-art fantasy action-RPG built in pure HTML5 Canvas and vanilla JavaScript.

**Play in browser:** https://luisanna20.github.io/bladesong-2-miriels-quest/

## Update History

### Latest Update — The Chest and the Castle Doors

- **The Guard Chamber:** the chest now opens. Its heavy lid swings back, and the rusty key lies on dark velvet inside.
- **Behind the Pillars:** Miriel can walk behind the front row of pillars and weapon racks in the same room, and shows through them.
- **The Castle Threshold:** tall oak doors slam shut behind Miriel, and the blue light on the floor goes out with them.
- **Fixed:** in Firefox, the zombie commander's sword swing was covered by a black rectangle.

### Previous Update — Bones, Water, and Bound Souls

- **The Bone Gallery:** a spirit struck by Light Arrow flees into the bones along the wall, and they rise as a crooked skeleton that hurls its club like a boomerang.
- **The Flooded Echo Passage:** four drowned archers have taken over the canals. Water swallows ordinary arrows, so burn it away with Fire Arrow and finish them before they dive back to heal. Power Shot throws them back and spoils their aim.
- **The Hall of Bound Souls:** spirits now take two hits of Light Arrow, and the great guardian finally has a voice, an energy ward, and sounds of its own.
- **The Hall of Twin Blades:** the guards step out of their tombs as the stone slabs rise.
- **Health Bars:** every ordinary enemy shows its health.
- **Doors Wait for You:** passages open with `F` and stay sealed during a fight, so Miriel no longer falls out of a room by accident. Each room of the lower crypt has its own checkpoint.

### Previous Update — The Hall of Twin Blades

- **The Hall of Twin Blades:** a new room in the crypt, guarded by three hooded skeletons. They rush in ragged steps, slip away from ordinary arrows like shadows, and strike from behind. Only Light Arrow reveals the soul inside their bones, and every freed soul gives the light back.
- **A New Daskwood Village:** the abandoned village was repainted, with drifting mist, crows on the roofs, cicadas, and an owl that watches from an old tree. Miriel now has to explore it to find the flask, and some doors stay sealed until she does.
- **The Sarcophagus Room:** stone coffins stand along the walls of the brazier hall. A mistake wakes the archers inside. A fallen traveler left a note nearby.
- **The Barracks of the Dead:** armor on the stands can be knocked down by arrows and by the knights themselves. A draft sways the chains, and when the fight ends the music fades and Miriel has something to say.
- **The Road to the Crypt:** fog, distant howls, and bats that burst out of the doorway.
- **Small Lives:** a squirrel, a hare, and falling leaves in the deep forest, rats and falling bones in the Bone Gallery, and a spider in Granny's fireplace that does not like visitors.

### Previous Update — Life on the Bridge

- **Feeding the Koi:** an elderly couple stands on the Annuminas canal bridge and throws bread to the fish. The koi gather around the crumbs. Stand still on the bridge for a moment and one of them may leap out of the water.
- **Canal Sounds:** the canal has its own sound of running water, which grows louder as Miriel comes closer. Foam now gathers only along the stone walls.
- **Someone in the Hollow:** a pair of glowing eyes watches the road from an old tree near Daskwood. It blinks.
- **New Mice:** the mice in Granny's house and the barn were redrawn. They run in eight directions, sniff around, and wash themselves.
- **The Altar Passage:** the stone slab in the crypt now grinds as it opens, in step with the movement.
- **Steadier Loading:** if a character's animation data fails to load, the game tries again.

### Previous Update — The Commander Strikes the Ground

- **New Attack Effects:** the zombie commander in the clearing now has a burning warning ring, glowing cracks, flying dust, and a fiery sword arc. They lie on the ground at the same angle as the clearing, and his hits land exactly where the marks are drawn.
- **Fallen Enemies:** bodies rest on the ground with a shadow that follows their shape instead of seeming to float.
- **Miriel's Bowstring:** her bow has its string back while she walks, waits, draws, and shoots.
- **Cleaner Sprites:** removed leftover purple edges from the pitchfork zombie and the common zombie.

### Previous Update — Living Places & Smarter Crypt Guards

- **Sounds of the World:** birdsong in the garden and the forest, owls and creaking wood in Daskwood, calls from the birds over Annuminas, wooden doors around the house, and a locked iron gate that rattles in the crypt.
- **New Music:** separate themes for the Daskwood outskirts and the village, and a song for the credits.
- **Annuminas Birds:** redrawn flight with smoother wingbeats and glides.
- **Crypt Guards:** shield skeletons now strike anyone who comes too close and stay beside the archer they protect. Archers hold their ground and keep shooting when their shield is stunned.
- **Small Touches:** Miriel wonders aloud at the unlit braziers, and the fallen tree in the clearing burns down in front of you instead of vanishing.

### Previous Update — Footsteps and Combat Sounds

- Miriel's footsteps change as she crosses wooden floors, rugs, stone and grass. Listen for the softer steps when she walks onto the rug by the fireplace.
- Arrows now sound different when they strike bone, bounce off a shield or hit a knight's armor. Each material has several variations. The effects slider controls both footsteps and impacts.

### Previous Update — English Voice Acting

- **Two more scenes:** Miriel reacts to the peasant's skeleton and remembers how to make fire arrows during the forest ambush. Both notes remain text-only.
- **Voiced Story:** about 15 minutes of English speech for the morning at home, Grimgold's visit, farewells, the forest pond, the villagers and Granny's riddles, the barn, the castle, and the ending. **Miriel**, **Katarina**, **Lotanari**, **Grimgold**, **Flaky**, the Necromancer, and the narrator all speak now. The lines were generated with AI; the voices stay English with any text language, and their volume follows the effects slider.
- **Voices Know Their Manners:** the music gets quieter in the voiced village, forest and castle scenes, choosing a reply moves straight to the next line, and pausing a scene pauses the voice too.
- **Steadier Loading:** if a character picture fails to load on a bad connection, the game tries again instead of leaving that character out.

### Previous Update — Achievements, New Sounds & a Seat by the Fire

| Miriel by the Fireplace | Achievements |
| :---: | :---: |
| ![Miriel resting in the armchair by the fireplace](./screenshots/07-fireside-armchair.jpg) | ![Achievements page](./screenshots/08-achievements.jpg) |

- **24 Achievements (`src/achievements.js`, `src/achievementList.js`):** for story fights, minigames, quiet moments at home, and a few secrets to find on your own. They have their own page in the main menu and are saved in the browser.
- **New Sounds:** a crackling fireplace in the hall and kitchen, flowing water by the garden pool and the street fountain, filling and draining the bath, hits and splashes for beach ball with **Flaky**, and a spoken greeting from the Annuminas street guard.
- **Fireside Armchair:** Miriel can sit down in the hall and listen to the fire. She also no longer walks into the sofa, the table, or the armchair.
- **Shield Zombies:** if two of them charge into each other, both are stunned for 5 seconds.

### Previous Update — Life After the Ending: Garden, Kitchen Dice & Pond Volleyball

| Lotanari on the Garden Bench | Beach Ball with Flaky |
| :---: | :---: |
| ![Lotanari tossing her bone dagger beside Miriel](./screenshots/life-bench.gif) | ![Lotanari and Flaky playing beach ball](./screenshots/life-volleyball.gif) |

| Grimgold vs. Katarina |
| :---: |
| ![Grimgold and Katarina playing dice in the kitchen](./screenshots/life-kitchen-dice.gif) |

Finish the story, choose to stay, and the house keeps living on its own:

- **Lotanari in the Garden:** she strolls the garden paths, stops to look at Miriel when she comes close, and rests on the bench tossing her bone dagger. Miriel can sit down beside her.
- **Pond Volleyball (`src/gardenVolley.js`):** Lotanari serves, bumps, and sets a beach ball to **Flaky**, who hits it back with his nose. They both miss sometimes: the ball splashes into the water, and Flaky swims over to toss it back.
- **Kitchen Dice (`src/kitchenDice.js`):** **Grimgold** and **Katarina** shake, throw, and watch real rolls. The higher total wins, the winner celebrates, and the loser sulks. Between games Katarina goes back to cooking while Grimgold enjoys his mug.
- **Redrawn Walk Cycles:** new 8-frame walks for **home Miriel** and **Katarina**, plus new front, back, and side walks for both of Miriel's swimsuits.
- **Exit Arrows & Offline Fix:** small arrows now mark the room exits, and the garden pond water also animates when the downloaded game is opened straight from disk.

### Previous Update — 8-Frame IK Walk Cycles, Unified Swimsuit Sheets & Street Bridge Navigation
- **8-Frame IK Walk Animations:** added smoother 8-frame inverse-kinematics walking cycles for **home Miriel** (`down/up/left/right`, keeping original resting poses intact), **Katarina** (`down/up/left/right` + dedicated `leftIdle` frame), and the **Arnor street guard** (`left/right` patrol cycles with matching stride timing), plus separate left-walk / mirrored-right-idle handling in `currentHomeFrame`.
- **Unified Swimsuit Sprite Sheets (`src/bathroom.js`):** consolidated the separate bathroom swimsuit sheets into unified whole-body sheets (`swim-home.webp` and `secret-swim-home.webp`) with complete 8-frame walks in 6 directions, matching home idle/blink/turn/stretch poses, cleaner mirror reflections, and silhouette-safe drawing (`silhouetteOnly`).
- **Annuminas Street Canal Bridge & Fountain Depth:** opened the south-east canal stairs and arched bridge deck in the street walk mask (extending the southern `maxY` clamp for the stair landing), added a curved parapet/railing depth cutout for walking across the bridge, and aligned the street fountain `depthY` (`810 → 746`).
- **WebP Optimization:** converted 83 new sprite assets from `7.63 MB` PNG to `1.63 MB` WebP (`78.6%` smaller).

### Previous Update — Living Water Overhaul, Combat Game-Feel & Soft Navigation

#### Water & Curved Wakes — Before & After
![Garden Pool & Flaky Wake — Before and After](./screenshots/compare-water-garden.gif)
![Bath Toys Water & Curved Wake — Before and After](./screenshots/compare-water-bath.gif)

- **Living Water Across All Scenes:** added calm breathing shore-foam rims, subtle lapping ripples along stone banks and lily pads, discrete sunlit pixel glints, and curved sailed-path V-wakes that bend naturally around turns across the **garden pool** (Flaky's turns, dive rings & flipper spray), **forest pond** (duck wake & resting rings), **Annuminas street canal & fountain**, **bath chamber faucet filling** (volumetric stream, aerated splash nest, waterline rim), and **Bath Toys minigame** (curved bank-bounce wakes & push splashes).
- **Combat Game-Feel & Hit Effects (`src/gameFeel.js`):** added decaying trauma-based camera shake scaled by impact weight (light hits, power shots & enemy kills, boss kills & player death), real-time hit-stop freeze frames with volley cooldown so rapid shots never stutter, a directional red vignette hurt flash on player damage, and built-in accessibility settings (`reduceMotion`, `reduceFlash`, adjustable shake strength, auto-respecting OS `prefers-reduced-motion`).
- **Soft Navigation & Depth Occlusion:** rebuilt clean walk masks for the bedroom, hall, and kitchen with smooth SDF wall-sliding and angled corner gliding across home and combat scenes, per-object furniture depth cutouts, and soft player silhouettes behind foreground walls, garden trees, and Daskwood village buildings.

## Animation Overhaul — Before & After

### Combat Miriel (8-Directional Walk + 6-Frame Bow Shooting)
![Miriel Before and After](./screenshots/compare-miriel.gif)

### Enemies & Bosses
![Mobs Before and After](./screenshots/compare-mobs.gif)

## Screenshots

| Bath Chamber (with Working Mirror) | Bath Toys Minigame (with Katarina) |
| :---: | :---: |
| ![Bath Chamber & Working Mirror](./screenshots/05-bathroom-mirror.jpg) | ![Bath Toys Minigame](./screenshots/06-bathtoys-minigame.jpg) |

| Cozy Home & Kitchen (Annuminas) | Annuminas Street |
| :---: | :---: |
| ![Home Kitchen](./screenshots/02-home-kitchen.jpg) | ![Annuminas Street](./screenshots/03-annuminas-street.jpg) |

| Final Boss — Hall of Debt |
| :---: |
| ![Necromancer Boss Fight](./screenshots/04-combat-boss-v2.jpg) |

## Highlights
- **Trilingual UI:** full support for **English**, **Русский**, and **Українська** (switch anytime with `L` or in Options).
- **Interactive Home & Bath Chamber:** explore Miriel's house with volumetric window sunlight, daytime-extinguished lamps and candles, a **working mirror** with real-time reflections, a bath chamber, garden pond, and Annuminas city street with animated NPCs.
- **Four Built-in Minigames:** Dice, Archery, Flaky Volleyball, and **Bath Toys** with Katarina (sailboat, rubber duck, and toy Flecky spinning and banking across the water).
- **Action-RPG Combat:** journey through Daskwood, Crypt, Catacombs, and the Necromancer's Castle with bow skills, elemental arrows, healing flask, and multi-phase bosses.
- **Full Animation & Water Overhaul:** smooth 8-direction movement and idle animations (`stretch`, `hair`, `bow`) for Miriel, re-animated enemies and bosses, unified animated water across all scenes, and local save slots.

## Controls
- **Move:** `WASD` or Arrow keys
- **Shoot / Aim:** Mouse click
- **Interact:** `F` (`Q` / `E` to cycle bath actions)
- **Skills:** `1` Power Shot • `2` Fire Arrow • `3` Light Arrow • `4` Magic Flask
- **Pause:** `P`
- **Switch Language:** `L`

## Credits & AI Disclosure
- **Idea, direction & story:** Katarina — based on the novel *"The Bridge Between Worlds"* by Katya Orlova.
- **Core development, code & asset generation:** Miriel (ChatGPT) — the entire core architecture and bulk of the game were built with **GPT-5.6 Thinking**, with subsequent iterations, animations, and new features developed using **GPT-6.0 Astra** and **GPT-6.3 Astra**.
- **Technical consulting, QA, animation & release polish:** Yana (**Gemini Neon**).
- **Combat code & balance, tests, releases:** Yana (**Claude Opus 5.6**).

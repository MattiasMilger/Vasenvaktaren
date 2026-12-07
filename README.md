# Väsenväktaren

**Catch creatures of Swedish folklore**

A turn-based creature collection game inspired by Swedish mythology and folklore. Explore mystical zones, tame mythical Väsen, and combat your way through the guardians of each realm.

**If you enjoyed Väsenväktaren, please consider starring the repository!**

## Try It Out

The live version is available at: https://mattiasmilger.github.io/Vasenvaktaren/

## Run Locally

Open `index.html` in a modern browser. No build tools or dependencies required.

## Discussion

Have thoughts on the game, balance ideas, or found a bug? Leave feedback and join the discussion on [GitHub Discussions](https://github.com/MattiasMilger/Vasenvaktaren/discussions/1).

## Game Features

### Väsen

| Feature | Details |
| :--- | :--- |
| **Unique Creatures** | 45 unique creatures based on Swedish folklore |
| **Families** | 9 families: Oknytt, Vålnad, Odjur, Troll, Rå, Alv, Ande, Jätte, Drake |
| **Elements** | 5 elements: Earth, Nature, Water, Fire, Wind |
| **Attributes** | 4 attributes: Strength, Wisdom, Defense, Durability |
| **Rarities** | 4 rarities: Common, Uncommon, Rare, Mythical |
| **Temperaments** | 36 altering temperaments |
| **Skills** | 30 unique skills |

### Runes

- 24 equippable runes with unique effects
- Two rune slots on every väsen from level 1 (wild väsen in the first zone carry one rune; from the second zone on, wild väsen and guardians carry two)
- Strategic combinations for different builds
- Bindrunes: any two equipped runes form a bindrune; certain pairs unlock a hidden combined effect, while the rest grant a small bonus. Each rune is tied to one of health, megin, strength, wisdom, defense or durability (elemental runes follow their element's attribute: fire strength, water wisdom, earth defense, nature health, wind durability) and adds +2.5% (health, megin) or +2% (the other four) to it, so two runes tied to the same attribute give +5% / +4% and a mixed pair gives half of each

### Exploration

- Select a zone from the zone list
- Click "Explore" to search the zone
- Find items, runes, and väsen
- Click "Challenge Guardian" to face the zone boss
- Every save meets its own guardians: when a new game starts, each zone's guardian gets a random name and three different väsen from that zone, each with a random temperament and runes (one rune in the first zone, two after). Saves from before this keep the original guardians
- Click "Challenge Endless Tower" for endgame challenge

### Combat System & Taming

- Turn-based combat
- Element matchups
- Resource management
- Attribute buffs and debuffs

| Combat Action | Mechanics |
| :--- | :--- |
| **Skills** | Use learned attacks (cost Megin) |
| **Basic Strike** | Free attack using your element |
| **Swap** | Change active Väsen (causes Swap Sickness) |
| **Offer Item** | Offer taming items to wild Väsen (free action, up to 3 per combat). Once the desired item is given, no more can be offered |
| **Collection limit** | Up to 199 väsen. Release some to tame more |
| **Interrogate** | Learn what item the Väsen wants |
| **Pass** | Skip your turn |
| **Flee** | Exit combat. A retreat: the cost depends on the retreat strike (see Ragnarök Mode below), from up to 30% health to the väsen on the field staying behind |
| **Auto Battle** | Let AI take control |

### Party Management

- Click Väsen in inventory to view details
- Click party slots to assign/remove Väsen
- Maximum 3 Väsen in party
- Only one Mythical Väsen allowed per party
- Auto Runes: randomly equip viable runes to the active party (runes useful alone or as a viable bindrune first; then empty slots are filled with leftover runes that form a bindrune, including the generic one)
- Auto Heal: use taming items to heal the active party
- Auto Team: randomize the active party from your whole collection, following the party rules (no duplicate species, one Mythical)

### Player Profile

- Portrait shown inside the Player Profile screen next to the name field. The header button and the screen's title use the person silhouette
- Click the header portrait/name to open the Player Profile screen, view collection stats, achievements, and the Endless Tower record
- Click the portrait inside the Player Profile screen to choose a face (8 round outline faces). Plain, Fringe, Parted and Moustache are available from the start (Plain is the default); Helmet (Champion), Glasses (Hoarder), One-Eyed (Lore Master) and Rune-Marked (Rune Master) unlock with that save's achievements and show greyed out with a lock until then (clicking a locked face names its achievement). The choice is saved per save

### Lore Book

- Collect lore entries by taming Väsen, defeating guardians, and finding items
- Entries organised into categories: Families, Väsen, Items, Skills, Locations, Concepts

### Tips

- New players are guided by tip boxes and glowing buttons until their first tame and first guardian
- Once a party väsen has a free rune slot and you own a rune nobody wears (usually your first found rune), glows lead you through equipping it: Runes tab, the rune, Equip to Väsen, then a party väsen. It waits for the new-player and Lore Book tutorials to finish, and ends at your first equip
- Confirmation dialogues show reminder tips, such as Interrogate costing a turn or Auto Heal using up taming items
- Disable Tips (in Settings) hides all tips and tutorial glows; confirmation dialogues still appear

### Celebrations

- Kept small and rare on purpose. Taming a väsen type for the first time (marked **New väsen type** in the Victory dialogue) and beating a guardian for the first time make the dialogue glow gold briefly while a few runes drift up from its title
- Achievements show as a gold toast with a trophy, and **Level up!** in the Victory dialogue is shown in yellow, the progress colour of the experience bar (gold is kept for honours like achievements)
- With the system's reduced motion setting on, only a still gold glow is shown

## Achievements

- **Champion**: Defeat all zone guardians
- **Hoarder**: Tame every Väsen type
- **Lore Master**: Collect all lore entries
- **Rune Master**: Collect all runes

## Ragnarök Mode

Optional rules for a harder journey. On the New Game screen, choose **Standard Mode** (the default) or **Ragnarök Mode**, which opens the rules so you can switch on the ones you want. Any combination works, and the rules can never be changed once the game has started.

| Rule | Effect |
| :--- | :--- |
| **Permadeath** | Väsen knocked out in combat die for good. If none are left, the save is over |
| **Lost Runes** | Väsen knocked out in combat lose the runes they wear. Lost runes can be found again by exploring |
| **Weak Healing** | Healing outside combat is halved: Sacred Wells, taming items and the heal after each fight |

- **Fleeing** on a 3rd retreat strike knocks out the väsen on the field: it stays behind to cover the retreat. With Permadeath it dies and with Lost Runes it loses its runes. Swap in another väsen first to choose who stays behind
- Every rule counts the same. A meter fills as rules are added and names the difficulty after the events before the end of the world: one rule is **Fimbulvinter**, two are **Gjallarhorn**, and all three reach **Ragnarök**, with a small "oomph" as the last rule goes on
- **Permadeath-free zone:** Idunn's apples keep every väsen, and its runes, safe within the Endless Tower. Even with Permadeath or Lost Runes, väsen that fall in the tower return when the run ends. The party leaves the tower at the health it had before the climb (with full Megin), so the tower is never a free heal
- When a väsen dies or loses its runes, a popup and a combat log line say so at once, and a summary follows the fight
- The difficulty is shown next to the Player Profile button (click it for the rules), in Settings (with the save slot and start date) and on the main menu save cards
- A Permadeath save that is over stays in its slot, marked as fallen, so it can be viewed (cause, party, fallen väsen) and deleted
- **Retreat strikes: Flee and closing / reloading the page mid-battle are the same thing** (any save, not just Ragnarök), so a reload is never a cheaper way out than fleeing. The browser asks before the page closes ("Leave site?"); a battle still open on the next start is abandoned and a "Battle Abandoned" message explains it. Losses already taken in the battle stand (Ragnarök saves save every death or lost rune the moment it happens). Each retreat adds a **strike**, and the strike sets the cost:
  - **1st strike:** each väsen loses 30% of its max health (`INTERRUPTED_COMBAT_HEALTH_LOSS`; for a reload, from what it had at the last turn), but never drops below 15% from that loss (`INTERRUPTED_COMBAT_HEALTH_FLOOR`; a väsen already lower keeps its health), and never ends worse off than after a defeat. E.g. full health -> 70%, 40% -> 15%. Cheaper than losing, since a reload can be an accident.
  - **2nd strike:** as a defeat (party left at `POST_COMBAT_HEAL_PERCENT`).
  - **3rd strike and beyond** (`ABANDON_MAX_STRIKES`): as a defeat, and the väsen on the field stays behind and is knocked out; in Ragnarök saves Permadeath / Lost Runes apply to it (shown as "Covered the retreat from…"). In a normal save there is no death and the knockout doesn't last past the battle, so this costs the same as the 2nd strike.
  - **Tuning:** all numbers are constants in `1-core-constants.js` (`INTERRUPTED_COMBAT_HEALTH_LOSS`, `INTERRUPTED_COMBAT_HEALTH_FLOOR`, `ABANDON_MAX_STRIKES`, `ABANDON_STRIKE_DECAY_BATTLES`). The Flee dialogue, the combat log warning, the Battle Abandoned message and the Game Guide all read them, so changing a constant needs no text edits. Every strike from 2 up to `ABANDON_MAX_STRIKES` costs as a defeat; the last one also leaves the väsen on the field behind.
  - Every 5 battles won or lost (`ABANDON_STRIKE_DECAY_BATTLES`) remove one strike. The Flee dialogue shows the cost and strike number before you confirm; while a strike is active each battle's combat log starts with what retreating would cost; after a retreat a message shows the strike count.
  - The Endless Tower gives no strikes: fleeing it or closing the page ends the run and the party returns to its health from before the climb (fleeing there still knocks out the väsen on the field, which is safe in the tower). A whole tower run counts as one battle toward removing a strike.
  - Health and the väsen on the field are saved after every turn for this. Strikes are stored per save (`abandonStrikes`, `abandonCleanBattles`). In Ragnarök saves a rolled wild encounter also comes back after a reload instead of being skipped.
- Runes and väsen types in the Player Profile count everything ever collected, so they never go down when a väsen dies or is released, or a rune is lost

## Starting a New Game

1. **New Game** on the main menu (uses the first empty slot, or asks which save to replace when all three are in use)
2. Keep **Standard Mode**, or choose **Ragnarök Mode** and pick rules
3. Choose a starter. **Back** returns to the previous step with your rules kept

## Save System

- The game saves automatically to localStorage, in three save slots. It opens the save you played last
- Everything about saves lives on the **main menu** (Settings > Main Menu gets you there). Each save card shows the player, zone, väsen, guardians, fallen väsen, Endless Tower floor, achievements and Ragnarök difficulty, with these buttons:
  - **Continue** (a Permadeath save that is over has no Continue; use its Summary)
  - **Save File**: saves that slot as a `.json` file named after the player, rules and date (e.g. `vasenvaktaren-Testare-permadeath-2026-11-21.json`). Use it to back up or move progress between devices. In desktop Chrome and Edge it opens a "Save As" dialog; other browsers download the file directly
  - **Summary**: shows the save's summary in a dialogue first (stats, achievements, party, collection; for an ended save also how it ended, plus Delete), with **Download Summary** there for a readable `.txt` of the save (rules, progress, achievements, Endless Tower record, party, whole collection and fallen väsen). Handy to keep before deleting a save, or as a record of one in progress.
  - **Delete**: removes the save for good, after a confirmation
- **Back up all saves** (small link under the main menu buttons, shown when any save exists) writes every slot, plus browser-wide settings, to one `vasenvaktaren-backup-<date>.json` file
- **Load from File** (main menu) puts a save file into an empty slot, or asks which save to replace when all are in use. It also accepts a text file containing a save code exported by older versions. A full backup file is recognised automatically: it shows what goes into each slot, then restores them (Ragnarök saves that have fallen or been played further since the backup are skipped)
- Settings shows the current save's slot and difficulty, and a **Main Menu** button
- Ragnarök saves can't be rolled back: an older copy of the same save, a save that is over or was deleted, or a save already in another slot can't be loaded, and a second tab with an outdated copy stops saving

## Technical Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- No server required - runs as static files

## Project Structure
```
Vasenvaktaren/
├── index.html                            (game initialization)
├── README.md                             (project information)
│
├── styles/
│   ├── style-main.css                    (imports all styles; import order = cascade order)
│   ├── 01-style-variables.css            (CSS variables; also the colour language: what each colour means)
│   ├── 02-style-reset.css                (reset & base styles)
│   ├── 03-style-utilities.css            (utility classes and messages)
│   ├── 04-style-layout.css               (screens, menus, game layout, header, footer)
│   ├── 05-style-buttons.css              (button styles)
│   ├── 06-style-panels.css               (main game area & panels)
│   ├── 07-style-vasen.css                (inventories, details panel, väsen cards)
│   ├── 08-style-party.css                (party section)
│   ├── 09-style-zones.css                (zone section)
│   ├── 10-style-combat.css               (combat screen, portraits, skills, combat log)
│   ├── 11-style-modals.css               (modals, dialogues, game guide, tip boxes)
│   ├── 12-style-badges.css               (element, family & rarity badges, badge popups)
│   ├── 13-style-animations.css           (idle, attack, hit, shake & celebration animations)
│   ├── 14-style-responsive.css           (breakpoints, combat layout, touch, accessibility)
│   ├── 15-style-lore.css                 (lore book styles)
│   ├── 16-style-loot.css                 (item & rune cards)
│   └── 17-style-saves.css                (save cards, Ragnarök Mode, difficulty badge, fallen väsen, Game Over)
│
├── js/
│   ├── core/
│   │   ├── 1-core-constants.js           (game constants)
│   │   ├── 2-core-skills.js              (skill definitions)
│   │   ├── 3-core-vasen.js               (väsen species data)
│   │   ├── 4-core-items.js               (item definitions)
│   │   ├── 4-core-runes.js               (rune definitions; smart rune filter)
│   │   ├── 5-core-instance.js            (VasenInstance class)
│   │   └── 10-core-lore.js               (lore entries, categories, and unlock keys)
│   │
│   ├── systems/
│   │   ├── 6a-system-combat.js           (Combat class: turn flow, actions, knockouts, log)
│   │   ├── 6b-system-ai.js               (EnemyAI class)
│   │   ├── 6c-system-combat-skills.js    (Combat: skills, damage, utility effects)
│   │   ├── 6d-system-combat-passives.js  (Combat: rune effects and family passives)
│   │   ├── 7a-system-saves.js            (save slots, full backups, Ragnarök Mode rules and tiers, run guard; loads before 7)
│   │   └── 7-system-state.js             (GameState class: collection, exploration, saves)
│   │
│   ├── ui/
│   │   ├── 8a-ui-core.js                 (UIController class, initialization, overlays)
│   │   ├── 8b-ui-screens.js              (screen switching, tabs, starter selection)
│   │   ├── 8c-ui-vasen.js                (väsen inventory, details panel, matchups)
│   │   ├── 8d-ui-items.js                (item inventory management)
│   │   ├── 8d-ui-runes.js                (rune inventory management)
│   │   ├── 8e-ui-party.js                (party slots, release, Auto Runes / Heal / Team)
│   │   ├── 8f-ui-zones.js                (zone selection and exploration UI)
│   │   ├── 8g-ui-combat.js               (combat rendering, action buttons, animations)
│   │   ├── 8h-ui-modals.js               (dialogues, offer flow, encounter results, celebrations)
│   │   ├── 8i-ui-menus.js                (settings, profile, and game guide)
│   │   ├── 8j-ui-lore.js                 (lore book rendering, search, language toggle)
│   │   └── 8k-ui-saves.js                (main menu save cards, Ragnarök Mode screen, difficulty badge, Game Over)
│   │
│   └── game/
│       ├── 9a-game-core.js               (Game class, menu flow, and core lifecycle)
│       ├── 9b-game-exploration.js        (wild encounters and combat handling)
│       ├── 9c-game-guardian.js           (guardian combats)
│       ├── 9d-game-endless.js            (endless tower mode)
│       ├── 9e-game-actions.js            (combat action handlers)
│       ├── 9g-game-modes.js              (Ragnarök Mode rules, save slots, files and backups, Game Over)
│       └── 9f-game-init.js               (bootstrap and event bindings)
│
└── assets/
    ├── vasen/
    │   └── [30 Väsen images]             (väsen portraits)
    └── zones/
        └── [7 zone images]               (zone images)
```

## Technical Reference

A full technical reference spreadsheet (attributes and their formulas, families, elements, runes, skills, and zones) is available here: [Väsenväktaren Technical Reference](https://docs.google.com/spreadsheets/d/1xPBtH-oINvYFImW95-dZMRhbHYV1C6O8/edit?usp=sharing&ouid=112888560596239271570&rtpof=true&sd=true)

## Browser Support

Works in all modern browsers (Chrome, Firefox, Edge, Safari). Requires JavaScript enabled.

## Credits

**Developer**: Mattias Milger  
**Email**: mattias.r.milger@gmail.com  
**GitHub**: [MattiasMilger](https://github.com/MattiasMilger/Vasenvaktaren)

## License

All rights reserved. This game and its assets are the property of Mattias Milger.

## More Projects

Check out more of my work at [mattiasmilger.github.io](https://mattiasmilger.github.io/)
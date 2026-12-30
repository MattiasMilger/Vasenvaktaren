// =============================================================================
// 4-core-runes.js - Runes Definitions
// =============================================================================

const RUNES = {
    'FEHU': {
        id: 'FEHU',
        symbol: 'ᚠ',
        name: 'Fehu',
        fullName: 'Fehu (Cattle, Wealth)',
        flavor: 'The rune of earned prosperity and protected holdings. It creates a field of passive wealth around the bearer, cushioning the impact of the strongest strikes.',
        get effect() {
            return `Potent hits deal ${Math.round((1 - GAME_CONFIG.RUNE_FEHU_DAMAGE_REDUCTION) * 100)}% less damage to this väsen`;
        }
    },
    'URUZ': {
        id: 'URUZ',
        symbol: 'ᚢ',
        name: 'Uruz',
        fullName: 'Uruz',
        flavor: 'The symbol of the mighty, untamed Aurochs. It taps into the deep, foundational power of the wielder, allowing for a vast and enduring wellspring of megin.',
        get effect() {
            return `This väsen has ${Math.round(GAME_CONFIG.RUNE_URUZ_MEGIN_BONUS * 100)}% more megin`;
        }
    },
    'THURS': {
        id: 'THURS',
        symbol: 'ᚦ',
        name: 'Thurs',
        fullName: 'Thurs',
        flavor: 'The violent, chaotic might of the giants, channeled as a sharp, unyielding thorn. Any harm inflicted upon the bearer is instantly met with a fierce, painful recoil.',
        get effect() {
            return `This väsen returns ${Math.round((GAME_CONFIG.RUNE_THURS_RETURN_DAMAGE) * 100)}% of damage taken from attack hits as mixed damage of its own element`;
        },
    },
    'ANSUZ': {
        id: 'ANSUZ',
        symbol: 'ᚨ',
        name: 'Ansuz',
        fullName: 'Ansuz',
        flavor: 'The voice of the gods. It transforms the brute force of the wielder\'s body into a calculated, insightful display of esoteric power.',
        effect: 'This väsen\'s Strength attacks become Wisdom attacks when that deals more damage'
    },
    'RAIDO': {
        id: 'RAIDO',
        symbol: 'ᚱ',
        name: 'Raido',
        fullName: 'Raido',
        flavor: 'The rune of the journey and the turning wheel. It drives the wielder\'s galdr forward as raw momentum, so even their insightful attacks land with the full weight of the body.',
        effect: 'This väsen\'s Wisdom attacks become Strength attacks when that deals more damage'
    },
    'KAUNAN': {
        id: 'KAUNAN',
        symbol: 'ᚲ',
        name: 'Kaunan',
        fullName: 'Kaunan',
        flavor: 'The bright, consuming power of the torch flame. It enhances the wielder\'s affinity with fire, causing their elemental attacks to strike with greater heat and devastation.',
        get effect() {
            return `This väsen's fire hits deal ${Math.round(GAME_CONFIG.RUNE_ELEMENT_DAMAGE_BOOST * 100)}% more damage`;
        }
    },
    'GIFU': {
        id: 'GIFU',
        symbol: 'ᚷ',
        name: 'Gifu',
        fullName: 'Gifu',
        flavor: 'The sacred exchange of powers between equals. The first significant boon received by the wielder is considered a communal gift, extending the effect to all allies.',
        effect: 'When this Väsen\'s attributes are raised it is also applied to allies (once per combat)'
    },
    'WYNJA': {
        id: 'WYNJA',
        symbol: 'ᚹ',
        name: 'Wynja',
        fullName: 'Wynja',
        flavor: 'The power of success and the protective shield of community. It intercepts hostile curses and transmutes that negative energy into a personal triumph.',
        get effect() {
            return `Blocks a debuff from an enemy and raises a random attribute by ${GAME_CONFIG.RUNE_WYNJA_COUNTER_STAGE} stage when it happens (once per combat)`;
        }
    },
    'HAGAL': {
        id: 'HAGAL',
        symbol: 'ᚺ',
        name: 'Hagal',
        fullName: 'Hagal',
        flavor: 'The rune of hail and chaotic, natural destruction. When the wielder falls, a storm of hail breaks over the one who felled them, battering every part of their strength.',
        get effect() {
            return `When this väsen is knocked out, the enemy gets all attributes lowered by ${GAME_CONFIG.RUNE_HAGAL_DEBUFF_STAGES} stages`;
        }
    },
    'NAUDIZ': {
        id: 'NAUDIZ',
        symbol: 'ᚾ',
        name: 'Naudiz',
        fullName: 'Naudiz',
        flavor: 'The painful, inescapable pressure of need. Even the weakest attack carries a profound psychological weight, draining the enemy\'s strength and focus.',
        get effect() {
            return `This väsen's weak hits lower ${GAME_CONFIG.RUNE_NAUDIZ_DEBUFF_COUNT} random enemy attributes by ${GAME_CONFIG.RUNE_NAUDIZ_DEBUFF_STAGES} stage`;
        }
    },
    'ISAZ': {
        id: 'ISAZ',
        symbol: 'ᛁ',
        name: 'Isaz',
        fullName: 'Isaz',
        flavor: 'The enduring patience and silence of concentrated ice. Utilizing water creates a moment of perfect clarity, simultaneously enhancing the wielder\'s body and mind.',
        get effect() {
            return `This väsen's water skills have a ${Math.round(GAME_CONFIG.RUNE_ELEMENT_BUFF_PROC_CHANCE * 100)}% chance to raise its wisdom and strength attributes by ${GAME_CONFIG.RUNE_ELEMENT_BUFF_STAGES} stage`;
        }
    },
    'JERA': {
        id: 'JERA',
        symbol: 'ᛃ',
        name: 'Jera',
        fullName: 'Jera',
        flavor: 'The long, fertile cycle of the year. Quick, efficient efforts consistently yield their harvest, causing the wielder\'s life force to be subtly replenished after short actions.',
        get effect() {
            return `This Väsen's skills that cost ${GAME_CONFIG.RUNE_ODAL_COST_THRESHOLD} megin or less have a ${Math.round(GAME_CONFIG.RUNE_LOW_COST_HEAL_PROC_CHANCE * 100)}% chance to heal it by ${Math.round(GAME_CONFIG.RUNE_JERA_HEAL_PERCENT * 100)}%`;
        }
    },
    'EIHWAZ': {
        id: 'EIHWAZ',
        symbol: 'ᛇ',
        name: 'Eihwaz',
        fullName: 'Eihwaz',
        flavor: 'The immense durability of the Yew tree and the structure of the cosmos. Drawing upon the earth grants a foundational resilience, shielding both mind and body.',
        get effect() {
            return `This väsen\'s Earth Skills have a ${Math.round(GAME_CONFIG.RUNE_ELEMENT_BUFF_PROC_CHANCE * 100)}% chance to raise its Defense and Durability Attributes by ${GAME_CONFIG.RUNE_ELEMENT_BUFF_STAGES} stage`;
        }
    },
    'PERTHO': {
        id: 'PERTHO',
        symbol: 'ᛈ',
        name: 'Pertho',
        fullName: 'Pertho',
        flavor: 'The mystery of what is hidden. It grounds the wielder, granting their earth-based powers a greater certainty and irresistible, final impact.',
        get effect() {
            return `This väsen\'s earth hits deal ${Math.round(GAME_CONFIG.RUNE_ELEMENT_DAMAGE_BOOST * 100)}% more damage`;
        }
    },
    'ALGIZ': {
        id: 'ALGIZ',
        symbol: 'ᛉ',
        name: 'Algiz',
        fullName: 'Algiz',
        flavor: 'The potent sign of spiritual sanctuary and protection from the wild. Channeling the power of Nature automatically reinforces the wielder\'s vitality.',
        get effect() {
            return `This väsen's nature skills have a ${Math.round(GAME_CONFIG.RUNE_NATURE_HEAL_PROC_CHANCE * 100)}% chance to heal it by ${Math.round(GAME_CONFIG.RUNE_ALGIZ_HEAL_PERCENT * 100)}%`;
        }
    },
    'SOL': {
        id: 'SOL',
        symbol: 'ᛊ',
        name: 'Sol',
        fullName: 'Sol',
        flavor: 'The vitalizing energy of the sun. Commanding the fierce element of fire focuses the wielder, bringing about a moment of physical and mental clarity.',
        get effect() {
            return `This väsen\'s fire skills have a ${Math.round(GAME_CONFIG.RUNE_ELEMENT_BUFF_PROC_CHANCE * 100)}% chance to raise its strength and wisdom attributes by ${GAME_CONFIG.RUNE_ELEMENT_BUFF_STAGES} stage`;
        }
    },
    'TYR': {
        id: 'TYR',
        symbol: 'ᛏ',
        name: 'Tyr',
        fullName: 'Tyr',
        flavor: 'The pillar of righteous command and ultimate fairness. The wielder\'s wind attacks gain a fearsome precision, striking with the swift, cutting force of cosmic law.',
        get effect() {
            return `This väsen\'s wind hits deal ${Math.round(GAME_CONFIG.RUNE_ELEMENT_DAMAGE_BOOST * 100)}% more damage`;
        }
    },
    'BJARKA': {
        id: 'BJARKA',
        symbol: 'ᛒ',
        name: 'Bjarka',
        fullName: 'Bjarka',
        flavor: 'The steady, quiet, yet inexorable force of the birch tree. The wielder\'s nature-based attacks strike with the persistent, multiplying force of wild growth.',
        get effect() {
            return `This väsen\'s nature hits deal ${Math.round(GAME_CONFIG.RUNE_ELEMENT_DAMAGE_BOOST * 100)}% more damage`;
        }
    },
    'EHWAZ': {
        id: 'EHWAZ',
        symbol: 'ᛖ',
        name: 'Ehwaz',
        fullName: 'Ehwaz',
        flavor: 'The swift, coordinated power of the horse and rider. As the wielder moves with the element of wind, their physical frame becomes surprisingly stable and resilient.',
        get effect() {
            return `This väsen\'s wind skills have a ${Math.round(GAME_CONFIG.RUNE_ELEMENT_BUFF_PROC_CHANCE * 100)}% chance to raise its defense and durability attributes by ${GAME_CONFIG.RUNE_ELEMENT_BUFF_STAGES} stage`;
        }
    },
    'MANNAZ': {
        id: 'MANNAZ',
        symbol: 'ᛗ',
        name: 'Mannaz',
        fullName: 'Mannaz',
        flavor: 'The quiet strength of self-reflection and intellect. Taking a measured pause for a non-offensive action allows the wielder to collect their fragmented spirit and mend damage.',
        get effect() {
            return `When this väsen uses a utility skill it heals by ${Math.round(GAME_CONFIG.RUNE_MANNAZ_HEAL_PERCENT * 100)}%`;
        }
    },
    'LAGUZ': {
        id: 'LAGUZ',
        symbol: 'ᛚ',
        name: 'Laguz',
        fullName: 'Laguz',
        flavor: 'The ceaseless, flowing movement of the ocean current. The wielder\'s water attacks are granted greater momentum, carrying increased tidal power and finality.',
        get effect() {
            return `This väsen\'s water hits deal ${Math.round(GAME_CONFIG.RUNE_ELEMENT_DAMAGE_BOOST * 100)}% more damage`;
        }
    },
    'INGUZ': {
        id: 'INGUZ',
        symbol: 'ᛜ',
        name: 'Inguz',
        fullName: 'Inguz',
        flavor: 'The contained potential of the seed. Every strike plants a creeping instability within the foe, germinating into a sudden rot that withers their fundamental prowess.',
        get effect() {
            return `This väsen's hits have a ${Math.round(GAME_CONFIG.RUNE_INGUZ_DEBUFF_PROC_CHANCE * 100)}% chance to lower a random enemy attribute by ${GAME_CONFIG.RUNE_INGUZ_DEBUFF_STAGES} stage`;
        }
    },
    'DAGAZ': {
        id: 'DAGAZ',
        symbol: 'ᛞ',
        name: 'Dagaz',
        fullName: 'Dagaz',
        flavor: 'The clarifying, explosive power of the new dawn. The wielder\'s entry into combat marks a potent transition, granting a momentary burst of supreme destructive potential.',
        get effect() {
            return `This väsen deals ${Math.round(GAME_CONFIG.RUNE_DAGAZ_DAMAGE_BOOST * 100)}% more damage for the first round after entering the battlefield`;
        }
    },
    'ODAL': {
        id: 'ODAL',
        symbol: 'ᛟ',
        name: 'Odal',
        fullName: 'Odal',
        flavor: 'The ancestral strength passed down through lineage. The wielder\'s most familiar, low-cost actions are imbued with deep, inherited knowledge, granting a significant boost.',
        get effect() {
            return `This väsen\'s attacks that cost ${GAME_CONFIG.RUNE_ODAL_COST_THRESHOLD} megin or less deal ${Math.round(GAME_CONFIG.RUNE_ODAL_DAMAGE_BOOST * 100)}% more damage`;
        }
    }
};

const RUNE_LIST = Object.keys(RUNES);

// =============================================================================
// BINDRUNES
// Each entry defines a pair of runes that, when equipped together, produce a
// combined effect beyond what either rune does individually.
// runes:      [runeA, runeB] - order does not matter
// type:       internal effect type used by the combat system
// effectText: human-readable description shown in UI
// symbols:    combined symbol string for the combat log
// names:      combined name string for the combat log
// =============================================================================
const BIND_RUNES = [
    // ── ELEMENTAL CONVERSION BINDRUNES ──────────────────────────────────────
    // SOURCE rune defines which element gets converted; CONVERSION rune defines
    // the target element. Only hits that originally match the source element are
    // affected.  sourceElement → convertedElement for matchup and damage.
    //
    // EIHWAZ (Earth source) pairs
    {
        runes: ['EIHWAZ', 'KAUNAN'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.EARTH,
        convertedElement: ELEMENTS.FIRE,
        get effectText() { return `This väsen's earth hits are converted to fire`; },
        symbols: `${RUNES.EIHWAZ.symbol}${RUNES.KAUNAN.symbol}`,
        names: `${RUNES.EIHWAZ.name} ${RUNES.KAUNAN.name}`
    },
    {
        runes: ['EIHWAZ', 'TYR'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.EARTH,
        convertedElement: ELEMENTS.WIND,
        get effectText() { return `This väsen's earth hits are converted to wind`; },
        symbols: `${RUNES.EIHWAZ.symbol}${RUNES.TYR.symbol}`,
        names: `${RUNES.EIHWAZ.name} ${RUNES.TYR.name}`
    },
    {
        runes: ['EIHWAZ', 'BJARKA'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.EARTH,
        convertedElement: ELEMENTS.NATURE,
        get effectText() { return `This väsen's earth hits are converted to nature`; },
        symbols: `${RUNES.EIHWAZ.symbol}${RUNES.BJARKA.symbol}`,
        names: `${RUNES.EIHWAZ.name} ${RUNES.BJARKA.name}`
    },
    {
        runes: ['EIHWAZ', 'LAGUZ'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.EARTH,
        convertedElement: ELEMENTS.WATER,
        get effectText() { return `This väsen's earth hits are converted to water`; },
        symbols: `${RUNES.EIHWAZ.symbol}${RUNES.LAGUZ.symbol}`,
        names: `${RUNES.EIHWAZ.name} ${RUNES.LAGUZ.name}`
    },
    // ISAZ (Water source) pairs
    {
        runes: ['ISAZ', 'KAUNAN'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.WATER,
        convertedElement: ELEMENTS.FIRE,
        get effectText() { return `This väsen's water hits are converted to fire`; },
        symbols: `${RUNES.ISAZ.symbol}${RUNES.KAUNAN.symbol}`,
        names: `${RUNES.ISAZ.name} ${RUNES.KAUNAN.name}`
    },
    {
        runes: ['ISAZ', 'PERTHO'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.WATER,
        convertedElement: ELEMENTS.EARTH,
        get effectText() { return `This väsen's water hits are converted to earth`; },
        symbols: `${RUNES.ISAZ.symbol}${RUNES.PERTHO.symbol}`,
        names: `${RUNES.ISAZ.name} ${RUNES.PERTHO.name}`
    },
    {
        runes: ['ISAZ', 'TYR'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.WATER,
        convertedElement: ELEMENTS.WIND,
        get effectText() { return `This väsen's water hits are converted to wind`; },
        symbols: `${RUNES.ISAZ.symbol}${RUNES.TYR.symbol}`,
        names: `${RUNES.ISAZ.name} ${RUNES.TYR.name}`
    },
    {
        runes: ['ISAZ', 'BJARKA'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.WATER,
        convertedElement: ELEMENTS.NATURE,
        get effectText() { return `This väsen's water hits are converted to nature`; },
        symbols: `${RUNES.ISAZ.symbol}${RUNES.BJARKA.symbol}`,
        names: `${RUNES.ISAZ.name} ${RUNES.BJARKA.name}`
    },
    // SOL (Fire source) pairs
    {
        runes: ['SOL', 'PERTHO'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.FIRE,
        convertedElement: ELEMENTS.EARTH,
        get effectText() { return `This väsen's fire hits are converted to earth`; },
        symbols: `${RUNES.SOL.symbol}${RUNES.PERTHO.symbol}`,
        names: `${RUNES.SOL.name} ${RUNES.PERTHO.name}`
    },
    {
        runes: ['SOL', 'TYR'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.FIRE,
        convertedElement: ELEMENTS.WIND,
        get effectText() { return `This väsen's fire hits are converted to wind`; },
        symbols: `${RUNES.SOL.symbol}${RUNES.TYR.symbol}`,
        names: `${RUNES.SOL.name} ${RUNES.TYR.name}`
    },
    {
        runes: ['SOL', 'BJARKA'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.FIRE,
        convertedElement: ELEMENTS.NATURE,
        get effectText() { return `This väsen's fire hits are converted to nature`; },
        symbols: `${RUNES.SOL.symbol}${RUNES.BJARKA.symbol}`,
        names: `${RUNES.SOL.name} ${RUNES.BJARKA.name}`
    },
    {
        runes: ['SOL', 'LAGUZ'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.FIRE,
        convertedElement: ELEMENTS.WATER,
        get effectText() { return `This väsen's fire hits are converted to water`; },
        symbols: `${RUNES.SOL.symbol}${RUNES.LAGUZ.symbol}`,
        names: `${RUNES.SOL.name} ${RUNES.LAGUZ.name}`
    },
    // ALGIZ (Nature source) pairs
    {
        runes: ['ALGIZ', 'KAUNAN'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.NATURE,
        convertedElement: ELEMENTS.FIRE,
        get effectText() { return `This väsen's nature hits are converted to fire`; },
        symbols: `${RUNES.ALGIZ.symbol}${RUNES.KAUNAN.symbol}`,
        names: `${RUNES.ALGIZ.name} ${RUNES.KAUNAN.name}`
    },
    {
        runes: ['ALGIZ', 'PERTHO'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.NATURE,
        convertedElement: ELEMENTS.EARTH,
        get effectText() { return `This väsen's nature hits are converted to earth`; },
        symbols: `${RUNES.ALGIZ.symbol}${RUNES.PERTHO.symbol}`,
        names: `${RUNES.ALGIZ.name} ${RUNES.PERTHO.name}`
    },
    {
        runes: ['ALGIZ', 'TYR'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.NATURE,
        convertedElement: ELEMENTS.WIND,
        get effectText() { return `This väsen's nature hits are converted to wind`; },
        symbols: `${RUNES.ALGIZ.symbol}${RUNES.TYR.symbol}`,
        names: `${RUNES.ALGIZ.name} ${RUNES.TYR.name}`
    },
    {
        runes: ['ALGIZ', 'LAGUZ'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.NATURE,
        convertedElement: ELEMENTS.WATER,
        get effectText() { return `This väsen's nature hits are converted to water`; },
        symbols: `${RUNES.ALGIZ.symbol}${RUNES.LAGUZ.symbol}`,
        names: `${RUNES.ALGIZ.name} ${RUNES.LAGUZ.name}`
    },
    // EHWAZ (Wind source) pairs
    {
        runes: ['EHWAZ', 'KAUNAN'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.WIND,
        convertedElement: ELEMENTS.FIRE,
        get effectText() { return `This väsen's wind hits are converted to fire`; },
        symbols: `${RUNES.EHWAZ.symbol}${RUNES.KAUNAN.symbol}`,
        names: `${RUNES.EHWAZ.name} ${RUNES.KAUNAN.name}`
    },
    {
        runes: ['EHWAZ', 'PERTHO'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.WIND,
        convertedElement: ELEMENTS.EARTH,
        get effectText() { return `This väsen's wind hits are converted to earth`; },
        symbols: `${RUNES.EHWAZ.symbol}${RUNES.PERTHO.symbol}`,
        names: `${RUNES.EHWAZ.name} ${RUNES.PERTHO.name}`
    },
    {
        runes: ['EHWAZ', 'BJARKA'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.WIND,
        convertedElement: ELEMENTS.NATURE,
        get effectText() { return `This väsen's wind hits are converted to nature`; },
        symbols: `${RUNES.EHWAZ.symbol}${RUNES.BJARKA.symbol}`,
        names: `${RUNES.EHWAZ.name} ${RUNES.BJARKA.name}`
    },
    {
        runes: ['EHWAZ', 'LAGUZ'],
        type: 'element_conversion',
        sourceElement: ELEMENTS.WIND,
        convertedElement: ELEMENTS.WATER,
        get effectText() { return `This väsen's wind hits are converted to water`; },
        symbols: `${RUNES.EHWAZ.symbol}${RUNES.LAGUZ.symbol}`,
        names: `${RUNES.EHWAZ.name} ${RUNES.LAGUZ.name}`
    },

    // ── ANSUZ + RAIDO ─────────────────────────────────────────────────────────
    // All attacks use Strength or Wisdom, whichever deals more damage to the target,
    // and deal RUNE_BIND_ANSUZ_RAIDO_DAMAGE_BOOST more damage.
    {
        runes: ['ANSUZ', 'RAIDO'],
        type: 'use_best_stat',
        get effectText() { return `This väsen's attacks use Strength or Wisdom, whichever deals more damage, and deal ${Math.round(GAME_CONFIG.RUNE_BIND_ANSUZ_RAIDO_DAMAGE_BOOST * 100)}% more damage`; },
        symbols: `${RUNES.ANSUZ.symbol}${RUNES.RAIDO.symbol}`,
        names: `${RUNES.ANSUZ.name} ${RUNES.RAIDO.name}`
    },

    // ── GIFU + MANNAZ ─────────────────────────────────────────────────────────
    // The first time this väsen's Mannaz heal triggers this combat (from any
    // utility skill, including ones that don't otherwise interact with Gifu,
    // such as Freya's Tears), the heal is also extended to all allies. Tracked
    // via its own dedicated mannazTeamHealTriggered flag (not gifuTriggered),
    // so it fires independently of other Gifu-shared buffs. Reset to false by
    // resetOncePerCombatFlags(), so Endless Tower's Idunn's Apples milestone
    // floors renew it like every other once-per-combat rune trigger.
    {
        runes: ['GIFU', 'MANNAZ'],
        type: 'mannaz_team_heal',
        get effectText() {
            return `This väsen's Mannaz also heals allies (once per combat)`;
        },
        symbols: `${RUNES.GIFU.symbol}${RUNES.MANNAZ.symbol}`,
        names: `${RUNES.GIFU.name} ${RUNES.MANNAZ.name}`
    },

    // ── INGUZ + DAGAZ ─────────────────────────────────────────────────────────
    // Lowers a random enemy attribute by a stage whenever this väsen enters
    // the battlefield - both at combat start and on every swap-in, matching
    // the same "entering the battlefield" trigger Dagaz's own first-round
    // damage bonus uses. Can be blocked by the enemy's Wynja rune, same as
    // Inguz's own hit-based debuff.
    {
        runes: ['INGUZ', 'DAGAZ'],
        type: 'enter_battlefield_debuff',
        get effectText() {
            return `This väsen lowers a random enemy attribute by ${GAME_CONFIG.RUNE_BIND_INGUZ_DAGAZ_DEBUFF_STAGES} stage when entering the battlefield`;
        },
        symbols: `${RUNES.INGUZ.symbol}${RUNES.DAGAZ.symbol}`,
        names: `${RUNES.INGUZ.name} ${RUNES.DAGAZ.name}`
    },

    // ── JERA + ODAL ───────────────────────────────────────────────────────────
    // This väsen's skills that cost RUNE_ODAL_COST_THRESHOLD megin or less have
    // a chance to raise a random attribute by a stage. Applies to any qualifying
    // skill, including utility skills - same scope as Jera's own low-cost heal
    // proc, checked at the same two call sites (utility skill use and damaging
    // hit resolution).
    {
        runes: ['JERA', 'ODAL'],
        type: 'low_cost_random_buff',
        get effectText() {
            return `This väsen's skills that cost ${GAME_CONFIG.RUNE_ODAL_COST_THRESHOLD} megin or less have a ${Math.round(GAME_CONFIG.RUNE_BIND_JERA_ODAL_PROC_CHANCE * 100)}% chance to raise a random attribute by ${GAME_CONFIG.RUNE_BIND_JERA_ODAL_BUFF_STAGES} stage`;
        },
        symbols: `${RUNES.JERA.symbol}${RUNES.ODAL.symbol}`,
        names: `${RUNES.JERA.name} ${RUNES.ODAL.name}`
    },

    // ── FEHU + WYNJA ──────────────────────────────────────────────────────────
    // When this väsen's health falls to the configured threshold or less,
    // raise all four attribute stages by 1 (once per combat). Checked at the
    // same onHealthThreshold trigger point used by Drake's family passive,
    // which fires after this väsen takes damage from an attack.
    {
        runes: ['FEHU', 'WYNJA'],
        type: 'health_threshold_buff_all',
        get effectText() { return healthThresholdBuffAllText(); },
        symbols: `${RUNES.FEHU.symbol}${RUNES.WYNJA.symbol}`,
        names: `${RUNES.FEHU.name} ${RUNES.WYNJA.name}`
    },

    // ── URUZ + THURS ──────────────────────────────────────────────────────────
    // When this väsen's Thurs deals damage, it gains a percentage of
    // that reflected damage as megin (only if the resulting gain is above 0).
    {
        runes: ['URUZ', 'THURS'],
        type: 'thurs_megin_gain',
        get effectText() {
            return `This väsen refills ${Math.round(GAME_CONFIG.RUNE_BIND_URUZ_THURS_MEGIN_PERCENT * 100)}% of thurs damage as megin`;
        },
        symbols: `${RUNES.URUZ.symbol}${RUNES.THURS.symbol}`,
        names: `${RUNES.URUZ.name} ${RUNES.THURS.name}`
    },

    // ── HAGAL + NAUDIZ ────────────────────────────────────────────────────────
    // When an enemy's health falls to the configured threshold or less, lowers
    // all of their attribute stages by 1 (once per combat). Triggered from the
    // attacker's side, checked right after damage is dealt to the defender.
    {
        runes: ['HAGAL', 'NAUDIZ'],
        type: 'enemy_health_threshold_debuff_all',
        get effectText() { return enemyHealthThresholdDebuffAllText(); },
        symbols: `${RUNES.HAGAL.symbol}${RUNES.NAUDIZ.symbol}`,
        names: `${RUNES.HAGAL.name} ${RUNES.NAUDIZ.name}`
    },

    // ── DAGAZ + JERA ──────────────────────────────────────────────────────────
    // Dagaz's first-round damage bonus lasts RUNE_BIND_DAGAZ_JERA_ROUNDS rounds.
    // Tracked via the dagazBonusRoundsLeft combat flag, set in endTurn when the
    // first round ends and cleared when the väsen leaves the battlefield.
    {
        runes: ['DAGAZ', 'JERA'],
        type: 'dagaz_extended',
        get effectText() {
            return `This väsen's Dagaz bonus lasts for the first ${GAME_CONFIG.RUNE_BIND_DAGAZ_JERA_ROUNDS} rounds after entering the battlefield`;
        },
        symbols: `${RUNES.DAGAZ.symbol}${RUNES.JERA.symbol}`,
        names: `${RUNES.DAGAZ.name} ${RUNES.JERA.name}`
    },

    // ── DAGAZ + THURS ─────────────────────────────────────────────────────────
    // The first time this väsen enters the battlefield each combat, it uses
    // RUNE_BIND_DAGAZ_THURS_SKILL (Basic Strike) on the enemy for free. Tracked
    // via the dagazThursStrikeTriggered once-per-combat flag.
    {
        runes: ['DAGAZ', 'THURS'],
        type: 'enter_battlefield_strike',
        get effectText() {
            return `This väsen triggers a ${GAME_CONFIG.RUNE_BIND_DAGAZ_THURS_SKILL} when entering the battlefield (once per combat)`;
        },
        symbols: `${RUNES.DAGAZ.symbol}${RUNES.THURS.symbol}`,
        names: `${RUNES.DAGAZ.name} ${RUNES.THURS.name}`
    },

    // ── DAGAZ + URUZ ──────────────────────────────────────────────────────────
    // Gains a fraction of max megin whenever this väsen enters the battlefield.
    {
        runes: ['DAGAZ', 'URUZ'],
        type: 'enter_battlefield_megin',
        get effectText() {
            return `This väsen gains ${Math.round(GAME_CONFIG.RUNE_BIND_DAGAZ_URUZ_MEGIN_PERCENT * 100)}% megin when entering the battlefield`;
        },
        symbols: `${RUNES.DAGAZ.symbol}${RUNES.URUZ.symbol}`,
        names: `${RUNES.DAGAZ.name} ${RUNES.URUZ.name}`
    },

    // ── WYNJA + THURS ─────────────────────────────────────────────────────────
    // When this väsen's Wynja blocks a debuff, it uses RUNE_BIND_WYNJA_THURS_SKILL
    // (Basic Strike) on the opponent on the battlefield for free. Wynja blocks
    // only once per combat, so this triggers at most once.
    {
        runes: ['WYNJA', 'THURS'],
        type: 'wynja_block_strike',
        get effectText() {
            return `When this väsen's Wynja blocks a debuff, triggers a ${GAME_CONFIG.RUNE_BIND_WYNJA_THURS_SKILL}`;
        },
        symbols: `${RUNES.WYNJA.symbol}${RUNES.THURS.symbol}`,
        names: `${RUNES.WYNJA.name} ${RUNES.THURS.name}`
    },

    // ── HAGAL + INGUZ ─────────────────────────────────────────────────────────
    // Same effect as Hagal + Naudiz (shares its type, constants and once-per-combat
    // flag): Inguz and Naudiz are both the runes that weaken the enemy.
    {
        runes: ['HAGAL', 'INGUZ'],
        type: 'enemy_health_threshold_debuff_all',
        get effectText() { return enemyHealthThresholdDebuffAllText(); },
        symbols: `${RUNES.HAGAL.symbol}${RUNES.INGUZ.symbol}`,
        names: `${RUNES.HAGAL.name} ${RUNES.INGUZ.name}`
    },

    // ── ODAL + WYNJA ──────────────────────────────────────────────────────────
    // Same effect as Fehu + Wynja (shares its type, constants and once-per-combat
    // flag): Fehu and Odal are both the runes of property and protected holdings.
    {
        runes: ['ODAL', 'WYNJA'],
        type: 'health_threshold_buff_all',
        get effectText() { return healthThresholdBuffAllText(); },
        symbols: `${RUNES.ODAL.symbol}${RUNES.WYNJA.symbol}`,
        names: `${RUNES.ODAL.name} ${RUNES.WYNJA.name}`
    },

    // ── URUZ + ANSUZ / URUZ + RAIDO ───────────────────────────────────────────
    // Attacks of the type the partner rune can convert (convertedType) cost RUNE_BIND_URUZ_CONVERTED_COST_INCREASE
    // more megin and deal RUNE_BIND_URUZ_CONVERTED_DAMAGE_BOOST more damage. Uruz's
    // larger megin pool pays for the extra cost. Attacks that are not converted
    // (e.g. Basic Strike, which is mixed) are not affected.
    {
        runes: ['URUZ', 'ANSUZ'],
        type: 'converted_attack_boost',
        convertRune: 'ANSUZ',
        convertedType: ATTACK_TYPES.STRENGTH,
        get effectText() { return convertedAttackBoostText('ANSUZ'); },
        symbols: `${RUNES.URUZ.symbol}${RUNES.ANSUZ.symbol}`,
        names: `${RUNES.URUZ.name} ${RUNES.ANSUZ.name}`
    },
    {
        runes: ['URUZ', 'RAIDO'],
        type: 'converted_attack_boost',
        convertRune: 'RAIDO',
        convertedType: ATTACK_TYPES.WISDOM,
        get effectText() { return convertedAttackBoostText('RAIDO'); },
        symbols: `${RUNES.URUZ.symbol}${RUNES.RAIDO.symbol}`,
        names: `${RUNES.URUZ.name} ${RUNES.RAIDO.name}`
    },

    // ── GIFU + HAGAL ──────────────────────────────────────────────────────────
    // Ally-side mirror of Hagal: when this väsen is knocked out, each of its
    // conscious allies gets a random attribute raised (each rolls its own). Once
    // per combat, tracked via the gifuHagalTriggered flag.
    {
        runes: ['GIFU', 'HAGAL'],
        type: 'knockout_ally_buff',
        get effectText() {
            return `When this väsen is knocked out, each ally gets a random attribute raised by ${GAME_CONFIG.RUNE_BIND_GIFU_HAGAL_BUFF_STAGES} stage (once per combat)`;
        },
        symbols: `${RUNES.GIFU.symbol}${RUNES.HAGAL.symbol}`,
        names: `${RUNES.GIFU.name} ${RUNES.HAGAL.name}`
    },

    // ── NAUDIZ + ODAL ─────────────────────────────────────────────────────────
    // Neutral and weak hits deal RUNE_BIND_NAUDIZ_ODAL_DAMAGE_BOOST more damage
    // whatever their megin cost. A hit Odal already boosts (low cost) is not
    // boosted twice, and potent hits only get Odal's own low-cost bonus.
    {
        runes: ['NAUDIZ', 'ODAL'],
        type: 'non_potent_odal',
        get effectText() {
            return `This väsen's neutral and weak hits deal ${Math.round(GAME_CONFIG.RUNE_BIND_NAUDIZ_ODAL_DAMAGE_BOOST * 100)}% more damage regardless of megin cost (does not stack with Odal's own bonus)`;
        },
        symbols: `${RUNES.NAUDIZ.symbol}${RUNES.ODAL.symbol}`,
        names: `${RUNES.NAUDIZ.name} ${RUNES.ODAL.name}`
    },

    // ── FEHU + PROC RUNE ──────────────────────────────────────────────────────
    // When this väsen is hit by a potent hit (Thurs reflections included), it
    // has a chance to trigger the partner rune's effect.
    ...['JERA', 'INGUZ'].map(procRune =>
        makeProcBindRune('FEHU', procRune, 'potent_hit_proc', 'is hit by a potent hit', 'RUNE_BIND_FEHU_PROC_CHANCE')
    ),

    // ── NAUDIZ + PROC RUNE ────────────────────────────────────────────────────
    // Mirror of the Fehu pairs: when this väsen deals a weak hit (Thurs
    // reflections included), it has a chance to trigger the partner rune's effect.
    ...['JERA'].map(procRune =>
        makeProcBindRune('NAUDIZ', procRune, 'weak_hit_proc', 'deals a weak hit', 'RUNE_BIND_NAUDIZ_PROC_CHANCE')
    ),

    // ── MANNAZ + PROC RUNE ────────────────────────────────────────────────────
    // When this väsen uses a utility skill, it has a chance to trigger the
    // partner rune's effect. Ansuz and Raido are the mirrored conversion runes,
    // so they share the effect: Ansuz raises the wisdom side, Raido the strength side.
    ...['ANSUZ', 'RAIDO'].map(procRune =>
        makeProcBindRune('MANNAZ', procRune, 'utility_skill_proc', 'uses a utility skill', 'RUNE_BIND_MANNAZ_PROC_CHANCE')
    )
];

// What each proc rune does when a Fehu, Naudiz or Mannaz bindrune triggers it.
// Jera heals, Inguz lowers a random attribute of the opponent, and Ansuz/Raido
// raise the attacking and defending attribute of their own side (Ansuz: wisdom
// and durability, Raido: strength and defense). Amounts come from the
// RUNE_BIND_PROC_* constants.
const BIND_RUNE_PROC_EFFECTS = {
    JERA:   { kind: 'heal' },
    INGUZ:  { kind: 'debuff' },
    ANSUZ:  { kind: 'buff', attributes: ['wisdom', 'durability'] },
    RAIDO:  { kind: 'buff', attributes: ['strength', 'defense'] }
};

// ── GENERIC BINDRUNE ────────────────────────────────────────────────────────
// Any two equipped runes that have no bindrune of their own form the generic
// bindrune instead (see getActiveBindRunes), so every pair does something and
// the defined bindrunes are the ones worth finding. It is not part of BIND_RUNES:
// it never makes a rune eligible (getBindRuneEligibleRunes). Auto Equip Runes
// uses it only to fill rune slots left empty after the useful picks
// (isRunePairWorthwhile), so a second rune always adds something.
//
// Every rune is tied to one attribute, and each rune of the pair adds half a
// bonus to its own attribute: two runes tied to the same attribute give the
// full bonus, two different ones give half of each. Elemental runes follow their element's attribute (ELEMENT_BONUSES:
// fire strength, water wisdom, earth defense, nature health, wind durability);
// the others follow what the rune does. Four runes per attribute.
const runeElementAttribute = element => Object.keys(ELEMENT_BONUSES[element])[0];
const RUNE_GENERIC_ATTRIBUTES = {
    // Elemental runes
    KAUNAN: runeElementAttribute(ELEMENTS.FIRE),    // fire hits
    SOL:    runeElementAttribute(ELEMENTS.FIRE),    // fire skills raise attributes
    LAGUZ:  runeElementAttribute(ELEMENTS.WATER),   // water hits
    ISAZ:   runeElementAttribute(ELEMENTS.WATER),   // water skills raise attributes
    PERTHO: runeElementAttribute(ELEMENTS.EARTH),   // earth hits
    EIHWAZ: runeElementAttribute(ELEMENTS.EARTH),   // earth skills raise attributes
    BJARKA: runeElementAttribute(ELEMENTS.NATURE),  // nature hits
    ALGIZ:  runeElementAttribute(ELEMENTS.NATURE),  // nature skills heal
    TYR:    runeElementAttribute(ELEMENTS.WIND),    // wind hits
    EHWAZ:  runeElementAttribute(ELEMENTS.WIND),    // wind skills raise attributes
    // Other runes
    RAIDO:  'strength',    // wisdom attacks become strength attacks
    DAGAZ:  'strength',    // more damage on entering the battlefield
    ANSUZ:  'wisdom',      // strength attacks become wisdom attacks
    NAUDIZ: 'wisdom',      // weak hits lower enemy attributes
    FEHU:   'defense',     // takes less damage from potent hits
    THURS:  'defense',     // returns damage taken from attack hits
    JERA:   'health',      // cheap skills heal
    MANNAZ: 'health',      // utility skills heal
    WYNJA:  'durability',  // blocks an enemy debuff
    HAGAL:  'durability',  // weakens the enemy when knocked out
    URUZ:   'megin',       // more megin
    ODAL:   'megin',       // cheap attacks deal more damage
    GIFU:   'megin',       // shares raised attributes with allies
    INGUZ:  'megin'        // hits may lower an enemy attribute
};

// Display order of the attributes (Runes info in the Lore Book)
const GENERIC_BIND_RUNE_ATTRIBUTES = ['health', 'megin', 'strength', 'wisdom', 'defense', 'durability'];

// The GAME_CONFIG amount each rune adds for its attribute. 'health' and
// 'megin' raise the maximum; the other four raise the attribute itself
// (before attribute stages).
function getGenericBindRuneAttributeBonus(attribute) {
    if (attribute === 'health') return GAME_CONFIG.RUNE_BIND_GENERIC_HEALTH_BONUS;
    if (attribute === 'megin') return GAME_CONFIG.RUNE_BIND_GENERIC_MEGIN_BONUS;
    return GAME_CONFIG.RUNE_BIND_GENERIC_ATTRIBUTE_BONUS;
}

// The attribute a rune adds to the generic bindrune, or null
function getRuneGenericAttribute(runeId) {
    return RUNE_GENERIC_ATTRIBUTES[runeId] || null;
}

// The bonuses two runes give together: [{ attribute, amount }], one entry per
// attribute (two runes with the same attribute give one entry with both
// amounts added), in the runes' order
function getGenericBindRuneBonuses(runeA, runeB) {
    const bonuses = [];
    [runeA, runeB].forEach(runeId => {
        const attribute = getRuneGenericAttribute(runeId);
        if (!attribute) return;
        const amount = getGenericBindRuneAttributeBonus(attribute);
        const existing = bonuses.find(b => b.attribute === attribute);
        if (existing) existing.amount += amount;
        else bonuses.push({ attribute, amount });
    });
    return bonuses;
}

// A bonus fraction as a percentage with at most one decimal (0.025 -> "2.5")
function formatGenericBindRunePercent(amount) {
    return String(Number((amount * 100).toFixed(1)));
}

// Player-facing text for a list of generic bindrune bonuses
function getGenericBindRuneEffectText(bonuses) {
    if (!bonuses || bonuses.length === 0) return '';
    const parts = bonuses.map(b => `${formatGenericBindRunePercent(b.amount)}% more ${b.attribute}`);
    return `This väsen has ${parts.join(' and ')}`;
}

// The generic bindrune two runes form (only meaningful when they have no
// bindrune of their own)
function makeGenericBindRune(runeA, runeB) {
    const bonuses = getGenericBindRuneBonuses(runeA, runeB);
    return {
        type: 'generic',
        isGeneric: true,
        runes: [runeA, runeB],
        bonuses: bonuses,
        effectText: getGenericBindRuneEffectText(bonuses)
    };
}

// Fraction the väsen's generic bindrune adds to `attribute` ('health', 'megin',
// 'strength', 'wisdom', 'defense' or 'durability'); 0 when it has no generic
// bindrune or neither rune raises that attribute. Kept light (no object
// building) because attribute calculation calls it often.
function getGenericBindRuneBonus(vasen, attribute) {
    if (!vasen || !vasen.runes) return 0;
    const equipped = vasen.runes.filter(r => r && RUNES[r]);
    if (equipped.length < 2) return 0;
    const [runeA, runeB] = equipped;
    if (BIND_RUNES.some(br => br.runes.includes(runeA) && br.runes.includes(runeB))) return 0;
    let bonus = 0;
    if (getRuneGenericAttribute(runeA) === attribute) bonus += getGenericBindRuneAttributeBonus(attribute);
    if (getRuneGenericAttribute(runeB) === attribute) bonus += getGenericBindRuneAttributeBonus(attribute);
    return bonus;
}

// Effect texts shared by bindrunes that have the same effect
function enemyHealthThresholdDebuffAllText() {
    return `This väsen lowers all of an enemy's attribute stages by ${GAME_CONFIG.RUNE_BIND_HAGAL_NAUDIZ_DEBUFF_STAGES} when their health falls to ${Math.round(GAME_CONFIG.RUNE_BIND_HAGAL_NAUDIZ_HEALTH_THRESHOLD * 100)}% or less (once per combat).`;
}

function healthThresholdBuffAllText() {
    return `When this väsen's health falls to ${Math.round(GAME_CONFIG.RUNE_BIND_FEHU_WYNJA_HEALTH_THRESHOLD * 100)}% or less, raises all attribute stages by ${GAME_CONFIG.RUNE_BIND_FEHU_WYNJA_BUFF_STAGES} (once per combat)`;
}

function convertedAttackBoostText(convertRune) {
    const type = convertRune === 'ANSUZ' ? 'Strength' : 'Wisdom';
    return `This väsen's ${type} attacks cost ${Math.round(GAME_CONFIG.RUNE_BIND_URUZ_CONVERTED_COST_INCREASE * 100)}% more megin and deal ${Math.round(GAME_CONFIG.RUNE_BIND_URUZ_CONVERTED_DAMAGE_BOOST * 100)}% more damage`;
}

// Builds a Fehu/Naudiz/Mannaz-style bindrune: `triggerText` describes when it rolls,
// `chanceKey` names the GAME_CONFIG proc chance, and `procRune` decides what happens.
function makeProcBindRune(triggerRune, procRune, type, triggerText, chanceKey) {
    return {
        runes: [triggerRune, procRune],
        type: type,
        procRune: procRune,
        get effectText() {
            const chance = Math.round(GAME_CONFIG[chanceKey] * 100);
            const effect = BIND_RUNE_PROC_EFFECTS[procRune];
            let outcome;
            if (effect.kind === 'buff') {
                outcome = `raise its ${effect.attributes.join(' and ')} attributes by ${GAME_CONFIG.RUNE_BIND_PROC_BUFF_STAGES} stage`;
            } else if (effect.kind === 'heal') {
                outcome = `heal it by ${Math.round(GAME_CONFIG.RUNE_BIND_PROC_HEAL_PERCENT * 100)}%`;
            } else {
                outcome = `lower a random enemy attribute by ${GAME_CONFIG.RUNE_BIND_PROC_DEBUFF_STAGES} stage`;
            }
            return `When this väsen ${triggerText}, it has a ${chance}% chance to ${outcome}`;
        },
        symbols: `${RUNES[triggerRune].symbol}${RUNES[procRune].symbol}`,
        names: `${RUNES[triggerRune].name} ${RUNES[procRune].name}`
    };
}

// Returns an array of active bindrune definitions for a given VasenInstance.
// A bindrune is active only when the väsen has BOTH runes in the pair equipped.
// Two equipped runes with no bindrune of their own form the generic bindrune
// (makeGenericBindRune) instead, so a väsen with two runes always has one.
// The returned objects are shallow copies with `symbols` and `names` recomputed
// to follow the order the runes actually appear in vasen.runes (i.e. the order
// the player equipped them), rather than the fixed order baked into BIND_RUNES.
function getActiveBindRunes(vasen) {
    if (!vasen || !vasen.runes) return [];
    // Empty slots are stored as null placeholders: only real runes count
    const equipped = vasen.runes.filter(r => r && RUNES[r]);
    if (equipped.length < 2) return [];

    const withEquipOrder = br => {
        // Order the pair's rune IDs the same way they appear in vasen.runes
        const orderedIds = equipped.filter(r => br.runes.includes(r));
        return {
            ...br,
            symbols: orderedIds.map(id => RUNES[id].symbol).join(''),
            names: orderedIds.map(id => RUNES[id].name).join(' ')
        };
    };

    const active = BIND_RUNES.filter(br => br.runes.every(r => equipped.includes(r)));
    if (active.length === 0) {
        return [withEquipOrder(makeGenericBindRune(equipped[0], equipped[1]))];
    }
    return active.map(withEquipOrder);
}

// Returns the bindrune two runes form when equipped together: their defined
// bindrune, or the generic one (with `runes` set) when they have none.
function getBindRuneForPair(runeA, runeB) {
    const br = BIND_RUNES.find(b => b.runes.includes(runeA) && b.runes.includes(runeB));
    return br || makeGenericBindRune(runeA, runeB);
}

// Returns the active Uruz + Ansuz / Uruz + Raido bindrune if it applies to this
// skill (the skill is one the partner rune converts), or null.
function getConvertedAttackBindRune(vasen, skillName) {
    const br = getActiveBindRuneOfType(vasen, 'converted_attack_boost');
    const skill = ABILITIES[skillName];
    return br && skill && skill.type === br.convertedType ? br : null;
}

// Returns the active elemental conversion bindrune for a given VasenInstance
// (if any), or null. Only the first match is returned since a väsen can only
// equip two runes and therefore only one elemental conversion pair at a time.
function getElementConversionBindRune(vasen) {
    return getActiveBindRunes(vasen).find(br => br.type === 'element_conversion') || null;
}

// Returns true if the väsen has the ANSUZ + RAIDO use_best_stat bindrune active.
function hasUseBestStatBindRune(vasen) {
    return getActiveBindRunes(vasen).some(br => br.type === 'use_best_stat');
}

// Returns true if the väsen has the GIFU + MANNAZ mannaz_team_heal bindrune active.
function hasMannazTeamHealBindRune(vasen) {
    return getActiveBindRunes(vasen).some(br => br.type === 'mannaz_team_heal');
}

// Returns true if the väsen has the INGUZ + DAGAZ enter_battlefield_debuff bindrune active.
function hasEnterBattlefieldDebuffBindRune(vasen) {
    return getActiveBindRunes(vasen).some(br => br.type === 'enter_battlefield_debuff');
}

// Returns true if the väsen has the JERA + ODAL low_cost_random_buff bindrune active.
function hasLowCostRandomBuffBindRune(vasen) {
    return getActiveBindRunes(vasen).some(br => br.type === 'low_cost_random_buff');
}

// Returns true if the väsen has the FEHU + WYNJA or ODAL + WYNJA health_threshold_buff_all bindrune active.
function hasHealthThresholdBuffAllBindRune(vasen) {
    return getActiveBindRunes(vasen).some(br => br.type === 'health_threshold_buff_all');
}

// Returns true if the väsen has the URUZ + THURS thurs_megin_gain bindrune active.
function hasThursMeginGainBindRune(vasen) {
    return getActiveBindRunes(vasen).some(br => br.type === 'thurs_megin_gain');
}

// Returns true if the väsen has the HAGAL + NAUDIZ or HAGAL + INGUZ enemy_health_threshold_debuff_all bindrune active.
function hasEnemyHealthThresholdDebuffAllBindRune(vasen) {
    return getActiveBindRunes(vasen).some(br => br.type === 'enemy_health_threshold_debuff_all');
}

// Returns true if the väsen has the DAGAZ + JERA dagaz_extended bindrune active.
function hasDagazExtendedBindRune(vasen) {
    return getActiveBindRunes(vasen).some(br => br.type === 'dagaz_extended');
}

// Returns the active bindrune of the given type for a väsen (e.g.
// 'wynja_block_strike', 'potent_hit_proc'), or null. A väsen holds two runes,
// so at most one bindrune is active.
function getActiveBindRuneOfType(vasen, type) {
    return getActiveBindRunes(vasen).find(br => br.type === type) || null;
}

// =============================================================================
// Returns the set of rune IDs that are eligible due to bindrune viability,
// independent of whether the rune passes its own solo filter rule.
// For each bindrune pair, both runes in the pair are added to the result set
// when the pair's viability condition is met for this väsen:
//   - Elemental conversion pairs: väsen has the pair's source element as an
//     attack element (including Basic Strike).
//   - ANSUZ + RAIDO: always viable.
//   - GIFU + MANNAZ: väsen has at least one utility skill.
//   - INGUZ + DAGAZ: always viable.
//   - JERA + ODAL: väsen has at least one skill (including utility skills)
//     costing RUNE_ODAL_COST_THRESHOLD megin or less.
//   - FEHU + WYNJA, ODAL + WYNJA: always viable.
//   - URUZ + THURS: always viable.
//   - HAGAL + NAUDIZ, HAGAL + INGUZ: always viable.
//   - DAGAZ + JERA, DAGAZ + THURS, DAGAZ + URUZ, WYNJA + THURS: always viable.
//   - FEHU + proc rune, NAUDIZ + proc rune: always viable.
//   - MANNAZ + proc rune (ANSUZ, RAIDO): väsen has at least one utility skill.
//   - URUZ + ANSUZ / URUZ + RAIDO: väsen has at least one attack the partner
//     rune converts (Ansuz: a strength attack, Raido: a wisdom attack).
//   - GIFU + HAGAL, NAUDIZ + ODAL: always viable.
// The generic bindrune is not in BIND_RUNES and never makes a rune eligible.
// =============================================================================
function getBindRuneEligibleRunes(vasen) {
    const eligible = new Set();
    getViableBindRunes(vasen).forEach(br => br.runes.forEach(runeId => eligible.add(runeId)));
    return eligible;
}

// Two runes worn together do something for this väsen: their defined bindrune
// is viable for it, or they have none and form the generic bindrune (every
// rune adds an attribute to it). A defined bindrune that isn't viable (e.g. an
// element conversion with no attacks of the source element) replaces the
// generic one, so that pair does nothing.
function isRunePairWorthwhile(vasen, runeA, runeB) {
    if (!runeA || !runeB || runeA === runeB) return false;
    const defined = BIND_RUNES.find(br => br.runes.includes(runeA) && br.runes.includes(runeB));
    if (defined) return getViableBindRunes(vasen).includes(defined);
    return !!(getRuneGenericAttribute(runeA) || getRuneGenericAttribute(runeB));
}

// The BIND_RUNES pairs whose viability condition is met for this väsen (see
// getBindRuneEligibleRunes above for the conditions)
function getViableBindRunes(vasen) {
    const viablePairs = [];

    const availableSkills = vasen.getAvailableSkills();

    const attackElements = new Set();
    attackElements.add(vasen.species.element); // Basic Strike always uses own element
    const attackTypes = new Set(); // types of the väsen's attacks (strength, wisdom, mixed)
    availableSkills.forEach(skillName => {
        const skill = ABILITIES[skillName];
        if (!skill || skill.type === ATTACK_TYPES.UTILITY) return;
        attackTypes.add(skill.type);
        if (skill.element) {
            attackElements.add(skill.element);
        }
    });

    const hasUtilitySkill = availableSkills.some(skillName => {
        const skill = ABILITIES[skillName];
        return skill && skill.type === ATTACK_TYPES.UTILITY;
    });

    // Any skill (including utility) costing at or below the Odal threshold
    const hasLowCostSkill = availableSkills.some(skillName => {
        return vasen.getSkillMeginCost(skillName) <= GAME_CONFIG.RUNE_ODAL_COST_THRESHOLD;
    });

    BIND_RUNES.forEach(br => {
        let viable = false;

        switch (br.type) {
            case 'element_conversion':
                viable = attackElements.has(br.sourceElement);
                break;
            case 'use_best_stat': // ANSUZ + RAIDO
                viable = true;
                break;
            case 'mannaz_team_heal': // GIFU + MANNAZ
                viable = hasUtilitySkill;
                break;
            case 'enter_battlefield_debuff': // INGUZ + DAGAZ
                viable = true;
                break;
            case 'low_cost_random_buff': // JERA + ODAL
                viable = hasLowCostSkill;
                break;
            case 'health_threshold_buff_all': // FEHU + WYNJA, ODAL + WYNJA
                viable = true;
                break;
            case 'thurs_megin_gain': // URUZ + THURS
                viable = true;
                break;
            case 'utility_skill_proc': // MANNAZ + proc rune
                viable = hasUtilitySkill;
                break;
            case 'converted_attack_boost': // URUZ + ANSUZ, URUZ + RAIDO
                viable = attackTypes.has(br.convertedType);
                break;
            case 'enemy_health_threshold_debuff_all': // HAGAL + NAUDIZ, HAGAL + INGUZ
            case 'dagaz_extended':                    // DAGAZ + JERA
            case 'enter_battlefield_strike':          // DAGAZ + THURS
            case 'enter_battlefield_megin':           // DAGAZ + URUZ
            case 'wynja_block_strike':                // WYNJA + THURS
            case 'potent_hit_proc':                   // FEHU + proc rune
            case 'weak_hit_proc':                     // NAUDIZ + proc rune
            case 'knockout_ally_buff':                // GIFU + HAGAL
            case 'non_potent_odal':                   // NAUDIZ + ODAL
                viable = true;
                break;
            default:
                viable = false;
        }

        if (viable) viablePairs.push(br);
    });

    return viablePairs;
}

// =============================================================================
// Returns true if a rune passes its own standalone usefulness check for this
// väsen, independent of any bindrune pairing consideration. This is the
// "solo" filter - a rune that only makes sense as half of a bindrune pair
// (e.g. KAUNAN for a väsen with no Fire attacks, valid only alongside ALGIZ's
// Nature->Fire conversion) will return false here even though it may still
// be considered "valid" overall via getValidRunesForVasen for display/manual
// equip purposes.
// =============================================================================
function isRuneSoloValidForVasen(vasen, runeId) {
    const availableSkills = vasen.getAvailableSkills();

    // Collect all elements the väsen can attack with
    const attackElements = new Set();
    attackElements.add(vasen.species.element); // Basic Strike always uses own element

    let hasStrengthAttack = false;
    let hasWisdomAttack   = false;
    let hasUtilitySkill = false;

    availableSkills.forEach(skillName => {
        const skill = ABILITIES[skillName];
        if (!skill) return;

        if (skill.type === ATTACK_TYPES.UTILITY) {
            hasUtilitySkill = true;
        } else {
            if (skill.element) attackElements.add(skill.element);
            // MIXED attacks (e.g. Basic Strike) split 50/50 between both attributes and are
            // not converted by ANSUZ or RAIDO, so they do not count as pure Strength
            // or pure Wisdom attacks for the purpose of those rune checks.
            if (skill.type === ATTACK_TYPES.STRENGTH) hasStrengthAttack = true;
            if (skill.type === ATTACK_TYPES.WISDOM)   hasWisdomAttack   = true;
        }
    });

    switch (runeId) {
        // Element damage boost runes - only useful if the väsen has attacks of that element
        case 'KAUNAN': return attackElements.has(ELEMENTS.FIRE);
        case 'PERTHO': return attackElements.has(ELEMENTS.EARTH);
        case 'TYR':    return attackElements.has(ELEMENTS.WIND);
        case 'BJARKA': return attackElements.has(ELEMENTS.NATURE);
        case 'LAGUZ':  return attackElements.has(ELEMENTS.WATER);

        // Element proc buff runes - same requirement
        case 'EIHWAZ': return attackElements.has(ELEMENTS.EARTH);
        case 'SOL':    return attackElements.has(ELEMENTS.FIRE);
        case 'EHWAZ':  return attackElements.has(ELEMENTS.WIND);
        case 'ISAZ':   return attackElements.has(ELEMENTS.WATER);
        case 'ALGIZ':  return attackElements.has(ELEMENTS.NATURE);

        // Utility heal rune - only useful if the väsen has at least one utility skill
        case 'MANNAZ': return hasUtilitySkill;

        // Attack-type conversion runes - counted as useful if the väsen has attacks of the
        // source type AND the other stat is strictly higher, so they will often convert.
        case 'ANSUZ':  // Converts Strength attacks → uses Wisdom instead
            return hasStrengthAttack && vasen.calculateAttribute('wisdom') > vasen.calculateAttribute('strength');
        case 'RAIDO':  // Converts Wisdom attacks → uses Strength instead
            return hasWisdomAttack && vasen.calculateAttribute('strength') > vasen.calculateAttribute('wisdom');

        // Low-cost damage boost rune - only useful if at least one *damaging* skill
        // costs at or below the threshold after the same-element megin discount.
        // Utility skills deal no damage, so they don't qualify.
        case 'ODAL': {
            return availableSkills.some(skillName => {
                const skill = ABILITIES[skillName];
                if (!skill || skill.type === ATTACK_TYPES.UTILITY) return false;
                return vasen.getSkillMeginCost(skillName) <= GAME_CONFIG.RUNE_ODAL_COST_THRESHOLD;
            });
        }

        // Buff-sharing rune - only useful if the väsen has at least one skill that
        // raises attributes (buff or Tyr's Sacrifice), or if its family passive raises
        // attributes (Ande: Ethereal Surge, Odjur: Bestial Rage, Drake: Draconic
        // Resilience, Troll: Troll Theft).
        case 'GIFU': {
            const familiesWithBuffPassive = [FAMILIES.ANDE, FAMILIES.ODJUR, FAMILIES.DRAKE, FAMILIES.TROLL];
            if (familiesWithBuffPassive.includes(vasen.species.family)) return true;
            return availableSkills.some(skillName => {
                const skill = ABILITIES[skillName];
                if (!skill || !skill.effect) return false;
                return skill.effect.type === 'buff' || skill.effect.type === 'tyrs_sacrifice';
            });
        }

        // All other runes are universally applicable
        default: return true;
    }
}

// =============================================================================
// Returns the subset of RUNE_LIST that pass isRuneSoloValidForVasen for this
// väsen - i.e. runes that are genuinely useful equipped alone, with no
// bindrune partner required. Use this pool anywhere a rune might be equipped
// by itself (e.g. Auto Equip Runes' solo candidates, single-rune-slot väsen).
// =============================================================================
function getSoloValidRunesForVasen(vasen) {
    return RUNE_LIST.filter(runeId => isRuneSoloValidForVasen(vasen, runeId));
}

// =============================================================================
// Returns the subset of RUNE_LIST that are useful for a given VasenInstance.
// A rune is included if it passes its own solo filter rule (isRuneSoloValidForVasen),
// OR if it is part of a bindrune pair whose viability condition is met for this
// väsen (see getBindRuneEligibleRunes above). This broader set is intended for
// display/manual-equip contexts (e.g. the rune equip modal), where showing a
// bind-rune-only-eligible rune makes sense even before its partner is equipped.
// It should NOT be used to pick a rune to equip alone (see getSoloValidRunesForVasen).
// =============================================================================
function getValidRunesForVasen(vasen) {
    const bindRuneEligible = getBindRuneEligibleRunes(vasen);
    return RUNE_LIST.filter(runeId => bindRuneEligible.has(runeId) || isRuneSoloValidForVasen(vasen, runeId));
}

// =============================================================================
// 8l-ui-explore.js - Explore Journey Animation
// =============================================================================
// A short scene shown between pressing Explore and the result dialogue: the
// player's face (Player Profile) walks through the current zone while the
// zone's picture scrolls past, then stops and reacts to what was found
// ("!" for a väsen, the item / rune / well icon otherwise).
//
// The result is rolled (and saved) before the scene starts, so closing the
// page mid-walk changes nothing. Clicking the scene or pressing Enter, Space
// or Escape skips ahead. Settings > Quick Explore turns the scene off, and
// reduced motion (system setting) makes it a brief, still glimpse.
// Styles: styles/18-style-explore.css

const EXPLORE_JOURNEY_WALK_MS = 1000;   // walking through the zone
const EXPLORE_JOURNEY_REVEAL_MS = 600;  // stopped, reacting to the find
const EXPLORE_JOURNEY_REDUCED_MS = 350; // whole scene with reduced motion

// Repeat explores (pressing Next on a find, or exploring again shortly after
// the last walk ended) get a much shorter scene, so streaks of finds stay quick
const EXPLORE_JOURNEY_REPEAT_WALK_MS = 350;
const EXPLORE_JOURNEY_REPEAT_REVEAL_MS = 350;
const EXPLORE_JOURNEY_REPEAT_WINDOW_MS = 8000;

// Walking captions; {zone} becomes the zone's name
const EXPLORE_JOURNEY_LINES = [
    'Wandering through {zone}…',
    'Following tracks in {zone}…',
    'Searching {zone}…',
    'Listening for väsen in {zone}…',
    'Venturing deeper into {zone}…'
];

// What the player notices when they stop, by result type
const EXPLORE_JOURNEY_REVEALS = {
    vasen: { caption: 'Something stirs…',        tone: 'danger' },
    item:  { caption: 'You spot something…',     tone: 'gold' },
    rune:  { caption: 'A rune glimmers…',        tone: 'gold' },
    well:  { caption: 'You hear running water…', tone: 'positive' }
};

UIController.prototype.isQuickExploreEnabled = function() {
    return localStorage.getItem('quickExplore') === 'true';
};

UIController.prototype.toggleQuickExplore = function(enabled) {
    localStorage.setItem('quickExplore', enabled ? 'true' : 'false');
};

UIController.prototype.isExploreJourneyActive = function() {
    return !!this.exploreJourney;
};

// Play the scene for an explore result, then call onDone (once).
// options.repeat (or exploring again soon after the last scene) plays it shorter.
UIController.prototype.playExploreJourney = function(result, options, onDone) {
    if (this.isQuickExploreEnabled() || !result) {
        if (result) Sound.play(FIND_SOUNDS[result.type]);
        onDone();
        return;
    }

    const reducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const zone = ZONES[gameState.currentZone] || {};
    const reveal = EXPLORE_JOURNEY_REVEALS[result.type] || { caption: 'You find something…', tone: 'gold' };
    const line = EXPLORE_JOURNEY_LINES[Math.floor(Math.random() * EXPLORE_JOURNEY_LINES.length)]
        .replace('{zone}', zone.name || 'the wilds');

    const overlay = document.createElement('div');
    overlay.className = 'explore-journey' + (reducedMotion ? ' reduced-motion' : '');
    overlay.setAttribute('role', 'status');
    overlay.setAttribute('aria-live', 'polite');
    const isRepeat = !!options.repeat ||
        (Date.now() - (this.lastExploreJourneyEnd || 0) < EXPLORE_JOURNEY_REPEAT_WINDOW_MS);
    const walkMs = isRepeat ? EXPLORE_JOURNEY_REPEAT_WALK_MS : EXPLORE_JOURNEY_WALK_MS;
    const revealMs = isRepeat ? EXPLORE_JOURNEY_REPEAT_REVEAL_MS : EXPLORE_JOURNEY_REVEAL_MS;
    overlay.style.setProperty('--journey-walk-ms', `${walkMs}ms`);
    overlay.innerHTML = `
        <div class="journey-card">
            <div class="journey-scene">
                <div class="journey-bg"${zone.image ? ` style="background-image: url('${zone.image}')"` : ''}></div>
                <div class="journey-ground"></div>
                <div class="journey-walker">
                    <div class="journey-reveal tone-${reveal.tone}">${this.getExploreRevealHTML(result)}</div>
                    <div class="journey-face">${playerFaceSVG(gameState.playerFace, gameState.achievements)}</div>
                    <div class="journey-shadow"></div>
                    <span class="journey-dust d1"></span>
                    <span class="journey-dust d2"></span>
                    <span class="journey-dust d3"></span>
                </div>
            </div>
            <p class="journey-caption">${line}</p>
            <p class="journey-skip-hint">Click to skip</p>
        </div>
    `;
    document.body.appendChild(overlay);

    const journey = { overlay, timers: [], stage: 'walk', onDone, revealMs, findSound: FIND_SOUNDS[result.type] };
    this.exploreJourney = journey;
    if (this.exploreBtn) this.exploreBtn.disabled = true;

    // Skip ahead: walking -> reveal -> done. Keys are swallowed while the scene
    // is up so a focused button behind it (Tab + Enter) can't act meanwhile.
    journey.onClick = (e) => {
        e.stopPropagation();
        this.advanceExploreJourney();
    };
    journey.onKey = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.repeat) return;
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') this.advanceExploreJourney();
    };
    overlay.addEventListener('click', journey.onClick);
    document.addEventListener('keydown', journey.onKey, true);

    // Next frame, so the entrance transition runs
    requestAnimationFrame(() => overlay.classList.add('visible'));

    if (reducedMotion) {
        this.showExploreReveal(reveal);
        journey.timers.push(setTimeout(() => this.finishExploreJourney(), EXPLORE_JOURNEY_REDUCED_MS));
    } else {
        journey.stopSteps = Sound.play('steps');
        journey.timers.push(setTimeout(() => this.advanceExploreJourney(), walkMs));
    }
    journey.reveal = reveal;
};

// A text character (!, rune) as an SVG, centred on its drawn shape. Centring
// the text box instead leaves glyphs off-centre, differently for each font.
function getCenteredGlyphSVG(glyph, size, weight = 400) {
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.font = `${weight} ${size}px ${getComputedStyle(document.body).fontFamily}`;
    ctx.textAlign = 'center';
    const m = ctx.measureText(glyph);
    const x = 15 + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2;
    const y = 15 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
    return `<svg viewBox="0 0 30 30" width="30" height="30" fill="currentColor" aria-hidden="true"><text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${weight}">${glyph}</text></svg>`;
}

// The icon that pops up above the player's head
UIController.prototype.getExploreRevealHTML = function(result) {
    switch (result.type) {
        case 'vasen': return getCenteredGlyphSVG('!', 21, 800);
        case 'rune': {
            const rune = RUNES[result.runeId];
            return rune ? getCenteredGlyphSVG(rune.symbol, 19) : uiIcon('runes', 22);
        }
        case 'item': return uiIcon('items', 22);
        case 'well': return uiIcon('heal', 22);
        default:     return getCenteredGlyphSVG('?', 21, 800);
    }
};

UIController.prototype.advanceExploreJourney = function() {
    const journey = this.exploreJourney;
    if (!journey) return;
    if (journey.stage === 'walk') {
        journey.timers.forEach(clearTimeout);
        journey.timers = [];
        this.showExploreReveal(journey.reveal);
        journey.timers.push(setTimeout(() => this.finishExploreJourney(), journey.revealMs));
    } else {
        this.finishExploreJourney();
    }
};

UIController.prototype.showExploreReveal = function(reveal) {
    const journey = this.exploreJourney;
    if (!journey) return;
    journey.stage = 'reveal';
    if (journey.stopSteps) journey.stopSteps(); // skipped mid-walk: no footsteps after stopping
    Sound.play(journey.findSound);
    journey.overlay.classList.add('revealed', `found-${reveal.tone}`);
    const caption = journey.overlay.querySelector('.journey-caption');
    if (caption) caption.textContent = reveal.caption;
};

UIController.prototype.finishExploreJourney = function() {
    const journey = this.exploreJourney;
    if (!journey) return;
    this.exploreJourney = null;
    this.lastExploreJourneyEnd = Date.now();
    journey.timers.forEach(clearTimeout);
    document.removeEventListener('keydown', journey.onKey, true);
    journey.overlay.removeEventListener('click', journey.onClick);
    journey.overlay.classList.add('leaving');
    setTimeout(() => journey.overlay.remove(), 200);
    this.updateExploreButton();
    journey.onDone();
};

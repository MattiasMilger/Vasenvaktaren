// =============================================================================
// 0-core-audio.js - Sound effects, generated in code (Web Audio API)
// =============================================================================
// No audio files: every sound is built from simple tones and noise.
// Usage: Sound.play('hit') -> returns a function that stops the sound early.
// Unknown names are ignored. To swap a sound for a recorded file later,
// replace its recipe in SOUNDS.
// On/off is stored in localStorage ('soundEnabled'); on by default.
// Volume (0-100) is stored in 'soundVolume'; 100 by default.
//
// Style: soft and low. Only sine/triangle waves, notes mostly below ~700 Hz,
// and everything passes through a gentle low-pass filter so nothing is shrill.

// Reads a 0-100 volume setting from localStorage (sound effects and music)
function readVolume(key, fallback = 100) {
    const value = parseInt(localStorage.getItem(key), 10);
    return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : fallback;
}

// Turns a 0-100 volume slider value into a gain multiplier. Hearing is
// logarithmic, so the slider is linear in decibels: 100% = 0 dB, and each
// step down lowers the level by the same number of dB, reaching
// -VOLUME_RANGE_DB just above 0%. 0% is silence.
const VOLUME_RANGE_DB = 40;
function volumeToGain(percent) {
    if (percent <= 0) return 0;
    return Math.pow(10, ((percent / 100 - 1) * VOLUME_RANGE_DB) / 20);
}

const Sound = (() => {
    const STORAGE_KEY = 'soundEnabled';
    const VOLUME_KEY = 'soundVolume';
    const MASTER_VOLUME = 0.35;
    const MASTER_LOWPASS_HZ = 3500;  // takes the edge off every sound
    const REPEAT_GUARD_MS = 120;     // the same sound twice within this is played once

    let ctx = null;
    let master = null;
    let out = null;                  // where the sound being built connects to
    const lastPlayed = {};

    function getContext() {
        if (!ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return null;
            ctx = new AudioCtx();
            const lowpass = ctx.createBiquadFilter();
            lowpass.type = 'lowpass';
            lowpass.frequency.value = MASTER_LOWPASS_HZ;
            master = ctx.createGain();
            master.gain.value = MASTER_VOLUME;
            master.connect(lowpass).connect(ctx.destination);
        }
        // Browsers start audio suspended until the player interacts with the page
        if (ctx.state === 'suspended') ctx.resume();
        return ctx;
    }

    // One tone: frequency glides from `freq` to `to` with a soft attack and fade-out
    function tone({ freq, to = freq, type = 'sine', start = 0, dur = 0.15, vol = 0.3 }) {
        const t0 = ctx.currentTime + start;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t0);
        if (to !== freq) osc.frequency.exponentialRampToValueAtTime(to, t0 + dur);
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(gain).connect(out);
        osc.start(t0);
        osc.stop(t0 + dur + 0.02);
    }

    // A burst of low-passed noise (impacts, footsteps, whooshes)
    function noise({ start = 0, dur = 0.12, vol = 0.3, filter = 1000, to = filter }) {
        const t0 = ctx.currentTime + start;
        const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(filter, t0);
        if (to !== filter) lp.frequency.exponentialRampToValueAtTime(to, t0 + dur);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(vol, t0);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        src.connect(lp).connect(gain).connect(out);
        src.start(t0);
    }

    // Notes played one after another (jingles)
    function melody(notes, { type = 'triangle', step = 0.11, dur = 0.25, vol = 0.2, start = 0 } = {}) {
        notes.forEach((freq, i) => tone({ freq, type, start: start + i * step, dur, vol }));
    }

    // Note frequencies (Hz), low-to-mid register
    const D3 = 147, Eb3 = 156, G3 = 196, A3 = 220, C4 = 262, D4 = 294, E4 = 330,
          G4 = 392, A4 = 440, B4 = 494, C5 = 523, D5 = 587, E5 = 659, G5 = 784;

    const SOUNDS = {
        // Interface
        click:     () => tone({ freq: 300, to: 240, dur: 0.035, vol: 0.05 }),
        success:   () => melody([G4, C5], { step: 0.08, dur: 0.22, vol: 0.13 }),
        error:     () => { tone({ freq: G3, type: 'triangle', dur: 0.16, vol: 0.16 });
                           tone({ freq: 185, type: 'triangle', dur: 0.16, vol: 0.12 }); },
        achievement: () => melody([E4, G4, B4, E5], { step: 0.1, dur: 0.45, vol: 0.16 }),
        rune:      () => { tone({ freq: D4, dur: 0.4, vol: 0.12 });
                           tone({ freq: A4, start: 0.04, dur: 0.4, vol: 0.09 }); },

        // Exploring: footsteps while walking, then what was found
        steps:     () => [0, 0.25, 0.5, 0.75].forEach(start =>
                           noise({ start, dur: 0.07, vol: 0.22, filter: 380, to: 180 })),
        findVasen: () => { tone({ freq: D3, dur: 0.6, vol: 0.22 });
                           tone({ freq: Eb3, dur: 0.6, vol: 0.16 });
                           noise({ dur: 0.5, vol: 0.12, filter: 200, to: 600 }); },
        findItem:  () => melody([G4, C5], { step: 0.09, dur: 0.28, vol: 0.16 }),
        findRune:  () => melody([E4, B4, E5], { type: 'sine', step: 0.07, dur: 0.6, vol: 0.11 }),
        findWell:  () => { tone({ freq: 300, to: 560, dur: 0.09, vol: 0.16 });
                           tone({ freq: 400, to: 700, start: 0.13, dur: 0.09, vol: 0.13 });
                           tone({ freq: 260, to: 480, start: 0.27, dur: 0.1, vol: 0.12 }); },

        // Combat
        hit:       () => { noise({ dur: 0.1, vol: 0.32, filter: 1200, to: 250 });
                           tone({ freq: 150, to: 80, dur: 0.12, vol: 0.32 }); },
        hitPotent: () => { noise({ dur: 0.16, vol: 0.42, filter: 1800, to: 300 });
                           tone({ freq: 180, to: 60, type: 'triangle', dur: 0.18, vol: 0.34 }); },
        hitWeak:   () => { noise({ dur: 0.07, vol: 0.22, filter: 500, to: 200 });
                           tone({ freq: 120, to: 100, dur: 0.08, vol: 0.2 }); },
        knockout:  () => { noise({ dur: 0.4, vol: 0.42, filter: 1500, to: 100 });
                           tone({ freq: 160, to: 40, type: 'triangle', dur: 0.45, vol: 0.32 }); },
        debuff:    () => tone({ freq: E4, to: G3, type: 'triangle', dur: 0.25, vol: 0.16 }),
        utility:   () => melody([G4, C5], { type: 'sine', step: 0.08, dur: 0.25, vol: 0.14 }),
        swap:      () => noise({ dur: 0.2, vol: 0.2, filter: 300, to: 1400 }),
        victory:   () => melody([C4, E4, G4, C5], { step: 0.12, dur: 0.38, vol: 0.2 }),
        defeat:    () => melody([E4, D4, C4, G3], { type: 'sine', step: 0.2, dur: 0.45, vol: 0.22 }),
        levelup:   () => melody([G4, B4, D5], { step: 0.09, dur: 0.28, vol: 0.16 }),
        tame:      () => melody([G4, B4, D5, G5], { type: 'sine', step: 0.09, dur: 0.45, vol: 0.14, start: 0.6 })
    };

    const noop = () => {};

    return {
        // Shared audio graph for the background music (0-core-music.js), so it
        // passes through the same soft low-pass. Only call after a user gesture.
        getAudio() {
            try {
                return getContext() ? { ctx, master } : null;
            } catch (e) {
                return null;
            }
        },
        isEnabled() {
            return localStorage.getItem(STORAGE_KEY) !== 'false';
        },
        setEnabled(enabled) {
            localStorage.setItem(STORAGE_KEY, enabled ? 'true' : 'false');
            if (enabled) this.play('success');
        },
        // Volume 0-100, stored in localStorage ('soundVolume'); 100 by default
        getVolume() {
            return readVolume(VOLUME_KEY);
        },
        setVolume(percent) {
            localStorage.setItem(VOLUME_KEY, String(percent));
        },
        play(name) {
            if (!this.isEnabled() || !SOUNDS[name]) return noop;
            const volume = volumeToGain(this.getVolume());
            if (volume <= 0) return noop;
            const now = Date.now();
            if (now - (lastPlayed[name] || 0) < REPEAT_GUARD_MS) return noop;
            lastPlayed[name] = now;
            try {
                if (!getContext()) return noop;
                // Each sound gets its own volume node, so it can be cut off early
                const bus = ctx.createGain();
                bus.gain.value = volume;
                bus.connect(master);
                out = bus;
                SOUNDS[name]();
                return () => {
                    try {
                        bus.gain.setTargetAtTime(0, ctx.currentTime, 0.02);
                        setTimeout(() => bus.disconnect(), 150);
                    } catch (e) { /* ignore */ }
                };
            } catch (e) {
                return noop; // sound is never allowed to break the game
            }
        }
    };
})();

// Combat hit matchup -> sound name (used by the combat onHit callback)
const HIT_SOUNDS = { POTENT: 'hitPotent', WEAK: 'hitWeak', KNOCKOUT: 'knockout', DEBUFF: 'debuff', NEUTRAL: 'hit' };

// Explore result type -> sound name (8l-ui-explore.js)
const FIND_SOUNDS = { vasen: 'findVasen', item: 'findItem', rune: 'findRune', well: 'findWell' };

// On-screen message type -> sound name (ui.showMessage)
const MESSAGE_SOUNDS = { error: 'error', success: 'success', achievement: 'achievement' };

// Soft click on every button press
document.addEventListener('click', (e) => {
    if (e.target.closest('button, .btn')) Sound.play('click');
}, true);

// =============================================================================
// 0-core-music.js - Atmospheric background music, generated in code (Web Audio)
// =============================================================================
// No audio files: a soft drone, frame drums and the odd pentatonic note.
// Usage: Music.setMood('menu' | 'explore' | 'combat' | 'guardian' | null).
// Changing mood crossfades; null fades to silence. Uses the audio graph of Sound
// (0-core-audio.js), so it shares the same gentle low-pass filter.
// On/off is stored in localStorage ('musicEnabled'); on by default.
// Volume (0-100) is stored in 'musicVolume'; 100 by default.
//
// Browsers only allow audio after the player interacts with the page, so
// nothing starts until the first click or key press.

const Music = (() => {
    const STORAGE_KEY = 'musicEnabled';
    const VOLUME_KEY = 'musicVolume';
    const MUSIC_VOLUME = 0.55;   // relative to the sound effects
    const FADE_IN_S = 2.5;
    const FADE_OUT_S = 1.2;
    const LOOKAHEAD_S = 0.3;     // how far ahead drum hits are scheduled
    const TICK_MS = 80;
    const STEPS_PER_BAR = 8;     // eighth notes

    // D minor pentatonic, low-to-mid register
    const D2 = 73.4, Ab2 = 103.8, A2 = 110, D3 = 146.8, A3 = 220,
          D4 = 293.7, F4 = 349.2, G4 = 392, A4 = 440, C5 = 523.3;

    // Each mood: tempo, a held drone, a drum pattern (step -> hit) and how
    // often a quiet melody note drifts in. `chance` makes a hit optional, so
    // the bars never repeat exactly.
    const MOODS = {
        // Main menu and other screens outside the game: drone and a rare drum
        menu: {
            bpm: 56,
            drone: [[D3, 0.05], [A3, 0.035]],
            droneLowpass: 600,
            pattern: {
                0: { hit: 'deep', vol: 0.18, chance: 0.5 }
            },
            notes: [D4, F4, G4, A4, C5], noteChance: 0.55, noteVol: 0.045, noteDur: 3
        },
        explore: {
            bpm: 66,
            drone: [[D3, 0.06], [A3, 0.04]],
            droneLowpass: 700,
            pattern: {
                0: { hit: 'deep', vol: 0.30 },
                4: { hit: 'deep', vol: 0.14, chance: 0.7 },
                6: { hit: 'tap',  vol: 0.07, chance: 0.3 }
            },
            notes: [D4, F4, G4, A4, C5], noteChance: 0.45, noteVol: 0.05, noteDur: 2.4
        },
        combat: {
            bpm: 100,
            drone: [[D2, 0.08], [A2, 0.05], [D3, 0.025]],
            droneLowpass: 500,
            pattern: {
                0: { hit: 'deep', vol: 0.36 },
                2: { hit: 'tap',  vol: 0.09 },
                3: { hit: 'deep', vol: 0.22 },
                5: { hit: 'tap',  vol: 0.09, chance: 0.6 },
                6: { hit: 'deep', vol: 0.26 },
                7: { hit: 'tap',  vol: 0.07, chance: 0.5 }
            },
            notes: [D4, F4, A4], noteChance: 0.25, noteVol: 0.04, noteDur: 1.4
        },
        // Guardians and the Endless Tower: faster, darker, with a deep boom
        guardian: {
            bpm: 108,
            drone: [[D2, 0.09], [Ab2, 0.04], [D3, 0.025]],
            droneLowpass: 450,
            pattern: {
                0: { hit: 'boom', vol: 0.40 },
                1: { hit: 'tap',  vol: 0.06, chance: 0.5 },
                2: { hit: 'tap',  vol: 0.09 },
                3: { hit: 'deep', vol: 0.24 },
                4: { hit: 'boom', vol: 0.26 },
                5: { hit: 'tap',  vol: 0.09 },
                6: { hit: 'deep', vol: 0.28 },
                7: { hit: 'tap',  vol: 0.08, chance: 0.7 }
            },
            notes: [D4, F4], noteChance: 0.2, noteVol: 0.035, noteDur: 1.2
        }
    };

    let mood = 'menu';           // the mood the game wants (the page opens on the main menu)
    let layer = null;            // what is playing now
    let unlocked = false;        // set by the first user gesture
    let timer = null;
    let noiseBuffer = null;
    let volumeNode = null;       // the player's music volume, shared by all layers

    // --- Instruments -------------------------------------------------------

    function getNoise(ctx) {
        if (!noiseBuffer) {
            noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
            const data = noiseBuffer.getChannelData(0);
            for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        }
        return noiseBuffer;
    }

    // Pitch-dropping sine for the drum body
    function body(ctx, dest, t, from, to, drop, decay, vol) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(from, t);
        osc.frequency.exponentialRampToValueAtTime(to, t + drop);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(vol, t + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);
        osc.connect(gain).connect(dest);
        osc.start(t);
        osc.stop(t + decay + 0.05);
    }

    // Short low-passed noise for the drum skin
    function skin(ctx, dest, t, filter, to, dur, vol) {
        const src = ctx.createBufferSource();
        src.buffer = getNoise(ctx);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(filter, t);
        lp.frequency.exponentialRampToValueAtTime(to, t + dur);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(vol, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(lp).connect(gain).connect(dest);
        src.start(t, Math.random() * 0.8, dur + 0.05);
    }

    const HITS = {
        deep: (ctx, dest, t, vol) => {
            body(ctx, dest, t, 120, 52, 0.3, 0.55, vol);
            skin(ctx, dest, t, 300, 120, 0.08, vol * 0.5);
        },
        tap: (ctx, dest, t, vol) => {
            body(ctx, dest, t, 220, 170, 0.08, 0.12, vol);
            skin(ctx, dest, t, 1200, 400, 0.05, vol * 0.8);
        },
        boom: (ctx, dest, t, vol) => {
            body(ctx, dest, t, 85, 36, 0.5, 1.1, vol);
            skin(ctx, dest, t, 200, 80, 0.15, vol * 0.4);
        }
    };

    // A slow-swelling note, like a bowed string drifting in
    function note(ctx, dest, t, freq, vol, dur) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(vol, t + dur * 0.35);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(gain).connect(dest);
        osc.start(t);
        osc.stop(t + dur + 0.05);
    }

    // Held drone: two slightly detuned oscillators per pitch, slowly breathing
    function startDrone(ctx, dest, def, oscillators) {
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = def.droneLowpass;
        lp.connect(dest);
        def.drone.forEach(([freq, vol], i) => {
            const voice = ctx.createGain();
            voice.gain.value = vol;
            voice.connect(lp);
            [-5, 5].forEach(cents => {
                const osc = ctx.createOscillator();
                osc.type = 'triangle';
                osc.frequency.value = freq;
                osc.detune.value = cents;
                osc.connect(voice);
                oscillators.push(osc);
            });
            // Gentle swell, each pitch at its own slow rate
            const lfo = ctx.createOscillator();
            const depth = ctx.createGain();
            lfo.frequency.value = 0.05 + i * 0.03;
            depth.gain.value = vol * 0.35;
            lfo.connect(depth).connect(voice.gain);
            oscillators.push(lfo);
        });
        oscillators.forEach(osc => osc.start());
    }

    // --- Layers and scheduling ---------------------------------------------

    function startLayer(name) {
        const audio = Sound.getAudio();
        if (!audio) return null;
        const { ctx, master } = audio;
        const def = MOODS[name];
        if (!volumeNode) {
            volumeNode = ctx.createGain();
            volumeNode.gain.value = volumeToGain(Music.getVolume());
            volumeNode.connect(master);
        }
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(MUSIC_VOLUME, ctx.currentTime + FADE_IN_S);
        gain.connect(volumeNode);
        const oscillators = [];
        startDrone(ctx, gain, def, oscillators);
        return {
            name, def, ctx, gain, oscillators,
            step: 0,
            nextTime: ctx.currentTime + 0.5   // let the drone settle first
        };
    }

    function stopLayer(l) {
        if (!l) return;
        const t = l.ctx.currentTime;
        l.gain.gain.cancelScheduledValues(t);
        l.gain.gain.setValueAtTime(Math.max(l.gain.gain.value, 0.0001), t);
        l.gain.gain.exponentialRampToValueAtTime(0.0001, t + FADE_OUT_S);
        l.oscillators.forEach(osc => { try { osc.stop(t + FADE_OUT_S + 0.1); } catch (e) { /* ignore */ } });
        setTimeout(() => { try { l.gain.disconnect(); } catch (e) { /* ignore */ } },
                   (FADE_OUT_S + 0.3) * 1000);
    }

    function tick() {
        if (!layer) return;
        const { ctx, def, gain } = layer;
        const stepDur = 60 / def.bpm / 2;
        // After the tab was in the background, skip missed beats instead of
        // playing them all at once
        if (layer.nextTime < ctx.currentTime - 0.1) layer.nextTime = ctx.currentTime + 0.05;
        while (layer.nextTime < ctx.currentTime + LOOKAHEAD_S) {
            const t = layer.nextTime;
            const hit = def.pattern[layer.step];
            if (hit && (hit.chance === undefined || Math.random() < hit.chance)) {
                HITS[hit.hit](ctx, gain, t, hit.vol);
            }
            if (layer.step === 0 && Math.random() < def.noteChance) {
                const offset = Math.floor(Math.random() * 4) * 2 * stepDur;
                const freq = def.notes[Math.floor(Math.random() * def.notes.length)];
                note(ctx, gain, t + offset, freq, def.noteVol, def.noteDur);
            }
            layer.step = (layer.step + 1) % STEPS_PER_BAR;
            layer.nextTime += stepDur;
        }
    }

    // Bring what is playing in line with the wanted mood and the setting
    function apply() {
        const wanted = Music.isEnabled() && unlocked ? mood : null;
        if ((layer ? layer.name : null) === wanted) return;
        try {
            stopLayer(layer);
            layer = wanted && MOODS[wanted] ? startLayer(wanted) : null;
        } catch (e) {
            layer = null; // music is never allowed to break the game
        }
        if (layer && !timer) timer = setInterval(() => { try { tick(); } catch (e) { /* ignore */ } }, TICK_MS);
        if (!layer && timer) { clearInterval(timer); timer = null; }
    }

    function unlock() {
        if (unlocked) return;
        unlocked = true;
        document.removeEventListener('click', unlock, true);
        document.removeEventListener('keydown', unlock, true);
        apply();
    }
    document.addEventListener('click', unlock, true);
    document.addEventListener('keydown', unlock, true);

    return {
        isEnabled() {
            return localStorage.getItem(STORAGE_KEY) !== 'false';
        },
        setEnabled(enabled) {
            localStorage.setItem(STORAGE_KEY, enabled ? 'true' : 'false');
            apply();
        },
        // Volume 0-100; changes are heard right away
        getVolume() {
            return readVolume(VOLUME_KEY);
        },
        setVolume(percent) {
            localStorage.setItem(VOLUME_KEY, String(percent));
            if (volumeNode) {
                try {
                    volumeNode.gain.setTargetAtTime(volumeToGain(percent),volumeNode.context.currentTime, 0.05);
                } catch (e) { /* ignore */ }
            }
        },
        setMood(name) {
            mood = name;
            apply();
        }
    };
})();

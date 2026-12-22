// Synthesised sound with WebAudio, no audio files: engines with a character per bike and audible gear changes,
// rival engines with pan and doppler, wind, tyre squeal, rain and thunder, weapon-specific hits and an
// original procedural soundtrack (menu + race) generated live from seeded patterns.

// Engine characters: firing harmonics, sub level, lumpiness (V-twin beat), noise roar, idle/redline pitch.
const ENGINES = {
  falke: { harm: [1, 0.55, 0.3, 0.2, 0.1], sub: 0.45, lump: 0.0, roar: 0.35, lo: 42, hi: 190, cut: 0.9 },
  viper: { harm: [1, 0.7, 0.5, 0.25, 0.15, 0.1], sub: 0.35, lump: 0.0, roar: 0.4, lo: 48, hi: 230, cut: 1.0 },
  nomad: { harm: [1, 0.5, 0.65, 0.35, 0.3, 0.2, 0.12], sub: 0.3, lump: 0.0, roar: 0.45, lo: 55, hi: 290, cut: 1.15 },
  blitz: { harm: [1, 0.45, 0.25, 0.6, 0.2, 0.3], sub: 0.7, lump: 0.55, roar: 0.5, lo: 34, hi: 170, cut: 0.85 },  // big twin
  titan: { harm: [1, 0.6, 0.7, 0.5, 0.4, 0.3, 0.25, 0.15], sub: 0.35, lump: 0.0, roar: 0.55, lo: 60, hi: 330, cut: 1.3 },
  phantom: { harm: [1, 0.75, 0.6, 0.55, 0.45, 0.35, 0.3, 0.2, 0.12], sub: 0.3, lump: 0.0, roar: 0.6, lo: 66, hi: 370, cut: 1.45 },
};
const engineOf = (bike) => ENGINES[bike && bike.id] || ENGINES.falke;

export function createAudio() {
  let ctx = null, master = null, sfxBus = null, musicBus = null, verbIn = null, muted = false, musicOn = true;
  let engine = null, rivals = [], wind = null, wind2 = null, squeal = null, rumble = null, rain = null, siren = null;
  let noiseBuf = null;
  const waves = new Map();

  function init() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.8;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.2;
    master.connect(comp).connect(ctx.destination);
    sfxBus = ctx.createGain(); sfxBus.connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = musicOn ? 0.42 : 0; musicBus.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // small room reverb shared by everything (send bus)
    const len = Math.floor(ctx.sampleRate * 1.8);
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const ch = ir.getChannelData(c);
      for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    const conv = ctx.createConvolver(); conv.buffer = ir;
    verbIn = ctx.createGain(); verbIn.gain.value = 0.35;
    verbIn.connect(conv).connect(master);

    engine = makeEngine(ENGINES.falke);
    rivals = [makeEngine(ENGINES.viper, true), makeEngine(ENGINES.nomad, true)];
    wind = makeNoiseLoop('bandpass', 700, 0, 0.6);
    wind2 = makeNoiseLoop('highpass', 3500, 0, 0.5);
    squeal = makeNoiseLoop('bandpass', 2600, 0, 9);
    rumble = makeNoiseLoop('lowpass', 160, 0, 0.8);
    rain = makeNoiseLoop('highpass', 1200, 0, 0.4);
    if (pendingMusic) startMusic(pendingMusic);
  }

  function wave(harm) {
    const key = harm.join(',');
    if (!waves.has(key)) {
      const real = new Float32Array(harm.length + 1), imag = new Float32Array(harm.length + 1);
      harm.forEach((a, i) => { imag[i + 1] = a; });
      waves.set(key, ctx.createPeriodicWave(real, imag));
    }
    return waves.get(key);
  }

  // One engine voice: harmonic oscillator + sub + lumpy AM + filtered roar → drive → lowpass → pan → out.
  function makeEngine(ch, panned = false) {
    const out = ctx.createGain(); out.gain.value = 0;
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.Q.value = 1.4;
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(512);
    for (let i = 0; i < 512; i++) { const x = (i / 511) * 2 - 1; curve[i] = Math.tanh(x * 2.4); }
    shaper.curve = curve;
    const amp = ctx.createGain(); amp.gain.value = 1;
    const o1 = ctx.createOscillator(); o1.setPeriodicWave(wave(ch.harm));
    const o2 = ctx.createOscillator(); o2.type = 'sawtooth';
    const g1 = ctx.createGain(); g1.gain.value = 0.55;
    const g2 = ctx.createGain(); g2.gain.value = ch.sub * 0.5;
    // lumpy idle: AM at half the firing frequency
    const lfo = ctx.createOscillator(); lfo.type = 'sine';
    const lfoG = ctx.createGain(); lfoG.gain.value = ch.lump * 0.5;
    lfo.connect(lfoG).connect(amp.gain);
    // roar: a noise band that follows the rpm
    const ns = ctx.createBufferSource(); ns.buffer = noiseBuf; ns.loop = true;
    const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.Q.value = 1.2;
    const ng = ctx.createGain(); ng.gain.value = 0;
    ns.connect(nf).connect(ng).connect(shaper);
    o1.connect(g1).connect(amp); o2.connect(g2).connect(amp);
    amp.connect(shaper);
    shaper.connect(filter);
    if (pan) filter.connect(pan).connect(out); else filter.connect(out);
    out.connect(sfxBus);
    [o1, o2, lfo].forEach((o) => o.start());
    ns.start(0, Math.random() * 1.5);
    return { out, filter, o1, o2, lfo, lfoG, g2, ng, nf, pan, ch, panned, cutT: 0 };
  }
  function setCharacter(e, ch) {
    if (e.ch === ch) return;
    e.ch = ch;
    e.o1.setPeriodicWave(wave(ch.harm));
    e.lfoG.gain.value = ch.lump * 0.5;
    e.g2.gain.value = ch.sub * 0.5;
  }
  function setEngine(e, rpm, load, vol, pitch = 1) {
    const t = ctx.currentTime;
    const ch = e.ch;
    const f = (ch.lo + rpm * (ch.hi - ch.lo)) * pitch;
    e.o1.frequency.setTargetAtTime(f, t, 0.03);
    e.o2.frequency.setTargetAtTime(f * 0.5, t, 0.03);
    e.lfo.frequency.setTargetAtTime(f * 0.5, t, 0.03);
    e.nf.frequency.setTargetAtTime(f * 3.2, t, 0.05);
    e.ng.gain.setTargetAtTime(ch.roar * (0.15 + load * 0.6) * (0.4 + rpm), t, 0.06);
    e.filter.frequency.setTargetAtTime((300 + rpm * 1800 * ch.cut + load * 900) * (e.panned ? 0.8 : 1), t, 0.05);
    e.out.gain.setTargetAtTime(vol, t, 0.06);
  }

  function makeNoiseLoop(type, freq, vol, q = 0.7) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(f).connect(g).connect(sfxBus); src.start(0, Math.random() * 1.5);
    return { g, f };
  }

  function noiseBurst({ dur = 0.2, freq = 1000, type = 'lowpass', vol = 0.5, q = 1, sweep = 0, delay = 0, attack = 0, wet = 0 }) {
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource(); src.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweep) f.frequency.exponentialRampToValueAtTime(Math.max(30, freq * sweep), t + dur);
    const g = ctx.createGain();
    if (attack) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); }
    else g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f).connect(g).connect(sfxBus);
    if (wet) { const w = ctx.createGain(); w.gain.value = wet; g.connect(w).connect(verbIn); }
    src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }
  function tone({ freq = 440, dur = 0.15, type = 'sine', vol = 0.3, slide = 0, delay = 0, attack = 0.005, wet = 0 }) {
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * slide), t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(sfxBus); o.start(t); o.stop(t + dur + 0.05);
    if (wet) { const w = ctx.createGain(); w.gain.value = wet; g.connect(w).connect(verbIn); }
  }
  // metallic clang: inharmonic partials
  function clang(base, vol, dur, ratios = [1, 2.76, 5.4, 8.93]) {
    ratios.forEach((r, i) => tone({ freq: base * r, dur: dur * (1 - i * 0.15), type: 'sine', vol: vol / (1 + i * 0.7), wet: 0.25 }));
  }

  const SFX = {
    swing: () => noiseBurst({ dur: 0.13, freq: 2400, type: 'bandpass', vol: 0.13, q: 1.5, sweep: 0.4 }),
    hit: () => { noiseBurst({ dur: 0.1, freq: 1100, vol: 0.6 }); tone({ freq: 150, dur: 0.14, type: 'triangle', vol: 0.55, slide: 0.45 }); },
    hitHeavy: () => { noiseBurst({ dur: 0.18, freq: 600, vol: 0.9 }); tone({ freq: 90, dur: 0.22, type: 'square', vol: 0.4, slide: 0.5 }); },
    knockout: () => {
      tone({ freq: 523, dur: 0.12, type: 'square', vol: 0.1 }); tone({ freq: 784, dur: 0.22, type: 'square', vol: 0.1, delay: 0.1 });
      tone({ freq: 60, dur: 0.5, type: 'sine', vol: 0.6, slide: 0.5, wet: 0.3 });
    },
    crash: () => {
      noiseBurst({ dur: 1.0, freq: 3200, vol: 0.75, sweep: 0.1, wet: 0.3 });
      tone({ freq: 70, dur: 0.45, type: 'sine', vol: 0.85, slide: 0.4 });
      noiseBurst({ dur: 0.6, freq: 420, vol: 0.6, delay: 0.22 });
      noiseBurst({ dur: 0.9, freq: 5200, type: 'bandpass', q: 4, vol: 0.22, delay: 0.1, sweep: 0.6 });   // scrape along the tarmac
      clang(310, 0.18, 0.5);
    },
    scrape: () => { noiseBurst({ dur: 0.3, freq: 5000, type: 'bandpass', vol: 0.25, q: 3 }); clang(880, 0.04, 0.2); },
    bump: () => { tone({ freq: 110, dur: 0.1, type: 'triangle', vol: 0.3, slide: 0.6 }); noiseBurst({ dur: 0.08, freq: 700, vol: 0.25 }); },
    horn: () => { tone({ freq: 370, dur: 0.5, type: 'square', vol: 0.11 }); tone({ freq: 466, dur: 0.5, type: 'square', vol: 0.09 }); },
    count: () => tone({ freq: 620, dur: 0.2, type: 'square', vol: 0.16, wet: 0.2 }),
    go: () => { tone({ freq: 930, dur: 0.5, type: 'square', vol: 0.18, wet: 0.25 }); tone({ freq: 1240, dur: 0.5, type: 'square', vol: 0.06 }); },
    finish: () => [523, 659, 784, 1046].forEach((f, i) => tone({ freq: f, dur: 0.3, type: 'square', vol: 0.1, delay: i * 0.11, wet: 0.3 })),
    busted: () => [392, 330, 262].forEach((f, i) => tone({ freq: f, dur: 0.32, type: 'sawtooth', vol: 0.11, delay: i * 0.18 })),
    click: () => tone({ freq: 1400, dur: 0.04, type: 'square', vol: 0.05 }),
    kick: () => { noiseBurst({ dur: 0.14, freq: 420, vol: 0.8 }); tone({ freq: 75, dur: 0.2, type: 'sine', vol: 0.75, slide: 0.5 }); },
    kickSwing: () => noiseBurst({ dur: 0.16, freq: 1400, type: 'bandpass', vol: 0.12, q: 1.2, sweep: 0.5 }),
    pickup: () => [660, 990, 1320].forEach((f, i) => tone({ freq: f, dur: 0.1, type: 'triangle', vol: 0.12, delay: i * 0.05, wet: 0.2 })),
    nitro: () => { noiseBurst({ dur: 0.8, freq: 600, type: 'bandpass', vol: 0.42, q: 0.8, sweep: 4 }); tone({ freq: 120, dur: 0.55, type: 'sawtooth', vol: 0.15, slide: 2.2 }); },
    roadblock: () => [880, 660, 880, 660].forEach((f, i) => tone({ freq: f, dur: 0.12, type: 'square', vol: 0.08, delay: i * 0.13 })),
    // a car rushing past the helmet
    nearMiss: () => { noiseBurst({ dur: 0.45, freq: 2600, type: 'bandpass', vol: 0.5, q: 0.9, sweep: 0.22 }); [880, 1175].forEach((f, i) => tone({ freq: f, dur: 0.09, type: 'triangle', vol: 0.11, delay: 0.12 + i * 0.06 })); },
    land: () => { tone({ freq: 85, dur: 0.18, type: 'sine', vol: 0.6, slide: 0.5 }); noiseBurst({ dur: 0.14, freq: 900, vol: 0.35 }); },
    ram: () => { tone({ freq: 95, dur: 0.22, type: 'triangle', vol: 0.5, slide: 0.5 }); noiseBurst({ dur: 0.18, freq: 1100, vol: 0.5 }); clang(420, 0.08, 0.2); },
    arrest: () => [740, 988, 740].forEach((f, i) => tone({ freq: f, dur: 0.12, type: 'square', vol: 0.09, delay: i * 0.13 })),
    emote: () => tone({ freq: 1200, dur: 0.08, type: 'sine', vol: 0.12, slide: 1.4 }),
    cash: () => [1318, 1760].forEach((f, i) => tone({ freq: f, dur: 0.14, type: 'square', vol: 0.07, delay: i * 0.07, wet: 0.2 })),
    shiftUp: () => noiseBurst({ dur: 0.06, freq: 1800, type: 'bandpass', vol: 0.12, q: 2 }),
    pop: () => { noiseBurst({ dur: 0.05, freq: 900 + Math.random() * 600, vol: 0.3 + Math.random() * 0.2 }); tone({ freq: 90, dur: 0.05, type: 'square', vol: 0.12 }); },
  };

  // Weapon-specific impacts.
  const HITS = {
    none: () => { noiseBurst({ dur: 0.08, freq: 1300, vol: 0.55 }); tone({ freq: 160, dur: 0.12, type: 'triangle', vol: 0.55, slide: 0.45 }); },
    club: () => { noiseBurst({ dur: 0.07, freq: 1800, type: 'bandpass', q: 3, vol: 0.7 }); tone({ freq: 210, dur: 0.13, type: 'triangle', vol: 0.5, slide: 0.6 }); },
    baton: () => { noiseBurst({ dur: 0.06, freq: 2200, type: 'bandpass', q: 4, vol: 0.6 }); tone({ freq: 240, dur: 0.1, type: 'square', vol: 0.25, slide: 0.6 }); },
    bat: () => { noiseBurst({ dur: 0.05, freq: 3800, type: 'highpass', vol: 0.55 }); noiseBurst({ dur: 0.16, freq: 700, vol: 0.8 }); tone({ freq: 120, dur: 0.2, type: 'sine', vol: 0.7, slide: 0.5 }); },
    pipe: () => { noiseBurst({ dur: 0.08, freq: 900, vol: 0.7 }); clang(430, 0.22, 0.6, [1, 2.43, 4.1, 6.7]); tone({ freq: 95, dur: 0.18, type: 'sine', vol: 0.6, slide: 0.5 }); },
    crowbar: () => { noiseBurst({ dur: 0.08, freq: 1100, vol: 0.7 }); clang(610, 0.18, 0.45, [1, 2.9, 5.1, 7.6]); tone({ freq: 100, dur: 0.16, type: 'sine', vol: 0.55, slide: 0.5 }); },
    chain: () => {
      noiseBurst({ dur: 0.1, freq: 1500, vol: 0.5 });
      for (let i = 0; i < 6; i++) tone({ freq: 2200 + Math.random() * 2600, dur: 0.07 + Math.random() * 0.08, type: 'triangle', vol: 0.07, delay: i * 0.025 + Math.random() * 0.02 });
      tone({ freq: 140, dur: 0.14, type: 'triangle', vol: 0.45, slide: 0.5 });
    },
  };

  // ---------- procedural music ----------
  // A small step sequencer with a lookahead scheduler. Patterns come from a seeded generator, so every race has
  // its own groove. Menu: slow synth pads + arpeggio. Race: driving drums, bass, arpeggio and a lead line.
  let pendingMusic = null, music = null;
  const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12);
  function rngOf(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  // chord roots in semitones above the key (minor-key moves)
  const PROGRESSIONS = [[0, 8, 3, 10], [0, 5, 8, 7], [0, 10, 8, 10], [0, 3, 10, 5], [0, 8, 5, 7], [0, 0, 8, 10]];
  const SCALE = [0, 2, 3, 5, 7, 8, 10];
  function genSong(kind, seed) {
    const rnd = rngOf(seed);
    const race = kind === 'race';
    return {
      kind,
      root: 40 + Math.floor(rnd() * 7),
      prog: PROGRESSIONS[Math.floor(rnd() * PROGRESSIONS.length)],
      arp: Array.from({ length: 16 }, () => [0, 3, 7, 12, 7, 3, 10, 15][Math.floor(rnd() * 8)]),
      lead: Array.from({ length: 32 }, (_, i) => (rnd() < (i % 4 === 0 ? 0.8 : 0.35) ? SCALE[Math.floor(rnd() * 7)] + (rnd() < 0.3 ? 12 : 0) : null)),
      bass: Array.from({ length: 16 }, (_, i) => (i % 2 === 0 ? 0 : rnd() < 0.3 ? 12 : rnd() < 0.3 ? 7 : null)),
      kick: race ? [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, rnd() < 0.5 ? 1 : 0, 0] : [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      bpm: race ? 128 + Math.floor(rnd() * 16) : 90 + Math.floor(rnd() * 10),
      level: race ? 0.5 : 0.85,
    };
  }
  function startMusic(kind, seed = Math.floor(Math.random() * 1e9)) {
    pendingMusic = kind;
    if (!ctx) return;
    stopMusic();
    if (!kind) return;
    const song = genSong(kind, seed);
    const race = kind === 'race';
    const out = ctx.createGain(); out.gain.value = 0; out.connect(musicBus);
    out.gain.setTargetAtTime(song.level, ctx.currentTime, 0.8);
    const st = { song, out, step: 0, next: ctx.currentTime + 0.12, timer: null };
    const six = 60 / song.bpm / 4;
    const voice = (freq, t, dur, type, vol, cutoff = 2400, wet = 0) => {
      const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq;
      const o2 = ctx.createOscillator(); o2.type = type; o2.frequency.value = freq; o2.detune.value = 9;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 3;
      f.frequency.setValueAtTime(cutoff, t); f.frequency.exponentialRampToValueAtTime(Math.max(200, cutoff * 0.35), t + dur);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(f); o2.connect(f); f.connect(g).connect(out);
      if (wet) { const w = ctx.createGain(); w.gain.value = wet; g.connect(w).connect(verbIn); }
      o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
    };
    const drum = (t, what) => {
      if (what === 'kick') {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
        const g = ctx.createGain(); g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        o.connect(g).connect(out); o.start(t); o.stop(t + 0.32);
        return;
      }
      const hat = what === 'hat';
      const src = ctx.createBufferSource(); src.buffer = noiseBuf;
      const f = ctx.createBiquadFilter(); f.type = hat ? 'highpass' : 'bandpass'; f.frequency.value = hat ? 7500 : 1800; f.Q.value = hat ? 0.7 : 0.9;
      const g = ctx.createGain(); const dur = hat ? 0.04 : 0.18;
      g.gain.setValueAtTime(hat ? 0.14 : 0.45, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      src.connect(f).connect(g).connect(out);
      if (!hat) {
        const w = ctx.createGain(); w.gain.value = 0.3; g.connect(w).connect(verbIn);
        const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = 190;
        const og = ctx.createGain(); og.gain.setValueAtTime(0.25, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        o.connect(og).connect(out); o.start(t); o.stop(t + 0.12);
      }
      src.start(t, Math.random()); src.stop(t + dur + 0.02);
    };
    const schedule = () => {
      if (ctx.state !== 'running') { st.next = ctx.currentTime + 0.1; return; }
      while (st.next < ctx.currentTime + 0.15) {
        const t = st.next, i = st.step % 16, bar = Math.floor(st.step / 16);
        const chord = song.prog[bar % 4];
        const base = song.root + chord;
        if (race || bar % 2 === 1) {
          if (song.kick[i]) drum(t, 'kick');
          if (race && (i === 4 || i === 12)) drum(t, 'snare');
          if (race ? i % 2 === 0 : i % 4 === 2) drum(t, 'hat');
          if (race && bar % 8 === 7 && i >= 12) drum(t, 'snare');
        }
        const b = song.bass[i];
        if (b !== null && (race || i % 4 === 0)) voice(NOTE(base + b), t, six * (race ? 0.9 : 3.5), 'sawtooth', race ? 0.16 : 0.1, race ? 900 : 500);
        if (i === 0) for (const iv of [12, 15, 19]) voice(NOTE(base + iv), t, six * 16, race ? 'sawtooth' : 'triangle', race ? 0.025 : 0.05, race ? 1600 : 1200, 0.4);
        if ((!race || bar % 4 >= 2) && i % (race ? 1 : 2) === 0) voice(NOTE(base + 24 + song.arp[i]), t, six * 0.9, 'square', race ? 0.03 : 0.035, 3200, 0.3);
        if (race && bar % 8 >= 4) {
          const n = song.lead[(bar % 2) * 16 + i];
          if (n !== null && i % 2 === 0) voice(NOTE(song.root + 24 + chord + n), t, six * 1.8, 'sawtooth', 0.05, 2600, 0.35);
        }
        st.step++;
        st.next += six;
      }
    };
    schedule();
    st.timer = setInterval(schedule, 40);
    music = st;
  }
  function stopMusic() {
    if (!music) return;
    const m = music; music = null;
    clearInterval(m.timer);
    m.out.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
    setTimeout(() => m.out.disconnect(), 1500);
  }

  // ---------- per-frame state ----------
  let lastGear = 1, popCool = 0, rainOn = 0;
  const near = [];
  return {
    unlock() {
      init();
      if (ctx && ctx.state !== 'running') ctx.resume();
    },
    update(race, dt, focus = null) {
      if (!ctx || !race) return;
      const t = ctx.currentTime;
      const p = focus || race.player;
      setCharacter(engine, engineOf(p.bike));
      const crashed = p.state === 'crash';
      // gear change: a short power cut on upshifts, a throttle blip on downshifts
      let rpm = race.countdown > 0 ? 0.12 + p.throttle * 0.55 : p.rpm;
      if (p.gear !== lastGear && race.countdown <= 0 && !crashed) {
        if (p.gear > lastGear) { engine.cutT = 0.09; SFX.shiftUp(); } else engine.cutT = -0.12;
        lastGear = p.gear;
      }
      let vol = crashed ? 0.04 : 0.17 + p.throttle * 0.11;
      if (engine.cutT > 0) { engine.cutT -= dt; vol *= 0.35; rpm *= 0.94; }
      else if (engine.cutT < 0) { engine.cutT += dt; rpm = Math.min(1, rpm + 0.12); }
      setEngine(engine, rpm, crashed ? 0 : p.throttle, vol, p.boost ? 1.05 : 1);
      // decel pops: off the throttle at high rpm
      popCool -= dt;
      if (!crashed && p.throttle < 0.1 && p.rpm > 0.6 && popCool <= 0 && Math.random() < dt * 6) { SFX.pop(); popCool = 0.08 + Math.random() * 0.25; }
      // the two nearest rivals: their own engine character, pan and doppler
      near.length = 0;
      for (const r of race.riders) if (r !== p && r.state !== 'crash') near.push(r);
      for (const c of race.police) near.push(c);
      const dist = (r) => Math.hypot(r.s - p.s, (r.x - p.x) * 1.5);
      near.sort((a, b) => dist(a) - dist(b));
      for (let i = 0; i < rivals.length; i++) {
        const e = rivals[i], r = near[i];
        const d = r ? dist(r) : 999;
        if (!r || d > 70) { e.out.gain.setTargetAtTime(0, t, 0.15); continue; }
        setCharacter(e, engineOf(r.bike));
        const closing = (r.speed - p.speed) * -Math.sign(r.s - p.s || 1);
        const dop = Math.max(0.85, Math.min(1.15, 1 + (closing / 340) * 3));
        setEngine(e, r.rpm || 0.5, r.throttle ?? 0.5, 0.11 * Math.pow(1 - d / 70, 1.6), dop);
        if (e.pan) e.pan.pan.setTargetAtTime(Math.max(-0.9, Math.min(0.9, (r.x - p.x) / 4)), t, 0.1);
      }
      // wind, tyres, off-road rumble, rain
      const sp = p.speed / 70;
      wind.g.gain.setTargetAtTime(Math.min(0.14, sp * sp * 0.14), t, 0.1);
      wind.f.frequency.setTargetAtTime(400 + p.speed * 18, t, 0.1);
      wind2.g.gain.setTargetAtTime(Math.min(0.05, Math.max(0, sp - 0.5) * 0.1), t, 0.2);
      const skid = crashed || p.offroad || p.air > 0.12 ? 0 : (p.brake > 0.75 && p.speed > 14) || Math.abs(p.vx) > 4.5 ? 1 : Math.min(1.4, p.slide * 1.6);
      squeal.g.gain.setTargetAtTime(skid * (rainOn ? 0.02 : 0.07), t, 0.05);
      squeal.f.frequency.setTargetAtTime(2300 + Math.sin(t * 23) * 300, t, 0.02);
      rumble.g.gain.setTargetAtTime(p.offroad && p.speed > 3 ? 0.25 * Math.min(1, p.speed / 25) : crashed && p.speed > 3 ? 0.18 : 0, t, 0.08);
      rain.g.gain.setTargetAtTime(rainOn * (0.07 + sp * 0.03), t, 0.4);
      if (music) music.out.gain.setTargetAtTime(music.song.level * (crashed ? 0.6 : 1), t, 0.5);
    },
    silenceEngines() {
      if (!ctx) return;
      const t = ctx.currentTime;
      [engine, ...rivals].forEach((e) => e && e.out.gain.setTargetAtTime(0, t, 0.05));
      [wind, wind2, squeal, rumble, rain].forEach((n) => n && n.g.gain.setTargetAtTime(0, t, 0.05));
      this.siren(false);
      lastGear = 1;
    },
    sfx(name) { if (ctx && SFX[name] && !muted) SFX[name](); },
    // an impact with a given weapon (null = fist); a knockout adds its sting
    hit(weapon, { kick = false, ko = false } = {}) {
      if (!ctx || muted) return;
      if (kick) SFX.kick(); else (HITS[weapon || 'none'] || HITS.none)();
      if (ko) SFX.knockout();
    },
    weather(W) {
      rainOn = W && W.wet ? 1 : 0;
      if (ctx && rain) rain.g.gain.setTargetAtTime(rainOn * 0.07, ctx.currentTime, 0.5);
    },
    thunder(a = 1) {
      if (!ctx || muted) return;
      const delay = 0.4 + (1 - a) * 1.6;   // closer strikes are louder and come sooner
      noiseBurst({ dur: 0.25, freq: 2600, vol: 0.35 * a, delay, wet: 0.5 });
      for (let i = 0; i < 4; i++) noiseBurst({ dur: 1.2 + Math.random() * 1.2, freq: 90 + Math.random() * 120, vol: 0.55 * a, delay: delay + 0.1 + i * (0.25 + Math.random() * 0.4), attack: 0.08, wet: 0.6 });
    },
    // 'menu' | 'race' | null; a new seed restarts with a fresh pattern
    music(kind, seed) {
      if (seed === undefined && kind === (music ? music.song.kind : pendingMusic)) return;
      startMusic(kind, seed);
    },
    setMusic(on) { musicOn = on; if (musicBus) musicBus.gain.setTargetAtTime(on ? 0.42 : 0, ctx.currentTime, 0.2); },
    siren(on) {
      if (!ctx) return;
      if (on && !siren) {
        const o = ctx.createOscillator(); o.type = 'sine';
        const o2 = ctx.createOscillator(); o2.type = 'triangle';
        const lfo = ctx.createOscillator(); lfo.frequency.value = 1.6;
        const lg = ctx.createGain(); lg.gain.value = 260;
        lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
        o.frequency.value = 900; o2.frequency.value = 905;
        const g = ctx.createGain(); g.gain.value = 0.06;
        o.connect(g); o2.connect(g); g.connect(sfxBus);
        const w = ctx.createGain(); w.gain.value = 0.2; g.connect(w).connect(verbIn);
        o.start(); o2.start(); lfo.start();
        siren = { o, o2, lfo, g };
      } else if (!on && siren) {
        siren.g.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
        const s = siren; siren = null;
        setTimeout(() => { try { s.o.stop(); s.o2.stop(); s.lfo.stop(); } catch { /* already stopped */ } }, 400);
      }
    },
    mute(v) { muted = v; if (master) master.gain.setTargetAtTime(v ? 0 : 0.8, ctx.currentTime, 0.05); },
    get muted() { return muted; },
    suspend() { if (ctx) ctx.suspend(); },
    resume() { if (ctx) ctx.resume(); },
  };
}

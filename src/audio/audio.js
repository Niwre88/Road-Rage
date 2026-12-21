// Synthesised sound with WebAudio: engines, punches, crashes, horn, siren, countdown. No audio files.
export function createAudio() {
  let ctx = null, master = null, muted = false;
  let engine = null, rival = null, wind = null, siren = null;
  let noiseBuf = null;

  function init() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.8;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4;
    master.connect(comp).connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    engine = makeEngine(0.0);
    rival = makeEngine(0.0, 0.6);
    wind = makeNoiseLoop('bandpass', 800, 0);
  }

  function makeEngine(vol, tone = 1) {
    const g = ctx.createGain(); g.gain.value = vol;
    const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 900 * tone; filter.Q.value = 2;
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) { const x = (i / 255) * 2 - 1; curve[i] = Math.tanh(x * 3); }
    shaper.curve = curve;
    const o1 = ctx.createOscillator(); o1.type = 'sawtooth';
    const o2 = ctx.createOscillator(); o2.type = 'square';
    const o3 = ctx.createOscillator(); o3.type = 'sine';
    const g1 = ctx.createGain(); g1.gain.value = 0.5;
    const g2 = ctx.createGain(); g2.gain.value = 0.25;
    const g3 = ctx.createGain(); g3.gain.value = 0.6;
    o1.connect(g1).connect(shaper); o2.connect(g2).connect(shaper); o3.connect(g3).connect(shaper);
    shaper.connect(filter).connect(g).connect(master);
    [o1, o2, o3].forEach((o) => o.start());
    return { g, filter, o1, o2, o3, tone };
  }
  function makeNoiseLoop(type, freq, vol) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = 0.7;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(f).connect(g).connect(master); src.start();
    return { g, f };
  }
  function setEngine(e, rpm, load, vol) {
    const t = ctx.currentTime;
    const base = 38 + rpm * 150;
    e.o1.frequency.setTargetAtTime(base, t, 0.05);
    e.o2.frequency.setTargetAtTime(base * 0.5, t, 0.05);
    e.o3.frequency.setTargetAtTime(base * 0.25, t, 0.05);
    e.filter.frequency.setTargetAtTime((350 + rpm * 1600 + load * 700) * e.tone, t, 0.05);
    e.g.gain.setTargetAtTime(vol, t, 0.08);
  }

  function noiseBurst({ dur = 0.2, freq = 1000, type = 'lowpass', vol = 0.5, q = 1, sweep = 0, delay = 0 }) {
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource(); src.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweep) f.frequency.exponentialRampToValueAtTime(Math.max(40, freq * sweep), t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f).connect(g).connect(master);
    src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }
  function tone({ freq = 440, dur = 0.15, type = 'sine', vol = 0.3, slide = 0, delay = 0 }) {
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * slide), t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.05);
  }

  const SFX = {
    swing: () => noiseBurst({ dur: 0.12, freq: 2500, type: 'bandpass', vol: 0.12, q: 1.5, sweep: 0.4 }),
    hit: () => { noiseBurst({ dur: 0.12, freq: 900, vol: 0.7 }); tone({ freq: 140, dur: 0.15, type: 'triangle', vol: 0.5, slide: 0.5 }); },
    hitHeavy: () => { noiseBurst({ dur: 0.18, freq: 600, vol: 0.9 }); tone({ freq: 90, dur: 0.22, type: 'square', vol: 0.4, slide: 0.5 }); },
    knockout: () => { tone({ freq: 520, dur: 0.12, type: 'square', vol: 0.12 }); tone({ freq: 780, dur: 0.2, type: 'square', vol: 0.12, delay: 0.1 }); },
    crash: () => {
      noiseBurst({ dur: 0.9, freq: 3000, vol: 0.8, sweep: 0.1 });
      tone({ freq: 70, dur: 0.4, type: 'sine', vol: 0.8, slide: 0.4 });
      noiseBurst({ dur: 0.5, freq: 400, vol: 0.6, delay: 0.25 });
      noiseBurst({ dur: 0.35, freq: 4500, type: 'highpass', vol: 0.25, delay: 0.1 });
    },
    scrape: () => noiseBurst({ dur: 0.25, freq: 5000, type: 'bandpass', vol: 0.25, q: 3 }),
    bump: () => tone({ freq: 110, dur: 0.1, type: 'triangle', vol: 0.3, slide: 0.6 }),
    horn: () => { tone({ freq: 370, dur: 0.45, type: 'square', vol: 0.13 }); tone({ freq: 466, dur: 0.45, type: 'square', vol: 0.1 }); },
    count: () => tone({ freq: 620, dur: 0.18, type: 'square', vol: 0.18 }),
    go: () => tone({ freq: 930, dur: 0.45, type: 'square', vol: 0.2 }),
    finish: () => [523, 659, 784, 1046].forEach((f, i) => tone({ freq: f, dur: 0.25, type: 'square', vol: 0.12, delay: i * 0.11 })),
    busted: () => [392, 330, 262].forEach((f, i) => tone({ freq: f, dur: 0.3, type: 'sawtooth', vol: 0.12, delay: i * 0.18 })),
    click: () => tone({ freq: 1400, dur: 0.04, type: 'square', vol: 0.06 }),
    kick: () => { noiseBurst({ dur: 0.14, freq: 420, vol: 0.8 }); tone({ freq: 75, dur: 0.18, type: 'sine', vol: 0.7, slide: 0.5 }); },
    kickSwing: () => noiseBurst({ dur: 0.16, freq: 1400, type: 'bandpass', vol: 0.12, q: 1.2, sweep: 0.5 }),
    pickup: () => [660, 990, 1320].forEach((f, i) => tone({ freq: f, dur: 0.09, type: 'triangle', vol: 0.12, delay: i * 0.05 })),
    nitro: () => { noiseBurst({ dur: 0.7, freq: 600, type: 'bandpass', vol: 0.4, q: 0.8, sweep: 4 }); tone({ freq: 120, dur: 0.5, type: 'sawtooth', vol: 0.15, slide: 2.2 }); },
    roadblock: () => [880, 660, 880, 660].forEach((f, i) => tone({ freq: f, dur: 0.12, type: 'square', vol: 0.08, delay: i * 0.13 })),
    emote: () => tone({ freq: 1200, dur: 0.08, type: 'sine', vol: 0.12, slide: 1.4 }),
    cash: () => [1318, 1760].forEach((f, i) => tone({ freq: f, dur: 0.12, type: 'square', vol: 0.08, delay: i * 0.07 })),
  };

  return {
    unlock() {
      init();
      if (ctx && ctx.state !== 'running') ctx.resume();
    },
    update(race, dt) {
      if (!ctx || !race) return;
      const p = race.player;
      const running = race.countdown <= 0 || true;
      const vol = p.state === 'crash' ? 0.05 : 0.17 + p.throttle * 0.1;
      setEngine(engine, race.countdown > 0 ? 0.15 + p.throttle * 0.5 : p.rpm, p.throttle, running ? vol : 0);
      // nearest rival
      let best = null, bd = 60;
      for (const r of race.riders) { if (r === p || r.state === 'crash') continue; const d = Math.hypot(r.s - p.s, r.x - p.x); if (d < bd) { bd = d; best = r; } }
      for (const c of race.police) { const d = Math.abs(c.s - p.s); if (d < bd) { bd = d; best = c; } }
      if (best) setEngine(rival, best.rpm, best.throttle, 0.12 * (1 - bd / 60));
      else rival.g.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
      wind.g.gain.setTargetAtTime(Math.min(0.12, (p.speed / 70) ** 2 * 0.12), ctx.currentTime, 0.1);
      wind.f.frequency.setTargetAtTime(500 + p.speed * 20, ctx.currentTime, 0.1);
    },
    silenceEngines() {
      if (!ctx) return;
      const t = ctx.currentTime;
      [engine, rival, wind].forEach((e) => e && e.g.gain.setTargetAtTime(0, t, 0.05));
      this.siren(false);
    },
    sfx(name) { if (ctx && SFX[name] && !muted) SFX[name](); },
    siren(on) {
      if (!ctx) return;
      if (on && !siren) {
        const o = ctx.createOscillator(); o.type = 'sine';
        const lfo = ctx.createOscillator(); lfo.frequency.value = 1.6;
        const lg = ctx.createGain(); lg.gain.value = 260;
        lfo.connect(lg).connect(o.frequency);
        o.frequency.value = 900;
        const g = ctx.createGain(); g.gain.value = 0.07;
        o.connect(g).connect(master); o.start(); lfo.start();
        siren = { o, lfo, g };
      } else if (!on && siren) {
        siren.g.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
        const s = siren; siren = null;
        setTimeout(() => { try { s.o.stop(); s.lfo.stop(); } catch { /* already stopped */ } }, 400);
      }
    },
    mute(v) { muted = v; if (master) master.gain.setTargetAtTime(v ? 0 : 0.8, ctx.currentTime, 0.05); },
    get muted() { return muted; },
    suspend() { if (ctx) ctx.suspend(); },
    resume() { if (ctx) ctx.resume(); },
  };
}

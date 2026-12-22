// In-race overlay: dashboard with gauges, place, progress, health bars, messages.
import { cornerWarning } from '../game/rider.js';
import { WEAPON_NAMES, WEAPON_ICONS } from '../game/combat.js';

export function createHud(root, device) {
  const el = document.createElement('div');
  el.className = 'hud' + (device.touch ? ' hud-touch' : '');
  el.innerHTML = `
    <div class="hud-top">
      <div class="hud-place"><small>PLATZ</small><b>1</b><span>/8</span></div>
      <div class="hud-progress"><div class="hud-track"></div><div class="hud-dist"></div></div>
      <div class="hud-time">0:00.0</div>
    </div>
    <div class="hud-alerts"><div class="hud-cop">🚨 POLIZEI</div><div class="hud-weapon"></div><div class="hud-draft">💨 WINDSCHATTEN</div></div>
    <div class="hud-curve"><b></b><span></span></div>
    <div class="hud-arrest"><label>🚨 VERHAFTUNG – GIB GAS!</label><div><i></i></div></div>
    <div class="hud-msg"></div>
    <div class="hud-dash"><canvas class="hud-gauges"></canvas></div>
    <div class="hud-bars hud-bars-left">
      <div class="bar"><label>DU</label><i class="hp"></i></div>
      <div class="bar"><label>BIKE</label><i class="dmg"></i></div>
      <div class="bar nitro"><label>NITRO <em>${device.touch ? '⚡' : 'Shift'}</em></label><i class="nos"></i></div>
    </div>
    <div class="hud-bars hud-bars-right">
      <div class="bar rival"><label class="rival-name">–</label><i class="rhp"></i></div>
    </div>`;
  root.appendChild(el);
  const bubbleLayer = document.createElement('div');
  bubbleLayer.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden';
  root.appendChild(bubbleLayer);
  const bubbles = [];
  // marker over the rider your next punch would hit
  const aim = document.createElement('div');
  aim.className = 'aim-mark';
  let aimSide = 0;
  bubbleLayer.appendChild(aim);
  const $ = (s) => el.querySelector(s);
  const placeB = $('.hud-place b'), placeN = $('.hud-place span'), time = $('.hud-time'), dist = $('.hud-dist');
  const trackEl = $('.hud-track'), msg = $('.hud-msg'), cop = $('.hud-cop'), weapon = $('.hud-weapon');
  const draft = $('.hud-draft'), curve = $('.hud-curve'), curveB = $('.hud-curve b'), curveS = $('.hud-curve span');
  const arrest = $('.hud-arrest'), arrestI = $('.hud-arrest i'), arrestL = $('.hud-arrest label');
  let curveT = 0, curveDir = 0;
  const nos = $('.nos'), nosBar = $('.bar.nitro');
  const hp = $('.hp'), dmg = $('.dmg'), rhp = $('.rhp'), rname = $('.rival-name'), rivalBar = $('.bar.rival');
  const canvas = $('.hud-gauges');
  const ctx = canvas.getContext('2d');
  const dots = [];
  let msgT = 0, drawT = 0;

  function ensureDots(n) {
    while (dots.length < n) { const d = document.createElement('i'); trackEl.appendChild(d); dots.push(d); }
  }

  function sizeCanvas() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function gauge(cx, cy, r, value, max, labels, red, unit, small) {
    // face
    const g = ctx.createRadialGradient(cx, cy - r * 0.3, r * 0.1, cx, cy, r);
    g.addColorStop(0, '#fbfbf7'); g.addColorStop(1, '#d9dad3');
    ctx.fillStyle = '#16181d'; ctx.beginPath(); ctx.arc(cx, cy, r + 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25;
    if (red) {
      ctx.strokeStyle = '#e0352b'; ctx.lineWidth = r * 0.12;
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.86, a0 + (a1 - a0) * red, a1); ctx.stroke();
    }
    ctx.strokeStyle = '#111'; ctx.fillStyle = '#111';
    const n = labels.length - 1;
    for (let i = 0; i <= n * 2; i++) {
      const a = a0 + (a1 - a0) * (i / (n * 2));
      const big = i % 2 === 0;
      ctx.lineWidth = big ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r * (big ? 0.74 : 0.8), cy + Math.sin(a) * r * (big ? 0.74 : 0.8));
      ctx.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
      ctx.stroke();
      if (big) {
        ctx.font = `700 ${Math.round(r * 0.17)}px system-ui, sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(labels[i / 2], cx + Math.cos(a) * r * 0.57, cy + Math.sin(a) * r * 0.57);
      }
    }
    ctx.font = `600 ${Math.round(r * 0.13)}px system-ui, sans-serif`;
    ctx.fillStyle = '#555'; ctx.fillText(unit, cx, cy + r * 0.62);
    // needle
    const v = Math.max(0, Math.min(1, value / max));
    const a = a0 + (a1 - a0) * v;
    ctx.strokeStyle = '#d0231b'; ctx.lineWidth = r * 0.05; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - Math.cos(a) * r * 0.12, cy - Math.sin(a) * r * 0.12); ctx.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84); ctx.stroke();
    ctx.fillStyle = '#16181d'; ctx.beginPath(); ctx.arc(cx, cy, r * 0.09, 0, Math.PI * 2); ctx.fill();
    if (small) {
      ctx.fillStyle = '#111'; ctx.font = `800 ${Math.round(r * 0.24)}px system-ui, sans-serif`;
      ctx.fillText(small, cx, cy + r * 0.34);
    }
  }

  function drawDash(race) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width === 0 || Math.abs(canvas.width / (Math.min(2, devicePixelRatio || 1)) - w) > 1) sizeCanvas();
    ctx.clearRect(0, 0, w, h);
    const p = race.player;
    // console body
    ctx.fillStyle = 'rgba(16,18,24,0.88)';
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.quadraticCurveTo(w * 0.04, h * 0.18, w * 0.5, h * 0.06); ctx.quadraticCurveTo(w * 0.96, h * 0.18, w, h); ctx.closePath();
    ctx.fill();
    const r = Math.min(h * 0.42, w * 0.19);
    const kmh = p.speed * 3.6;
    const maxKmh = Math.ceil((p.bike.topSpeed * 3.6 + 20) / 40) * 40;
    const lbl = []; for (let i = 0; i <= 8; i++) lbl.push(Math.round((maxKmh / 8) * i));
    gauge(w * 0.3, h * 0.6, r, kmh, maxKmh, lbl.filter((_, i) => i % 2 === 0), 0, 'km/h', String(Math.round(kmh)));
    gauge(w * 0.7, h * 0.6, r, p.rpm * 13, 14, ['0', '2', '4', '6', '8', '10', '12', '14'], 0.78, 'x1000/min');
    // gear box
    ctx.fillStyle = '#0b0c10'; ctx.fillRect(w * 0.5 - r * 0.32, h * 0.38, r * 0.64, r * 0.62);
    ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 2; ctx.strokeRect(w * 0.5 - r * 0.32, h * 0.38, r * 0.64, r * 0.62);
    ctx.fillStyle = '#ffd23f'; ctx.font = `800 ${Math.round(r * 0.46)}px ui-monospace, monospace`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(p.state === 'crash' ? '–' : String(p.gear), w * 0.5, h * 0.38 + r * 0.33);
    // shift lights
    for (let i = 0; i < 5; i++) {
      const on = p.rpm > 0.55 + i * 0.09;
      ctx.fillStyle = on ? (i < 3 ? '#38d16a' : '#ff3b2f') : '#2a2d35';
      ctx.beginPath(); ctx.arc(w * 0.5 + (i - 2) * r * 0.16, h * 0.27, r * 0.05, 0, Math.PI * 2); ctx.fill();
    }
  }

  const fmtTime = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;

  return {
    el,
    show(v) { el.classList.toggle('on', v); if (v) sizeCanvas(); },
    message(text, cls = '', dur = 1.6) {
      msg.textContent = text;
      msg.className = 'hud-msg show ' + cls;
      msgT = dur;
    },
    update(race, dt) {
      const p = race.player;
      const st = race.standings();
      placeB.textContent = String(st.indexOf(p) + 1);
      placeN.textContent = '/' + race.riders.length;
      time.textContent = fmtTime(race.time);
      const left = Math.max(0, race.finishS - p.s);
      dist.textContent = left > 999 ? (left / 1000).toFixed(1).replace('.', ',') + ' km' : Math.round(left) + ' m';
      ensureDots(race.riders.length);
      race.riders.forEach((r, i) => {
        const d = dots[i];
        d.style.left = (Math.min(1, r.s / race.finishS) * 100).toFixed(2) + '%';
        d.className = r.isPlayer ? 'me' : (r.state === 'crash' ? 'down' : '');
      });
      hp.style.width = Math.max(0, (p.health / p.maxHealth) * 100) + '%';
      hp.classList.toggle('low', p.health < 30);
      const bikeHealth = Math.max(0, 100 - p.bikeDamage);
      dmg.style.width = bikeHealth + '%';
      dmg.classList.toggle('low', bikeHealth < 30);
      nos.style.width = Math.round((p.nitro || 0) * 100) + '%';
      nosBar.classList.toggle('boost', !!p.boost);
      nosBar.classList.toggle('full', (p.nitro || 0) > 0.98);
      // nearest rival
      let best = null, bd = 25;
      for (const r of [...race.riders, ...race.police]) {
        if (r === p || r.state === 'crash') continue;
        const d = Math.abs(r.s - p.s) + Math.abs(r.x - p.x) * 0.5;
        if (d < bd) { bd = d; best = r; }
      }
      rivalBar.classList.toggle('on', !!best);
      if (best) {
        rname.textContent = (best.nemesis ? '⚔ ' : '') + best.name + (best.weapon ? ' ' + (WEAPON_ICONS[best.weapon] || '') : '');
        rhp.style.width = Math.max(0, (best.health / best.maxHealth) * 100) + '%';
      }
      cop.classList.toggle('on', !!race.sirenOn);
      weapon.textContent = p.weapon ? (WEAPON_ICONS[p.weapon] || '') + ' ' + WEAPON_NAMES[p.weapon] : '';
      weapon.classList.toggle('on', !!p.weapon);
      draft.classList.toggle('on', p.draft > 0.35 && p.state === 'ride');
      // "too fast for this bend": arrow + the speed that would fit; held briefly so it doesn't flicker
      const warn = p.state === 'ride' && !p.finished ? cornerWarning(p, race.track) : null;
      curveT = warn ? 0.35 : p.state === 'ride' ? curveT - dt : 0;
      if (warn) {
        if (warn.dir !== curveDir) { curveDir = warn.dir; curveB.textContent = curveDir < 0 ? '«««' : '»»»'; }
        curveS.textContent = Math.round(warn.speed * 0.36) * 10 + ' km/h';
      }
      curve.classList.toggle('on', curveT > 0);
      curve.classList.toggle('slide', p.slide > 0.25);
      arrest.classList.toggle('on', race.arrest > 0 && !race.result);
      if (race.arrest > 0) {
        arrestI.style.width = Math.round(race.arrest * 100) + '%';
        const text = p.state === 'crash' ? '🚨 POLIZEI KOMMT – GLEICH VOLLGAS!' : '🚨 VERHAFTUNG – GIB GAS!';
        if (arrestL.textContent !== text) arrestL.textContent = text;
      }
      if (msgT > 0) { msgT -= dt; if (msgT <= 0) msg.classList.remove('show'); }
      drawT -= dt;
      if (drawT <= 0) { drawT = 1 / 40; drawDash(race); }
    },
    resize: sizeCanvas,
    // speech bubbles that follow a rider on screen
    bubble(rider, text, dur = 2.2) {
      const old = bubbles.find((b) => b.rider === rider);
      if (old) { old.el.remove(); bubbles.splice(bubbles.indexOf(old), 1); }
      const b = document.createElement('div');
      b.className = 'bubble';
      b.textContent = text;
      bubbleLayer.appendChild(b);
      bubbles.push({ rider, el: b, t: dur });
    },
    // target: { rider, side } or null; project: rider → screen position
    updateAim(target, project) {
      const pos = target && project(target.rider);
      aim.classList.toggle('on', !!pos);
      if (!pos) return;
      if (target.side !== aimSide) { aimSide = target.side; aim.textContent = aimSide < 0 ? '←👊' : '👊→'; }
      aim.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -100%) scale(${Math.max(0.7, Math.min(1.2, pos.scale))})`;
    },
    updateBubbles(dt, project) {
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.t -= dt;
        const pos = project(b.rider);
        if (b.t <= 0) { b.el.remove(); bubbles.splice(i, 1); continue; }
        if (!pos) { b.el.style.opacity = '0'; continue; }
        b.el.style.opacity = b.t < 0.3 ? String(b.t / 0.3) : '1';
        b.el.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -100%) scale(${Math.max(0.6, Math.min(1.1, pos.scale))})`;
      }
    },
  };
}

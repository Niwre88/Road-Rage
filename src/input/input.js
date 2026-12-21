// Keyboard, gamepad, touch and tilt input merged into one control state.

export const approach = (v, target, dt, rate) => {
  const d = target - v, m = rate * dt;
  return Math.abs(d) <= m ? target : v + Math.sign(d) * m;
};

export function padSteer(x, rect) {
  const rel = (x - (rect.left + rect.width / 2)) / (rect.width * 0.36);
  if (Math.abs(rel) < 0.06) return 0;
  return Math.max(-1, Math.min(1, rel));
}

export function combineInputs(sources, { autoGas = false } = {}) {
  let throttle = 0, brake = 0, steer = 0, punch = 0, kick = 0, nitro = false;
  for (const s of sources) {
    throttle = Math.max(throttle, s.throttle || 0);
    brake = Math.max(brake, s.brake || 0);
    if (Math.abs(s.steer || 0) > Math.abs(steer)) steer = s.steer;
    if (s.punch) punch = s.punch;
    if (s.kick) kick = s.kick;
    if (s.nitro) nitro = true;
  }
  if (autoGas) throttle = brake > 0.05 ? 0 : 1;
  return { throttle, brake, steer, punch, kick, nitro };
}

export function createInput(device, root, getSettings) {
  const keys = new Set();
  const kb = { throttle: 0, brake: 0, steer: 0, punch: 0 };
  const touch = { throttle: 0, brake: 0, steer: 0, punch: 0 };
  const pad = { throttle: 0, brake: 0, steer: 0, punch: 0 };
  const tilt = { steer: 0, enabled: false, zero: null };
  const actions = [];
  let enabled = false;

  const ACTION_KEYS = { KeyC: 'camera', KeyP: 'pause', Escape: 'pause', KeyM: 'mute', KeyT: 'emote1', KeyG: 'emote2', KeyB: 'emote3', KeyH: 'emote4' };
  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;   // typing a name or room code
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight'].includes(e.code)) e.preventDefault();
    if (!e.repeat && ACTION_KEYS[e.code]) actions.push(ACTION_KEYS[e.code]);
    keys.add(e.code);
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', () => keys.clear());

  // ---- touch controls ----
  const ui = document.createElement('div');
  ui.className = 'touch-ui';
  ui.innerHTML = `
    <div class="tc-steer" data-c="steer"><div class="tc-steer-track"><span>◀</span><span>▶</span></div><div class="tc-knob"></div></div>
    <button class="tc-btn tc-nitro" data-c="nitro"><span class="tc-nitro-fill"></span>⚡<small>Nitro</small></button>
    <div class="tc-right">
      <div class="tc-row tc-kicks">
        <button class="tc-btn tc-kick" data-c="kickL">🦵<small>Tritt L</small></button>
        <button class="tc-btn tc-kick" data-c="kickR">🦵<small>Tritt R</small></button>
      </div>
      <div class="tc-row">
        <button class="tc-btn tc-punch" data-c="punchL">👊<small>links</small></button>
        <button class="tc-btn tc-punch" data-c="punchR">👊<small>rechts</small></button>
      </div>
      <div class="tc-row">
        <button class="tc-btn tc-brake" data-c="brake">BREMSE</button>
        <button class="tc-btn tc-gas" data-c="gas">GAS</button>
      </div>
    </div>`;
  root.appendChild(ui);
  const steerEl = ui.querySelector('.tc-steer');
  const knob = ui.querySelector('.tc-knob');
  const held = new Map(); // pointerId -> control
  const pressed = { punchL: 0, punchR: 0, kickL: 0, kickR: 0, nitro: 0, brake: 0, gas: 0 };
  const nitroFill = ui.querySelector('.tc-nitro-fill');

  function onDown(e) {
    const el = e.target.closest('[data-c]');
    if (!el) return;
    e.preventDefault();
    const c = el.dataset.c;
    held.set(e.pointerId, c);
    try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    if (c === 'steer') moveSteer(e);
    else { pressed[c]++; el.classList.add('down'); }
    if (c !== 'gas' && c !== 'brake') buzz(c === 'nitro' ? 25 : 12);
  }
  function moveSteer(e) {
    const rect = steerEl.getBoundingClientRect();
    touch.steer = padSteer(e.clientX, rect);
    knob.style.transform = `translateX(${touch.steer * rect.width * 0.36}px)`;
  }
  function onMove(e) { if (held.get(e.pointerId) === 'steer') { e.preventDefault(); moveSteer(e); } }
  function onUp(e) {
    const c = held.get(e.pointerId);
    if (!c) return;
    held.delete(e.pointerId);
    if (c === 'steer') { touch.steer = 0; knob.style.transform = ''; }
    else {
      pressed[c] = Math.max(0, pressed[c] - 1);
      if (!pressed[c]) ui.querySelector(`[data-c="${c}"]`).classList.remove('down');
    }
  }
  ui.addEventListener('pointerdown', onDown, { passive: false });
  ui.addEventListener('pointermove', onMove, { passive: false });
  ui.addEventListener('pointerup', onUp);
  ui.addEventListener('pointercancel', onUp);
  ui.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('touchstart', () => {
    if (padSeen) { padSeen = false; if (enabled && device.touch) ui.classList.add('active'); }
  }, { passive: true });

  // ---- tilt ----
  function onOrient(e) {
    if (!tilt.enabled) return;
    const landscape = Math.abs(window.orientation ?? (screen.orientation?.angle || 0)) === 90 || window.innerWidth > window.innerHeight;
    const angle = (screen.orientation?.angle ?? window.orientation ?? 0);
    let v = landscape ? (e.beta || 0) * (angle === -90 || angle === 270 ? -1 : 1) : (e.gamma || 0);
    if (tilt.zero === null) tilt.zero = v;
    tilt.steer = Math.max(-1, Math.min(1, (v - tilt.zero) / 22));
  }
  window.addEventListener('deviceorientation', onOrient);
  async function enableTilt(on) {
    tilt.enabled = false; tilt.zero = null; tilt.steer = 0;
    if (!on) return true;
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        const r = await DeviceOrientationEvent.requestPermission();
        if (r !== 'granted') return false;
      }
      tilt.enabled = true;
      return true;
    } catch { return false; }
  }

  let lastPadButtons = [], padSeen = false;
  // Haptics: phones vibrate, gamepads rumble where the browser supports it.
  function buzz(ms, strength = 0.6) {
    if (getSettings().vibration === false) return;
    if (navigator.vibrate && device.touch) navigator.vibrate(ms);
    const gps = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of gps) {
      const act = gp && gp.vibrationActuator;
      if (act && act.playEffect) act.playEffect('dual-rumble', { duration: ms * 2, strongMagnitude: strength, weakMagnitude: strength * 0.6 }).catch(() => {});
    }
  }
  function readGamepad() {
    pad.throttle = pad.brake = pad.steer = 0; pad.punch = 0; pad.kick = 0; pad.nitro = false;
    const gps = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of gps) {
      if (!gp) continue;
      const b = (i) => (gp.buttons[i] ? gp.buttons[i].value || (gp.buttons[i].pressed ? 1 : 0) : 0);
      const ax = gp.axes[0] || 0;
      pad.steer = Math.abs(ax) > 0.15 ? ax : (b(15) - b(14));
      pad.throttle = Math.max(b(7), b(0), b(12));
      pad.brake = Math.max(b(6), b(13));
      if (b(2)) pad.punch = -1;
      if (b(1)) pad.punch = 1;
      if (b(4)) pad.kick = -1;
      if (b(5)) pad.kick = 1;
      pad.nitro = b(3) > 0.5 || b(10) > 0.5 || b(11) > 0.5;
      const now = gp.buttons.map((x) => x.pressed);
      if (now[9] && !lastPadButtons[9]) actions.push('pause');
      if (now[8] && !lastPadButtons[8]) actions.push('camera');
      // the touch buttons hide once the controller is actually used (and come back on a touch)
      if (!padSeen && (gp.buttons.some((x) => x.pressed) || Math.abs(ax) > 0.3)) {
        padSeen = true;
        ui.classList.remove('active');
      }
      lastPadButtons = now;
      break;
    }
  }

  function state(dt) {
    // WASD rides (Space = gas too), the arrow keys punch
    const left = keys.has('KeyA') ? 1 : 0, right = keys.has('KeyD') ? 1 : 0;
    kb.steer = approach(kb.steer, right - left, dt, (right - left) === 0 ? 9 : 5);
    kb.throttle = keys.has('KeyW') || keys.has('Space') ? 1 : 0;
    kb.brake = keys.has('KeyS') ? 1 : 0;
    kb.punch = keys.has('ArrowLeft') || keys.has('KeyQ') ? -1 : keys.has('ArrowRight') || keys.has('KeyE') ? 1 : 0;
    kb.kick = keys.has('KeyZ') || keys.has('KeyY') || keys.has('ArrowUp') ? -1 : keys.has('KeyX') || keys.has('ArrowDown') ? 1 : 0;
    kb.nitro = keys.has('ShiftLeft') || keys.has('ShiftRight') || keys.has('KeyN');
    touch.throttle = pressed.gas ? 1 : 0;
    touch.brake = pressed.brake ? 1 : 0;
    touch.punch = pressed.punchL ? -1 : pressed.punchR ? 1 : 0;
    touch.kick = pressed.kickL ? -1 : pressed.kickR ? 1 : 0;
    touch.nitro = pressed.nitro > 0;
    readGamepad();
    const sources = [kb, touch, pad];
    if (tilt.enabled) sources.push({ steer: tilt.steer });
    const out = combineInputs(sources, { autoGas: device.touch && getSettings().autoGas && !keys.size });
    return enabled ? out : { throttle: 0, brake: 0, steer: 0, punch: 0 };
  }

  return {
    state,
    actions: () => actions.splice(0),
    setEnabled(v) { enabled = v; ui.classList.toggle('active', v && device.touch && !padSeen); if (!v) { held.clear(); for (const k in pressed) pressed[k] = 0; touch.steer = 0; knob.style.transform = ''; } },
    enableTilt,
    recalibrate() { tilt.zero = null; },
    setLayout(name) { ui.dataset.layout = name; },
    buzz,
    setNitro(v, on) { nitroFill.style.transform = `scaleY(${v})`; ui.classList.toggle('boosting', !!on); },
    // a connected gamepad hides the touch buttons on phones/tablets
    get padActive() { return padSeen; },
  };
}

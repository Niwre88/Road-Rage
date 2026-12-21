// Gamepad control for the DOM menus: D-pad / left stick moves a highlight between the visible
// buttons (nearest in that direction), A presses, B goes back, Start presses the main button.
// Works the same with a controller on a phone, tablet or PC.

const SEL = 'button:not([disabled]), [data-action]:not([disabled]):not([data-action=""])';

// Pick the nearest element in direction (dx, dy) from rect `from`. Pure, so it can be tested.
export function nearestInDirection(from, rects, dx, dy) {
  const cx = from.x + from.w / 2, cy = from.y + from.h / 2;
  let best = -1, bestScore = Infinity;
  rects.forEach((r, i) => {
    const x = r.x + r.w / 2 - cx, y = r.y + r.h / 2 - cy;
    const along = x * dx + y * dy;
    if (along <= 4) return;
    const across = Math.abs(x * dy - y * dx);
    const score = along + across * 2.2;
    if (score < bestScore) { bestScore = score; best = i; }
  });
  return best;
}

export function createPadNav(root) {
  let focus = null, focusKey = '';
  let last = [];
  const keyOf = (el) => `${el.dataset.action || ''}|${el.dataset.arg || ''}|${el.textContent.trim().slice(0, 24)}`;
  let repeatT = 0, heldDir = '';

  const visible = () => {
    const menu = root.querySelector('.menus.on') || root;
    return [...menu.querySelectorAll(SEL)].filter((el) => {
      if (el.closest('.hidden')) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
  };
  const rectOf = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };

  function setFocus(el) {
    if (focus) focus.classList.remove('padfocus');
    focus = el;
    if (el) {
      focusKey = keyOf(el);
      el.classList.add('padfocus');
      el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  const firstChoice = (els) => els.find((e) => e.classList.contains('primary')) || els.find((e) => e.dataset.action && e.dataset.action !== 'back') || els[0] || null;

  function move(dx, dy) {
    const els = visible();
    if (!els.length) return;
    if (!focus || !els.includes(focus)) { setFocus(firstChoice(els)); return; }
    const others = els.filter((e) => e !== focus);
    const i = nearestInDirection(rectOf(focus), others.map(rectOf), dx, dy);
    if (i >= 0) setFocus(others[i]);
  }

  function press(el) { if (el) el.click(); }

  // call once per frame; `active` = a menu is shown (not while riding)
  function update(dt, active) {
    const gps = navigator.getGamepads ? navigator.getGamepads() : [];
    let gp = null;
    for (const g of gps) if (g) { gp = g; break; }
    if (!gp) { if (focus) setFocus(null); return; }
    const btn = gp.buttons.map((b) => b.pressed || b.value > 0.5);
    const edge = (i) => btn[i] && !last[i];
    const ax = gp.axes[0] || 0, ay = gp.axes[1] || 0;
    let dir = '';
    if (btn[12] || ay < -0.6) dir = 'u'; else if (btn[13] || ay > 0.6) dir = 'd';
    else if (btn[14] || ax < -0.6) dir = 'l'; else if (btn[15] || ax > 0.6) dir = 'r';

    if (active) {
      if (focus && !document.body.contains(focus)) {   // menu was redrawn: find the same button again
        const els = visible();
        const same = els.find((e) => keyOf(e) === focusKey) || els.find((e) => (e.dataset.action || '') === focusKey.split('|')[0]);
        focus = null;
        setFocus(same || firstChoice(els));
      }
      if (dir && (dir !== heldDir || (repeatT -= dt) <= 0)) {
        repeatT = dir === heldDir ? 0.14 : 0.38;
        const [dx, dy] = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }[dir];
        move(dx, dy);
      }
      if (edge(0)) {
        if (focus && document.body.contains(focus)) press(focus);
        else move(0, 1);
      }
      if (edge(1)) press(root.querySelector('.menus.on [data-action=back], .menus.on [data-action=resume], .menus.on [data-action=no]'));
      if (edge(9)) press(root.querySelector('.menus.on [data-action=resume]') || root.querySelector('.menus.on .btn.primary'));
    } else if (focus) setFocus(null);
    heldDir = dir;
    last = btn;
  }

  return { update, get focus() { return focus; } };
}

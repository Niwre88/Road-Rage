// DOM screens: title, track select, garage, settings, help, pause, results.
import { WEATHERS, WEATHER_IDS } from '../game/weather.js';
import { BIKES, TRACKS, LEVEL_COUNT, TRACKS_TO_ADVANCE, bikeById, trackLength } from '../core/data.js';
import { repairCost, tradeIn, prizeFor, TUNE_PARTS, PAINTS, PAINT_COST, tuneCost, bestKey } from '../game/progress.js';
import { THEMES } from '../render/themes.js';

const euro = (n) => n.toLocaleString('de-DE') + ' €';
const kmh = (ms) => Math.round(ms * 3.6);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hex = (n) => '#' + n.toString(16).padStart(6, '0');

export function createMenus(root, device) {
  const el = document.createElement('div');
  el.className = 'menus';
  root.appendChild(el);
  let handlers = {};

  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-action]');
    if (!b || b.disabled) return;
    const fn = handlers[b.dataset.action];
    if (fn) fn(b.dataset.arg, b);
  });

  function show(html, on = {}, cls = '') {
    handlers = on;
    el.className = 'menus on ' + cls;
    el.innerHTML = html;
    const first = el.querySelector('.btn.primary');
    if (first && !device.touch) first.focus({ preventScroll: true });
  }
  function hide() { el.className = 'menus'; el.innerHTML = ''; handlers = {}; }

  const statusBar = (save) => {
    const bike = bikeById(save.bikeId);
    const cond = 100 - Math.round(save.bikeDamage);
    return `<div class="status">
      <div><small>Level</small><b>${save.level}<span>/${LEVEL_COUNT}</span></b></div>
      <div><small>Konto</small><b class="money">${euro(save.money)}</b></div>
      <div><small>Motorrad</small><b>${esc(bike.name)}</b></div>
      <div><small>Zustand</small><b class="${cond < 40 ? 'warn' : ''}">${cond}%</b></div>
    </div>`;
  };

  function title(save, on, install = null) {
    show(`
      <div class="screen title-screen">
        <div class="logo"><span class="l1">ROAD</span><span class="l2">RAGE</span></div>
        <p class="tag">Motorrad-Kampfrennen · Faust, Baseballschläger, Vollgas</p>
        ${save.champion ? '<div class="champ">🏆 Champion! Alle Level gewonnen</div>' : ''}
        <div class="menu-buttons">
          <button class="btn primary big" data-action="race">Rennen fahren</button>
          <button class="btn online-btn" data-action="online">Online mit Freunden</button>
          <button class="btn" data-action="garage">Garage</button>
          <button class="btn" data-action="settings">Einstellungen</button>
          <button class="btn" data-action="help">Steuerung</button>
          ${install ? '<button class="btn install-btn" data-action="install">📲 Als App installieren</button>' : ''}
        </div>
        ${statusBar(save)}
        ${device.touch ? `<p class="hint">${install ? 'Tipp: Als App installieren für Vollbild und Offline-Spiel.' : 'Controller verbunden? Einfach losdrücken – das Menü geht mit Steuerkreuz und A.'}</p>` : '<p class="hint">W / Leertaste Gas · S Bremse · A / D lenken · ← → schlagen · ↑ ↓ treten · Shift Nitro</p>'}
      </div>`, on, 'dim-light');
  }

  function weatherChips(cur, enabled) {
    const opts = [['random', '🎲', 'Zufall'], ...WEATHER_IDS.map((id) => [id, WEATHERS[id].icon, WEATHERS[id].name])];
    return opts.map(([id, icon, name]) => `<button class="chip ${id === cur ? 'on' : ''}" data-action="${enabled ? 'weather' : ''}" data-arg="${id}" ${enabled ? '' : 'disabled'}>${icon} ${esc(name)}</button>`).join('');
  }

  const fmtTime = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
  function tracks(save, on) {
    const r = save.results[save.level] || {};
    const cards = TRACKS.map((t) => {
      const th = THEMES[t.theme];
      const best = r[t.id];
      const ok = best && best <= 3;
      return `<button class="card track-card" data-action="pick" data-arg="${t.id}" style="--c1:${hex(th.skyTop)};--c2:${hex(th.grass[0])};--c3:${hex(th.skyHorizon)}">
        <div class="card-art"><i class="sun"></i><i class="hills"></i><i class="road"></i></div>
        <div class="card-body"><b>${esc(t.name)}</b><small>${esc(t.desc)}</small>
        <span class="badge ${ok ? 'ok' : best ? 'meh' : ''}">${best ? (ok ? '✓ ' : '') + 'Bestes: Platz ' + best : 'Noch nicht gefahren'}</span>
        ${save.best && save.best[bestKey(t.id, save.level)] ? `<span class="badge time">⏱ ${fmtTime(save.best[bestKey(t.id, save.level)])}</span>` : ''}</div>
      </button>`;
    }).join('');
    const done = TRACKS.filter((t) => r[t.id] && r[t.id] <= 3).length;
    const cost = repairCost(save);
    show(`
      <div class="screen">
        <div class="head"><button class="btn back" data-action="back">‹ Zurück</button><h2>Level ${save.level} · Strecke wählen</h2></div>
        <p class="sub">Komm auf ${TRACKS_TO_ADVANCE} der ${TRACKS.length} Strecken unter die ersten 3 (${Math.min(done, TRACKS_TO_ADVANCE)}/${TRACKS_TO_ADVANCE}), dann steigst du auf. Strecke: ${(trackLength(save.level) / 1000).toFixed(1).replace('.', ',')} km · Preisgeld bis ${euro(prizeFor(1, save.level))}${save.level >= 2 ? ' · 🚨 Polizei unterwegs' : ''}</p>
        <div class="weather-row"><small class="lbl">Wetter</small><div class="chips">${weatherChips(save.settings.weather || 'random', true)}</div></div>
        <div class="cards">${cards}</div>
        ${save.bikeDamage > 0 ? `<div class="repair-row">Motorrad-Zustand ${100 - Math.round(save.bikeDamage)}% <button class="btn small" data-action="repair" ${save.money < cost ? 'disabled' : ''}>Reparieren · ${euro(cost)}</button></div>` : ''}
        ${statusBar(save)}
      </div>`, on);
  }

  function garage(save, on) {
    const ti = tradeIn(save);
    const maxTop = Math.max(...BIKES.map((b) => b.topSpeed));
    const shot = (b, own) => (on.thumb ? on.thumb(own && save.paint != null ? save.paint : b.color, b.accent, b.cls === 'Einsteiger' ? 'naked' : b.cls === 'Superbike' ? 'super' : 'sport') : '');
    const rows = BIKES.map((b) => {
      const own = b.id === save.bikeId;
      const cost = Math.max(0, b.price - ti);
      const stat = (label, v, max, txt) => `<div class="stat"><label>${label}</label><i style="--v:${Math.min(1, v / max)}"></i><span>${txt}</span></div>`;
      return `<div class="card bike-card ${own ? 'own' : ''}">
        ${shot(b, own) ? `<div class="bike-art shot"><img alt="" src="${shot(b, own)}"></div>` : `<div class="bike-art" style="--bc:${hex(b.color)};--ba:${hex(b.accent)}"><i class="w1"></i><i class="w2"></i><i class="body"></i><i class="tail"></i></div>`}
        <div class="card-body">
          <b>${esc(b.name)}</b><small>${b.cls}</small>
          ${stat('Topspeed', b.topSpeed, maxTop, kmh(b.topSpeed) + ' km/h')}
          ${stat('Beschl.', b.accel, 12, '')}
          ${stat('Handling', b.handling - 0.85, 0.32, '')}
          ${stat('Robust', b.durability, 160, '')}
          ${own ? '<span class="badge ok">Dein Motorrad</span>' : `<button class="btn small ${save.money >= cost ? 'primary' : ''}" data-action="buy" data-arg="${b.id}" ${save.money < cost ? 'disabled' : ''}>${b.price === 0 ? 'Tauschen' : 'Kaufen'} · ${euro(cost)}</button>`}
        </div>
      </div>`;
    }).join('');
    const cost = repairCost(save);
    show(`
      <div class="screen">
        <div class="head"><button class="btn back" data-action="back">‹ Zurück</button><h2>Garage</h2></div>
        <p class="sub">Dein altes Motorrad wird für ${euro(ti)} in Zahlung genommen.</p>
        ${save.bikeDamage > 0 ? `<div class="repair-row">Zustand ${100 - Math.round(save.bikeDamage)}% <button class="btn small" data-action="repair" ${save.money < cost ? 'disabled' : ''}>Reparieren · ${euro(cost)}</button></div>` : ''}
        <div class="cards bikes">${rows}</div>
        ${tuningPanel(save)}
        ${statusBar(save)}
      </div>`, on);
  }

  // Tuning parts (3 stages each) and paint for the current bike.
  function tuningPanel(save) {
    const tune = save.tune || {};
    const parts = Object.entries(TUNE_PARTS).map(([k, p]) => {
      const lvl = tune[k] || 0;
      const cost = tuneCost(save, k);
      const dots = [0, 1, 2].map((i) => `<i class="${i < lvl ? 'on' : ''}"></i>`).join('');
      return `<div class="tune-row"><div><b>${p.name}</b><small>${p.desc}</small></div><span class="dots">${dots}</span>
        ${cost == null ? '<span class="badge ok">Max</span>' : `<button class="btn small ${save.money >= cost ? 'primary' : ''}" data-action="tune" data-arg="${k}" ${save.money < cost ? 'disabled' : ''}>Stufe ${lvl + 1} · ${euro(cost)}</button>`}</div>`;
    }).join('');
    const bike = bikeById(save.bikeId);
    const paints = PAINTS.map((c) => {
      const col = c == null ? bike.color : c;
      const on = (save.paint ?? null) === c;
      return `<button class="paint ${on ? 'on' : ''}" data-action="paint" data-arg="${c}" style="--pc:${hex(col)}" title="${c == null ? 'Werkslack' : 'Lackieren'}" ${on || save.money < PAINT_COST ? 'disabled' : ''}>${c == null ? '<em>Werk</em>' : ''}</button>`;
    }).join('');
    return `<div class="tuning">
      <h3>Tuning · ${esc(bike.name)}</h3>
      ${parts}
      <div class="tune-row paint-row"><div><b>Lackierung</b><small>${euro(PAINT_COST)} pro Farbwechsel</small></div><div class="paints">${paints}</div></div>
      <p class="hint">Tuning bleibt beim Motorrad – kaufst du ein neues, fängst du wieder bei Stufe 0 an.</p>
    </div>`;
  }

  function settings(save, on) {
    const s = save.settings;
    const opt = (key, val, label) => `<button class="chip ${s[key] === val ? 'on' : ''}" data-action="set" data-arg="${key}:${val}">${label}</button>`;
    show(`
      <div class="screen narrow">
        <div class="head"><button class="btn back" data-action="back">‹ Zurück</button><h2>Einstellungen</h2></div>
        <div class="setting"><label>Sound</label><div>${opt('sound', true, 'An')}${opt('sound', false, 'Aus')}</div></div>
        <div class="setting"><label>Musik</label><div>${opt('music', true, 'An')}${opt('music', false, 'Aus')}</div></div>
        <div class="setting"><label>Kamera</label><div>${opt('view', 'chase', 'Verfolger')}${opt('view', 'cockpit', 'Cockpit')}</div></div>
        <div class="setting"><label>Grafik</label><div>${opt('quality', 'auto', 'Auto')}${opt('quality', 'high', 'Hoch')}${opt('quality', 'medium', 'Mittel')}${opt('quality', 'low', 'Niedrig')}</div></div>
        ${device.touch ? `
        <div class="setting"><label>Lenken</label><div>${opt('touchLayout', 'buttons', 'Lenkfeld')}${opt('touchLayout', 'tilt', 'Neigen')}</div></div>
        <div class="setting"><label>Auto-Gas</label><div>${opt('autoGas', true, 'An')}${opt('autoGas', false, 'Aus')}</div></div>` : ''}
        <div class="setting"><label>Vibration</label><div>${opt('vibration', true, 'An')}${opt('vibration', false, 'Aus')}</div></div>
        <div class="setting danger"><label>Spielstand</label><div><button class="btn small" data-action="reset">Zurücksetzen</button></div></div>
        <p class="hint">Grafik-Änderungen gelten ab dem nächsten Rennen.</p>
      </div>`, on);
  }

  function help(on) {
    const kb = `
      <table class="keys">
        <tr><td><kbd>W</kbd> / <kbd>Leertaste</kbd></td><td>Gas</td></tr>
        <tr><td><kbd>S</kbd></td><td>Bremse</td></tr>
        <tr><td><kbd>A</kbd> <kbd>D</kbd></td><td>Lenken</td></tr>
        <tr><td><kbd>←</kbd></td><td>Schlag nach links</td></tr>
        <tr><td><kbd>→</kbd></td><td>Schlag nach rechts</td></tr>
        <tr><td><kbd>↑</kbd> · <kbd>↓</kbd></td><td>Tritt links · rechts</td></tr>
        <tr><td><kbd>Y</kbd> / <kbd>Z</kbd> · <kbd>X</kbd></td><td>Tritt links · rechts (alternativ)</td></tr>
        <tr><td><kbd>Shift</kbd> / <kbd>N</kbd></td><td>Nitro</td></tr>
        <tr><td><kbd>C</kbd></td><td>Kamera wechseln</td></tr>
        <tr><td><kbd>P</kbd> / <kbd>Esc</kbd></td><td>Pause</td></tr>
        <tr><td><kbd>M</kbd></td><td>Ton an/aus</td></tr>
        <tr><td>🎮</td><td>Gamepad: Stick lenken, RT Gas, LT Bremse, X/B schlagen, LB/RB treten, Y Nitro, Select Kamera</td></tr>
      </table>`;
    const touch = `
      <ul class="touch-help">
        <li><b>Links:</b> Lenkfeld – Daumen nach links oder rechts schieben (oder „Neigen“ in den Einstellungen).</li>
        <li><b>Rechts:</b> GAS und BREMSE, darüber 👊 links/rechts und ganz oben 🦵 Tritt links/rechts. Mit Auto-Gas fährst du automatisch Vollgas, solange du nicht bremst.</li>
        <li><b>⚡ Nitro</b> über dem Lenkfeld: gedrückt halten, solange der Tank reicht.</li>
        <li>Ein Bluetooth-Gamepad funktioniert auch am Handy – dann verschwinden die Touch-Tasten. Die Menüs gehen mit Steuerkreuz, A und B.</li>
        <li><b>Als App:</b> ${device.ios ? 'in Safari „Teilen“ → „Zum Home-Bildschirm“' : 'im Browser-Menü „App installieren“'} – startet im Vollbild und läuft auch offline.</li>
        <li>Am besten im <b>Querformat</b> spielen.</li>
      </ul>`;
    show(`
      <div class="screen narrow">
        <div class="head"><button class="btn back" data-action="back">‹ Zurück</button><h2>So wird gespielt</h2></div>
        ${device.touch ? touch : kb}
        <ul class="rules">
          <li>Schlag Gegner vom Motorrad, wenn sie neben dir fahren. Viele Rivalen sind bewaffnet: <b>Knüppel</b>, <b>Kette</b>, <b>Baseballschläger</b>, <b>Eisenrohr</b> oder <b>Brecheisen</b>. Die Polizei hat einen <b>Schlagstock</b>.</li>
          <li><b>Tritt:</b> wenig Schaden, aber er schubst den Gegner zur Seite – in die Leitplanke, in den Gegenverkehr oder vom Motorrad.</li>
          <li><b>Nitro</b> (Shift bzw. ⚡ halten) füllt sich langsam von selbst, schneller durch Treffer, Tritte, K.O.s, knappes Vorbeifahren am Gegenverkehr und die blauen Kanister am Straßenrand. Dort liegen auch Waffen.</li>
          <li><b>Kurven:</b> Bist du zu schnell, erscheint ein Pfeil mit dem passenden Tempo – dann bremsen, sonst rutschst du nach außen. Bei Regen und Schnee gilt das früher, bessere Reifen und Bremsen helfen.</li>
          <li><b>Windschatten:</b> Dicht hinter anderen wirst du schneller. Der Schwung hält nach dem Ausscheren noch kurz an.</li>
          <li><b>Kuppen:</b> Bei hohem Tempo hebst du ab. In der Luft kannst du nicht lenken oder bremsen.</li>
          <li><b>Gegner haben ihren eigenen Stil:</b> Manche rammen, treten oder blocken, andere hauen ab. Diebe klauen deine Waffe – ein Treffer holt sie zurück.</li>
          <li><b>Nach einem Sturz</b> blinkst du etwa zwei Sekunden: So lange kann dir nichts passieren, außer du schlägst selbst zu.</li>
          <li><b>👊 über einem Gegner</b> heißt: Er ist in Reichweite. Der Pfeil zeigt, zu welcher Seite du schlägst – steht er auf der anderen Seite, dreht dein Schlag automatisch dorthin.</li>
          <li>Du startest mit einem Knüppel und schlägst mit den normalen Schlagtasten. <b>Waffe wechseln:</b> über ein anderes Waffen-Symbol auf der Straße fahren – die neue ersetzt die alte.</li>
          <li>Knock einen bewaffneten Fahrer aus, dann gehört seine Waffe dir (deine alte fällt weg). Triffst du ihn mitten im Ausholen, kannst du sie ihm auch direkt aus der Hand reißen.</li>
          <li>Achtung vor Gegenverkehr, Leitplanken und Bäumen – jeder Sturz beschädigt dein Motorrad. Bei 0% Zustand ist es ein Totalschaden.</li>
          <li>Ab Level 3 errichtet die Polizei <b>Straßensperren</b> – such die Lücke!</li>
          <li>Ab Level 2 ist die <b>Polizei</b> unterwegs. Liegst du neben ihr am Boden oder fährst zu langsam, füllt sich der Balken „Verhaftung“. Gib sofort Gas, bevor er voll ist – sonst zahlst du Strafe!</li>
          <li>Platz 1–3 bringt Preisgeld. Kauf dir in der Garage schnellere Motorräder.</li>
          <li><b>Online mit Freunden:</b> Einer erstellt einen Raum und teilt den Code oder Link, die anderen treten bei. Jeder fährt mit seinem eigenen Motorrad, freie Plätze fahren KI-Gegner. Online-Rennen ändern deinen Spielstand nicht.</li>
        </ul>
      </div>`, on);
  }

  function pause(on, save) {
    show(`
      <div class="screen narrow pause">
        <h2>Pause</h2>
        <div class="menu-buttons">
          <button class="btn primary big" data-action="resume">Weiter</button>
          <button class="btn" data-action="view">Kamera: ${save.settings.view === 'cockpit' ? 'Cockpit' : 'Verfolger'}</button>
          <button class="btn" data-action="sound">Sound: ${save.settings.sound ? 'An' : 'Aus'}</button>
          <button class="btn" data-action="restart">Neu starten</button>
          <button class="btn" data-action="quit">Aufgeben</button>
        </div>
      </div>`, on, 'dim');
  }

  function results(race, res, outcome, save, on, canReplay = false) {
    const st = race.standings();
    const head = res.busted ? '<h1 class="bad">VERHAFTET!</h1>'
      : res.wrecked ? '<h1 class="bad">TOTALSCHADEN!</h1>'
        : `<h1 class="${res.place <= 3 ? 'good' : ''}">${res.place}. PLATZ</h1>`;
    const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`;
    const rows = st.map((r, i) => {
      const gap = Math.max(0, race.finishS - r.s);
      const t = r.finished ? fmt(r.finishTime) : r.isPlayer && (res.busted || res.wrecked) ? '–' : gap > 999 ? `noch ${(gap / 1000).toFixed(1).replace('.', ',')} km` : `noch ${Math.round(gap)} m`;
      return `<tr class="${r.isPlayer ? 'me' : ''}"><td>${i + 1}.</td><td><i class="dot" style="background:${hex(r.isPlayer ? 0xffd23f : r.color)}"></i>${esc(r.name)}</td><td>${esc(r.bike.name)}</td><td>${t}</td></tr>`;
    }).join('');
    const lines = [];
    if (outcome.prize) lines.push(`<div class="money-line plus">Preisgeld <b>+${euro(outcome.prize)}</b></div>`);
    if (outcome.fine) lines.push(`<div class="money-line minus">Strafe <b>−${euro(outcome.fine)}</b></div>`);
    if (outcome.repair) lines.push(`<div class="money-line minus">Abschleppen & Reparatur <b>−${euro(outcome.repair)}</b></div>`);
    if (res.knockouts) lines.push(`<div class="money-line">Gegner ausgeknockt <b>${res.knockouts}</b></div>`);
    if (outcome.record) lines.push(`<div class="money-line plus">⏱ Neue Bestzeit <b>${fmt(outcome.record.time)}</b></div>`);
    else if (outcome.best) lines.push(`<div class="money-line">⏱ Bestzeit <b>${fmt(outcome.best)}</b></div>`);
    if (outcome.grudge) lines.push(`<div class="money-line minus">⚔ ${esc(outcome.grudge)}</div>`);
    lines.push(`<div class="money-line">Motorrad-Zustand <b>${100 - Math.round(save.bikeDamage)}%</b></div>`);
    let banner = '';
    if (outcome.champion) banner = '<div class="levelup">🏆 Du bist Champion von Road Rage!</div>';
    else if (outcome.levelUp) banner = `<div class="levelup">⬆ Aufgestiegen in Level ${save.level}!</div>`;
    else if (outcome.qualified) banner = '<div class="qual">✓ Qualifiziert auf dieser Strecke</div>';
    show(`
      <div class="screen results">
        ${head}
        <p class="sub">${esc(race.trackDef.name)} · Level ${race.level}</p>
        ${banner}
        <div class="res-grid">
          <table class="standings">${rows}</table>
          <div class="money">${lines.join('')}${statusBar(save)}</div>
        </div>
        <div class="menu-buttons row">
          <button class="btn primary big" data-action="continue">Weiter</button>
          <button class="btn" data-action="again">Nochmal fahren</button>
          ${canReplay ? '<button class="btn" data-action="replay">🎬 Wiederholung</button>' : ''}
        </div>
      </div>`, on, 'dim');
  }

  function confirm(text, on) {
    show(`<div class="screen narrow"><h2>${esc(text)}</h2><div class="menu-buttons row"><button class="btn primary" data-action="yes">Ja</button><button class="btn" data-action="no">Nein</button></div></div>`, on, 'dim');
  }

  function notice(text, on) {
    show(`<div class="screen narrow"><h2>${esc(text)}</h2><div class="menu-buttons row"><button class="btn primary" data-action="ok">OK</button></div></div>`, on, 'dim');
  }

  // ---------- online ----------
  function online(st, on) {
    show(`
      <div class="screen narrow online">
        <div class="head"><button class="btn back" data-action="back">← Zurück</button><h2>Online-Rennen</h2></div>
        <p class="sub">Fahrt gegeneinander – jeder auf seinem Gerät. Einer erstellt einen Raum, die anderen geben den Code ein.</p>
        <label class="field"><small>Dein Name</small><input id="on-name" maxlength="14" autocomplete="nickname" value="${esc(st.name)}"></label>
        <div class="online-split">
          <div class="panel">
            <b>Raum erstellen</b>
            <small>Du bist Host, wählst die Strecke und startest.</small>
            <button class="btn primary" data-action="host" ${st.busy ? 'disabled' : ''}>Raum erstellen</button>
          </div>
          <div class="panel">
            <b>Raum beitreten</b>
            <input id="on-code" class="code-input" maxlength="4" placeholder="CODE" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${esc(st.code || '')}">
            <button class="btn primary" data-action="join" ${st.busy ? 'disabled' : ''}>Beitreten</button>
          </div>
        </div>
        ${st.busy ? `<p class="hint">${esc(st.busy)}</p>` : ''}
        ${st.error ? `<p class="error">${esc(st.error)}</p>` : ''}
        <p class="hint">Verbindung direkt von Gerät zu Gerät. In strengen Firmen-WLANs kann das blockiert sein – dann über mobile Daten probieren.</p>
      </div>`, on, 'dim');
  }

  function lobby(st, on) {
    const players = st.players.map((p) => `<li><i class="dot" style="background:${hex(p.color)}"></i><b>${esc(p.name)}</b><small>${esc(bikeById(p.bikeId).name)}</small>${p.id === 0 ? '<em>Host</em>' : ''}${p.id === st.myId ? '<em class="me">Du</em>' : ''}</li>`).join('');
    const tracks = TRACKS.map((t) => `<button class="chip ${t.id === st.trackId ? 'on' : ''}" data-action="${st.isHost ? 'track' : ''}" data-arg="${t.id}" ${st.isHost ? '' : 'disabled'}>${esc(t.name)}</button>`).join('');
    show(`
      <div class="screen narrow online">
        <div class="head"><button class="btn back" data-action="leave">← Verlassen</button><h2>Lobby</h2></div>
        <div class="room-code"><small>Raumcode</small><b>${esc(st.code)}</b>
          <button class="btn small" data-action="share">${st.copied ? '✓ Link kopiert' : 'Einladungslink teilen'}</button></div>
        <ul class="players">${players}</ul>
        <div><small class="lbl">Strecke</small><div class="chips">${tracks}</div></div>
        <div><small class="lbl">Wetter</small><div class="chips">${weatherChips(st.weather || 'random', st.isHost)}</div></div>
        ${st.isHost
          ? `<button class="btn primary big" data-action="start">Rennen starten</button>
             <p class="hint">${st.players.length < 2 ? 'Warte auf Mitspieler – oder starte allein gegen die KI.' : 'Freie Startplätze fahren KI-Gegner.'}</p>`
          : '<p class="hint wait">Warte, bis der Host das Rennen startet …</p>'}
        ${st.error ? `<p class="error">${esc(st.error)}</p>` : ''}
      </div>`, on, 'dim');
  }

  function onlineResults(race, isHost, on, watching) {
    const st = race.standings();
    const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`;
    const me = race.player;
    const place = st.indexOf(me) + 1;
    const rows = st.map((r, i) => {
      const gap = Math.max(0, race.finishS - r.s);
      const t = r.finished ? fmt(r.finishTime) : `noch ${Math.round(gap)} m`;
      return `<tr class="${r === me ? 'me' : ''} ${r === watching ? 'watch' : ''}"><td>${i + 1}.</td><td><i class="dot" style="background:${hex(r.color)}"></i>${esc(r.name)}${r.human ? ' 👤' : ''}</td><td>${t}</td></tr>`;
    }).join('');
    const stillRacing = race.riders.some((r) => !r.finished && r !== me);
    show(`
      <div class="screen results online-results">
        <h1 class="${place <= 3 ? 'good' : ''}">${race.result?.busted ? 'VERHAFTET!' : place + '. PLATZ'}</h1>
        <p class="sub">${esc(race.trackDef.name)} · Online-Rennen${watching ? ` · 👁 du schaust <b>${esc(watching.name)}</b> zu` : ''}</p>
        <table class="standings">${rows}</table>
        <div class="menu-buttons row">
          ${isHost ? '<button class="btn primary" data-action="again">Nochmal!</button><button class="btn" data-action="lobby">Lobby</button>' : '<p class="hint wait">Warte auf den Host …</p>'}
          ${stillRacing ? '<button class="btn" data-action="watch">👁 Zuschauen</button>' : ''}
          <button class="btn" data-action="leave">Verlassen</button>
        </div>
      </div>`, on, 'side');
  }

  return { title, tracks, garage, settings, help, pause, results, confirm, notice, online, lobby, onlineResults, hide, el };
}

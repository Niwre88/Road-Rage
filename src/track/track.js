// Track model: a centre line built from curve/hill segments.
// Everything in the game lives in track coordinates: s = metres along the track,
// lateral = metres to the right of the centre line (seen in driving direction).
// World: heading 0 drives towards -z; positive curve turns right.

const smooth = (t) => t * t * (3 - 2 * t);
const smoothstep = (a, b, t) => smooth(Math.min(1, Math.max(0, (t - a) / (b - a))));

export function buildTrack({ segments, halfWidth = 7.5, step = 2 } = {}) {
  const total = segments.reduce((a, g) => a + g.len, 0);
  const n = Math.ceil(total / step) + 1;
  const px = new Float64Array(n), py = new Float64Array(n), pz = new Float64Array(n);
  const hd = new Float64Array(n), cv = new Float64Array(n), pt = new Float64Array(n);

  // Per-sample curvature and elevation target.
  let segIdx = 0, segStart = 0, yBase = 0;
  const yAt = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const s = Math.min(i * step, total);
    while (segIdx < segments.length - 1 && s > segStart + segments[segIdx].len) {
      yBase += segments[segIdx].hill || 0;
      segStart += segments[segIdx].len;
      segIdx++;
    }
    const g = segments[segIdx];
    const t = g.len > 0 ? (s - segStart) / g.len : 0;
    const ease = smoothstep(0, 0.18, t) * (1 - smoothstep(0.82, 1, t));
    cv[i] = (g.curve || 0) * ease;
    yAt[i] = yBase + (g.hill || 0) * smooth(Math.min(1, Math.max(0, t)));
  }
  // Integrate heading and position.
  let h = 0, x = 0, z = 0;
  for (let i = 0; i < n; i++) {
    if (i > 0) {
      const ds = Math.min(i * step, total) - Math.min((i - 1) * step, total);
      const hMid = h + cv[i - 1] * ds * 0.5;
      x += Math.sin(hMid) * ds;
      z -= Math.cos(hMid) * ds;
      h += (cv[i - 1] + cv[i]) * 0.5 * ds;
    }
    px[i] = x; pz[i] = z; py[i] = yAt[i]; hd[i] = h;
  }
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
    pt[i] = Math.atan2(py[b] - py[a], (b - a) * step || 1);
  }

  const out = { x: 0, y: 0, z: 0, heading: 0, pitch: 0, curve: 0 };
  function sample(s, o = out) {
    const sc = Math.min(Math.max(s, 0), total);
    const f = sc / step;
    const i = Math.min(Math.floor(f), n - 2);
    const t = f - i;
    o.x = px[i] + (px[i + 1] - px[i]) * t;
    o.y = py[i] + (py[i + 1] - py[i]) * t;
    o.z = pz[i] + (pz[i + 1] - pz[i]) * t;
    o.heading = hd[i] + (hd[i + 1] - hd[i]) * t;
    o.pitch = pt[i] + (pt[i + 1] - pt[i]) * t;
    o.curve = cv[i] + (cv[i + 1] - cv[i]) * t;
    return o;
  }
  const tmp = { x: 0, y: 0, z: 0, heading: 0, pitch: 0, curve: 0 };
  function toWorld(s, lateral, o = {}) {
    sample(s, tmp);
    o.x = tmp.x + Math.cos(tmp.heading) * lateral;
    o.y = tmp.y;
    o.z = tmp.z + Math.sin(tmp.heading) * lateral;
    return o;
  }
  return { length: total, halfWidth, step, count: n, segments, sample, toWorld, heightAt: (s) => sample(s, tmp).y };
}

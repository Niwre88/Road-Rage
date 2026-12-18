// Smooth lofted surfaces: superellipse cross-sections along z, interpolated with Catmull-Rom.
import * as THREE from 'three';

// station: { z, w (half width), top (height above cy), bot (depth below cy), cy = 0, cx = 0, n = 2.5 (superellipse exponent) }
export function loft(stations, { segments = 24, steps = 4, capStart = true, capEnd = true } = {}) {
  const S = expand(stations, steps);
  const ring = segments + 1;
  const pos = [], uv = [], idx = [];
  let total = 0;
  const lens = [0];
  for (let i = 1; i < S.length; i++) { total += Math.abs(S[i].z - S[i - 1].z); lens.push(total); }
  for (let i = 0; i < S.length; i++) {
    const st = S[i];
    for (let j = 0; j <= segments; j++) {
      const a = (j / segments) * Math.PI * 2;
      const [x, y] = superellipse(a, st);
      pos.push(x, y, st.z);
      uv.push(j / segments, total ? lens[i] / total : 0);
    }
  }
  for (let i = 0; i < S.length - 1; i++) {
    for (let j = 0; j < segments; j++) {
      const a = i * ring + j, b = a + ring;
      idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  const caps = [];
  if (capStart) caps.push([0, 1]);
  if (capEnd) caps.push([S.length - 1, -1]);
  for (const [si, dir] of caps) {
    const st = S[si];
    const c = pos.length / 3;
    pos.push(st.cx || 0, st.cy || 0, st.z);
    uv.push(0.5, si === 0 ? 0 : 1);
    for (let j = 0; j < segments; j++) {
      const a = si * ring + j;
      if (dir > 0) idx.push(c, a + 1, a); else idx.push(c, a, a + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  smoothSeam(g, S.length, ring);
  return g;
}

function superellipse(a, st) {
  const n = st.n || 2.5;
  const c = Math.cos(a), s = Math.sin(a);
  const x = Math.sign(c) * Math.abs(c) ** (2 / n) * st.w + (st.cx || 0);
  const h = s >= 0 ? st.top : st.bot;
  const y = Math.sign(s) * Math.abs(s) ** (2 / n) * h + (st.cy || 0);
  return [x, y];
}

// Catmull-Rom interpolation of every numeric station property.
function expand(st, steps) {
  if (st.length < 2 || steps <= 1) return st.map((s) => ({ ...s }));
  const keys = ['z', 'w', 'top', 'bot', 'cy', 'cx', 'n'];
  const get = (s, k) => (s[k] != null ? s[k] : k === 'n' ? 2.5 : 0);
  const out = [];
  for (let i = 0; i < st.length - 1; i++) {
    const p0 = st[Math.max(0, i - 1)], p1 = st[i], p2 = st[i + 1], p3 = st[Math.min(st.length - 1, i + 2)];
    for (let k = 0; k < steps; k++) {
      const t = k / steps, t2 = t * t, t3 = t2 * t;
      const o = {};
      for (const key of keys) {
        const a = get(p0, key), b = get(p1, key), c = get(p2, key), d = get(p3, key);
        o[key] = 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      }
      o.w = Math.max(0.001, o.w); o.top = Math.max(0.001, o.top); o.bot = Math.max(0.001, o.bot);
      out.push(o);
    }
  }
  out.push({ ...st[st.length - 1] });
  return out;
}

// The first and last vertex of each ring share a position: average their normals so no seam shows.
function smoothSeam(g, rows, ring) {
  const n = g.attributes.normal;
  const v = new THREE.Vector3(), w = new THREE.Vector3();
  for (let i = 0; i < rows; i++) {
    const a = i * ring, b = a + ring - 1;
    v.fromBufferAttribute(n, a); w.fromBufferAttribute(n, b);
    v.add(w).normalize();
    n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z);
  }
}

// Revolve a 2D profile [[r, y], ...] around the y axis.
export function lathe(points, segments = 24) {
  return new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), segments);
}

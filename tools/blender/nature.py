# Trees, bushes, cacti and rocks. The foliage texture is rendered from modelled twigs with single leaves and needles.
# python nature.py [preview kind ...]      kinds: oak poplar birch fir pine palm bush shrub cactus rock
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from common import *
import time
A = np.array; reset(); T0 = time.time(); PREVIEW = 'preview' in sys.argv; KINDS = ['oak', 'poplar', 'birch', 'fir', 'pine', 'palm', 'bush', 'shrub', 'cactus', 'rock']; ONLY = [a for a in sys.argv[1:] if a in KINDS] or KINDS
CELL = 512; CELLS = ['laub', 'tanne', 'palme', 'trocken', 'kiefer', 'gras']; COLS, ROWS = 3, 2
norm = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
def hsl(h, s, l):
    h, s, l = (np.broadcast_to(np.asarray(q, float), np.broadcast_shapes(np.shape(h), np.shape(s), np.shape(l))) for q in (h, s, l)); a = s * np.minimum(l, 1 - l)
    f = lambda n: l - a * np.clip(np.minimum((n + h / 30) % 12 - 3, 9 - (n + h / 30) % 12), -1, 1); c = np.stack([f(0), f(8), f(4)], -1); return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)

# ---------- twigs -> foliage atlas ----------
def blades(P, D, L, W, col, up=None, fold=.25, curl=.2, shape=((0, .0), (.25, .8), (.5, 1), (.78, .62), (1, 0)), rng=None):
    """Many leaves at once: P base points, D directions, L lengths, W half widths, col colours. Each has a folded midrib."""
    n = len(P); D = norm(D); up = np.tile([0, 1., 0], (n, 1)) if up is None else norm(up); S = norm(np.cross(D, up)); N = np.cross(S, D); V, F, C = [], [], []; m = len(shape)
    for t, w in shape:
        mid = P + D * (L * t)[:, None] - N * (L * curl * t * t)[:, None]; e = (W * w)[:, None]
        for sd in (-1, 0, 1): V.append(mid + S * e * sd + N * e * abs(sd) * fold); C.append(col * (1.0 if sd else .82))
    V = np.stack(V, 1).reshape(-1, 3); C = np.stack(C, 1).reshape(-1, 3); k = np.arange(n) * 3 * m
    for i in range(m - 1):
        for j in (0, 1): F.append(np.stack([k + i * 3 + j, k + i * 3 + j + 1, k + i * 3 + j + 4, k + i * 3 + j + 3], 1))
    return V, np.concatenate(F), C
def rods(a, b, r, col): return blades(a, b - a, np.linalg.norm(b - a, axis=1), r, col, fold=.6, curl=0, shape=((0, 1), (1, .6)))
def twig_mesh(parts):
    V, F, C, k = [], [], [], 0
    for v, f, c in parts: V.append(v); F.append(f + k); C.append(c); k += len(v)
    V, F, C = np.concatenate(V), np.concatenate(F), np.concatenate(C); m = mat('zweig', (1, 1, 1), .7); nt = m.node_tree; b = nt.nodes['Principled BSDF']
    if not b.inputs['Base Color'].links: at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'farbe'; nt.links.new(at.outputs['Vector'], b.inputs['Base Color'])
    o = mesh_obj('zweig', V, F, [m], False); attr(o, 'farbe', C); return o
def curve_pts(a, d, L, n, bend): t = np.linspace(0, 1, n)[:, None]; return a + d * L * t + bend * t * t * L
def make_twig(kind):
    r = np.random.default_rng(11 + CELLS.index(kind)); P, D, L, W, H, parts, axes = [], [], [], [], [], [], []; bark = hsl(28, .3, .2)
    def leaf(p, d, l, w, c): P.append(p); D.append(d); L.append(l); W.append(w); H.append(c)
    def stick(pts, r0): a, b = pts[:-1], pts[1:]; parts.append(rods(a, b, np.linspace(r0, r0 * .4, len(a)), np.tile(bark, (len(a), 1))))
    if kind in ('laub', 'trocken'):
        dry = kind == 'trocken'; main = curve_pts(A([.02, 0, 0]), A([1, 0, 0]), .8, 12, A([0, 0, .05])); stick(main, .008); subs = [(main, 1.0)]
        for k in range(16 if not dry else 13):
            t = .08 + .86 * k / 15; b = main[min(11, int(t * 11))]; s = 1 if k % 2 else -1; a = s * (1.0 - .35 * t + r.normal() * .12); l = (.36 * math.sin(np.pi * min(1, .25 + t * .72)) + .06) * r.uniform(.85, 1.15); q = curve_pts(b + [0, r.uniform(-.03, .05), 0], A([math.cos(a), r.uniform(-.1, .12), math.sin(a)]), l, 7, A([.25, 0, -s * .1])); stick(q, .005); subs.append((q, .9))
            for u in (.4, .7): b2 = q[int(u * 6)]; a2 = a + r.choice([-1, 1]) * r.uniform(.5, .9); q2 = curve_pts(b2, A([math.cos(a2), r.uniform(-.1, .1), math.sin(a2)]), l * .42, 5, A([.1, 0, 0])); stick(q2, .0035); subs.append((q2, .85))
        for q, sc in subs:
            ln = np.linalg.norm(q[-1] - q[0]); n = max(4, int(ln / (.024 if not dry else .03)))
            for k in range(n + 1):
                u = .12 + .88 * k / n; i = min(len(q) - 2, int(u * (len(q) - 1))); f = u * (len(q) - 1) - i; p = q[i] * (1 - f) + q[i + 1] * f; d = norm(q[i + 1] - q[i]); s = 1 if k % 2 else -1; a = s * r.uniform(.55, 1.15) if k < n else 0; c_, s_ = math.cos(a), math.sin(a); e = A([d[0] * c_ - d[2] * s_, r.uniform(-.25, .5), d[0] * s_ + d[2] * c_])
                l = r.uniform(.062, .098) * sc if not dry else r.uniform(.035, .06); hh = r.uniform(82, 112) if not dry else r.uniform(48, 78); leaf(p, e, l, l * r.uniform(.27, .36), hsl(hh, r.uniform(.42, .62) if not dry else r.uniform(.22, .38), r.uniform(.2, .37) if not dry else r.uniform(.3, .48)))
        P, D, L, W, H = map(A, (P, D, L, W, H)); parts.append(blades(P, D, L, W, H, up=r.normal(size=(len(P), 3)) * .38 + [0, 1, 0]))
    elif kind in ('tanne', 'kiefer'):
        fir = kind == 'tanne'; main = curve_pts(A([.01, 0, 0]), A([1, 0, 0]), .95 if fir else .85, 14, A([0, 0, 0.0])); axes = [(main, 1)]; stick(main, .011); n = 15 if fir else 10
        for k in range(n):
            for s in (-1, 1):
                t = .05 + .88 * (k + (.5 if s > 0 else 0)) / n; b = main[0] + (main[-1] - main[0]) * t; l = (.42 * (1 - t) ** .75 + .05) * (min(1, .55 + t * 2.4)) * r.uniform(.85, 1.1); a = s * (.92 - .25 * t + r.normal() * .06); q = curve_pts(b, A([math.cos(a), r.uniform(-.08, .04), math.sin(a)]), l, 8, A([.22, -.05, 0])); axes.append((q, .9)); stick(q, .006)
                for u in np.arange(.3, .95, .17 if fir else .3):
                    for s2 in (-1, 1): b2 = q[int(u * 7)]; a2 = a + s2 * r.uniform(.6, .85); axes.append((curve_pts(b2, A([math.cos(a2), r.uniform(-.1, .05), math.sin(a2)]), l * (.36 * (1 - u) + .1), 5, A([.12, 0, 0])), .8))
        for q, sc in axes:
            ln = np.linalg.norm(q[-1] - q[0]); n = max(6, int(ln / (.0052 if fir else .0075))); u = np.linspace(.03 if fir else .3, 1, n); i = np.minimum(len(q) - 2, (u * (len(q) - 1)).astype(int)); f = (u * (len(q) - 1) - i)[:, None]; p = q[i] * (1 - f) + q[i + 1] * f; d = norm(q[i + 1] - q[i]); sd = np.where(np.arange(n) % 2, 1, -1); a = sd * r.uniform(.6, 1.15, n) if fir else sd * r.uniform(.15, 1.0, n); e = np.stack([d[:, 0] * np.cos(a) - d[:, 2] * np.sin(a), r.uniform(-.15, .45, n), d[:, 0] * np.sin(a) + d[:, 2] * np.cos(a)], 1)
            l = r.uniform(.026, .038, n) * (1 - .3 * u) if fir else r.uniform(.055, .085, n); P.append(p); D.append(e); L.append(l); W.append(np.full(n, .0026 if fir else .0024)); tip = np.clip(u * 1.4 - .4, 0, 1); H.append(hsl(r.uniform(108, 140, n) if fir else r.uniform(84, 112, n), r.uniform(.28, .42, n), r.uniform(.13, .23, n) + tip * .09 + (0 if fir else .05)))
        parts.append(blades(*map(np.concatenate, (P, D, L, W, H)), fold=.4, curl=.1, shape=((0, .7), (.5, 1), (1, .2))))
    elif kind == 'palme':
        main = curve_pts(A([.0, .02, 0]), A([1, 0, 0]), .93, 20, A([0, 0, 0.0])); parts.append(rods(main[:-1], main[1:], np.linspace(.012, .003, 19), np.tile(hsl(62, .4, .38), (19, 1)))); n = 78
        for k in range(n):
            t = .06 + .94 * k / (n - 1)
            for s in (-1, 1):
                if r.random() < .03: continue
                l = .46 * math.sin(np.pi * min(1, .16 + t * .80)) ** .8 + .03; a = s * (1.12 - .75 * t ** 1.5 + r.normal() * .05); l = min(l, .47 / max(.2, abs(math.sin(a)))); leaf(main[0] + (main[-1] - main[0]) * t, A([math.cos(a), r.uniform(-.12, .12), math.sin(a)]), l, r.uniform(.0085, .012), hsl(r.uniform(72, 98), r.uniform(.42, .58), r.uniform(.25, .4)))
        parts.append(blades(*map(A, (P, D, L, W, H)), fold=.5, curl=.05, shape=((0, .5), (.2, 1), (.6, .85), (1, .05))))
    else:      # tuft of grass seen from the side: x across, "up" in the picture = -z
        n = 150; x = np.clip(r.normal(.5, .17, n), .1, .9); lean = (x - .5) * .8 + r.normal(0, .22, n); l = r.uniform(.4, .93, n) * (1 - np.abs(x - .5) * .7); P = np.stack([x, r.uniform(-.1, .1, n), np.full(n, .49)], 1); D = np.stack([lean, np.zeros(n), -np.ones(n)], 1); up = np.stack([r.normal(0, .35, n), np.ones(n), r.normal(0, .2, n)], 1)
        dry = r.random(n) < .2; parts.append(blades(P, D, l, r.uniform(.007, .013, n), hsl(np.where(dry, r.uniform(48, 62, n), r.uniform(76, 104, n)), r.uniform(.35, .55, n), r.uniform(.26, .46, n)), up=up, fold=.3, curl=0, shape=((0, .7), (.3, 1), (.7, .7), (1, .05))))
        q = r.choice(n, 16); tips = P[q] + norm(D[q]) * l[q][:, None]; parts.append(blades(np.repeat(tips, 5, 0) - np.tile(norm(D[q])[:, None], (1, 5, 1)).reshape(-1, 3) * np.tile(np.arange(5) * .02, 16)[:, None], np.repeat(D[q], 5, 0) + r.normal(0, .5, (80, 3)), np.full(80, .035), np.full(80, .006), np.tile(hsl(46, .4, .5), (80, 1))))
    return twig_mesh(parts)
def render_cell(kind):
    o = make_twig(kind); s = bpy.context.scene; w = bpy.data.worlds.get('Z') or bpy.data.worlds.new('Z'); s.world = w
    try: w.use_nodes = True
    except Exception: pass
    w.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .75
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); cam.data.type = 'ORTHO'; cam.data.ortho_scale = 1.1; s.collection.objects.link(cam); cam.location = (.5, 0, 3); s.camera = cam
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sun.data.energy = 1.1; sun.data.angle = .3; sun.rotation_euler = (.5, -.4, 0); s.collection.objects.link(sun)
    s.render.film_transparent = True; s.render.resolution_x = s.render.resolution_y = CELL; s.cycles.samples = 24; s.cycles.use_denoising = False; s.view_settings.view_transform = 'Standard'; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    f = f'{WORK}/_z{os.getpid()}.png'; s.render.filepath = f; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(f); a = np.empty(CELL * CELL * 4, 'f4'); im.pixels.foreach_get(a); bpy.data.images.remove(im); os.remove(f); a = a.reshape(CELL, CELL, 4)
    for q in (o, cam, sun): bpy.data.objects.remove(q)
    s.render.film_transparent = False
    # bleed the colours into the transparent part, so mip levels do not get dark rims
    c, m = a[..., :3] * (a[..., 3:] > .5), (a[..., 3:] > .5).astype(float); base = (c.sum((0, 1)) / m.sum())
    for _ in range(9): k = blur(np.concatenate([c, m], -1), 2); n = k[..., :3] / np.maximum(k[..., 3:], 1e-6); new = (m == 0) & (k[..., 3:] > 1e-3); c = np.where(new, n, c); m = np.where(new, 1, m)
    c = np.where(m > 0, c, base)
    if kind == 'gras': c = c * .55 + base * .45; c = c * .35 + .65 * (c @ A([.2126, .7152, .0722]))[..., None]; c = np.clip(c * .42 / (base @ A([.2126, .7152, .0722])), 0, 1)      # soft contrast and nearly grey: the game tints the tufts per landscape
    return c, a[..., 3]
def atlas():
    col, al = np.zeros((ROWS * CELL, COLS * CELL, 3)), np.zeros((ROWS * CELL, COLS * CELL, 3))
    for i, k in enumerate(CELLS): x, y = i % COLS * CELL, i // COLS * CELL; c, a = render_cell(k); col[y:y + CELL, x:x + CELL] = c; al[y:y + CELL, x:x + CELL] = a[..., None]
    print('Blätter', round(time.time() - T0, 1)); return col, al
def cell_uv(kind, u, v): i = CELLS.index(kind); m = .012; return (i % COLS + m + (1 - 2 * m) * u) / COLS, (i // COLS + m + (1 - 2 * m) * v) / ROWS

# ---------- skeletons ----------
def grow(att, start, step=.4, infl=2.6, kill=.7, it=130, seed=0, gravity=0.0):
    """Space colonisation: branches grow towards points that are spread over the crown."""
    r = np.random.default_rng(seed); N = [np.array(p, float) for p in start]; par = [-1] + list(range(len(start) - 1)); att = att.copy()
    for _ in range(it):
        if not len(att): break
        P = A(N); d = np.linalg.norm(att[:, None] - P[None], axis=-1); near = d.argmin(1); dm = d.min(1); act = dm < infl
        if not act.any(): infl *= 1.3; continue
        for i in np.unique(near[act]):
            v = norm(att[act & (near == i)] - P[i]).sum(0) + r.normal(0, .12, 3); v[1] -= gravity; n = P[i] + norm(v) * step
            if np.min(np.linalg.norm(P - n, axis=1)) > step * .45: N.append(n); par.append(i)
        P = A(N); att = att[np.linalg.norm(att[:, None] - P[None], axis=-1).min(1) > kill]
    return A(N), A(par)
def radii(P, par, tip=.014, e=2.3):
    r = np.zeros(len(P)); ch = np.zeros(len(P), int)
    for i in range(len(P) - 1, 0, -1): ch[par[i]] += 1
    for i in range(len(P) - 1, -1, -1):
        r[i] = (r[i] + (tip ** e if ch[i] == 0 else 0)) ** (1 / e)
        if par[i] >= 0: r[par[i]] += r[i] ** e
    return r, ch
def tube(pts, r, seg, flare=0, wob=0, seed=0):
    """Bark tube; uv.x repeats around, uv.y runs in metres / 2."""
    pts = A(pts, ); r = A(r); n = len(pts); L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]); x = None; V, UV, F = [], [], []; k = max(1, round(r[0] * 6))
    for i in range(n):
        d = norm(pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]); x = norm(np.cross(d, [0, 0, 1.0] if abs(d[2]) < .9 else [1.0, 0, 0])) if x is None else norm(x - d * (x @ d)); y = np.cross(d, x); a = np.arange(seg + 1) / seg * 2 * np.pi; rr = r[i] * (1 + flare * math.exp(-L[i] * 2.2) * (1 + .45 * np.cos(a * 5 + seed)) + wob * np.cos(a * 3 + L[i] * 2 + seed))
        V.append(pts[i] + np.outer(np.cos(a) * rr, x) + np.outer(np.sin(a) * rr, y)); UV.append(np.stack([a / 2 / np.pi * k, np.full(seg + 1, L[i] / 2)], 1))
    for i in range(n - 1):
        for j in range(seg): q = i * (seg + 1) + j; F.append((q, q + seg + 1, q + seg + 2, q + 1))
    return np.concatenate(V), F, np.concatenate(UV)
def skeleton_mesh(name, P, par, r, ch, rmin, seg0=9, dark=None, flare=.6):
    kids = [[] for _ in P]
    for i, p in enumerate(par):
        if p >= 0: kids[p].append(i)
    parts, stack = [], [(0, None)]
    while stack:
        i, frm = stack.pop(); ch_ = [i] if frm is None else [frm, i]
        while kids[i]:
            k = sorted(kids[i], key=lambda q: -r[q]); [stack.append((q, i)) for q in k[1:]]; i = k[0]; ch_.append(i)
        rr = r[ch_].copy(); rr[0] = rr[1] * 1.15 if frm is not None else rr[0]
        if rr[0] < rmin: continue
        keep = [j for j in range(len(ch_)) if j in (0, len(ch_) - 1) or j % 2 == 0 or (frm is None and j < 3)]; parts.append(tube(P[ch_][keep], np.maximum(rr[keep], .008), max(4, min(seg0, int(4 + rr[0] * 22))), flare if frm is None else 0, .05 if frm is None else 0, i))
    return bark_obj(name, parts, dark)
def trunk_only(o, name):
    """Keeps the tube with the largest radius (the trunk) for the distance."""
    me = o.data; nb = [[] for _ in me.vertices]; [(nb[e.vertices[0]].append(e.vertices[1]), nb[e.vertices[1]].append(e.vertices[0])) for e in me.edges]; seen = np.full(len(nb), -1); k = 0
    for i in range(len(nb)):
        if seen[i] >= 0: continue
        st = [i]; seen[i] = k
        while st:
            for j in nb[st.pop()]:
                if seen[j] < 0: seen[j] = k; st.append(j)
        k += 1
    v = verts_of(o); keep = {seen[v[:, 1].argmin()]} | {c for c in range(k) if np.ptp(v[seen == c], 0).max() > 2.4}; bm = bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[bm.verts[i] for i in range(len(nb)) if seen[i] not in keep], context='VERTS'); bm.to_mesh(me); bm.free(); o.name = name; return o
def bark_obj(name, parts, dark=None):
    V, F, U, k = [], [], [], 0
    for v, f, u in parts: V.append(v); F += [tuple(q + k for q in t) for t in f]; U.append(u); k += len(v)
    V, U = np.concatenate(V), np.concatenate(U); o = mesh_obj(name, V, F, [mat('rinde', (.12, .085, .06), .95)]); set_uv(o, U); vcol(o, np.ones(len(V)) if dark is None else dark(V)); return o
def set_uv(o, U): uv = o.data.uv_layers.new(name='UVMap'); idx = np.empty(len(o.data.loops), 'i4'); o.data.loops.foreach_get('vertex_index', idx); uv.data.foreach_set('uv', U[idx].astype('f4').ravel())
def vcol(o, c): c = np.asarray(c, float); c = np.stack([c] * 3, 1) if c.ndim == 1 else c; q = o.data.color_attributes.new('Color', 'BYTE_COLOR', 'POINT'); q.data.foreach_set('color', np.concatenate([np.clip(c, 0, 1), np.ones((len(c), 1))], 1).astype('f4').ravel()); o.data.color_attributes.active_color = q

# ---------- foliage cards ----------
class Cards:
    def __init__(s): s.q = []
    def add(s, V, N, UV, C, F): s.q.append((A(V), norm(A(N)), A(UV), A(C, float), F))
    def mesh(s, name, keep=1.0, grow=1.0, seed=0):
        q = s.q; r = np.random.default_rng(seed)
        if keep < 1: q = [q[i] for i in sorted(r.permutation(len(q))[:int(len(q) * keep)])]
        V, N, U, C, F, k = [], [], [], [], [], 0
        for v, n, u, c, f in q: b = v[0] if len(v) == 4 else v.mean(0); V.append(b + (v - b) * grow); N.append(n); U.append(u); C.append(c); F += [tuple(i + k for i in t) for t in f]; k += len(v)
        V, N, U, C = map(np.concatenate, (V, N, U, C)); o = mesh_obj(name, V, F, [mat('laub', (1, 1, 1))]); set_uv(o, U); vcol(o, C); o.data.normals_split_custom_set_from_vertices(g2b(N).tolist()); return o
def leaf_cards(P, D, cell, size, center, R, rng, aspect=.95, up=.2, ao=1.0, tilt=.55):
    """One card per twig, starting at the twig and pointing along it. Normals follow the crown, so it is shaded as one soft volume."""
    c = Cards(); center, R = A(center, float), A(R, float)
    for p, d in zip(P, D):
        L = size * rng.uniform(.8, 1.2); d = norm(d + rng.normal(0, .25, 3)); out = norm((p - center) / R); n = norm(out * .8 + A([0, .5, 0]) + rng.normal(0, tilt, 3)); s = norm(np.cross(d, n)); n = np.cross(s, d); W = L * aspect / 2; b = p - d * L * .15; V = [b - s * W, b + s * W, b + s * W + d * L, b - s * W + d * L]; UV = [cell_uv(cell, u, v) for u, v in ((0, 0), (0, 1), (1, 1), (1, 0))]
        e = (A(V) - center) / R; dist = np.linalg.norm(e, axis=1); N = norm(norm(e + [0, .15, 0]) * .8 + [0, up, 0]); C = np.clip(.12 + dist * .72 + e[:, 1] * .14, .22, 1) * ao; c.add(V, N, UV, C, [(0, 1, 2, 3)])
    return c
def ellipsoid_pts(n, blobs, rng, shell=.35):
    out = []; w = A([b[3] * b[4] * b[5] for b in blobs]); w = w / w.sum()
    for b, q in zip(blobs, w): d = norm(rng.normal(size=(int(n * q) + 1, 3))); out.append(A(b[:3]) + d * (rng.uniform(shell ** 3, 1, len(d)) ** (1 / 3))[:, None] * A(b[3:6]))
    return np.concatenate(out)
def broadleaf(name, blobs, trunk, seed, ncards, size, center, R, natt=420, rmin=.04, step=.42, tip=.014, bark_dark=True, flare=.7, aspect=.95, cell='laub', kill=.75, base=.3):
    r = np.random.default_rng(seed); att = ellipsoid_pts(natt, blobs, r); P, par = grow(att, trunk, step, 2.8, kill, seed=seed); rad, ch = radii(P, par, tip); rad = rad * (1 + (base / rad[0] - 1) * np.clip(rad / rad[0], 0, 1) ** .5)
    y0, y1 = center[1] - R[1], center[1] + R[1]; holz = skeleton_mesh(name + '_holz', P, par, rad, ch, rmin, dark=(lambda V: np.clip(1 - .5 * np.clip((V[:, 1] - y0) / (y1 - y0) * 3, 0, 1), 0, 1)) if bark_dark else None, flare=flare)
    thin = np.where((rad < .045) & (np.arange(len(P)) >= len(trunk)))[0]; w = np.where(ch[thin] == 0, 3.0, 1.0); pick = r.choice(thin, ncards, p=w / w.sum(), replace=len(thin) < ncards); d = P[pick] - P[par[pick]]; c = leaf_cards(P[pick] + r.normal(0, .1, (ncards, 3)), d, cell, size, center, R, r, aspect); return holz, c

# ---------- species ----------
def spray(c, root, dirn, L, W, droop, cell, ao0, ao1, seg=2, fold=.6, lift=.0, upn=.8):
    """A drooping branch made of two halves folded along its axis."""
    side = norm(np.cross(dirn, [0, 1, 0])); V, N, UV, C, F = [], [], [], [], []
    for i in range(seg + 1):
        t = i / seg; p = root + dirn * L * t + A([0, lift * math.sin(t * np.pi * .6) * L - droop * L * t * t, 0])
        for s in (-1, 0, 1): V.append(p + side * s * W / 2 + A([0, -abs(s) * W / 2 * fold, 0])); N.append(dirn * .5 + side * s * .35 + A([0, upn, 0])); UV.append(cell_uv(cell, t, .5 + s * .5)); C.append(ao0 + (ao1 - ao0) * (.35 + .65 * t if not s else .5 + .5 * t))
    for i in range(seg):
        for j in (0, 1): a = i * 3 + j; F.append((a, a + 1, a + 4, a + 3))
    c.add(V, N, UV, C, F)
def conifer(name, h, R, whorls, seed, cell, y0, per, droop, pw, wfac, irregular=0.0):
    r = np.random.default_rng(seed); c = Cards(); pts = A([[math.sin(y * .5 + seed) * .06, y, math.cos(y * .4) * .05] for y in np.linspace(-.3, h * .97, 9)]); holz = [tube(pts, .26 * (1 - np.linspace(0, .93, 9)) * h / 12, 8, .6, .04, seed)]
    for k in range(whorls):
        t = (k + r.uniform(-.2, .2) * irregular) / (whorls - 1); t = min(max(t, 0), 1); y = h * (y0 + (1 - y0) * .97 * t); rad = R * (1 - t) ** pw * (1 + irregular * r.normal() * .5) + .5; n = max(5, round(per * (1 - t * .55)))
        for j in range(n):
            a = (j + r.uniform(-.25, .25)) / n * 2 * np.pi + k * 2.4; d = A([math.cos(a), 0, math.sin(a)]); L = rad * r.uniform(.82, 1.12); up = .55 * t; root = A([0, y + r.uniform(-.3, .3), 0]) + d * .04; spray(c, root, d, L, L * wfac + .55, droop * r.uniform(.75, 1.25) - up, cell, .34 + .3 * t, .82 + .18 * t)
        if irregular and k % 2 == 0 and t < .8: a = r.uniform(0, 6.28); holz.append(tube([[0, y, 0], [math.cos(a) * rad * .5, y - .1, math.sin(a) * rad * .5]], [.045, .02], 4))
    for a in (0, 1.57): d = A([math.cos(a), 0, math.sin(a)]); s = d; b = A([0, h * .955, 0]); W = .3; c.add([b - s * W, b + s * W, b + s * W + [0, 1.0, 0], b - s * W + [0, 1.0, 0]], [[0, 1, 0]] * 4, [cell_uv(cell, u, v) for u, v in ((0, 0), (0, 1), (1, 1), (1, 0))], [.95] * 4, [(0, 1, 2, 3)])   # leader
    return bark_obj(name + '_holz', holz, lambda V: np.clip(1 - .55 * np.clip((V[:, 1] / h - y0) * 8, 0, 1), 0, 1)), c
def palm(name, seed, h, lean, n):
    r = np.random.default_rng(seed); c = Cards(); t = np.linspace(0, 1, 26); pts = np.stack([lean * t ** 1.8, -.3 + (h + .3) * t, .12 * np.sin(t * 4)], 1); rr = .2 + .12 * np.exp(-t * 9) - .03 * t; rr = rr * (1 + .07 * (np.arange(26) % 2)); holz = [tube(pts, rr, 9)]; top = pts[-1]
    for k in range(9): a = k * .7 * 2; d = A([math.cos(a), 0, math.sin(a)]); holz.append(tube([top + d * .12 + [0, -.75, 0], top + d * .3 + [0, -.2, 0], top + d * .38 + [0, .25, 0]], [.075, .06, .03], 4))   # cut leaf bases
    for k in range(n):
        u = k / n; a = k * 2.39996 + r.uniform(-.2, .2); d = A([math.cos(a), 0, math.sin(a)]); L = r.uniform(3.6, 4.4) + 1.2 * min(1, u * 2); L = L * (1 if u < .8 else .75); el = 1.25 - 1.75 * u; side = norm(np.cross(d, [0, 1, 0])); V, N, UV, C, F = [], [], [], [], []; p = top + d * .15 + [0, .12, 0]; ang = el; seg = 6; W = 1.7
        for i in range(seg + 1):
            q = i / seg; fo = .35 + .5 * q
            for s in (-1, 0, 1): dn = A([0, math.cos(ang), 0]) - d * math.sin(ang); V.append(p + side * s * W / 2 * math.cos(fo) - dn * abs(s) * W / 2 * math.sin(fo)); N.append(dn * .7 + side * s * .4 + A([0, .5, 0])); UV.append(cell_uv('palme', q, .5 + .5 * s)); C.append((.6 + .4 * q) * (1 - .3 * u))
            p = p + (d * math.cos(ang) + A([0, math.sin(ang), 0])) * L / seg; ang -= (.38 if u < .5 else .28) * (1 - .1 * i)
        for i in range(seg):
            for j in (0, 1): b = i * 3 + j; F.append((b, b + 1, b + 4, b + 3))
        c.add(V, N, UV, C, F)
    nuts = [solid('nuss', ball(tuple(top + [math.cos(a) * .27, -.12 - (k % 2) * .16, math.sin(a) * .27]), .15, seg=8, rings=6), mat('nuss', (.12, .07, .03), .7)) for k, a in enumerate(np.arange(7) * .9)]; return bark_obj(name + '_holz', holz), c, nuts
def rib_tube(pts, r0, r1, ribs, rings, seed=0):
    n = ribs * 4; k = 4; P = A(pts, float); u = np.linspace(0, len(P) - 1, rings); i = np.minimum(u.astype(int), len(P) - 2); f = (u - i)[:, None]; g = lambda j: P[np.clip(j, 0, len(P) - 1)]; Q = .5 * (2 * g(i) + (g(i + 1) - g(i - 1)) * f + (2 * g(i - 1) - 5 * g(i) + 4 * g(i + 1) - g(i + 2)) * f ** 2 + (3 * g(i) - g(i - 1) - 3 * g(i + 1) + g(i + 2)) * f ** 3); t = np.linspace(0, 1, rings); rad = (r0 + (r1 - r0) * t) * np.where(t > .82, np.maximum(0, 1 - ((t - .82) / .18) ** 2) ** .5, 1) * (1 + .03 * np.sin(t * 11 + seed)); V, C, x = [], [], None
    for a_ in range(rings):
        d = norm(Q[min(a_ + 1, rings - 1)] - Q[max(a_ - 1, 0)]); x = norm(np.cross(d, [0, 0, 1.0])) if x is None else norm(x - d * (x @ d)); y = np.cross(d, x); a = np.arange(n) / n * 2 * np.pi; rib = np.abs(np.cos(a * ribs / 2)); rr = max(rad[a_], .004) * (.84 + .2 * rib ** .7); V.append(Q[a_] + np.outer(np.cos(a) * rr, x) + np.outer(np.sin(a) * rr, y)); base = hsl(96, .3, .2 + .13 * rib + .04 * t[a_]); C.append(np.where((rib > .97)[:, None] & (a_ % 2 == 0), hsl(50, .3, .62), base))
    F = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(rings - 1) for j in range(n)]; return np.concatenate(V), F, np.concatenate(C)
def cactus(name, arms, seed):
    V, F, C, k = [], [], [], 0
    for a in arms: v, f, c = rib_tube(*a, seed); V.append(v); C.append(c); F += [tuple(q + k for q in t) for t in f]; k += len(v)
    r = np.random.default_rng(seed)
    for a in arms:      # flowers on the tips
        top = A(a[0][-1], float)
        for j in range(4 if a is arms[0] else 2): an = j * 1.7 + seed; p = top + A([math.cos(an) * a[2] * .45, -.02, math.sin(an) * a[2] * .45]); fv, ff = lathe([(0, 0), (.04, .02), (.085, .1), (.03, .09), (0, .07)], tuple(p), (math.cos(an) * .3, 1, math.sin(an) * .3), 7); fv = A(fv); V.append(fv); F += [tuple(q + k for q in t) for t in ff]; k += len(fv); C.append(np.tile(hsl(45, .5, .85), (len(fv), 1)))
    o = mesh_obj(name + '_koerper', np.concatenate(V), F, [mat('kaktus', (1, 1, 1), .75)]); outward(o); vcol(o, np.concatenate(C)); return o
def stone(c, size, seed, cuts=13, detail=5):
    """A boulder broken along a few planes, with rough faces."""
    r = np.random.default_rng(seed); bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=detail, radius=1); o = bpy.context.view_layer.objects.active; v = verts_of(o); v = v * (1 + (noise(v, 1.1, seed) - .5)[:, None] * .5)
    for _ in range(cuts): n = norm(r.normal(size=3) * [1, .8, 1]); h = r.uniform(.62, .92); d = v @ n - h; v = v - np.outer(np.maximum(d, 0) * .96, n)
    v = v + norm(v) * ((noise(v, 4, seed + 3) - .5) * .09 + (noise(v, 10, seed + 5) - .5) * .035)[:, None]; v = v * A(size) + A(c); set_verts(o, v); return o
def rock(name, stones, target, seed):
    obs = [stone(*s) for s in stones]; o = join(obs, name + '_stein'); v = verts_of(o); v[:, 1] = np.maximum(v[:, 1], -.3); set_verts(o, v); modify(o, 'DECIMATE', ratio=target / tris(o)); o.data.materials.clear(); o.data.materials.append(mat('stein', (.35, .33, .3), .92)); o.data.polygons.foreach_set('use_smooth', np.ones(len(o.data.polygons), bool)); modify(o, 'EDGE_SPLIT', split_angle=math.radians(33))
    fl = mesh_obj('boden', [(-6, .12, -6), (-6, .12, 6), (6, .12, 6), (6, .12, -6)], [(0, 1, 2, 3)]); ao = vertex_ao(o, [o, fl], 28, 1.0, .3); bpy.data.objects.remove(fl); ao = np.where(verts_of(o)[:, 1] < .14, .4, ao)
    # box projection in metres / 1.6; each face takes its main direction
    me = o.data; uv = me.uv_layers.get('UVMap') or me.uv_layers.new(name='UVMap'); vv = verts_of(o); li = np.empty(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', li); U = np.zeros((len(li), 2))
    for q in me.polygons: n = np.abs(b2g(A(q.normal)[None])[0]); ax = [(2, 1), (0, 2), (0, 1)][int(n.argmax())]; ii = list(q.loop_indices); U[ii] = vv[li[ii]][:, ax] / 1.6
    uv.data.foreach_set('uv', U.astype('f4').ravel()); vcol(o, ao); return o

def build(kind):
    """Returns [(objects without cards, cards or None, variant name)]"""
    if kind == 'oak':
        a = broadleaf('oak0', [(0, 5.9, 0, 2.7, 2.1, 2.6), (1.9, 5.0, .6, 1.7, 1.3, 1.6), (-1.7, 5.3, -.9, 1.8, 1.4, 1.7), (.3, 4.8, -2.0, 1.6, 1.2, 1.5), (-.6, 4.7, 1.9, 1.6, 1.2, 1.5)], [(0, -.3, 0), (.03, .5, 0), (.05, 1.2, .03), (.02, 1.9, .05), (0, 2.5, 0)], 3, 330, 1.35, (0, 5.4, 0), (3.6, 2.8, 3.6), 460, base=.27)
        b = broadleaf('oak1', [(.6, 5.4, .2, 2.4, 1.7, 2.3), (-1.8, 4.7, .5, 1.9, 1.3, 1.7), (2.2, 4.4, -.8, 1.5, 1.1, 1.5), (-.2, 6.6, -.3, 1.6, 1.1, 1.5)], [(0, -.3, 0), (.08, .5, 0), (.2, 1.1, .05), (.3, 1.7, .08)], 8, 290, 1.35, (.2, 5.1, 0), (3.6, 2.7, 3.1), 420, base=.25); return [a, b]
    if kind == 'poplar': return [broadleaf('poplar0', [(0, 5.4, 0, 1.25, 3.4, 1.25), (0, 8.6, 0, 1.15, 3.6, 1.15), (0, 7.2, 0, 1.2, 3.0, 1.2)], [(0, -.3 + i * .8, 0) for i in range(15)], 5, 330, 1.15, (0, 7.2, 0), (1.75, 5.6, 1.75), 560, step=.4, aspect=.9, flare=.4, base=.26)]
    if kind == 'birch': return [broadleaf('birch0', [(0, 6.6, 0, 1.7, 2.6, 1.7), (.7, 5.0, .4, 1.4, 1.5, 1.3), (-.7, 5.4, -.5, 1.4, 1.6, 1.3), (.1, 8.8, 0, .9, 1.2, .9)], [(.03 * i, -.3 + i * .7, .06 * math.sin(i)) for i in range(11)], 4, 230, 1.1, (0, 6.4, 0), (2.4, 3.8, 2.4), 300, tip=.011, flare=.25, bark_dark=False, base=.17)]
    if kind == 'fir': return [conifer('fir0', 11, 3.3, 20, 1, 'tanne', .07, 10, .38, .92, .72), conifer('fir1', 9.6, 2.7, 18, 6, 'tanne', .05, 9, .45, .85, .75)]
    if kind == 'pine': return [conifer('pine0', 13, 2.7, 16, 2, 'kiefer', .26, 8, .12, .62, .95, .3), conifer('pine1', 11.5, 3.0, 13, 9, 'kiefer', .34, 8, .05, .5, .95, .4)]
    if kind == 'palm': return [palm('palm0', 1, 8.2, 1.0, 26), palm('palm1', 5, 6.4, -1.5, 24)]
    if kind in ('bush', 'shrub'):
        d = kind == 'shrub'; r = np.random.default_rng(4); n = 34 if not d else 30; R = A([1.35, .95, 1.35]) if not d else A([.95, .7, .95]); p = ellipsoid_pts(n, [(0, .35, 0, *R)], r, .5); p[:, 1] = np.abs(p[:, 1] - .1) + .1; c = leaf_cards(p * [.8, .8, .8], p + [0, .25, 0], 'laub' if not d else 'trocken', 1.15 if not d else .85, (0, .2, 0), (R[0] * 1.15, R[1] * 1.3, R[2] * 1.15), r)
        st = [tube([[0, -.1, 0], q * .5, q * .85], [.035, .022, .01], 4) for q in p[:: 4]]; return [(bark_obj(kind + '0_holz', st, lambda V: np.full(len(V), .6)), c)]
    if kind == 'cactus': return [(cactus('cactus0', [([(0, -.3, 0), (.02, 1.8, 0), (-.03, 3.8, 0), (0, 5.6, 0)], .4, .35, 14, 30), ([(.2, 1.9, 0), (.8, 2.0, 0), (1.2, 2.45, 0), (1.3, 3.4, 0), (1.28, 4.15, 0)], .26, .24, 11, 20), ([(-.2, 2.8, .05), (-.75, 2.9, .1), (-1.05, 3.35, .12), (-1.1, 4.45, .1)], .24, .22, 11, 18), ([(.03, 3.6, .2), (.1, 3.7, .65), (.13, 4.05, .88), (.13, 4.7, .9)], .19, .18, 10, 14)], 1), None), (cactus('cactus1', [([(0, -.3, 0), (-.04, 1.2, .02), (0, 2.6, 0), (.03, 3.9, 0)], .36, .33, 13, 24), ([(-.2, 1.4, 0), (-.7, 1.45, 0), (-1.0, 1.85, 0), (-1.02, 2.9, 0)], .23, .21, 10, 18)], 2), None)]
    if kind == 'rock': return [(rock('rock0', [((0, .32, 0), (1.35, .95, 1.1), 3)], 520, 1), None), (rock('rock1', [((-.25, .25, 0), (1.15, .7, .95), 7), ((.85, .12, .45), (.55, .45, .5), 9), ((.55, .02, -.75), (.35, .3, .4), 12, 9, 4)], 620, 2), None), (rock('rock2', [((0, .45, 0), (.95, 1.25, .85), 15), ((-.8, .05, .5), (.5, .4, .45), 21, 9, 4)], 560, 3), None)]

if __name__ == '__main__':
    col, al = atlas() if not PREVIEW or set(ONLY) - {'cactus', 'rock'} else (None, None); obs, x = [], 0.0
    if col is not None: save_image(col * al + (1 - al) * .5, WORK + '/atlas.png')
    for k in ONLY:
        for v in build(k):
            holz, c = v[0], v[1]; name = holz.name.split('_')[0]; g = [holz]
            if len(v) > 2: n = join(v[2], name + '_nuss'); g.append(n)
            if c: g.append(c.mesh(name + '_blatt'))
            if c and not PREVIEW: g += [c.mesh(name + '_blattM', .62, 1.14), c.mesh(name + '_blattF', .3 if k not in ('fir', 'pine') else .38, 1.5 if k not in ('fir', 'pine', 'palm') else 1.2)]
            if c and not PREVIEW and tris(holz) > 200: f = dup(holz); f.name = name + '_holzF'; modify(f, 'DECIMATE', ratio=90 / tris(holz)) if len(v) > 2 else None; g.append(f if len(v) > 2 else trunk_only(f, name + '_holzF'))
            print(name, [(o.name.split('_')[-1], tris(o)) for o in g], round(time.time() - T0, 1)); obs += g
            if PREVIEW:
                for o in g: o.location.x = x
                x += {'rock': 3.2, 'bush': 4, 'shrub': 4, 'cactus': 4}.get(k, 7.5)
    if col is not None:
        m = mat('laub', (1, 1, 1), .8); nt = m.node_tree; b = nt.nodes['Principled BSDF']; t = nt.nodes.new('ShaderNodeTexImage'); t.image = image('laub', col); a = nt.nodes.new('ShaderNodeTexImage'); a.image = image('laub_alpha', al, False)
        if PREVIEW: vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Color'; mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1; nt.links.new(t.outputs[0], mx.inputs[6]); nt.links.new(vc.outputs[0], mx.inputs[7]); nt.links.new(mx.outputs[2], b.inputs['Base Color']); nt.links.new(a.outputs[0], b.inputs['Alpha'])
        else: nt.links.new(t.outputs[0], b.inputs['Base Color']); nt.links.new(a.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 1
    if PREVIEW:
        w = x / 2 - 2; big = not set(ONLY) <= {'rock', 'bush', 'shrub'}; h = 5.4 if big else .8; dist = max(x * 1.25, 15) if big else max(x * .95, 6)
        studio(WORK + f'/nature_{ONLY[0]}.png', [(w, h * .8, dist)], target=(w, h, 0), samples=10, lens=38, res=(900, 640))
    else: export(obs, 'nature', 82)

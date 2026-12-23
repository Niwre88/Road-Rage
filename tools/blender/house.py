# Buildings along the road and street furniture for the city (front = -z, towards the road)
# python house.py [preview name ...]
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from common import *
import time
A = np.array; reset(); T0 = time.time(); PREVIEW = 'preview' in sys.argv; LOW = -1.2; norm = lambda v: v / np.linalg.norm(v)
wallm = mat('wand', (.8, .75, .65), .9); roofm = mat('dach', (.35, .12, .08), .8); glassm = mat('glas', (.02, .03, .045), .05); lightm = mat('licht', (1, .9, .7), .5, emit=(1, .85, .6))

class House:
    def __init__(s, name): s.name, s.wall, s.roof, s.parts, s.glass, s.light = name, [], [], [], [], []
    def add(s, vf, m, bevel=0, smooth=False): s.parts.append(solid('t', vf, pal(m), bevel, 1, 0, smooth)); return s.parts[-1]
    def mir(s, vf, m, bevel=0, smooth=False): o = s.add(vf, m, bevel, smooth); s.parts.append(dup(o, True))
    def faces(s, V, F, uv, lst, m):
        o = mesh_obj('f', V, F, [m], False); u = o.data.uv_layers.new(name='UVMap'); idx = np.empty(len(o.data.loops), 'i4'); o.data.loops.foreach_get('vertex_index', idx); u.data.foreach_set('uv', A(uv, float)[idx].astype('f4').ravel()); lst.append(o)
    def panel(s, o, x, w, y0, y1, holes=(), depth=.16, m=None, plinth=True):
        """Wall with real openings. o: left lower corner seen from outside, x: direction to the right seen from outside."""
        o, x = A(o, float), norm(A(x, float)); up = A([0, 1., 0]); n = np.cross(x, up); xs = {0., w}; ys = {y0, y1, *( [.35] if plinth and y0 < .35 < y1 else [])}
        for h in holes: xs |= {h[0], h[2]}; ys |= {h[1], h[3]}
        def fill(q): q = sorted(q); r = []; [r.extend(np.linspace(a, b, max(1, round((b - a) / 1.3)) + 1)[:-1]) for a, b in zip(q[:-1], q[1:])]; return r + [q[-1]]
        X, Y = fill(xs), fill(ys); P = lambda a, b, d=0: o + x * a + up * b - n * d; V = [P(a, b) for b in Y for a in X]; U = [(a / 4, b / 4) for b in Y for a in X]; k = len(X); F = []
        for j in range(len(Y) - 1):
            for i in range(k - 1):
                cx, cy = (X[i] + X[i + 1]) / 2, (Y[j] + Y[j + 1]) / 2
                if not any(h[0] < cx < h[2] and h[1] < cy < h[3] for h in holes): F.append((j * k + i, j * k + i + 1, (j + 1) * k + i + 1, (j + 1) * k + i))
        for h in holes:
            c = [(h[0], h[1]), (h[2], h[1]), (h[2], h[3]), (h[0], h[3])]; b = len(V); V += [P(*q) for q in c] + [P(*q, depth) for q in c]; U += [(q[0] / 4, q[1] / 4) for q in c] * 2; F += [(b + i, b + 4 + i, b + 4 + (i + 1) % 4, b + (i + 1) % 4) for i in range(4)]
        s.faces(V, F, U, s.wall, m or wallm); R = np.stack([x, up, n], 1)
        bx = lambda a, b, c, d, z0, z1, mm, bv=0: s.add(box(tuple(P((a + c) / 2, (b + d) / 2, -(z0 + z1) / 2)), (c - a, d - b, z1 - z0), R), mm, bv)
        for h in holes:
            a, b, c, d, kind = h[:5]; opt = h[5] if len(h) > 5 else {}; f = .055
            if kind in ('fenster', 'laden_', 'schau'):
                fm = opt.get('rahmen', 'rahmen'); [bx(*q, -depth, -depth + .06, fm) for q in ((a, b, a + f, d), (c - f, b, c, d), (a, b, c, b + f), (a, d - f, c, d))]; nx = opt.get('nx', max(1, round((c - a) / .75))); [bx(a + (c - a) * i / nx - .022, b, a + (c - a) * i / nx + .022, d, -depth, -depth + .05, fm) for i in range(1, nx)]
                if opt.get('quer', kind == 'fenster'): bx(a, b + (d - b) * .66 - .018, c, b + (d - b) * .66 + .018, -depth, -depth + .05, fm)
                g = [P(a, b, depth - .015), P(c, b, depth - .015), P(c, d, depth - .015), P(a, d, depth - .015)]; s.faces(g, [(0, 1, 2, 3)], [(0, 0), (1, 0), (1, 1), (0, 1)], s.glass, glassm)
                if kind == 'fenster': bx(a - .08, b - .07, c + .08, b, -.02, .09, opt.get('bank', 'sockel'))
                if 'laden' in opt:
                    lw = .36
                    for q in (a - lw - .03, c + .03): bx(q, b - .02, q + lw, d + .02, .01, .05, opt['laden']); [bx(q + .05, b + .05 + i * (d - b) / 7, q + lw - .05, b + .05 + (i + .55) * (d - b) / 7, .05, .062, opt['laden']) for i in range(7)]
                if 'kasten' in opt: bx(a - .05, b - .27, c + .05, b - .07, .02, .24, 'terrakotta' if opt['kasten'] == 1 else 'holzhell'); [s.add(ball(tuple(P(a + (c - a) * (i + .5) / 6, b - .0 + .03 * (i % 2), -.14)), (.13), seg=6, rings=4), 'rosa' if i % 2 else 'gruen') for i in range(6)]
            elif kind == 'tuer':
                bx(a, b, c, d, -depth, -depth + .05, opt.get('farbe', 'tuer')); [bx(a + .1, q0, c - .1, q1, -depth + .05, -depth + .07, opt.get('farbe', 'tuer')) for q0, q1 in ((b + .15, b + .85), (b + 1.0, b + 1.25))]; w2 = c - a; g = [P(a + w2 * .2, b + 1.4, depth - .056), P(c - w2 * .2, b + 1.4, depth - .056), P(c - w2 * .2, d - .2, depth - .056), P(a + w2 * .2, d - .2, depth - .056)]; s.faces(g, [(0, 1, 2, 3)], [(0, 0), (1, 0), (1, 1), (0, 1)], s.glass, glassm)
                [bx(*q, -.03, .03, 'rahmen') for q in ((a - .09, b, a, d + .09), (c, b, c + .09, d + .09), (a, d, c, d + .09))]; bx(c - .16, b + 1.0, c - .12, b + 1.12, -depth + .05, -depth + .1, 'gold'); bx(a - .25, LOW, c + .25, b, 0, .5, 'sockel'); bx(a - .45, LOW, c + .45, b - .16, 0, .85, 'sockel')
            elif kind == 'tor': n_ = opt.get('n', 5); bx(a, b, c, d, -depth, -depth + .04, opt.get('farbe', 'lightgrey')); [bx(a + .06, b + (d - b) * i / n_ + .04, c - .06, b + (d - b) * (i + 1) / n_ - .03, -depth + .04, -depth + .065, opt.get('farbe', 'lightgrey')) for i in range(n_)]
        if plinth and y0 < .35: q = 0.; hs = sorted([h for h in holes if h[1] < .3], key=lambda h: h[0]); [bx(p0, y0, p1, .35, 0, .035, 'sockel') for p0, p1 in zip([0.] + [h[2] for h in hs], [h[0] for h in hs] + [w])]
    def gable(s, o, x, w, y, rise, m=None, win=None):
        o, x = A(o, float), norm(A(x, float)); up = A([0, 1., 0]); n = np.cross(x, up); V, U, F = [], [], []; k = 6
        for i in range(k + 1): t = i / k; h = rise * (1 - abs(2 * t - 1)); V += [o + x * w * t + up * y, o + x * w * t + up * (y + h)]; U += [(w * t / 4, y / 4), (w * t / 4, (y + h) / 4)]
        F = [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(k)]; F = [tuple(dict.fromkeys(f if i else (0, 2, 3))) if i in (0,) else (f if i < k - 1 else (f[0], f[1], f[3])) for i, f in enumerate(F)]; s.faces(V, F, U, s.wall, m or wallm); R = np.stack([x, up, n], 1); c = o + x * w / 2 + up * (y + rise * .36)
        if win: a = win; [s.add(box(tuple(c + x * dx + up * dy + n * .03), (sx, sy, .07), R), 'rahmen') for dx, dy, sx, sy in ((-a / 2, 0, .07, a * 1.2), (a / 2, 0, .07, a * 1.2), (0, a * .6, a + .07, .07), (0, -a * .6, a + .16, .07), (0, 0, .05, a * 1.2))]; g = [c + x * dx + up * dy + n * .02 for dx, dy in ((-a / 2, -a * .6), (a / 2, -a * .6), (a / 2, a * .6), (-a / 2, a * .6))]; s.faces(g, [(0, 1, 2, 3)], [(0, 0), (1, 0), (1, 1), (0, 1)], s.glass, glassm)
    def slope(s, a, b, down, length, course=.375, t=.1, m=None):
        """Roof side: ridge line a-b, 'down' is the direction of the slope. Every second row of tiles is a real step."""
        a, b, d = A(a, float), A(b, float), norm(A(down, float)); w = np.linalg.norm(b - a); x = (b - a) / w; n = norm(np.cross(x, d)); n = n if n[1] > 0 else -n; k = max(1, round(length / course)); V, U, F = [], [], []; g = max(2, round(w / 2.2))
        for i in range(k):
            for q, h in ((i, .012), (i + 1.0, .05)):
                for j in range(g + 1): V.append(a + x * w * j / g + d * length * q / k + n * h); U.append((w * j / g / 3, -length * q / k / 3))
            for j in range(g): c = i * 2 * (g + 1) + j; e = c + g + 1; F.append((c, c + 1, e + 1, e)); (F.append((e, e + 1, e + g + 2, e + g + 1)) if i < k - 1 else None)
        if np.cross(V[1] - V[0], V[g + 1] - V[0]) @ n < 0: F = [f[::-1] for f in F]
        s.faces(V, F, U, s.roof, m or roofm); c = (a + b) / 2 + d * length / 2 - n * t / 2; s.add(box(tuple(c), (w, t, length), np.stack([x, n, d], 1)), 'balken'); e0, e1 = a + d * length, b + d * length; return e0, e1, n
    def saddle(s, x0, x1, z0, z1, y, rise, over=.55, side=.45, along='x', gutter=True, board='balken'):
        """Gable roof over the rectangle; the ridge runs along x or z."""
        if along == 'x': r0, r1, zc = (x0 - side), (x1 + side), (z0 + z1) / 2; half = (z1 - z0) / 2; R0, R1 = (r0, y + rise, zc), (r1, y + rise, zc); D = [(0, -rise, -half), (0, -rise, half)]
        else: r0, r1, xc = (z0 - side), (z1 + side), (x0 + x1) / 2; half = (x1 - x0) / 2; R0, R1 = (xc, y + rise, r0), (xc, y + rise, r1); D = [(-half, -rise, 0), (half, -rise, 0)]
        L = math.hypot(half, rise) + over; lift = A([0, .1, 0])
        for d in D:
            e0, e1, n = s.slope(A(R0) + lift, A(R1) + lift, d, L)
            if gutter: q = norm(A(d, float) * [1, 0, 1]); s.add(cyl(tuple(e0 + q * .06 - [0, .05, 0]), tuple(e1 + q * .06 - [0, .05, 0]), .065, seg=8), 'kupfer', smooth=True)
            for e, r in ((e0, R0), (e1, R1)): a = A(r, float) + lift; s.add(beam(tuple(a - n * .02), tuple(e - n * .02), .05, .2, up=tuple(n)), board)
        a, b = A(R0) + lift + [0, .02, 0], A(R1) + lift + [0, .02, 0]; k = max(2, round(np.linalg.norm(b - a) / .42)); o = solid('f', cyl(tuple(a), tuple(b), .12, seg=8), roofm); uv = o.data.uv_layers.new(name='UVMap'); s.roof.append(o)
    def chimney(s, x, z, y0, y1, w=.6): s.add(box((x, (y0 + y1) / 2, z), (w, y1 - y0, w)), 'ziegel'); s.add(box((x, y1 + .05, z), (w + .16, .1, w + .16)), 'beton'); [s.add(cyl((x + q, y1 + .1, z), (x + q, y1 + .4, z), .1, .08, seg=8), 'terrakotta', smooth=True) for q in (-.14, .14)]
    def pipe(s, x, z, y1): s.add(sweep([(x, y1, z - .3), (x, y1 - .25, z), (x, y1 - .5, z), (x, .1, z)], .045, 6, 1), 'kupfer', smooth=True)
    def text(s, t, size, pos, lst, m, d=.02, align='CENTER'):
        c = bpy.data.curves.new('txt', 'FONT'); c.body = t; c.size = size; c.extrude = d; c.align_x = align; c.align_y = 'CENTER'; c.resolution_u = 2; o = bpy.data.objects.new('txt', c); bpy.context.collection.objects.link(o); activate(o); bpy.ops.object.convert(target='MESH'); o = bpy.context.view_layer.objects.active; v = np.empty(len(o.data.vertices) * 3); o.data.vertices.foreach_get('co', v); v = v.reshape(-1, 3); set_verts(o, np.stack([pos[0] - v[:, 0], pos[1] + v[:, 1], pos[2] - v[:, 2]], 1)); o.data.materials.clear(); o.data.materials.append(m if not isinstance(m, str) else pal(m)); lst.append(o)
    def done(s, others=()):
        res = []; ground = mesh_obj('g', [(-30, 0, -30), (-30, 0, 30), (30, 0, 30), (30, 0, -30)], [(0, 1, 2, 3)])
        if not PREVIEW and s.wall:      # the large parts again as a cheap version for the distance
            big = [o for o in s.parts if (lambda d: d[2] > .9 and d[1] > .11 and tris(o) < 60)(np.sort(np.ptp(verts_of(o), 0)))]; far = [dup(o) for o in big]
        else: far = []
        for lst, n in ((far, 'teileFern'), (s.wall, 'wand'), (s.roof, 'dach'), (s.parts, 'teile'), (s.glass, 'glas'), (s.light, 'licht')):
            if lst: res.append(join(lst, f'{s.name}_{n}'))
        if PREVIEW: bpy.data.objects.remove(ground); return res
        occ = [o for o in res if not o.name.endswith(('glas', 'licht', 'Fern'))] + [ground]
        for o in res:
            k = o.name.split('_')[1]; ao = vertex_ao(o, occ, 24, 1.6, .35, .02) if k in ('wand', 'dach', 'teile', 'teileFern') else None
            if k.startswith('teile'): to_palette(o, ao)
            else:
                nv = len(o.data.vertices); col = np.ones((nv, 3)) if ao is None else np.stack([ao] * 3, 1)
                if k == 'glas': r = np.random.default_rng(5); q = np.repeat(r.uniform(0, 1, nv // 4 + 1), 4)[:nv]; col = np.where(q[:, None] < .3, A([[.02, .02, .03]]), np.where(q[:, None] < .65, A([[1, .62, .28]]), A([[1, .78, .46]])))   # light in the windows at night
                c = o.data.color_attributes.new('Color', 'BYTE_COLOR', 'POINT'); c.data.foreach_set('color', np.concatenate([col, np.ones((nv, 1))], 1).astype('f4').ravel()); o.data.color_attributes.active_color = c
        bpy.data.objects.remove(ground); return res

def box_walls(h, x0, x1, z0, z1, y1, front=(), back=(), left=(), right=(), m=None, plinth=True):
    """Four walls; left / right as seen from the front (-z side)."""
    h.panel((x1, 0, z0), (-1, 0, 0), x1 - x0, LOW, y1, front, m=m, plinth=plinth); h.panel((x0, 0, z1), (1, 0, 0), x1 - x0, LOW, y1, back, m=m, plinth=plinth); h.panel((x0, 0, z0), (0, 0, 1), z1 - z0, LOW, y1, right, m=m, plinth=plinth); h.panel((x1, 0, z1), (0, 0, -1), z1 - z0, LOW, y1, left, m=m, plinth=plinth)
F_ = lambda x, y, w=1.1, h=1.25, **o: (x, y, x + w, y + h, 'fenster', o)

def landhaus():
    h = House('landhaus'); W, D, H = 4.8, 3.5, 5.3; s = dict(laden='laden'); k = dict(laden='laden', kasten=1); box_walls(h, -W, W, -D, D, H, front=[F_(.8, .95, **s), F_(2.7, .95, **s), (4.3, .3, 5.3, 2.5, 'tuer'), F_(5.85, .95, **s), F_(7.75, .95, **s), F_(.8, 3.45, **k), F_(2.9, 3.45, **s), F_(5.6, 3.45, **s), F_(7.7, 3.45, **k)], back=[F_(1.2, .95, **s), F_(4.2, .3, 1.4, 2.1, bank='sockel'), F_(7.0, .95, **s), F_(1.2, 3.45, **s), F_(4.3, 3.45, **s), F_(7.2, 3.45, **s)], left=[F_(1.0, .95), F_(4.7, .95), F_(1.0, 3.45), F_(4.7, 3.45)], right=[F_(1.0, .95), F_(4.7, .95), F_(1.0, 3.45), F_(4.7, 3.45)])
    h.gable((-W, 0, -D), (0, 0, 1), 2 * D, H, 2.9, win=.8); h.gable((W, 0, D), (0, 0, -1), 2 * D, H, 2.9, win=.8); h.saddle(-W, W, -D, D, H, 2.9); h.chimney(2.6, .7, H + 1.5, H + 3.7); h.pipe(-W + .15, -D - .1, H - .3); h.pipe(W - .15, -D - .1, H - .3)
    # dormer and porch
    for x in (-2.2, 2.2): dz = -D + 1.0; y = H + .95; h.panel((x + .7, 0, dz), (-1, 0, 0), 1.4, y - .1, y + 1.15, [F_(.25, y + .08, .9, .95)], plinth=False); h.gable((x + .7, 0, dz), (-1, 0, 0), 1.4, y + 1.15, .5); [h.panel((x + q * .7, 0, dz if q < 0 else dz + 1.9), (0, 0, -q), 1.9, y - .1, y + 1.15, plinth=False) for q in (-1, 1)]; h.saddle(x - .7, x + .7, dz, dz + 1.7, y + 1.15, .5, .18, .18, 'z', False)
    h.slope((-1.2, 3.15, -D), (1.2, 3.15, -D), (0, -.45, -1.0), 1.5, .375, .08); h.mir(box((1.0, 1.4, -D - 1.2), (.12, 2.5, .12)), 'rahmen'); h.mir(beam((1.0, 2.0, -D - 1.2), (1.0, 2.55, -D - .75), .08, .08), 'rahmen'); h.light.append(solid('l', box((0, 2.62, -D - .3), (.16, .1, .16)), lightm)); return h.done()
def fachwerk():
    h = House('fachwerk'); W, D, H = 4.2, 4.4, 5.4; s = dict(kasten=2, bank='balken'); o2 = dict(bank='balken'); box_walls(h, -W, W, -D, D, H, front=[F_(.9, .95, 1.2, laden='ladenblau'), (3.7, .3, 4.7, 2.5, 'tuer', dict(farbe='laden')), F_(6.3, .95, 1.2, laden='ladenblau'), F_(.9, 3.6, 1.1, 1.15, **s), F_(3.65, 3.6, 1.1, 1.15, **s), F_(6.4, 3.6, 1.1, 1.15, **s)], back=[F_(1.4, .95), F_(5.8, .95), F_(1.4, 3.6), F_(5.8, 3.6)], left=[F_(1.2, .95), F_(6.2, .95), F_(1.2, 3.6, **o2), F_(3.9, 3.6, **o2), F_(6.6, 3.6, **o2)], right=[F_(1.2, .95), F_(6.2, .95), F_(1.1, 3.6, **o2), F_(3.9, 3.6, **o2), F_(6.6, 3.6, **o2)])
    h.gable((W, 0, -D), (-1, 0, 0), 2 * W, H, 4.0, win=.9); h.gable((-W, 0, D), (1, 0, 0), 2 * W, H, 4.0, win=.9); h.saddle(-W, W, -D, D, H, 4.0, .6, .5, 'z'); h.chimney(-1.4, 1.2, H + 2.3, H + 4.6)
    # timber frame: sills, posts, rails and braces, slightly proud of the plaster
    def frame(o, x, w, y0, y1, posts, braces):
        o, x = A(o, float), norm(A(x, float)); n = np.cross(x, [0, 1., 0]); P = lambda a, b: tuple(o + x * a + A([0, b, 0]) + n * .02); q = lambda a, b, c, d, t=.17: h.add(beam(P(a, b), P(c, d), .07, t, up=tuple(np.cross(n, norm(A(P(c, d)) - A(P(a, b)))))), 'balken')
        q(-.03, y0, w + .03, y0, .22); q(-.03, y1, w + .03, y1, .2); q(0, 3.52, w, 3.52, .13); q(0, 4.83, w, 4.83, .13); [q(p, y0, p, y1) for p in posts]; [q(a, y0 + .1, b, y1 - .08, .14) for a, b in braces]
    pf = [.08, .82, 2.08, 3.57, 4.83, 6.32, 7.58, 8.32]; br = [(2.2, 3.45), (6.2, 4.95)]; frame((W, 0, -D), (-1, 0, 0), 2 * W, 2.85, 5.32, pf, br); frame((-W, 0, D), (1, 0, 0), 2 * W, 2.85, 5.32, [.08, 1.32, 2.58, 4.2, 5.72, 6.98, 8.32], [(2.7, 4.1), (5.6, 4.3)]); ps = [.08, 1.12, 2.38, 3.82, 5.08, 6.52, 7.78, 8.72]; frame((-W, 0, -D), (0, 0, 1), 2 * D, 2.85, 5.32, ps, [(2.5, 3.7), (6.4, 5.2)]); frame((W, 0, D), (0, 0, -1), 2 * D, 2.85, 5.32, ps, [(2.5, 3.7), (6.4, 5.2)])
    for sz in (-1, 1): z = sz * (D + .02); q = lambda a, b, t=.16: h.add(beam((*a, z), (*b, z), .07, t, up=(0, 1, 0) if abs(a[0] - b[0]) > abs(a[1] - b[1]) else (1, 0, 0)), 'balken'); q((-2.45, H + 1.7), (2.45, H + 1.7)); q((0, H + 2.35), (0, H + 3.8)); [q((x * 1.5, H + .1), (x * 1.5, H + 2.4)) for x in (-1, 1)]; [q((x * 3.3, H + .1), (x * 1.6, H + 1.6), .13) for x in (-1, 1)]; [q((x * .75, H + .1), (x * .75, H + 1.7)) for x in (-1, 1)]
    h.slope((-1.0, 2.95, -D), (1.0, 2.95, -D), (0, -.5, -1.0), 1.1, .375, .07); h.mir(beam((.85, 1.9, -D - .02), (.85, 2.5, -D - .8), .09, .09), 'balken'); h.light.append(solid('l', box((.75, 2.1, -D - .12), (.14, .22, .14)), lightm)); h.add(box((-3.2, .5, -D - .45), (1.4, .1, .4)), 'holzhell', .01); [h.add(box((-3.2 + q, .2, -D - .45), (.1, .6, .36)), 'balken') for q in (-.55, .55)]; return h.done()
def bungalow():
    h = House('bungalow'); H = 3.0; g = dict(rahmen='steeldark', quer=False); fl = 'lightgrey'
    box_walls(h, -5.8, 2.2, -3.4, 3.4, H, front=[(.7, .35, 3.9, 2.55, 'schau', dict(g, nx=3)), (4.6, .3, 5.6, 2.45, 'tuer', dict(farbe='steeldark')), (6.2, .95, 7.4, 2.35, 'schau', dict(g, nx=2))], back=[(1, .3, 4.6, 2.5, 'schau', dict(g, nx=4)), (5.6, 1.1, 7, 2.3, 'schau', dict(g, nx=2))], left=[], right=[(1.4, 1.1, 2.8, 2.3, 'schau', dict(g, nx=2)), (4.3, 1.1, 5.7, 2.3, 'schau', dict(g, nx=2))]); box_walls(h, 2.2, 6.0, -2.4, 3.4, H - .35, front=[(.4, .05, 3.3, 2.25, 'tor')], left=[(2, 1.3, 3.4, 2.0, 'schau', dict(g, nx=2))])
    h.saddle(-5.8, 2.2, -3.4, 3.4, H, 1.75, .7, .6); h.gable((-5.8, 0, -3.4), (0, 0, 1), 6.8, H, 1.75, win=.7); h.gable((2.2, 0, 3.4), (0, 0, -1), 6.8, H, 1.75); h.add(box((4.15, H - .23, .5), (4.3, .26, 6.4)), 'beton', .02); h.add(box((4.15, H - .08, .5), (4.1, .06, 6.2)), 'grey'); h.chimney(-3.6, .9, H + .9, H + 2.6, .7)
    [h.add(box((x, H + 1.12 + .0, -1.75), (1.55, .05, 1.0), np.array([[1, 0, 0], [0, .889, .458], [0, -.458, .889]])), 'glassdark') for x in (-4.6, -2.95, -1.3, .35)]; h.add(box((-1.7, .12, 5.0), (7, .24, 3.0)), 'beton'); h.add(box((4.1, .02, -4.8), (3.4, .14, 4.8)), 'beton')
    for x in (-5.0, -4.2, -3.4, 1.2): h.add(ball((x, .35, -4.2), .42 if x < 0 else .5, seg=9, rings=6), 'gruen', smooth=True)
    h.add(box((1.75, .75, -4.6), (.36, .24, .24)), 'red', .02); h.add(box((1.75, .3, -4.6), (.07, .8, .07)), 'steeldark'); h.light += [solid('l', box((-.4, 2.6, -3.5), (.3, .1, .12)), lightm), solid('l', box((4.0, 2.42, -2.5), (.3, .1, .1)), lightm)]; return h.done()
def scheune():
    h = House('scheune'); W, D, H = 5.2, 4.2, 4.2; bm = wallm; box_walls(h, -W, W, -D, D, H, front=[(3.4, 0, 7.0, 3.5, 'tor', dict(farbe='bretter', n=1)), F_(.9, 1.6, .9, .9), F_(8.5, 1.6, .9, .9)], back=[(3.4, 0, 7.0, 3.5, 'tor', dict(farbe='bretter', n=1))], left=[F_(1.6, 1.7, .9, .9), F_(5.8, 1.7, .9, .9)], right=[F_(1.6, 1.7, .9, .9), F_(5.8, 1.7, .9, .9)])
    h.gable((-W, 0, -D), (0, 0, 1), 2 * D, H, 3.6, win=1.0); h.gable((W, 0, D), (0, 0, -1), 2 * D, H, 3.6, win=1.0); h.saddle(-W, W, -D, D, H, 3.6, .7, .6)
    for sx in (-1, 1): z = -D - .02; x0, x1 = sorted((sx * .06, sx * 1.78)); y0, y1 = .1, 3.42; [h.add(beam((*a, z), (*b, z), .06, .2, up=(0, 1, 0) if abs(a[0] - b[0]) > .1 else (1, 0, 0)), 'rahmen') for a, b in (((x0 + .1, y0), (x0 + .1, y1)), ((x1 - .1, y0), (x1 - .1, y1)), ((x0, y0 + .1), (x1, y0 + .1)), ((x0, y1 - .1), (x1, y1 - .1)), ((x0, 1.75), (x1, 1.75)), ((x0, .2), (x1, 1.7)), ((x0, 3.3), (x1, 1.8)))]
    h.add(box((0, 3.62, -D - .08), (4.6, .12, .12)), 'steeldark')
    for sx in (-1, 1):      # boards on the gable walls and corner posts
        [h.add(box((sx * (W + .02), H / 2, z), (.04, H, .05)), 'balken') for z in np.linspace(-D, D, 13)]; [h.add(box((sx * W, H / 2 - .3, z), (.22, H + .5, .22)), 'balken') for z in (-D, D)]
    [h.add(box((x, H / 2, s * (D + .02)), (.05, H, .04)), 'balken') for x in np.linspace(-W, W, 17) if abs(x) > 1.9 for s in (-1, 1)]
    for k, (x, y, z) in enumerate(((4.4, .55, -5.4), (3.3, .55, -5.5), (3.85, 1.55, -5.45))): h.add(cyl((x, y, z - .55), (x, y, z + .55), .55, seg=16), 'holzhell', smooth=True)
    h.light.append(solid('l', box((0, 3.95, -D - .25), (.2, .14, .2)), lightm)); return h.done()
def lehmhaus():
    h = House('lehmhaus'); g = dict(bank='balken', rahmen='ladenblau'); box_walls(h, -4.6, 1.6, -3.2, 3.2, 3.6, front=[(1.0, .3, 2.0, 2.4, 'tuer', dict(farbe='ladenblau')), F_(3.2, 1.0, 1.0, 1.1, **g), F_(4.7, 1.0, .8, 1.1, **g)], back=[F_(1, 1.1, 1, 1, **g), F_(4, 1.1, 1, 1, **g)], left=[F_(1, 1.1, .9, 1, **g)], right=[F_(1.2, 1.1, .9, 1, **g), F_(4, 1.1, .9, 1, **g)], plinth=False); box_walls(h, 1.6, 5.0, -2.0, 3.2, 2.8, front=[F_(1.1, 1.0, 1.1, 1.1, **g)], left=[F_(1.8, 1.1, .9, 1, **g)], plinth=False); box_walls(h, -4.0, -.6, -.8, 2.8, 5.9, front=[F_(1.2, 4.3, .9, 1.0, **g)], left=[F_(1.3, 4.3, .8, .9, **g)], right=[F_(1.3, 4.3, .8, .9, **g)], plinth=False)
    for x0, x1, z0, z1, y in ((-4.6, 1.6, -3.2, 3.2, 3.6), (1.6, 5.0, -2.0, 3.2, 2.8), (-4.0, -.6, -.8, 2.8, 5.9)):      # rounded parapets, roof surface, beam ends
        for a, b in (((x0, z0), (x1, z0)), ((x1, z0), (x1, z1)), ((x1, z1), (x0, z1)), ((x0, z1), (x0, z0))): o = solid('p', cyl((a[0], y, a[1]), (b[0], y, b[1]), .2, seg=10), wallm); o.data.uv_layers.new(name='UVMap'); h.wall.append(o)
        h.add(box(((x0 + x1) / 2, y - .1, (z0 + z1) / 2), (x1 - x0, .06, z1 - z0)), 'erde'); [h.add(cyl((x, y - .5, z0 - .35), (x, y - .5, z0 + .1), .09, seg=8), 'balken', smooth=True) for x in np.arange(x0 + .5, x1 - .2, .85)]
    [h.add(cyl((x, -.8, -5.4), (x, 2.55, -5.4), .1, seg=8), 'balken', smooth=True) for x in (-4.3, -1.4, 1.4)]; h.add(cyl((-4.7, 2.62, -5.4), (1.8, 2.62, -5.4), .1, seg=8), 'balken', smooth=True); [h.add(cyl((x, 2.75, -5.8), (x, 2.75, -3.2), .05, seg=6), 'holzhell') for x in np.arange(-4.6, 1.7, .38)]; [h.add(beam((x0, 0, -2.3), (x0, 3.7, -3.0 + .4), .08, .08), 'balken') for x0 in (-5.0, -5.0 - .0)]
    for x, r in ((2.4, .32), (3.1, .24)): h.add(lathe([(0, 0), (r * .7, 0), (r, r * .8), (r * .7, r * 1.7), (r * .8, r * 1.8), (0, r * 1.75)], (x, 0, -2.6), (0, 1, 0), 12), 'terrakotta', smooth=True)
    h.light.append(solid('l', box((-3.1, 2.75, -3.3), (.16, .24, .14)), lightm)); return h.done()
def tankstelle():
    h = House('tanke'); g = dict(rahmen='steeldark', quer=False); h.add(box((0, -.5, 0), (21, 1.24, 15)), 'beton', .04); box_walls(h, -6.5, 6.5, 2.2, 7.0, 3.9, front=[(.6, .3, 5.2, 2.9, 'schau', dict(g, nx=4)), (5.6, .15, 7.6, 2.9, 'schau', dict(g, nx=2)), (8.0, .3, 12.4, 2.9, 'schau', dict(g, nx=4))], left=[(1, 1.6, 2.4, 2.6, 'schau', dict(g, nx=2))], right=[(1.6, .15, 2.6, 2.4, 'tuer', dict(farbe='steeldark'))], plinth=False)
    h.add(box((0, 3.75, 4.6), (13.4, .7, 5.3)), 'white', .03); h.add(box((0, 3.52, 1.93), (13.44, .16, .06)), 'tankrot'); h.add(box((0, 4.13, 4.6), (13.0, .1, 4.9)), 'grey'); h.text('SHOP', .52, (0, 3.83, 1.93), h.light, lightm)
    # canopy on two columns, pumps on the island
    h.add(box((0, 5.35, -2.6), (13.5, .75, 6.6)), 'white', .04); h.add(box((0, 5.35, -2.6), (13.56, .3, 6.66)), 'tankrot'); h.text('TANKSTELLE', .55, (0, 5.36, -5.95), h.light, lightm); h.mir(box((4.2, 2.6, -2.6), (.42, 5.0, .42)), 'lightgrey', .03); h.mir(box((4.2, 1.1, -2.6), (.5, .35, .5)), 'tankrot', .02); h.mir(box((3.4, .22, -2.6), (4.4, .2, 1.3)), 'lightgrey', .03)
    for x in (-4.6, -2.3, 2.3, 4.6 + .6 - .6): z = -2.6; x = x if abs(x) < 4 else x / abs(x) * 5.2; h.add(box((x, 1.12, z), (.85, 1.65, .5)), 'white', .03); h.add(box((x, 2.08, z), (.9, .3, .54)), 'tankrot', .02); [h.add(box((x, 1.55, z + q * .252), (.6, .34, .02)), 'glassdark') for q in (-1, 1)]; [h.add(box((x + dx, 1.05, z + q * .27), (.09, .3, .08)), c) for q in (-1, 1) for dx, c in ((-.26, 'black'), (0, 'gruen'), (.26, 'yellow'))]; [h.add(sweep([(x + .3, 1.1, z + q * .3), (x + .5, .5, z + q * .4), (x + .52, .9, z + q * .3), (x + .43, 1.5, z + q * .2)], .02, 5, 3), 'black') for q in (-1, 1)]
    [h.light.append(solid('l', box((x, 4.965, z), (1.3, .03, .5)), lightm)) for x in (-5, -1.7, 1.7, 5) for z in (-4.2, -1.0)]
    # price sign, air station, bins, bollards
    h.add(box((-9.3, 3.0, -5.6), (1.9, 6.0, .4)), 'white', .04); h.add(box((-9.3, 5.4, -5.6), (1.94, 1.1, .44)), 'tankrot', .03); h.text('TANKEN', .36, (-9.3, 5.42, -5.85), h.light, lightm); [(h.add(box((-9.3, y, -5.82), (1.6, .62, .03)), 'black'), h.text(t, .25, (-9.3, y, -5.85), h.light, lightm)) for y, t in ((4.3, 'E10 1,79'), (3.5, 'SUPER 1,85'), (2.7, 'DIESEL 1,69'))]
    h.add(box((8.6, .8, 3.0), (.5, 1.4, .4)), 'blau', .03); h.add(box((7.7, .65, 1.7), (.55, 1.05, .55)), 'steeldark', .03); [h.add(cyl((x, .1, 1.3), (x, .95, 1.3), .07, seg=10), 'yellow', smooth=True) for x in (-6, -4.4, -2.8, 2.8, 4.4, 6)]; h.add(box((-7.6, .55, 3.6), (1.2, .9, 1.2)), 'steeldark', .02); [h.add(cyl((-7.9 + i * .3, 1.0, 3.3 + j * .35), (-7.9 + i * .3, 1.45, 3.3 + j * .35), .12, seg=8), 'red', smooth=True) for i in range(3) for j in range(2)]; return h.done()
# ---------- city street furniture ----------
def bank():
    h = House('bank'); [h.add(box((0, .44 + .0, -.18 + i * .12), (1.8, .035, .1)), 'holzhell', .006) for i in range(4)]; [h.add(box((0, .6 + i * .13, .27 + i * .035), (1.8, .1, .035)), 'holzhell', .006) for i in range(3)]; [h.add(sweep([(x, 0, -.2), (x, .4, -.2), (x, .41, .2), (x, .92, .36)], .025, 6, 2), 'steeldark', smooth=True) for x in (-.75, .75)]; [h.add(beam((x, 0, .22), (x, .42, .16), .05, .05), 'steeldark') for x in (-.75, .75)]; h.add(cyl((1.3, 0, 0), (1.3, .85, 0), .2, .24, seg=14), 'steeldark', smooth=True); h.add(cyl((1.3, .85, 0), (1.3, .9, 0), .26, seg=14), 'aludark', smooth=True); return h.done()
def kuebel():
    h = House('kuebel'); [h.add(lathe([(0, 0), (.36, 0), (.42, .08), (.48, .7), (.54, .72), (.54, .8), (.45, .8), (.42, .72), (0, .72)], (x, 0, 0), (0, 1, 0), 14), 'beton', smooth=True) for x in (-.9, .9)]; r = np.random.default_rng(2)
    for x in (-.9, .9):
        h.add(cyl((x, .7, 0), (x, 1.35, 0), .035, seg=6), 'balken'); o = h.add(ball((x, 1.65, 0), .5, seg=16, rings=12), 'gruen', smooth=True); v = verts_of(o); set_verts(o, A([x, 1.65, 0]) + (v - [x, 1.65, 0]) * (.75 + .5 * noise(v, 7, 3))[:, None]); [h.add(ball((x + math.cos(a) * .36, .82, math.sin(a) * .36), .1, seg=6, rings=4), 'rosa' if i % 3 else 'gruen', smooth=True) for i, a in enumerate(np.arange(9) * .7)]
    return h.done()
def automat():
    h = House('automat'); h.add(box((-.5, .95, 0), (.95, 1.9, .75)), 'tankrot', .03); h.add(box((-.6, 1.12, -.38), (.62, 1.3, .02)), 'glassdark'); h.light.append(solid('l', box((-.5, 1.8, -.385), (.85, .12, .02)), lightm)); [h.add(cyl((-.85 + i * .125, .62 + j * .3, -.4), (-.85 + i * .125, .84 + j * .3, -.4), .04, seg=7), ('red', 'orange', 'blau', 'gruen')[(i + j) % 4]) for i in range(5) for j in range(4)]; h.add(box((-.13, 1.2, -.385), (.14, .5, .02)), 'steel'); h.add(box((-.6, .28, -.385), (.6, .16, .02)), 'black')
    [(h.add(box((x, .55, .02), (.5, .95, .6)), m, .04), h.add(box((x, 1.06, .0), (.54, .09, .68)), m, .02), h.add(cyl((x - .28, .1, .28), (x + .28, .1, .28), .1, seg=10), 'black', smooth=True)) for x, m in ((.4, 'gruen'), (1.0, 'blau'))]; return h.done()
def cafe():
    h = House('cafe'); h.add(cyl((0, .72, 0), (0, .75, 0), .42, seg=20), 'holzhell', smooth=True); h.add(cyl((0, 0, 0), (0, 2.5, 0), .025, seg=8), 'aludark', smooth=True); h.add(cyl((0, 0, 0), (0, .05, 0), .28, seg=14), 'steeldark', smooth=True)
    V = [(0, 2.62, 0)] + [(math.cos(a) * 1.25, 2.15 if i % 2 == 0 else 2.2, math.sin(a) * 1.0) for i, a in enumerate(np.arange(16) * np.pi / 8)]; [h.add((A([V[0], V[i + 1], V[(i + 1) % 16 + 1]] + [(V[i + 1][0], V[i + 1][1] - .16, V[i + 1][2]), (V[(i + 1) % 16 + 1][0], V[(i + 1) % 16 + 1][1] - .16, V[(i + 1) % 16 + 1][2])]), [(0, 2, 1), (0, 1, 2), (1, 2, 4, 3), (2, 1, 3, 4)]), 'markise' if (i // 2) % 2 else 'white') for i in range(16)]
    for sx in (-1, 1): x = sx * .85; h.add(box((x, .45, 0), (.42, .04, .42)), 'holzhell', .01); h.add(box((x + sx * .2, .8, 0), (.03, .3, .42)), 'holzhell', .01); [h.add(cyl((x + a, 0, b), (x + a * .9, .45 if a * sx < 0 else .92, b), .014, seg=5), 'steeldark') for a in (-.19, .19) for b in (-.19, .19)]
    h.add(cyl((.1, .75, .1), (.1, .84, .1), .035, seg=8), 'white', smooth=True); h.add(cyl((-.15, .75, -.05), (-.15, .9, -.05), .03, seg=8), 'orange', smooth=True); return h.done()
def dachkram():
    """Things that stand on flat city roofs"""
    h = House('klima'); h.add(box((0, .65, 0), (1.9, 1.1, 1.3)), 'lightgrey', .03); [h.add(lathe([(.5, 0), (.5, .1), (.44, .1), (.42, .02), (0, .02)], (x, 1.2, 0), (0, 1, 0), 18), 'aludark', smooth=True) for x in (-.47, .47) if x or 1]; [h.add(box((x, 1.24, 0), (.8, .02, .07), np.array([[c, 0, s_], [0, 1, 0], [-s_, 0, c]])), 'steeldark') for x in (-.47, .47) for c, s_ in ((1, 0), (0, 1), (.7, .7), (.7, -.7))]; [h.add(box((-.8 + i * .16, .65, -.66), (.1, .8, .02)), 'aludark') for i in range(11)]; h.mir(box((.8, .06, 0), (.12, .12, 1.4)), 'steeldark'); h.add(sweep([(1, .4, 0), (1.5, .4, 0), (1.6, .1, 0), (2.2, .1, 0)], .1, 8, 3), 'alu', smooth=True); a = h.done()
    h = House('wassertank'); h.add(cyl((0, 2.0, 0), (0, 4.6, 0), 1.3, 1.25, seg=20), 'holzhell', smooth=True); [h.add(cyl((0, y, 0), (0, y + .07, 0), 1.33, seg=20), 'steeldark', smooth=True) for y in (2.2, 2.8, 3.5, 4.2)]; h.add(cyl((0, 4.6, 0), (0, 5.5, 0), 1.45, .05, seg=20), 'steeldark', smooth=False); h.add(box((0, 1.92, 0), (2.4, .14, 2.4)), 'balken'); [h.add(box((x, .95, z), (.14, 1.9, .14)), 'steeldark') for x in (-1, 1) for z in (-1, 1)]; [h.add(beam((-1, .1, z), (1, 1.8, z), .05, .05), 'steeldark') for z in (-1, 1)]; [h.add(beam((x, .1, -1), (x, 1.8, 1), .05, .05), 'steeldark') for x in (-1, 1)]; [h.add(cyl((x, .2, -1.36), (x, 4.9, -1.36), .02, seg=5), 'steel') for x in (-.2, .2)]; [h.add(cyl((-.2, y, -1.36), (.2, y, -1.36), .015, seg=5), 'steel') for y in np.arange(.4, 4.8, .35)]; return a + h.done()

ALL = dict(landhaus=landhaus, fachwerk=fachwerk, bungalow=bungalow, scheune=scheune, lehmhaus=lehmhaus, tanke=tankstelle, bank=bank, kuebel=kuebel, automat=automat, cafe=cafe, dachkram=dachkram)
if __name__ == '__main__':
    want = [a for a in sys.argv[1:] if a in ALL] or list(ALL); obs = []; x = 0
    for k in want:
        g = ALL[k](); print(k, [(o.name.split('_')[-1], tris(o)) for o in g], round(time.time() - T0, 1)); obs += g
        if PREVIEW and len(want) > 1: [setattr(o.location, 'x', x) for o in g]; x += 3.6
    if PREVIEW: b = {'tanke': 27, 'bank': 9}.get(want[0], 19); w = max(0, x - 3.6) / 2; studio(WORK + f'/haus_{want[0]}.png', [(w + b * .62, b * .3, -b), (w - b * .75, b * .42, b * .8)], target=(w, 2.6 if b > 10 else 1.4, 0), samples=8, lens=36, res=(640, 440))
    else: write_palette(); export(obs, 'gebaeude', 85)

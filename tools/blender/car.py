# Traffic vehicles of our own design (no real brands): all kinds in one file cars.glb
# python car.py [preview [kind]]
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from common import *
import time
A = np.array; reset(); T0 = time.time(); PREVIEW = 'preview' in sys.argv; ONLY = [a for a in sys.argv[1:] if a in ('car', 'hatch', 'police', 'pickup', 'van', 'truck')]
paint = mat('lack', (0.1, 0.2, 0.5), 0.3, 0.2, 1); lamp = mat('licht', (1, .95, .85), .2, emit=(1, .95, .85)); red_ = mat('ruecklicht', (1, .05, .02), .2, emit=(1, .05, .02)); PALETTE['blau'] = (0x1d3c8f, .35, .1); PALETTE['felge'] = (0xa9aeb4, .3, .8); PALETTE['bett'] = (0x1a1b1d, .8, .0); PNAMES[:] = list(PALETTE)

# stations: z, height in the middle, height and half width of the upper edge, belt height, half width, lower edge
SPEC = {
 'car': dict(L=4.4, W=1.85, wz=(-1.36, 1.3), r=.325, st=[(-2.2, .66, .63, .5, .57, .68, .30), (-2.12, .735, .71, .62, .65, .82, .22), (-1.85, .80, .785, .7, .735, .895, .19), (-1.36, .88, .868, .72, .82, .92, .18), (-.95, .945, .93, .72, .87, .92, .18), (-.8, .985, .965, .705, .88, .92, .18), (-.12, 1.39, 1.34, .575, .90, .922, .18), (.15, 1.425, 1.372, .575, .905, .922, .18), (.65, 1.42, 1.362, .57, .92, .92, .18), (1.02, 1.375, 1.31, .555, .93, .915, .18), (1.6, 1.055, 1.03, .64, .945, .90, .19), (1.76, 1.02, 1.005, .67, .94, .89, .2), (2.1, .995, .98, .66, .9, .84, .24), (2.19, .94, .92, .58, .83, .74, .32)],
     side=[(-.72, .925), (-.12, 1.30), (.15, 1.335), (.7, 1.325), (1.02, 1.265), (1.34, 1.05), (1.38, .985), (.9, .95)], pillar=[.32], doors=[-.62, .36, 1.1], front=(.985, 1.355, .70, .56), rear=(1.075, 1.345, .60, .52)),
 'hatch': dict(L=3.9, W=1.75, wz=(-1.2, 1.22), r=.31, st=[(-1.95, .68, .65, .48, .58, .64, .30), (-1.88, .77, .745, .6, .67, .78, .22), (-1.62, .85, .835, .67, .77, .85, .19), (-1.2, .925, .91, .69, .85, .872, .18), (-.86, .985, .965, .69, .89, .872, .18), (-.72, 1.03, 1.0, .675, .9, .872, .18), (-.12, 1.43, 1.375, .56, .92, .875, .18), (.2, 1.475, 1.415, .56, .93, .875, .18), (.8, 1.47, 1.405, .555, .955, .87, .18), (1.32, 1.42, 1.345, .54, .975, .86, .18), (1.7, 1.06, 1.04, .62, .985, .845, .2), (1.86, .95, .935, .62, .88, .82, .23), (1.94, .84, .82, .54, .76, .72, .32)],
     side=[(-.64, .955), (-.12, 1.335), (.2, 1.375), (.85, 1.365), (1.22, 1.31), (1.4, 1.08), (1.3, 1.02), (.7, .985)], pillar=[.42], doors=[-.55, .47], front=(1.03, 1.40, .68, .545), rear=(1.09, 1.385, .575, .50)),
 'pickup': dict(L=5.4, W=2.0, wz=(-1.72, 1.6), r=.4, st=[(-2.7, .86, .83, .6, .74, .76, .42), (-2.62, .98, .955, .74, .86, .9, .34), (-2.35, 1.05, 1.03, .8, .95, .975, .31), (-1.72, 1.09, 1.075, .81, 1.0, .995, .3), (-1.3, 1.11, 1.095, .81, 1.03, .995, .3), (-1.14, 1.15, 1.13, .79, 1.04, .995, .3), (-.55, 1.66, 1.61, .66, 1.05, .995, .3), (-.3, 1.72, 1.665, .66, 1.055, .995, .3), (.25, 1.715, 1.66, .655, 1.06, .995, .3), (.42, 1.67, 1.61, .65, 1.06, .995, .3), (.56, 1.1, 1.095, .80, 1.065, .995, .3), (.7, 1.085, 1.085, .82, 1.065, .995, .3), (2.5, 1.085, 1.085, .82, 1.065, .985, .32), (2.66, 1.075, 1.07, .8, 1.04, .95, .36), (2.7, 1.04, 1.03, .76, .99, .88, .42)],
     side=[(-1.04, 1.095), (-.54, 1.565), (-.3, 1.62), (.2, 1.615), (.33, 1.56), (.40, 1.11)], pillar=[], doors=[-.95, .44], front=(1.15, 1.625, .80, .645), rear=(1.15, 1.6, .66, .6)),
 'van': dict(L=5.2, W=2.0, wz=(-1.75, 1.5), r=.35, st=[(-2.6, .84, .81, .6, .70, .74, .36), (-2.52, .98, .955, .74, .84, .89, .28), (-2.3, 1.09, 1.07, .8, .95, .965, .24), (-1.95, 1.18, 1.155, .81, 1.05, .985, .23), (-1.8, 1.26, 1.23, .8, 1.08, .99, .23), (-1.12, 1.93, 1.87, .73, 1.12, .992, .23), (-.8, 2.02, 1.955, .75, 1.13, .995, .23), (0, 2.05, 1.985, .76, 1.14, .995, .23), (1.6, 2.05, 1.985, .76, 1.14, .995, .23), (2.38, 2.03, 1.96, .755, 1.14, .99, .24), (2.52, 1.95, 1.89, .74, 1.12, .975, .27), (2.59, 1.8, 1.76, .7, 1.05, .92, .36)],
     side=[(-1.72, 1.2), (-1.1, 1.8), (-.72, 1.85), (-.55, 1.83), (-.52, 1.2)], more=[[(-.38, 1.24), (-.38, 1.8), (.75, 1.82), (.75, 1.24)], [(.92, 1.24), (.92, 1.82), (2.1, 1.80), (2.18, 1.24)]], pillar=[], doors=[-1.62, -.45, .83], front=(1.27, 1.88, .84, .72), rear=(1.24, 1.86, .74, .68)),
}

def body(k):
    s = SPEC[k]; rows = []
    for z, y0, y2, w2, yb, w, bot in s['st']:
        m = lambda t: y0 + (y2 - y0) * t; lo = min(.55 if k in ('car', 'hatch') else .68, yb - .16)
        rows.append([(0, y0), (.6 * w2, m(.3)), (w2, y2), (w * .968, yb), (w, yb - .09), (w * .995, lo), (w * .972, max(bot + .12, lo - .22)), (w * .9, bot), (0, bot)])
    g = [[(x, y, s['st'][i][0]) for x, y in r] for i, r in enumerate(rows)]
    def inset(r, z, q): c = (r[0][1] + r[-1][1]) / 2; return [(x * q, c + (y - c) * q, z) for x, y in r]
    g = [inset(rows[0], s['st'][0][0] - .006, .55), inset(rows[0], s['st'][0][0] - .004, .9)] + g + [inset(rows[-1], s['st'][-1][0] + .004, .9), inset(rows[-1], s['st'][-1][0] + .006, .55)]
    G = A(g); C = G.shape[1]; full = np.concatenate([G, (G[:, 1:-1] * [-1, 1, 1])[:, ::-1]], 1); n = full.shape[1]; R = len(full)
    f = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(R - 1) for j in range(n)] + [tuple(range(n))[::-1], tuple(range((R - 1) * n, R * n))]
    o = mesh_obj(k + '_lack', full.reshape(-1, 3), f, [paint]); pr = []
    for c, v in ((2, .35), (4, .55)):
        crease(o, [(i * n + cc, (i + 1) * n + cc) for i in range(R - 1) for cc in (c, n - c)], v)
    modify(o, 'SUBSURF', levels=2, render_levels=2); outward(o)
    if k == 'pickup': boolean(o, outward(mesh_obj('cut', *box((0, 1.0, 1.6), (1.58, .62, 1.86)), [paint])))
    for z in s['wz']:
        for sx in (-1, 1): boolean(o, outward(mesh_obj('cut', *cyl((sx * (s['W'] / 2 - .27), s['r'] + .015, z), (sx * (s['W'] / 2 + .2), s['r'] + .015, z), s['r'] + .055, seg=36), [paint])))
    return o

def details(k, o):
    s = SPEC[k]; P, Lh, Lt = [], [], []; W, L, r = s['W'], s['L'], s['r']; zf, zb = s['st'][0][0], s['st'][-1][0]; big = k in ('van', 'pickup')
    def add(name, vf, m, both=True, bevel=0):
        q = solid(name, vf, pal(m) if isinstance(m, str) else m, bevel); P.append(q)
        if both: P.append(dup(q, True))
        return q
    def patch(ys, xs, z, m, off=.004, both=True, lst=None, curve=0, nx=9):
        """Patch on the front (z<0) or rear: ys = [(top, bottom) at both ends], xs = (inner, outer)."""
        t = np.linspace(0, 1, nx); grid = [[(xs[0] + (xs[1] - xs[0]) * u, (ys[0][0] + (ys[1][0] - ys[0][0]) * u + curve * math.sin(u * np.pi)) * (1 - q) + (ys[0][1] + (ys[1][1] - ys[0][1]) * u) * q, z * 1.3) for u in t] for q in np.linspace(0, 1, 4)]
        q = mesh_obj('patch', *lay_on([o], grid, (0, 0, -np.sign(z)), off), [pal(m) if isinstance(m, str) else m]); lst = P if lst is None else lst; lst.append(q)
        if both: lst.append(dup(q, True))
    h = s['st'][1][1]; y1, y0 = h - .02, h - .17 if not big else h - .2; xo = s['st'][1][5] - .02
    # front: lamps, grille, lower intake, fog lamps, plate
    patch([(y1 - .035, y0 + .01), (y1 + .035, y0 + .055)], (xo - .36, xo), zf, 'glassdark'); patch([(y1 - .05, y0 + .03), (y1 - .02, y0 + .06)], (xo - .31, xo - .2), zf, lamp, .008, lst=Lh); patch([(y1 - .02, y0 + .06), (y1 + .005, y0 + .08)], (xo - .16, xo - .07), zf, lamp, .008, lst=Lh); patch([(y1 - .038, y1 - .05), (y1 + .028, y1 + .018)], (xo - .35, xo - .01), zf, lamp, .008, lst=Lh)
    gy = (y1 - .05, y0 - (.02 if not big else .1)); gx = xo - .39; patch([(gy[0], gy[1]), (gy[0], gy[1])], (0, gx), zf, 'black', .003, nx=5)
    for i in range(4 if not big else 5): y = gy[0] - .015 - (gy[0] - gy[1] - .03) * i / (3 if not big else 4); patch([(y + .006, y - .006)] * 2, (0, gx - .015), zf, 'chrome' if big else 'aludark', .011, nx=5)
    ly = s['st'][1][6] + .1; patch([(ly + .11, ly)] * 2, (0, xo - .3), zf, 'black', .003, nx=5); patch([(ly + .1, ly + .01), (ly + .13, ly + .03)], (xo - .24, xo - .06), zf, 'black', .003); patch([(ly + .075, ly + .035), (ly + .085, ly + .05)], (xo - .2, xo - .12), zf, 'lens', .008)
    add('kennz', box((0, ly + .15, zf - .012), (.5, .11, .012)), 'white', False, .003); add('emblem', cyl((0, gy[0] - .02, zf - .012), (0, gy[0] - .02, zf + .03), .035, seg=16), 'chrome', False)
    # rear: lamps, plate, bumper insert, exhaust
    st = s['st'][-2]; ty, xr = st[4] - .02, st[5] - .015
    if k == 'van' or k == 'pickup': yy = (1.05, .72) if k == 'van' else (1.0, .72); patch([yy, yy], (xr - .13, xr), zb, 'glassdark'); patch([(yy[0] - .02, yy[1] + .13)] * 2, (xr - .115, xr - .015), zb, red_, .008, lst=Lt); patch([(yy[1] + .11, yy[1] + .06)] * 2, (xr - .115, xr - .015), zb, 'orange', .008); patch([(yy[1] + .05, yy[1] + .02)] * 2, (xr - .115, xr - .015), zb, 'lens', .008)
    else: patch([(ty + .0, ty - .13), (ty + .02, ty - .1)], (xr - .34, xr), zb, 'glassdark'); patch([(ty - .012, ty - .055), (ty + .008, ty - .04)], (xr - .325, xr - .012), zb, red_, .008, lst=Lt); patch([(ty - .065, ty - .115), (ty - .055, ty - .095)], (xr - .325, xr - .22), zb, 'lens', .008); patch([(ty - .065, ty - .115), (ty - .055, ty - .095)], (xr - .2, xr - .1), zb, 'orange', .008)
    py = .62 if k in ('car', 'hatch') else .66; zr = lambda y: lay_on([o], [[(0, y, 9), (.01, y, 9)], [(0, y + .01, 9), (.01, y + .01, 9)]], (0, 0, -1), 0)[0][0][2]
    add('kennzh', box((0, py, zr(py) + .008), (.5, .11, .012)), 'white', False, .003); by = s['st'][-2][6] + .08; patch([(by + .1, by)] * 2, (0, xr - .12), zb, 'plastic', .003, nx=5); add('auspuff', cyl((.42, by - .05, zb - .18), (.42, by - .05, zb + .01), .032, seg=14), 'chrome', False)
    # side: door handles, sill, mirrors, arch lips
    side = lambda y, z, off=0: lay_on([o], [[(3, y, z), (3, y, z + .01)], [(3, y + .01, z), (3, y + .01, z + .01)]], (-1, 0, 0), off)[0][0]
    beltz = lambda z: np.interp(z, [q[0] for q in s['st']], [q[4] for q in s['st']])
    for d0, d1 in zip(s['doors'][:-1], s['doors'][1:]):
        if k == 'van' and d0 > -1: z = d0 + .14
        else: z = d1 - .14
        c = side(beltz(z) - .1, z); add('griff', loft([dict(c=c + A([.012, 0, t]), w=w, t=.012, n=4, d=(0, 0, 1)) for t, w in ((-.085, .006), (-.075, .014), (.075, .014), (.085, .006))], 10), 'aludark' if big else 'black')
    zs = [z for z in np.linspace(s['wz'][0] + r + .12, s['wz'][1] - r - .12, 9)]; yb_ = s['st'][5][6]; add('schweller', loft([dict(c=side(yb_ + .1, z) + A([-.005, 0, 0]), w=.02, t=.045, n=4, d=(0, 0, 1)) for z in zs], 10), 'plastic')
    mz, my = s['side'][0][0] + .13, s['side'][0][1] + .06; c = side(my - .05, mz); add('spiegelfuss', beam(c, c + A([.1, .05, -.01]), .06, .03), 'black', True, .006); mc = c + A([.17, .085 if not big else .14, -.02]); mh = .07 if not big else .13; add('spiegel', loft([dict(c=mc + A([0, 0, t]), w=w, t=hh, n=3.5, d=(0, 0, 1)) for t, w, hh in ((-.07, .05, mh * .4), (-.05, .085, mh * .8), (.02, .1, mh), (.035, .1, mh))], 14), paint if not big else 'black'); add('spiegelglas', loft([dict(c=mc + A([0, 0, t]), w=.088, t=mh - .012, n=3.5, d=(0, 0, 1)) for t in (.034, .038)], 14), 'mirror')
    for z in s['wz']:
        t = np.radians(np.linspace(-12, 192, 17)); pts = []
        for a in t: y, zz = r + .015 + (r + .058) * math.sin(a), z + (r + .058) * math.cos(a); pts.append(side(max(y, .22), zz))
        x_ = np.array([p[0] for p in pts]); x_ = np.where(np.abs(x_) < W / 2 - .2, np.max(x_), x_); add('lippe', sweep([(x_[i], pts[i][1], r and (z + (r + .058) * math.cos(t[i]))) for i in range(len(t))], .016 if not big else .028, 6, 1), 'plastic')
        add('radhaus', lathe([(0.0, .0), (r + .05, 0), (r + .05, .1)], (W / 2 - .262, r + .015, z), (1, 0, 0), 24), 'black')
    # wipers, aerial, roof rails
    zc = s['st'][5 if k != 'van' else 4][0] - .02
    for x0 in (-.5, .08): a, b = (lay_on([o], [[(x, 3, z), (x + .01, 3, z)], [(x, 3, z + .01), (x + .01, 3, z + .01)]], (0, -1, 0), .015)[0][0] for x, z in ((x0, zc), (x0 + .5, zc + .1))); add('wischer', beam(a, b, .012, .012), 'black', False)
    add('antenne', loft([dict(c=(0, s['st'][-5][1] - .005 + y, s['st'][-5][0] + .1 + z), w=w, t=l, n=2.4, d=(0, 1, .3)) for y, z, w, l in ((-.02, 0, .03, .05), (.03, .02, .014, .03), (.055, .035, .004, .01))], 10), 'black', False)
    if k == 'van': add('reling', sweep([(.72, 2.0, -.6), (.72, 2.06, -.5), (.72, 2.07, 1.9), (.72, 2.0, 2.0)], .016, 8, 3), 'aludark')
    if k == 'pickup':
        add('bett', box((0, .78, 1.6), (1.56, .02, 1.84)), 'bett', False); add('buegel', sweep([(.74, 1.07, .74), (.72, 1.5, .8), (.62, 1.66, .8), (0, 1.68, .8)], .032, 10), 'black'); add('buegelstrebe', sweep([(.73, 1.45, .8), (.76, 1.07, 1.45)], .026, 8), 'black'); add('kiste', box((-.35, .98, 1.1), (.6, .36, .5)), 'wood', False, .01); add('kiste2', box((.38, .93, 1.2), (.5, .26, .6)), 'grey', False, .02); add('rolle', lathe([(.1, -.09), (.2, -.09), (.2, .09), (.1, .09), (.1, -.09)], (.3, .89, 1.95), (0, 1, 0), 22), 'rubber', False)
        add('stossstange', box((0, .5, zb + .03), (1.7, .14, .12)), 'chrome', False, .02)
    return P, Lh, Lt

def mask_of(o, k, size):
    s = SPEC.get(k); attr(o, 'rest', verts_of(o)); n = np.empty(len(o.data.vertices) * 3); o.data.vertices.foreach_get('normal', n); attr(o, 'nrm', b2g(n.reshape(-1, 3)) * .5 + .5); p = bake(o, size, attr_name='rest')[..., :3].astype(float); N = bake(o, size, attr_name='nrm')[..., :3].astype(float) * 2 - 1; ao = bake(o, size, 'AO', samples=8 if PREVIEW else 24, dist=.6)[..., 0]
    x, y, z = np.abs(p[..., 0]), p[..., 1], p[..., 2]; w = .004; lt = lambda d: np.clip(-d / w + .5, 0, 1); ln = lambda d, r=.0035: np.clip((r - np.abs(d)) / w + .5, 0, 1); glass = np.zeros((size, size)); frit = glass.copy(); seam = glass.copy()
    if s:
        nx, nz = np.abs(N[..., 0]), N[..., 2]; side = (nx > .5) & (nx > np.abs(nz))
        for q in [s['side']] + s.get('more', []):
            d = poly_sdf(z, y, q) - .012; g = lt(d + .0) * side
            for b in (s['pillar'] if q is s['side'] else []): g = g * (1 - lt(np.abs(z - b) - .028))
            glass = np.maximum(glass, g); frit = np.maximum(frit, lt(d - .022) * side)
        for sg, (a, b, wa, wb) in ((-1, s['front']), (1, s['rear'])):
            m = (nz * sg > .12) & ~side & (y > a - .05) & (z * sg > (-.4 if sg > 0 else (0.0 if k != 'pickup' else .4)) if k != 'pickup' or sg < 0 else (z > .3) & (z < .6)); d = poly_sdf(x, y, [(-1, a), (-1, b), (wb - .055, b), (wa - .055, a)]) - .015; glass = np.maximum(glass, lt(d) * m); frit = np.maximum(frit, lt(d - .025) * m)
        belt = np.interp(z, [q[0] for q in s['st']], [q[4] for q in s['st']]); low = y > s['st'][5][6] + .1; flank = nx > .6
        for i, dz in enumerate(s['doors']): seam = np.maximum(seam, ln(z - dz - np.clip(y - belt, 0, 1) * (.0 if 0 < i < len(s['doors']) - 1 else 0)) * flank * low * (y < belt + .05))
        seam = np.maximum(seam, ln(y - s['st'][5][6] - .13) * flank * (z > s['doors'][0]) * (z < s['doors'][-1]))
        hood = (N[..., 1] > .5) & (z < s['st'][5][0]) & (y < s['st'][5][1] + .02); seam = np.maximum(seam, ln(x - s['st'][4][3] * .97) * hood * (z > s['st'][1][0] + .05)); seam = np.maximum(seam, ln(z - s['st'][1][0] - .06) * hood)
        if k == 'van': seam = np.maximum(seam, ln(x) * (nz > .5)); seam = np.maximum(seam, ln(y - 1.09, .008) * flank * (z > .8) * (z < 2.3))
        if k == 'pickup': seam = np.maximum(seam, ln(z - .53) * flank * low); seam = np.maximum(seam, ln(x - .78) * (nz > .5) * (y > .6))
        if k in ('car', 'hatch'): b = s['st'][-4]; seam = np.maximum(seam, ln(x - s['st'][-2][3] * .97) * ((nz > .3) | (N[..., 1] > .5)) * (z > b[0] + .02) * (y > .7)); seam = np.maximum(seam, ln(y - .72) * (nz > .5) * (x < .64))
    else:      # lorry cab
        side = np.abs(N[..., 0]) > .6; d = poly_sdf(z, y, [(-4.62, 1.85), (-4.5, 2.62), (-3.75, 2.62), (-3.75, 1.75), (-4.3, 1.75)]) - .02; glass = lt(d) * side; frit = lt(d - .03) * side; f = (N[..., 2] < -.5); d = poly_sdf(x, y, [(-1, 1.85), (-1, 2.66), (1.02, 2.66), (1.08, 1.85)]) - .03; glass = np.maximum(glass, lt(d) * f); frit = np.maximum(frit, lt(d - .03) * f)
        cab = z < -2.5; seam = np.maximum(ln(z + 3.68) + ln(z + 4.68), ln(y - .98)) * side * cab * (z < -3.6) * (y < 2.75)
    main = np.clip(1 - np.maximum(glass, frit), 0, 1); main = main * (1 - .9 * np.clip(seam, 0, 1)); inner = np.zeros_like(main)
    if s:
        for wz in s['wz']: inner = np.maximum(inner, ((np.hypot(y - s['r'] - .015, z - wz) < s['r'] + .053) & (x < s['W'] / 2)))
        inner = np.maximum(inner, (N[..., 1] < -.8) & (y < s['st'][5][6] + .05))
        if k == 'pickup': inner = np.maximum(inner, (x < .795) & (z > .66) & (z < 2.54) & (y < 1.075))
    main = main * (1 - inner); dirt = .82 + .18 * ss(.2, .55, y); return np.stack([main, glass, np.clip((.3 + .7 * np.clip(ao * 1.15, 0, 1)) * dirt, 0, 1)], -1)
ss = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))

def lorry():
    P, Lh, Lt = [], [], []
    def add(name, vf, m, both=True, bevel=0, lst=None):
        q = solid(name, vf, pal(m) if isinstance(m, str) else m, bevel); lst = P if lst is None else lst; lst.append(q)
        if both: lst.append(dup(q, True))
    # cab over engine: rounded box, open wheel arch
    cab = [dict(c=(0, y, z), w=w, t=t, b=b, n=n, d=(0, 0, 1)) for z, y, w, t, b, n in ((-4.76, 1.8, 1.0, .85, .95, 5), (-4.72, 1.8, 1.13, 1.0, 1.05, 7), (-4.6, 1.8, 1.2, 1.12, 1.1, 8), (-4.3, 1.8, 1.225, 1.2, 1.12, 9), (-3.0, 1.8, 1.225, 1.24, 1.12, 9), (-2.72, 1.8, 1.21, 1.2, 1.12, 8), (-2.68, 1.8, 1.16, 1.14, 1.05, 7))]
    o = solid('truck_lack', loft(resample(cab, 2), 40), paint)
    for sx in (-1, 1): boolean(o, outward(mesh_obj('cut', *cyl((sx * .8, .52, -3.55), (sx * 1.5, .52, -3.55), .62, seg=36), [paint])))
    s2 = solid('spoiler', loft([dict(c=(0, y, z), w=w, t=.03, n=5, d=(0, .5, 1)) for z, y, w in ((-4.0, 3.02, .9), (-3.4, 3.3, 1.02), (-2.85, 3.55, 1.08), (-2.72, 3.56, 1.08))], 20), paint)
    band = [solid('band', box((sx * 1.262, 2.72, 1.2), (.012, .42, 6.9)), paint) for sx in (-1, 1)]; o = join([o, s2] + band, 'truck_lack')
    add('sonnenblende', loft([dict(c=(x, 2.83 - x * x * .02, -4.8 + x * x * .06), w=.1, t=.012, n=4, d=(1, 0, .05)) for x in (0, .5, 1.0)], 10), 'plastic'); add('grill', box((0, 1.36, -4.765), (1.5, .62, .05)), 'black', False, .02)
    for k in range(5): add('rippe', box((0, 1.12 + k * .12, -4.8), (1.44, .035, .03)), 'chrome', False, .008)
    add('stossstange', loft([dict(c=(x, .68, -4.8 + x * x * .05), w=.1, t=.2, n=5, d=(1, 0, .08)) for x in (0, .6, 1.1, 1.22)], 12), 'grey'); add('trittstufe', box((1.17, .62, -4.32), (.12, .3, .34)), 'plastic', True, .02)
    add('lampe', box((.86, .74, -4.87), (.42, .17, .06)), 'glassdark', True, .02); add('l1', cyl((.78, .74, -4.905), (.78, .74, -4.895), .06, seg=16), lamp, lst=Lh); add('l2', cyl((.95, .74, -4.905), (.95, .74, -4.895), .05, seg=16), lamp, lst=Lh); add('dachlicht', box((.55, 3.02, -4.5), (.12, .05, .06)), 'orange', True, .01)
    add('spiegelarm', sweep([(1.2, 2.62, -4.55), (1.36, 2.66, -4.72), (1.4, 2.5, -4.74)], .018, 8, 3), 'black'); add('spiegel', box((1.39, 2.28, -4.72), (.2, .46, .09)), 'black', True, .03); add('spiegelglas', box((1.39, 2.28, -4.672), (.17, .42, .006)), 'mirror'); add('griff', box((1.24, 1.55, -3.82), (.02, .04, .2)), 'black', True, .008); add('wischer', beam((-.7, 1.88, -4.8), (-.1, 1.93, -4.8), .015, .015), 'black', False); add('wischer', beam((.05, 1.88, -4.8), (.65, 1.93, -4.8), .015, .015), 'black', False)
    # chassis, tanks, fifth wheel, box trailer with ribs, doors, side guards
    add('rahmen', box((.42, .78, .1), (.09, .2, 9.2)), 'steeldark', True, .01); add('tank', cyl((1.0, .72, -2.55), (1.0, .72, -1.5), .29, seg=22), 'aludark', True, .03); [add('tankband', cyl((1.0, .72, z), (1.0, .72, z + .05), .298, seg=22), 'steel') for z in (-2.35, -1.75)]; add('auspuff', cyl((1.05, 1.0, -2.58), (1.05, 3.2, -2.58), .055, seg=12), 'chrome', False)
    add('kasten', box((0, 2.32, 1.2), (2.5, 2.7, 7.0)), 'cargo', False, .03)
    for i in range(12): add('sicke', box((1.255, 2.3, -1.98 + i * .58), (.02, 2.55, .05)), 'lightgrey', True, .005)
    for y in (1.0, 3.65): add('leiste', box((1.262, y, 1.2), (.03, .06, 7.0)), 'aludark', True, .006)
    add('tuerspalt', box((0, 2.3, 4.705), (.02, 2.55, .012)), 'black', False); [add('stange', cyl((x, 1.05, 4.74), (x, 3.6, 4.74), .016, seg=8), 'steel') for x in (.35, .85)]; [add('hebel', box((x + .06, 1.75, 4.75), (.16, .03, .02)), 'steel') for x in (.35, .85)]; add('rahmenhinten', box((1.2, 2.3, 4.71), (.07, 2.65, .03)), 'aludark', True, .006)
    add('unterfahr', box((0, .55, 4.66), (2.3, .12, .08)), 'white', False, .01); [add('streifen', box((-.92 + i * .46, .55, 4.702), (.2, .1, .004)), 'red', False) for i in range(5)]; [add('schutz', box((1.18, y, .7), (.04, .09, 3.2)), 'aludark', True, .01) for y in (.55, .8)]; [add('schutzpfosten', box((1.14, .75, z), (.04, .5, .06)), 'steeldark') for z in (-.7, .7, 2.1)]
    for z in (2.2, 3.35): add('kotfl', sweep([(1.06, .55 + .6 * math.sin(a), z - .6 * math.cos(a)) for a in np.radians(np.linspace(15, 165, 9))], .02, 6, 1), 'plastic'); add('kotflaeche', loft([dict(c=(1.07, .55 + .6 * math.sin(a), z - .6 * math.cos(a)), w=.16, t=.01, n=6, d=(0, math.cos(a), math.sin(a)), up=(0, math.sin(a), -math.cos(a))) for a in np.radians(np.linspace(12, 168, 9))], 8), 'plastic')
    add('achse', cyl((-1.0, .5, 2.2), (1.0, .5, 2.2), .07), 'steeldark', False); add('achse', cyl((-1.0, .5, 3.35), (1.0, .5, 3.35), .07), 'steeldark', False); add('schmutz', box((1.05, .5, 4.1), (.36, .46, .015)), 'rubber'); add('rk', box((.95, .82, 4.68), (.5, .15, .06)), 'glassdark', True, .015); add('rl', box((.95, .85, 4.714), (.44, .06, .01)), red_, lst=Lt); add('rl2', box((.86, .775, 4.714), (.2, .04, .01)), 'orange'); add('kennz', box((0, .82, 4.7), (.52, .12, .012)), 'white', False); add('kennzv', box((0, .62, -4.915), (.52, .12, .012)), 'white', False)
    return o, P, Lh, Lt

def wheel(name, r, w, truck=False, spokes=5, far=False):
    """Outer side at +x, centre at the origin."""
    obs = []; h = w / 2; ad = lambda n, vf, m, sm=True: obs.append(solid(n, vf, pal(m), 0, 2, 0, sm)); s = 32 if not far else 14; ri = r * (.66 if not truck else .6)
    ad('reifen', lathe([(ri, -h * .85), (ri + .01, -h), (r - .03, -h), (r - .005, -h * .8), (r, -h * .4), (r, h * .4), (r - .005, h * .8), (r - .03, h), (ri + .015, h * .98), (ri, h * .8)], (0, 0, 0), (1, 0, 0), s), 'tyre'); 
    if truck:
        ad('felge', lathe([(ri, h * .8), (ri - .02, h * .55), (ri * .75, h * .3), (ri * .62, h * .75), (ri * .4, h * .8), (ri * .38, h * 1.1), (0, h * 1.12)], (0, 0, 0), (1, 0, 0), s), 'lightgrey')
        if not far: ad('muttern', bolts((h * .74, 0, 0), (1, 0, 0), ri * .52, 10, .016, .035), 'steel')
    else:
        ad('bett', lathe([(ri, h * .8), (ri - .012, h * .72), (ri - .02, -h * .2), (0, -h * .2)], (0, 0, 0), (1, 0, 0), s), 'black'); ad('horn', lathe([(ri + .004, h * .8), (ri + .002, h * .92), (ri - .018, h * .8), (ri - .02, h * .5)], (0, 0, 0), (1, 0, 0), s), 'felge'); ad('nabe', lathe([(.075, h * .2), (.07, h * .62), (.03, h * .7), (0, h * .7)], (0, 0, 0), (1, 0, 0), 16 if not far else 8), 'felge')
        if not far: ad('scheibe', cyl((-h * .1, 0, 0), (h * .02, 0, 0), ri * .8, seg=24), 'disc')
        for i in range(spokes):
            for q in ((-.13, .13) if not far else (0,)): a = 2 * np.pi * i / spokes; b = a + q; ad('speiche', loft([dict(c=(h * x, rr * math.sin(t), rr * math.cos(t)), w=wd, t=.012, n=4, up=(1, 0, 0)) for rr, t, x, wd in ((.05, a + q * .5, .55, .024 if not far else .04), (ri * .6, a + q * .8, .62, .02 if not far else .036), (ri - .012, b, .74, .024 if not far else .045))], 8 if not far else 4, cap=False), 'felge')
    return join(obs, name)

def emissive(obs, name, col):
    o = join(obs, name); c = o.data.color_attributes.new('Color', 'BYTE_COLOR', 'POINT'); c.data.foreach_set('color', np.tile(A([*col, 1], 'f4'), len(o.data.vertices))); o.data.color_attributes.active_color = c; o.data.materials.clear(); o.data.materials.append(lamp); return o
def tint(m, main, dark=(.012, .013, .015)): return np.clip((m[..., :1] * A(main) + m[..., 1:2] * A((.02, .03, .04)) + np.clip(1 - m[..., :1] - m[..., 1:2], 0, 1) * A(dark)) * m[..., 2:3], 0, 1) ** (1 / 2.2)

if __name__ == '__main__':
    out, x0 = [], 0; WH = {}
    for k in ONLY or ['car', 'hatch', 'pickup', 'van', 'truck']:
        if k == 'police': continue
        if k == 'truck': o, P, Lh, Lt = lorry()
        else: o = body(k); P, Lh, Lt = details(k, o); pm = [q for q in P if q.data.materials[0] is paint]; P = [q for q in P if q not in pm]; 
        if k != 'truck': o = join([o] + pm, k + '_lack')
        print(k, 'Karosserie', tris(o), 'Teile', sum(tris(q) for q in P), round(time.time() - T0, 1)); modify(o, 'DECIMATE', ratio=.6 if k != 'truck' else .8); o.data.polygons.foreach_set('use_smooth', np.ones(len(o.data.polygons), bool)); modify(o, 'EDGE_SPLIT', split_angle=math.radians(42)); unwrap(o, 55, .004)
        t = join(P, k + '_teile'); m = mask_of(o, k, 512 if PREVIEW else 1024 if k != 'truck' else 512); r, w = (SPEC[k]['r'], .215) if k != 'truck' else (.5, .3)
        wz = SPEC[k]['wz'] if k != 'truck' else (-3.55, 2.2, 3.35); W = SPEC[k]['W'] if k != 'truck' else 2.45; wh = wheel(k + '_rad', r, w, k == 'truck', 5 if k != 'hatch' else 6)
        if PREVIEW:
            o.data.materials.clear(); o.data.materials.append(tex_mat(k + '_t', image(k + '_c', tint(m, {'car': (.03, .12, .5), 'hatch': (.6, .35, .02), 'pickup': (.5, .03, .02), 'van': (.7, .7, .7), 'truck': (.05, .3, .1)}[k])), None, .3, .1, 1)); o.data.polygons.foreach_set('material_index', np.zeros(len(o.data.polygons), 'i4')); grp = [o, t] + Lh + Lt
            for z in wz:
                for sx in (1, -1): d = dup(wh, sx < 0); set_verts(d, verts_of(d) + [sx * (W / 2 - w / 2 - .02), r, z]); grp.append(d)
            bpy.data.objects.remove(wh)
            continue
        to_palette(t, vertex_ao(t, [t, o], 24)); fw = []
        for z in wz:
            for sx in (1, -1): d = wheel('f', r, w, k == 'truck', 5, True); v = verts_of(d) * [sx, 1, 1] + [sx * (W / 2 - w / 2 - .02), r, z]; set_verts(d, v); fw.append(d) if sx > 0 else (d.data.flip_normals(), fw.append(d))
        fw = join(fw, 'fw'); to_palette(fw, vertex_ao(fw, [fw, o], 16)); to_palette(wh, vertex_ao(wh, [wh], 24, .12)); o.data.materials.clear(); o.data.materials.append(tex_mat(k + '_lack', image(k + '_mask', m, False), None, .3)); [o.data.attributes.remove(o.data.attributes[a]) for a in ('rest', 'nrm')]; o.data.polygons.foreach_set('material_index', np.zeros(len(o.data.polygons), 'i4'))
        def far(src, q, nm): f = src.copy(); f.data = src.data.copy(); f.name = nm; bpy.context.collection.objects.link(f); (modify(f, 'WELD', merge_threshold=.002), modify(f, 'DECIMATE', ratio=q)) if q < 1 else None; f.data.validate(); return f
        lf = far(o, .2 if k != 'truck' else 1, k + '_lackFern'); tf = far(t, .1, k + '_teileFern'); tf = join([tf, fw], k + '_teileFern'); res = [o, t, wh, lf, tf, emissive(Lh, k + '_licht', (1, .95, .86)), emissive(Lt, k + '_rueck', (1, .06, .02))]; out += res; print(k, [tris(q) for q in res], round(time.time() - T0, 1))
        if k == 'car':
            # police: light bar, side stripes and door shield on the saloon
            body_ = o; q = []; a2 = lambda n, vf, m, bv=0: q.append(solid(n, vf, pal(m), bv)); a2('balken', box((0, 1.462, .2), (1.02, .035, .26)), 'black', .01); [a2('fuss', box((sx * .42, 1.43, .2), (.05, .05, .2)), 'black', .006) for sx in (-1, 1)]; a2('mitte', box((0, 1.505, .2), (.2, .075, .24)), 'white', .015)
            for sx in (-1, 1):
                for y0, y1, za, zb_, mm in ((.80, .66, -1.0, .98, 'blau'), (.64, .615, -1.0, .98, 'yellow')): a2('streifen', lay_on([body_], [[(sx * 3, y, z) for z in np.linspace(za, zb_, 14)] for y in np.linspace(y0, y1, 3)], (-sx, 0, 0), .004), mm)
            a2('streifenv', lay_on([body_], [[(x, 3, z) for x in np.linspace(-.5, .5, 9)] for z in np.linspace(-1.7, -1.35, 4)], (0, -1, 0), .004), 'blau'); a2('rammschutz', sweep([(-.45, .3, -2.27), (-.45, .7, -2.3), (0, .72, -2.32), (.45, .7, -2.3), (.45, .3, -2.27)], .022, 8, 4), 'black'); pq = join(q, 'police_teile'); to_palette(pq, vertex_ao(pq, [pq], 16)); out += [pq] + [emissive([solid('b', box((sx * .3, 1.507, .2), (.38, .08, .23)), lamp, .02)], n_, c_) for sx, n_, c_ in ((-1, 'police_blauA', (.1, .3, 1)), (1, 'police_blauB', (.1, .3, 1)))]
    if PREVIEW:
        k = ONLY[0] if ONLY else 'car'; b = 1.35 if k == 'truck' else 1; studio(WORK + f'/car_{k}.png', [(6.5 * b, 1.7 * b, .1), (4.4 * b, 1.9 * b, -5.2 * b), (-4.2 * b, 2.3 * b, 5.4 * b), (.3, 1.2 * b, -6.5 * b)], target=(0, .7 * b * b, 0), samples=6, lens=50 if k != 'truck' else 36, res=(560, 360))
    else: write_palette(); export(out, 'cars', 88)

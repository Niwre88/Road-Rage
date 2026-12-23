# Motorcycles of our own design: sport (full fairing), naked and super (sport with wings and a sharper tail).
# python bike.py sport|naked|super [preview]
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from common import *
import json
KIND = next((a for a in sys.argv[1:] if a in ('sport', 'naked', 'super')), 'sport'); PREVIEW = 'preview' in sys.argv
NAKED, SUPER = KIND == 'naked', KIND == 'super'
R0, FZ, RZ = 0.31, -0.7, 0.72
GRIP = np.array([0.31, 1.035, -0.48] if NAKED else [0.3, 0.945, -0.445]); BAR = np.array([0.22, -0.03, 0.06]); BAR /= np.linalg.norm(BAR)
A = np.array; reset()
paint_ = mat('lack', (0.7, 0.05, 0.03), 0.3, 0.2, 1); glass = mat('glas', (0.05, 0.06, 0.08), 0.04, alpha=0.5); lamp = mat('licht', (1, 0.95, 0.85), 0.2, emit=(1, 0.95, 0.85)); tail = mat('ruecklicht', (1, 0.05, 0.02), 0.2, emit=(1, 0.05, 0.02))
PATCH, body, plain, clear, lights = [], [], [], [], []      # right halves (or whole parts with 'mid' for one-sided parts)
one = []                                         # parts that exist only once

def P(name, vf, m, bevel=0, both=True, seg=2, smooth=True):
    ob = solid(name, vf, pal(m), bevel, seg, 0, smooth); (plain if both else one).append(ob); return ob
def S(z, *xy): return [(x, y, z + (d[0] if d else 0)) for x, y, *d in xy]
def bodypart(name, grid, inner=True, **k):
    o = panel(name, grid, paint_, pal('plastic') if inner else None, **k); body.append(o[0]); plain.extend(o[1:]); return o[0]

# ---------- chassis: the same for all ----------
def chassis():
    top, ax = A([0.1, 0.99 if not NAKED else 1.0, -0.452]), A([0.1, R0, FZ]); fd = (top - ax) / np.linalg.norm(top - ax)
    P('tauchrohr', cyl(ax + fd * 0.30, top + fd * 0.012, 0.0265, seg=16), 'gold'); P('gleitrohr', lathe([(0, -0.03), (0.024, -0.03), (0.03, -0.01), (0.03, 0.05), (0.0235, 0.07), (0.0235, 0.27), (0.0295, 0.275), (0.0295, 0.315), (0.026, 0.318)], ax + fd * 0.0, fd, 16), 'black')
    P('kappe', lathe([(0, 0.022), (0.016, 0.022), (0.02, 0.018), (0.027, 0.012), (0.027, 0.0)], top, fd, 14), 'red' if SUPER else 'aludark')
    for h, m in ((-0.022, 'aludark'), (-0.20, 'aludark')):
        c = top + fd * h; P('gabelbruecke', loft([dict(c=(x, c[1], c[2] + dz), w=0.026, t=0.014, b=0.014, n=5, d=(1, 0, 0), up=fd) for x, dz in ((0, 0.055), (0.05, 0.035), (0.1, 0.0), (0.128, -0.004))], 12), m)
        P('klemmring', cyl(c - fd * 0.018, c + fd * 0.018, 0.034, seg=16), m, 0.003)
    P('achse', cyl((0.0, R0, FZ), (0.128, R0, FZ), 0.012), 'steel'); P('achsklemme', box(ax + A([0, 0.0, 0.022]), (0.05, 0.05, 0.05)), 'black', 0.008)
    P('achsmutter', cyl((0.124, R0, FZ), (0.138, R0, FZ), 0.016, seg=6), 'steel', 0.002)
    # radial brake caliper behind the fork leg
    c = A([0.088, R0 + 0.075, FZ + 0.115]); d = A([0, 0.54, 0.84]); u = A([0, 0.84, -0.54]); P('zange', loft([dict(c=c + u * t, w=w, t=h, n=4, d=u, up=d) for t, w, h in ((-0.062, 0.02, 0.012), (-0.055, 0.028, 0.021), (-0.02, 0.03, 0.026), (0.02, 0.03, 0.026), (0.055, 0.028, 0.021), (0.062, 0.02, 0.012))], 14), 'red' if not NAKED else 'gold')
    P('zangenschraube', bolts(c + A([0.03, 0, 0]), (1, 0, 0), 0.03, 4, 0.006, 0.004), 'steel'); P('zangenhalter', beam(ax + fd * 0.06 + A([-0.004, 0, 0.02]), c - u * 0.02, 0.018, 0.04), 'black'); P('zangenhalter2', beam(ax + fd * 0.15 + A([-0.004, 0, 0.02]), c + u * 0.045, 0.018, 0.025), 'black')
    P('bremsschlauch', sweep([c + u * 0.05 + A([0.02, 0, 0.01]), c + u * 0.11 + A([0.03, 0, 0.03]), top * [1.1, 0, 0] + [0, 0.75, -0.47], top * [0.6, 1, 1] + [0, -0.06, 0.03]], 0.0045, 6, 5), 'rubber')
    # steering head and twin spar frame
    P('lenkkopf', cyl((0, 0.78, -0.375), (0, 0.985, -0.42), 0.04, seg=18), 'aludark', 0.004, both=False)
    fr = [dict(c=c, w=w, t=h, b=h, n=5) for c, w, h in (((0.02, 0.9, -0.42), 0.022, 0.05), ((0.10, 0.885, -0.37), 0.02, 0.06), ((0.165, 0.835, -0.25), 0.017, 0.062), ((0.182, 0.755, -0.09), 0.016, 0.058), ((0.172, 0.65, 0.06), 0.016, 0.052), ((0.15, 0.53, 0.165), 0.017, 0.048), ((0.135, 0.42, 0.215), 0.018, 0.045), ((0.13, 0.345, 0.215), 0.016, 0.03))]
    P('rahmen', loft(resample(fr, 3), 16), 'alu' if not SUPER else 'aludark')
    P('motorhalter', beam((0.17, 0.78, -0.24), (0.155, 0.6, -0.2), 0.016, 0.05, (1, 0, 0)), 'aludark', 0.004); P('haltschraube', cyl((0.16, 0.6, -0.2), (0.178, 0.6, -0.2), 0.011, seg=6), 'steel')
    P('drehlager', lathe([(0, 0.024), (0.018, 0.024), (0.022, 0.018), (0.032, 0.016), (0.034, 0.0)], (0.135, 0.42, 0.215), (1, 0, 0), 20), 'steeldark')
    # subframe
    P('heckrahmen', sweep([(0.165, 0.73, 0.02), (0.13, 0.78, 0.2), (0.095, 0.83, 0.5), (0.055, 0.9, 0.78)], 0.012, 8), 'steeldark'); P('heckstrebe', sweep([(0.145, 0.56, 0.17), (0.115, 0.72, 0.36), (0.09, 0.835, 0.55)], 0.011, 8), 'steeldark')
    P('batteriekasten', box((0, 0.76, 0.27), (0.18, 0.15, 0.3)), 'plastic', 0.02, both=False); P('innenkotfluegel', loft([dict(c=(0, y, z), w=0.09, t=0.012, n=4) for y, z in ((0.6, 0.3), (0.74, 0.42), (0.81, 0.58), (0.86, 0.78), (0.885, 0.9))], 10), 'plastic', both=False)
    # swingarm with brace, chain, shock
    sw = [dict(c=c, w=w, t=t, b=b, n=5) for c, w, t, b in (((0.085, 0.415, 0.2), 0.03, 0.045, 0.045), ((0.115, 0.415, 0.3), 0.021, 0.055, 0.035), ((0.128, 0.39, 0.45), 0.018, 0.058, 0.028), ((0.13, 0.345, 0.6), 0.017, 0.045, 0.026), ((0.13, 0.315, 0.7), 0.017, 0.03, 0.026), ((0.13, 0.31, 0.77), 0.015, 0.026, 0.024))]
    P('schwinge', loft(resample(sw, 3), 14), 'aludark' if not SUPER else 'alu'); P('schwingenlager', cyl((-0.1, 0.415, 0.215), (0.1, 0.415, 0.215), 0.045), 'aludark', both=False)
    P('achshalter', box((0.133, R0, RZ + 0.004), (0.02, 0.05, 0.075)), 'steeldark', 0.006); P('hinterachse', cyl((0, R0, RZ), (0.15, R0, RZ), 0.013), 'steel'); P('hinterachsmutter', cyl((0.142, R0, RZ), (0.158, R0, RZ), 0.02, seg=6), 'steel', 0.002)
    P('feder', helix((0.0, 0.5, 0.3), (0.0, 0.7, 0.2), 0.033, 0.0062, 6, 6, 10), 'red' if SUPER else 'yellow' if NAKED else 'gold', both=False); P('daempfer', cyl((0, 0.42, 0.33), (0, 0.75, 0.175), 0.018), 'steel', both=False); P('ausgleich', cyl((0.055, 0.66, 0.27), (0.055, 0.56, 0.32), 0.02), 'gold', 0.004, both=False)
    # chain with guard on the left
    lo, hi = [], []; r1, r2 = 0.043, 0.098; ca, cb = A([-0.097, 0.43, 0.12]), A([-0.097, R0, RZ])
    n = cb - ca; al = math.atan2(n[1], n[2]); be = math.asin((r2 - r1) / np.linalg.norm(n)); loop = []
    for t in np.linspace(np.pi / 2 + be, 3 * np.pi / 2 - be, 8): loop.append(ca + r1 * A([0, math.sin(t + al), math.cos(t + al)]))
    for t in np.linspace(-np.pi / 2 - be, np.pi / 2 + be, 14): loop.append(cb + r2 * A([0, math.sin(t + al), math.cos(t + al)]))
    loop.append(loop[0]); v, f = [], []; L = A(loop); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(L, axis=0), axis=1))]; m = 96
    for i in range(m):
        a, b = (A([np.interp(((i + q) % m) / m * d[-1], d, L[:, k]) for k in range(3)]) for q in (0.04, 0.96)); vv, ff = beam(a, b, 0.006 if i % 2 else 0.012, 0.013, (0, 1, 0) if abs((b - a)[1]) < abs((b - a)[2]) else (0, 0, 1)); f += [tuple(j + len(v) * 8 for j in q) for q in ff]; v.append(vv)
    P('kette', (np.concatenate(v), f), 'steeldark', both=False, smooth=False)
    P('kettenschutz', loft([dict(c=c, w=0.012, t=0.004, b=0.016, n=5) for c in ((-0.1, 0.5, 0.22), (-0.1, 0.475, 0.42), (-0.1, 0.44, 0.62), (-0.1, 0.42, 0.7))], 8), 'plastic', both=False)
    # rear caliper and mudguard
    P('zangehinten', box((0.088, R0 + 0.045, RZ - 0.115), (0.04, 0.05, 0.085)), 'gold' if not NAKED else 'black', 0.01, both=False)
    arc = lambda rad, a0, a1, cz, w, n, pro: [dict(c=(0, R0 + rad * math.sin(t), cz - rad * math.cos(t)), w=w * k, t=0.006, b=0.02 * k, n=2.6, d=(0, math.cos(t), math.sin(t)), up=(0, math.sin(t), -math.cos(t))) for t, k in zip(np.radians(np.linspace(a0, a1, n)), pro)]
    hug = arc(0.345, 35, 118, RZ, 0.092, 7, (0.7, 0.95, 1, 1, 1, 0.95, 0.75)); P('radabdeckung', loft(hug, 14), 'carbon' if SUPER else 'plastic', both=False)
    g = [[(0.066 * w * math.sin(u) * (1.0), 0, 0) for u in (0, 0.5, 1.0, 1.45)] for w in range(1)]
    rows = []
    for t, w in zip(np.radians([32, 44, 62, 85, 108, 132, 150]), (0.4, 0.85, 1, 1, 1, 0.95, 0.75)):
        rows.append([(x * w, R0 + r * math.sin(t), FZ - r * math.cos(t)) for x, r in ((0, 0.342), (0.045, 0.339), (0.072, 0.322), (0.077, 0.285), (0.076, 0.245 if w == 1 else 0.262))])
    bodypart('kotfluegel', rows, sub=1, rim=0.006); P('kotfluegelhalter', box((0.079, R0 + 0.22, FZ + 0.07), (0.012, 0.1, 0.05)), 'plastic', 0.004)
    # footrests
    pg = A([0.185, 0.475, 0.16]); P('raste', cyl(pg + A([-0.035, 0, 0]), pg + A([0.045, 0.003, 0]), 0.011, seg=10), 'aludark', 0.002); P('rastenplatte', loft([dict(c=c, w=0.006, t=h, n=6) for c, h in (((0.148, 0.6, 0.14), 0.02), ((0.15, 0.53, 0.2), 0.045), ((0.15, 0.475, 0.17), 0.03), ((0.148, 0.42, 0.2), 0.02))], 8, up=(0, 0, 1)), 'aludark'); P('fersenschutz', loft([dict(c=c, w=0.004, t=h, n=5) for c, h in (((0.156, 0.5, 0.2), 0.03), ((0.158, 0.57, 0.27), 0.04), ((0.158, 0.64, 0.3), 0.022))], 8, up=(0, 0, 1)), 'carbon'); P('hebel', sweep([(0.17, 0.455, 0.15), (0.175, 0.44, 0.07), (0.175, 0.445, 0.02)], 0.006, 6), 'aludark'); P('hebelspitze', cyl((0.165, 0.445, 0.02), (0.205, 0.445, 0.02), 0.009, seg=8), 'rubber')

def engine():
    P('gehaeuse', loft([dict(c=(0, y, z), w=w, t=h, b=h, n=4.5, d=(0, 0, 1)) for z, y, w, h in ((-0.27, 0.37, 0.1, 0.05), (-0.24, 0.38, 0.135, 0.085), (-0.1, 0.4, 0.145, 0.11), (0.06, 0.41, 0.14, 0.11), (0.16, 0.42, 0.12, 0.09), (0.19, 0.42, 0.09, 0.06))], 24), 'engine', both=False)
    P('oelwanne', loft([dict(c=(0, y, z), w=w, t=0.05, b=0.05, n=4, d=(0, 0, 1)) for z, y, w in ((-0.2, 0.28, 0.07), (-0.17, 0.27, 0.1), (0.0, 0.26, 0.1), (0.06, 0.28, 0.08))], 18), 'engine2', both=False)
    u = A([0, 0.88, -0.47]); f_ = A([0, 0.47, 0.88]); c0 = A([0, 0.47, -0.13])      # cylinder bank leans forward
    st = lambda a, b, w, d: [dict(c=c0 + u * a, w=w, t=d, n=6, d=u, up=f_), dict(c=c0 + u * b, w=w, t=d, n=6, d=u, up=f_)]
    P('zylinder', loft(st(0, 0.13, 0.165, 0.075), 20), 'engine', both=False)
    for k in range(5): P('rippe', loft(st(0.02 + k * 0.02, 0.026 + k * 0.02, 0.178, 0.088), 20), 'engine2', both=False)
    P('zylinderkopf', loft(st(0.128, 0.2, 0.18, 0.085), 20), 'engine2', 0.006, both=False); P('ventildeckel', loft([dict(c=c0 + u * a, w=w, t=d, n=5, d=u, up=f_) for a, w, d in ((0.2, 0.182, 0.08), (0.225, 0.178, 0.076), (0.245, 0.15, 0.05))], 20), 'black' if not SUPER else 'red', both=False)
    for x in (-0.12, -0.04, 0.04, 0.12): P('kerze', cyl(c0 + u * 0.23 + A([x, 0, 0]), c0 + u * 0.27 + A([x, 0, 0]), 0.014, seg=10), 'plastic', 0.003, both=False)
    P('kupplung', lathe([(0, 0.046), (0.045, 0.046), (0.05, 0.04), (0.078, 0.036), (0.086, 0.03), (0.098, 0.026), (0.102, 0.0)], (0.13, 0.39, 0.02), (1, 0, 0), 32), 'engine2', both=False); P('kupplungsschrauben', bolts((0.152, 0.39, 0.02), (1, 0, 0), 0.091, 9, 0.006, 0.006), 'steel', both=False); P('kupplungsring', lathe([(0.03, 0.044), (0.03, 0.05), (0.042, 0.05), (0.042, 0.044)], (0.13, 0.39, 0.02), (1, 0, 0), 24), 'steel', both=False)
    P('zuendung', lathe([(0, 0.03), (0.035, 0.03), (0.042, 0.024), (0.056, 0.02), (0.06, 0.0)], (0.135, 0.4, -0.155), (1, 0, 0), 24), 'engine2', both=False); P('lima', lathe([(0, 0.05), (0.05, 0.05), (0.06, 0.042), (0.078, 0.036), (0.084, 0.0)], (-0.125, 0.4, -0.13), (-1, 0, 0), 28), 'engine2', both=False); P('limaschrauben', bolts((-0.16, 0.4, -0.13), (-1, 0, 0), 0.07, 8, 0.006, 0.008), 'steel', both=False)
    P('ritzeldeckel', loft([dict(c=(x, 0.43, 0.11), w=w, t=h, n=3.5, d=(-1, 0, 0)) for x, w, h in ((-0.1, 0.075, 0.07), (-0.13, 0.07, 0.065), (-0.137, 0.055, 0.05))], 18), 'black', both=False); P('oelfilter', cyl((0.05, 0.33, -0.25), (0.05, 0.33, -0.33), 0.034, seg=18), 'white' if NAKED else 'black', 0.005, both=False)
    P('schlauch', sweep([(0.13, 0.7, -0.33), (0.165, 0.62, -0.3), (0.17, 0.5, -0.22), (0.14, 0.42, -0.2)], 0.014, 8), 'rubber')
    # radiator: core with vertical ribs, side tanks, fan ring
    a, b = A([0, 0.40, -0.335]), A([0, 0.72, -0.405]); d = (b - a) / np.linalg.norm(b - a); nn = A([0, d[2], -d[1]]); P('kuehler', loft([dict(c=a, w=0.15, t=0.014, n=8, up=nn), dict(c=b, w=0.165, t=0.014, n=8, up=nn)], 4), 'black', both=False, smooth=False)
    for k in range(-8, 9): P('lamelle', beam(a + A([k * 0.0165, 0, 0]) + nn * 0.015, b + A([k * 0.018, 0, 0]) + nn * 0.015, 0.004, 0.006, nn), 'steeldark', both=False, smooth=False)
    P('kuehlerkasten', loft([dict(c=a + A([0.155, 0, 0]), w=0.014, t=0.02, n=4, up=nn), dict(c=b + A([0.172, 0, 0]), w=0.014, t=0.02, n=4, up=nn)], 10), 'aludark', 0.003); P('kuehlerrahmen', beam(b + d * 0.008 - A([0.17, 0, 0]), b + d * 0.008 + A([0.17, 0, 0]), 0.03, 0.016), 'aludark', 0.003, both=False); P('oelkuehler', box((0, 0.35, -0.33), (0.2, 0.06, 0.025)), 'steeldark', 0.004, both=False)
    # four headers into a collector, silencer on the right
    ex = c0 + u * 0.165 + f_ * -0.08
    for k, x in enumerate((-0.12, -0.04, 0.04, 0.12)): P('kruemmer', sweep([ex + A([x, 0, 0]), ex + A([x, -0.05, -0.05]), (x * 0.98, 0.42, -0.312), (x * 0.8, 0.27, -0.29), (x * 0.4, 0.2, -0.2), (0.03 + 0.02 * (k % 2), 0.19 + 0.02 * (k > 1), -0.08)], [0.017, 0.0185, 0.0185, 0.0185, 0.0185, 0.018], 10, 5), 'titan', both=False); P('kruemmerflansch', cyl(ex + A([x, 0.004, 0.004]), ex + A([x, -0.012, -0.012]), 0.027, seg=12), 'steel', 0.002, both=False)
    P('sammler', sweep([(0.035, 0.195, -0.1), (0.045, 0.195, 0.0), (0.09, 0.21, 0.13), (0.14, 0.27, 0.27), (0.17, 0.38, 0.42), (0.172, 0.46, 0.52)], [0.036, 0.034, 0.028, 0.027, 0.027, 0.028], 14, 5), 'titanblue', both=False)
    sd = A([0.05, 0.52, 0.85]); sd /= np.linalg.norm(sd); s0 = A([0.172, 0.47, 0.535]); so = A([1.0, 0, 0]); st = [dict(c=s0 + sd * t, w=w, t=h, b=h * 0.9, n=3, up=(0, 1, 0)) for t, w, h in ((-0.02, 0.03, 0.03), (0.02, 0.046, 0.052), (0.05, 0.056, 0.066), (0.2, 0.06, 0.074), (0.34, 0.058, 0.07), (0.372, 0.052, 0.062))]
    P('schalldaempfer', loft(resample(st, 2), 24), 'titan' if not NAKED else 'steel', both=False); 
    for t, w, h, m in ((0.045, 0.058, 0.068, 'carbon'), (0.33, 0.061, 0.0735, 'carbon')): P('schelle', loft([dict(c=s0 + sd * (t + q), w=w, t=h, b=h * 0.9, n=3, up=(0, 1, 0)) for q in (0, 0.02)], 24), m, 0.002, both=False)
    e = s0 + sd * 0.372; P('endrohr', lathe([(0.05, -0.01), (0.044, 0.006), (0.036, 0.008), (0.033, 0.03), (0.029, 0.03), (0.027, -0.05), (0, -0.05)], e, sd, 20), 'black', both=False); P('auspuffhalter', beam(s0 + sd * 0.25 + A([-0.05, 0.05, 0]), (0.1, 0.83, 0.5), 0.008, 0.03), 'aludark', both=False)

def controls():
    g0, g1 = GRIP - BAR * 0.055, GRIP + BAR * 0.075; up = A([0, 0.95, 0.3])
    if NAKED: P('lenkerrohr', sweep([(0.0, 1.03, -0.45), (0.05, 1.03, -0.452), (0.12, 1.052, -0.475), GRIP - BAR * 0.1 , GRIP + BAR * 0.07], 0.0125, 12, 5), 'black'); P('lenkerbock', box((0.045, 1.02, -0.45), (0.03, 0.05, 0.04)), 'aludark', 0.006)
    else: P('stummel', cyl(GRIP - BAR * 0.215, GRIP + BAR * 0.07, 0.0115), 'aludark'); P('stummelklemme', cyl((0.1, 0.945, -0.47), (0.1, 0.975, -0.458), 0.036, seg=16), 'black', 0.004)
    P('griff', lathe([(0.0125, -0.062), (0.0185, -0.06), (0.0185, -0.054), (0.0165, -0.05), (0.0165, 0.056), (0.0185, 0.06), (0.0185, 0.066), (0.0, 0.066)], GRIP, BAR, 14), 'rubber'); P('lenkerende', lathe([(0.0165, 0.066), (0.0185, 0.07), (0.0185, 0.09), (0.013, 0.1), (0, 0.1)], GRIP, BAR, 14), 'aludark')
    sw = GRIP - BAR * 0.082; P('schaltereinheit', loft([dict(c=sw + BAR * t, w=w, t=w * 1.15, n=3.5) for t, w in ((-0.022, 0.016), (-0.016, 0.021), (0.014, 0.021), (0.02, 0.016))], 12), 'plastic')
    fw = np.cross(BAR, up); fw = fw / np.linalg.norm(fw); fw = fw if fw[2] < 0 else -fw; p0 = GRIP - BAR * 0.105 + fw * 0.03; P('hebelhalter', beam(GRIP - BAR * 0.115, p0 + fw * 0.012, 0.028, 0.026), 'black', 0.004); P('handhebel', sweep([p0, p0 + BAR * 0.05 + fw * 0.022, GRIP + BAR * 0.0 + fw * 0.055, GRIP + BAR * 0.055 + fw * 0.05, GRIP + BAR * 0.075 + fw * 0.056], [0.007, 0.006, 0.0055, 0.005, 0.0065], 8, 5), 'aludark' if not SUPER else 'red')
    r = GRIP - BAR * 0.125 + A([0, 0.045, -0.03]); P('behaelter', lathe([(0, -0.02), (0.017, -0.02), (0.019, 0.016), (0.022, 0.018), (0.022, 0.026), (0, 0.027)], r, (0, 1, 0), 14), 'plastic', both=False); P('behaelterhalter', beam(r - A([0, 0.02, 0]), GRIP - BAR * 0.115, 0.01, 0.012), 'steel', both=False)
    P('zuege', sweep([sw + fw * 0.01, sw + fw * 0.07 + A([-0.03, -0.01, 0]), (0.07, 0.93, -0.52), (0.03, 0.86, -0.42)], 0.005, 6, 5), 'rubber')
    dz, dy = (-0.56, 1.075) if NAKED else (-0.565, 0.995); d = A([0, 0.62, 0.78]); d /= np.linalg.norm(d); P('cockpit', loft([dict(c=A([0, dy, dz]) + d * t, w=w, t=h, n=5, up=(0, 0.78, -0.62)) for t, w, h in ((-0.03, 0.06, 0.03), (-0.02, 0.075, 0.045), (0.0, 0.078, 0.048), (0.004, 0.074, 0.044))], 18), 'plastic', 0.002, both=False)
    c = A([0, dy, dz]) + d * 0.0055; q = A([0, 0.78, -0.62]); P('anzeige', ([c + A([x, 0, 0]) + q * y for x, y in ((-0.066, -0.037), (0.066, -0.037), (0.066, 0.037), (-0.066, 0.037))], [(0, 1, 2, 3)]), 'dash', both=False); P('cockpithalter', beam((0, dy - 0.03, dz), (0, 0.93, -0.45), 0.05, 0.02), 'black', both=False)

def rear(tz, ty):
    """Plate holder, rear light and indicators below the tail tip."""
    P('kennzeichenhalter', sweep([(0, ty - 0.05, tz - 0.12), (0, ty - 0.13, tz - 0.06), (0, ty - 0.2, tz + 0.0)], [0.022, 0.016, 0.014], 8, 5), 'black', both=False); c = A([0, ty - 0.245, tz + 0.012]); R = A([[1, 0, 0], [0, 0.95, 0.31], [0, -0.31, 0.95]]); P('kennzeichen', box(c, (0.17, 0.105, 0.004), R), 'white', 0.001, both=False); P('kennzeichenrand', box(c + R @ A([0, 0, -0.004]), (0.182, 0.116, 0.006), R), 'black', 0.001, both=False); P('nummernlicht', box(c + R @ A([0, 0.066, 0.012]), (0.07, 0.014, 0.03), R), 'plastic', 0.004, both=False)
    P('blinkerarm', sweep([(0.012, ty - 0.17, tz - 0.02), (0.07, ty - 0.17, tz - 0.015)], 0.006, 6, 2), 'black'); P('blinker', loft([dict(c=(x, ty - 0.17, tz - 0.012), w=w, t=h, n=2.6, d=(1, 0, 0)) for x, w, h in ((0.065, 0.006, 0.006), (0.075, 0.014, 0.012), (0.105, 0.014, 0.012), (0.12, 0.005, 0.005))], 10), 'orange')

def wheel(front):
    """Wheel around the origin; brake discs turn with it."""
    obs = []; w = 0.06 if front else 0.092; ad = lambda n, vf, m, bv=0, sm=True: obs.append(solid(n, vf, pal(m), bv, 2, 0, sm))
    prof = [(0.222, 0.72), (0.236, 0.86), (0.262, 1.0), (0.279, 0.97), (0.293, 0.8), (0.303, 0.52), (0.3085, 0.24), (0.31, 0)]; prof = [(r, -t * w) for r, t in prof] + [(r, t * w) for r, t in prof[-2::-1]]
    v, f = lathe(prof, (0, 0, 0), (1, 0, 0), 44); ob = solid('reifen', (v, f), pal('tyre')); ob.data.materials.append(pal('tyreside')); 
    for q in ob.data.polygons: c = q.center; q.material_index = 1 if math.hypot(c.y, c.z) < 0.285 else 0
    obs.append(ob); rw = w * 0.74; ad('felge', lathe([(0.226, -rw), (0.234, -rw - 0.002), (0.234, -rw + 0.006), (0.212, -rw + 0.014), (0.2, -rw * 0.4), (0.2, rw * 0.4), (0.212, rw - 0.014), (0.234, rw - 0.006), (0.234, rw + 0.002), (0.226, rw), (0.206, rw - 0.016), (0.193, rw * 0.35), (0.193, -rw * 0.35), (0.206, -rw + 0.016), (0.226, -rw)], (0, 0, 0), (1, 0, 0), 44), 'rim')
    for k in range(5):      # split spokes
        a = 2 * np.pi * k / 5
        for s in (-1, 1):
            p = lambda r, t, x=0: A([x, r * math.sin(t), r * math.cos(t)]); st = [dict(c=p(r, a + s * da), w=wd, t=th, n=4, up=(1, 0, 0)) for r, da, wd, th in ((0.035, 0.12, 0.016, 0.026), (0.075, 0.09, 0.0135, 0.022), (0.13, 0.13, 0.011, 0.015), (0.198, 0.2, 0.012, 0.014))]; ad('speiche', loft(st, 8, cap=False), 'rim')
    hw = 0.055 if front else 0.075; ad('nabe', lathe([(0, -hw), (0.026, -hw), (0.03, -hw + 0.01), (0.034, -0.03), (0.048, -0.024), (0.048, 0.024), (0.034, 0.03), (0.03, hw - 0.01), (0.026, hw), (0, hw)], (0, 0, 0), (1, 0, 0), 24), 'rim'); ad('lager', lathe([(0, -hw - 0.004), (0.018, -hw - 0.004), (0.02, -hw), (0.02, hw), (0.018, hw + 0.004), (0, hw + 0.004)], (0, 0, 0), (1, 0, 0), 16), 'steel')
    def disc(x, r, ri, n=30):
        rr = np.linspace(ri, r, 5); v, f = [], []; m = n * 2
        for q in rr: v += [(x, q * math.sin(2 * np.pi * i / m), q * math.cos(2 * np.pi * i / m)) for i in range(m)]
        for j in range(4):
            for i in range(m):
                if j in (1, 2) and (i + j) % 4 == 0: continue
                f.append((j * m + i, j * m + (i + 1) % m, (j + 1) * m + (i + 1) % m, (j + 1) * m + i))
        o = mesh_obj('scheibe', v, f, [pal('disc')], False); modify(o, 'SOLIDIFY', thickness=0.005, offset=0); obs.append(o); s = 1 if x > 0 else -1
        for i in range(6): a = 2 * np.pi * i / 6; ad('stern', beam((x - s * 0.004, 0.045 * math.sin(a), 0.045 * math.cos(a)), (x - s * 0.001, (ri + 0.006) * math.sin(a + 0.12), (ri + 0.006) * math.cos(a + 0.12)), 0.006, 0.02, (1, 0, 0)), 'black', 0, False)
    if front: disc(0.07, 0.16, 0.108); disc(-0.07, 0.16, 0.108)
    else:
        disc(0.088, 0.11, 0.07, 22); n = 44; v = []
        for x in (-0.1, -0.094): v += [(x, r * math.sin(2 * np.pi * i / (2 * n)), r * math.cos(2 * np.pi * i / (2 * n))) for i in range(2 * n) for r in [0.102 if i % 2 else 0.093]]
        m = 2 * n; f = [(i, (i + 1) % m, m + (i + 1) % m, m + i) for i in range(m)]; v2 = []
        for x in (-0.1, -0.094): v2 += [(x, 0.062 * math.sin(2 * np.pi * i / m), 0.062 * math.cos(2 * np.pi * i / m)) for i in range(m)]
        f += [(i, 2 * m + i, 2 * m + (i + 1) % m, (i + 1) % m) for i in range(m)] + [(m + i, m + (i + 1) % m, 3 * m + (i + 1) % m, 3 * m + i) for i in range(m)] + [(2 * m + i, 3 * m + i, 3 * m + (i + 1) % m, 2 * m + (i + 1) % m) for i in range(m)]; ad('kettenrad', (np.array(v + v2), f), 'gold', 0, False); ad('kettenradtraeger', lathe([(0.066, -0.093), (0.066, -0.097), (0.03, -0.09), (0.03, -0.07)], (0, 0, 0), (1, 0, 0), 20), 'black')
    a = 0.7; ad('ventil', cyl((0.02, 0.2 * math.sin(a), 0.2 * math.cos(a)), (0.03, 0.172 * math.sin(a), 0.172 * math.cos(a)), 0.004, seg=6), 'steel')
    return join(obs, 'radVorn' if front else 'radHinten')

def tank_seat():
    if NAKED:
        bodypart('tank', [S(-.43, (0, .955), (.075, .95), (.13, .925), (.15, .885), (.13, .85)), S(-.35, (0, 1.03), (.10, 1.022), (.195, .975), (.215, .91), (.18, .845)), S(-.2, (0, 1.055), (.105, 1.045), (.2, .99), (.21, .915), (.175, .83)),
            S(-.04, (0, 1.03), (.085, 1.02), (.15, .97), (.152, .9), (.15, .81)), S(.07, (0, .955), (.065, .95), (.11, .915), (.118, .865), (.12, .795)), S(.13, (0, .885), (.05, .88), (.09, .855), (.10, .825), (.10, .785))], cols=(2,))
    else:
        bodypart('tank', [S(-.44, (0, .935), (.07, .93), (.125, .905), (.14, .87), (.13, .83)), S(-.36, (0, 1.005), (.09, 1.0), (.175, .96), (.192, .90), (.17, .83)), S(-.2, (0, 1.035), (.1, 1.027), (.188, .98), (.198, .905), (.175, .815)),
            S(-.04, (0, 1.015), (.085, 1.005), (.15, .957), (.15, .89), (.15, .80)), S(.07, (0, .945), (.065, .94), (.11, .905), (.118, .86), (.12, .79)), S(.13, (0, .88), (.05, .876), (.09, .852), (.10, .82), (.10, .78))], cols=(2,))
    t = 1.053 if NAKED else 1.033; P('tankdeckel', lathe([(0, 0.008), (0.03, 0.008), (0.034, 0.006), (0.044, 0.005), (0.046, -0.004)], (0, t, -.235), (0, 1, .05), 28), 'aludark', both=False); P('tankschrauben', bolts((0, t + .005, -.235), (0, 1, .05), .038, 6, .004, .003), 'steel', both=False)
    o = panel('sitz', [S(.09, (0, .885), (.05, .882), (.085, .865), (.1, .825)), S(.16, (0, .878), (.085, .876), (.13, .858), (.138, .80)), S(.3, (0, .882), (.1, .879), (.146, .862), (.15, .80)), S(.41, (0, .9), (.092, .898), (.135, .88), (.138, .82)), S(.455, (0, .945), (.075, .94), (.11, .915), (.115, .85)), S(.47, (0, .965), (.06, .962), (.09, .935), (.1, .87))], pal('seat'), cols=(2,)); plain.append(o[0])
    P('sitznaht', sweep([(.0, .8835, .285), (.06, .8825, .285), (.1, .879, .285), (.136, .867, .285), (.151, .84, .285)], .0025, 5, 3), 'grey')

def tail_unit():
    if SUPER:      # two blades with an air gap between them
        bodypart('heck', [S(.44, (0, .955), (.07, .95), (.11, .925), (.125, .87), (.11, .82)), S(.52, (0, 1.0), (.072, .996), (.112, .965), (.118, .9), (.095, .855)), S(.68, (0, 1.035), (.06, 1.03), (.098, .995), (.1, .94), (.075, .91)), S(.84, (0, 1.065), (.045, 1.06), (.078, 1.03), (.078, .985), (.055, .965)), S(.97, (0, 1.095), (.03, 1.09), (.055, 1.065), (.052, 1.04), (.035, 1.03))], cols=(2,))
        bodypart('heckunten', [[(.118, .845, .3), (.13, .8, .32), (.112, .765, .36)], [(.112, .868, .5), (.12, .835, .5), (.098, .805, .52)], [(.095, .915, .7), (.1, .885, .7), (.075, .87, .72)], [(.07, .965, .86), (.07, .945, .86), (.05, .935, .87)]]); tz, ty = .985, 1.06
    else:
        bodypart('heck', [S(.44, (0, .955), (.075, .95), (.115, .925), (.13, .85), (.112, .785)), S(.52, (0, .99), (.075, .985), (.115, .955), (.124, .87), (.1, .81)), S(.68, (0, 1.012), (.066, 1.008), (.102, .975), (.106, .905), (.082, .865)), S(.84, (0, 1.03), (.05, 1.027), (.08, 1.0), (.08, .945), (.058, .92)), S(.96, (0, 1.045), (.036, 1.042), (.058, 1.02), (.056, .98), (.04, .965))], cols=(2,)); tz, ty = .972, 1.012
        bodypart('seitendeckel', [[(.125, .83, .1), (.14, .79, .1), (.142, .73, .08), (.13, .67, .06)], [(.142, .825, .22), (.155, .78, .22), (.15, .72, .2), (.135, .675, .17)], [(.14, .835, .34), (.148, .8, .35), (.138, .76, .34), (.12, .73, .3)], [(.128, .855, .45), (.133, .83, .46), (.124, .81, .46), (.112, .795, .44)]])
    P('hoecker', loft([dict(c=(0, y, z), w=w, t=h, b=.02, n=3) for y, z, w, h in ((.965 + .0, .468, .06, .004), (.995, .5, .066, .012), (1.004 if not SUPER else 1.02, .56, .06, .012), (1.012 if not SUPER else 1.036, .64, .04, .004))], 14), 'seat', both=False)
    lights.append(solid('ruecklicht', loft([dict(c=(x, ty + (.0 if not SUPER else .004), tz - .03 * x / .05 - .004), w=.012 if x < .04 else .006, t=.013 if x < .04 else .004, n=3, d=(1, 0, -.4)) for x in (0, .02, .038, .05)], 12), tail)); P('heckabschluss', loft([dict(c=(0, ty - .002, tz - .03), w=.05, t=.028, n=3, d=(0, 0, 1)), dict(c=(0, ty - .002, tz - .012), w=.05, t=.026, n=3, d=(0, 0, 1))], 14), 'black', both=False)
    rear(tz, ty); return ty, tz

def fairing():
    s = SUPER; y = .012 if s else 0
    # nose: a sharp beak with a hard line from the lamps back to the shoulder
    bodypart('nase', [S(-1.045, (0, .80 + y), (.03, .796 + y), (.05, .782, .006), (.045, .762, .004), (0.02, .75)), S(-.99, (0, .843 + y), (.07, .838 + y), (.118, .808 + y), (.112, .755), (.07, .715)), S(-.89, (0, .895), (.092, .888), (.178, .842), (.178, .765), (.125, .69)), S(-.77, (0, .915), (.105, .91), (.212, .88), (.22, .78), (.185, .665)), S(-.65, (0, .925), (.115, .925), (.222, .905), (.235, .79), (.215, .62)), S(-.55, (0.05, .93), (.13, .93), (.215, .915), (.232, .80), (.225, .66))][:5] + [S(-.55, (0, .925), (.12, .927), (.215, .915), (.235, .81), (.23, .68))], cols=(2,))
    # side panel with a large opening for the engine
    bodypart('seite', [[(.205, .80, -.73), (.216, .72, -.69), (.208, .6, -.6), (.195, .47, -.515), (.18, .34, -.44), (.15, .24, -.385)], [(.228, .84, -.62), (.238, .74, -.59), (.234, .61, -.52), (.222, .47, -.445), (.2, .34, -.37), (.16, .225, -.31)], [(.226, .85, -.49), (.24, .75, -.47), (.244, .62, -.415), (.234, .475, -.345), (.21, .34, -.265), (.162, .215, -.19)], [(.212, .835, -.38), (.228, .75, -.37), (.236, .635, -.335), (.228, .5, -.255), (.206, .345, -.12), (.156, .21, -.02)], [(.204, .822, -.335), (.218, .75, -.335), (.226, .645, -.305), (.218, .515, -.215), (.198, .35, -.05), (.15, .208, .07)]], cols=(1,) if not s else (1, 3), rows=(3,))
    for k in range(3):
        a, b = A([.66 - k * .038, -.50 + k * .012]), A([.632 - k * .038, -.36 + k * .012]); PATCH.append(('schlitz', 'seite', [[(1, a[0] + (b[0] - a[0]) * t + h * (.011 * (1 - t * .5)), a[1] + (b[1] - a[1]) * t) for t in np.linspace(0, 1, 7)] for h in (1, -1)], (-1, 0, 0), .0015, 'glassdark'))
    # belly pan
    bodypart('bug', [[(0, .185, -.37), (.07, .19, -.37), (.125, .215, -.37), (.155, .27, -.38)], [(0, .165, -.28), (.085, .17, -.28), (.15, .2, -.28), (.182, .29, -.29)], [(0, .16, -.02), (.09, .165, -.02), (.148, .195, -.02), (.178, .285, -.04)], [(0, .165, .2), (.08, .17, .2), (.13, .2, .2), (.155, .27, .17)], [(0, .185, .33), (.06, .19, .33), (.1, .212, .33), (.125, .25, .31)]], cols=(2,))
    # windshield
    k = .02 if s else 0; w = panel('scheibe', [[(0, .899, -.885), (.07, .892, -.87), (.13, .876, -.81), (.172, .89, -.7)], [(0, .985 + k, -.79), (.075, .976 + k, -.77), (.135, .945, -.715), (.178, .912, -.625)], [(0, 1.065 + k, -.68), (.072, 1.055 + k, -.665), (.128, 1.015, -.625), (.17, .945, -.56)], [(0, 1.108 + k, -.6), (.058, 1.1 + k, -.592), (.105, 1.06, -.565), (.15, .985, -.525)]], glass, rim=0)[0]; clear.append(w)
    P('scheibenrand', sweep([(0, 1.109 + k, -.599), (.058, 1.101 + k, -.591), (.105, 1.061, -.564), (.151, .986, -.524)], .004, 6, 3), 'black'); P('innenverkleidung', loft([dict(c=(0, .87, z), w=w_, t=.02, b=.03, n=4) for z, w_ in ((-.86, .1), (-.75, .17), (-.6, .19), (-.52, .17))], 12), 'plastic', both=False)
    # twin headlights under a brow, dark glass with the lamp inside
    us = np.linspace(0, 1, 12); xs = .045 + .128 * us; top_ = .796 + .052 * us + y * .5; hh = .034 * np.clip(us / .35, .06, 1) ** .7 * (1 - .9 * us ** 2.2); f_ = lambda q, u0=0, u1=1: [[(np.interp(u, us, xs), np.interp(u, us, top_) - np.interp(u, us, hh) * k, -1.6) for u in np.linspace(u0, u1, 12)] for k in q]
    PATCH.append(('scheinwerfer', 'nase', f_(np.linspace(0, 1, 5)), (0, 0, 1), .0015, 'glassdark')); q_ = np.linspace(0, 2 * np.pi, 13); PATCH.append(('lampe', 'nase', [[(.094 + .0135 * k * math.cos(t), .800 + y * .5 + .0095 * k * math.sin(t), -1.6) for t in q_] for k in (1, .5, .02)], (0, 0, 1), .0035, lamp)); PATCH.append(('tagfahrlicht', 'nase', f_((.0, .15), .02, 1), (0, 0, 1), .003, lamp))
    P('lufteinlass', loft([dict(c=(x, .752 - x * .1, -1.03 + x * .45), w=.012, t=h, n=3, d=(1, -.1, .45)) for x, h in ((0, .012), (.03, .013), (.055, .008), (.065, .002))], 12), 'glassdark')
    m = A([.31, 1.03, -.73]); P('spiegel', loft([dict(c=m + A([0, 0, z]), w=w_, t=h, n=2.8, d=(0, 0, 1)) for z, w_, h in ((-.035, .02, .008), (-.025, .05, .022), (.0, .066, .031), (.018, .066, .032))], 16), 'black' if not s else 'carbon', 0.002); P('spiegelglas', loft([dict(c=m + A([0, 0, z]), w=.058, t=.026, n=2.8, d=(0, 0, 1)) for z in (.0175, .0195)], 16), 'mirror'); P('spiegelarm', sweep([(.145, .87, -.785), (.195, .95, -.777), (.265, 1.01, -.745)], [.011, .008, .008], 8, 3), 'black')
    P('blinkervorn', loft([dict(c=A([.232, .74, -.655]) + A([.35, -.05, .1]) * t, w=w_, t=h, n=2.6) for t, w_, h in ((-.02, .012, .01), (.04, .016, .011), (.1, .013, .009), (.12, .004, .003))], 10), 'orange')
    if s:
        for j, (yy, zz, L) in enumerate(((.80, -.80, .11), (.73, -.76, .1))): P('fluegel', loft([dict(c=(x, yy + .02 - (x - .2) * .25, zz + (x - .2) * .3), w=c_, t=.005, b=.004, n=2.4, d=(1, -.25, 0), up=(0, 1, 0)) for x, c_ in ((.19, .055), (.24, .05), (.2 + L, .042))], 12), 'carbon')
        P('endplatte', loft([dict(c=c_, w=.0035, t=h, n=4, up=(0, 0, 1)) for c_, h in (((.315, .82, -.765), .03), ((.316, .75, -.735), .045), ((.312, .68, -.72), .03))], 10), 'carbon')

def naked_body():
    # wedge shaped lamp mask of our own, tank shrouds, engine spoiler, side covers
    bodypart('maske', [S(-.80, (0, 1.0), (.04, .995), (.07, .975), (.075, .94), (.05, .9)), S(-.74, (0, 1.045), (.055, 1.04), (.1, 1.0), (.105, .94), (.075, .875)), S(-.64, (0, 1.1), (.065, 1.09), (.112, 1.03), (.115, .95), (.085, .88)), S(-.57, (0, 1.125), (.06, 1.11), (.1, 1.045), (.105, .96), (.085, .9))], cols=(2,))
    P('lampentopf', loft([dict(c=(0, y, z), w=w, t=h, n=3, d=(0, 0, 1)) for z, y, w, h in ((-.79, .925, .05, .03), (-.775, .925, .07, .045), (-.65, .94, .08, .05), (-.6, .95, .05, .04))], 18), 'black', both=False); P('lampenglas', loft([dict(c=(0, .925, z), w=w, t=h, n=3, d=(0, 0, 1)) for z, w, h in ((-.803, .05, .03), (-.788, .062, .04))], 18), 'glassdark', both=False)
    lights.append(solid('lampe', loft([dict(c=(x, .93, -.806 + x * .06), w=.006, t=h, n=2.4, d=(1, 0, .06)) for x, h in ((0, .012), (.02, .0125), (.036, .011), (.046, .004))], 10), lamp)); lights.append(solid('tagfahrlicht', sweep([(0.0, .962, -.806), (.035, .96, -.8), (.062, .945, -.785), (.066, .915, -.782)], .003, 6, 3), lamp)); P('lampenhalter', sweep([(.06, .93, -.64), (.095, .9, -.56), (.1, .88, -.5)], .01, 8, 2), 'black')
    bodypart('luftschacht', [[(.13, .93, -.47), (.165, .87, -.5), (.18, .78, -.5), (.17, .7, -.46)], [(.18, .955, -.38), (.215, .885, -.4), (.222, .79, -.4), (.205, .7, -.37)], [(.2, .94, -.25), (.225, .875, -.27), (.224, .8, -.29), (.205, .73, -.29)], [(.19, .9, -.14), (.208, .86, -.17), (.205, .815, -.2), (.193, .77, -.22)]], cols=(1,))
    bodypart('bug', [[(0, .2, -.32), (.06, .205, -.32), (.105, .225, -.32), (.125, .265, -.33)], [(0, .18, -.24), (.075, .185, -.24), (.13, .21, -.24), (.155, .28, -.25)], [(0, .175, 0), (.075, .18, 0), (.125, .205, 0), (.148, .265, -.02)], [(0, .19, .16), (.06, .195, .16), (.1, .215, .16), (.12, .25, .14)]], cols=(2,))
    m = A([.37, 1.2, -.5]); P('spiegel', loft([dict(c=m + A([0, 0, z]), w=w_, t=h, n=2.8, d=(0, 0, 1)) for z, w_, h in ((-.03, .02, .008), (-.02, .05, .022), (.0, .062, .031), (.014, .062, .032))], 16), 'black', 0.002); P('spiegelglas', loft([dict(c=m + A([0, 0, z]), w=.054, t=.026, n=2.8, d=(0, 0, 1)) for z in (.0135, .0155)], 16), 'mirror'); P('spiegelarm', sweep([GRIP - BAR * .09 + A([0, .01, 0]), GRIP - BAR * .07 + A([0, .08, -.02]), m + A([0, -.03, -.01])], .006, 6, 3), 'black')
    P('blinkervorn', loft([dict(c=(x, .87, -.545), w=w_, t=h, n=2.6, d=(1, 0, 0)) for x, w_, h in ((.115, .005, .005), (.14, .006, .006), (.15, .014, .012), (.18, .014, .012), (.192, .004, .004))], 10), 'orange')

def far_wheel(front, name):
    w = .06 if front else .092; obs = []; ad = lambda n, vf, m: obs.append(solid(n, vf, pal(m)))
    ad('reifen', lathe([(.222, -.72 * w), (.262, -w), (.297, -.7 * w), (.31, 0), (.297, .7 * w), (.262, w), (.222, .72 * w)], (0, 0, 0), (1, 0, 0), 22), 'tyre'); ad('felge', lathe([(.222, -.72 * w), (.198, -.4 * w), (.198, .4 * w), (.222, .72 * w)], (0, 0, 0), (1, 0, 0), 22), 'rim')
    ad('nabe', cyl((-.06, 0, 0), (.06, 0, 0), .04, seg=8), 'rim'); xs = (.07, -.07) if front else (.088,)
    for x in xs: ad('scheibe', cyl((x - .002, 0, 0), (x + .002, 0, 0), .16 if front else .11, seg=20), 'disc')
    for k in range(5): a = 2 * np.pi * k / 5; ad('speiche', beam((0, .03 * math.sin(a), .03 * math.cos(a)), (0, .2 * math.sin(a), .2 * math.cos(a)), .03, .045, (1, 0, 0)), 'rim')
    return join(obs, name)

# ---------- livery: R = main colour, G = accent, B = shade, rest black ----------
ss = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
def livery(ob, size):
    p = bake(ob, size, attr_name='rest')[..., :3].astype(float); pid = np.rint(bake(ob, size, attr_name='pid')[..., 0] * 32).astype(int); ao = bake(ob, size, 'AO', samples=8 if PREVIEW else 24, dist=0.25)[..., 0]
    x, y, z = p[..., 0], p[..., 1], p[..., 2]; con = np.zeros((size, size)); blk = np.zeros((size, size)); is_ = lambda n: pid == IDS.get(n, 99); w = 0.0035; st = lambda d, r: np.clip((r - np.abs(d)) / w + 0.5, 0, 1); lt = lambda d: np.clip(-d / w + 0.5, 0, 1)
    # one sweep runs from the nose over the side panel into the belly, a second one over tank and tail
    side = is_('nase') | is_('seite') | is_('fluegelspitze') | is_('bug') | is_('luftschacht')
    q = z + 0.62 + (y - 0.62) * -0.95; band = np.maximum(st(q - 0.085, 0.032), st(q - 0.15, 0.009)); con = np.where(is_('seite') | is_('luftschacht') | is_('fluegelspitze'), band, con)
    n = is_('nase'); con = np.where(n, np.maximum(st(x, 0.024), st(x - 0.036, 0.004)) * (y > 0.8), con); con = np.where(n, np.maximum(con, st(y - (0.79 - (z + 0.9) * 0.22), 0.011) * lt(-0.93 - z) ), con); blk = np.where(n, lt(y - (0.735 + (z + 0.8) * 0.1) + 0.02), blk)
    b = is_('bug'); blk = np.where(b, lt(y - 0.205), blk); con = np.where(b, st(y - 0.245, 0.009), con)
    t = is_('tank'); con = np.where(t, np.maximum(st(x - (0.055 - (z + 0.2) * 0.02), 0.013), st(x - 0.079, 0.0035)) * (y > 0.86), con); blk = np.where(t, lt(y - (0.875 - (z + 0.2) * 0.12)) * ss(-0.12, -0.08, z), blk)
    h = is_('heck'); con = np.where(h, np.maximum(st(y - (0.93 + (z - 0.6) * 0.27), 0.013), st(y - (0.905 + (z - 0.6) * 0.27), 0.0035)), con); con = np.where(h & (x < 0.03) & (y > 0.96), 1, con)
    if IDS.get('maske'): m = is_('maske'); con = np.where(m, st(x, 0.022), con); blk = np.where(m, lt(y - 0.915), blk)
    blk = np.where(is_('seitendeckel') | is_('kotfluegel') & (np.abs(x) > 0.066), 1, blk); con = np.where(is_('kotfluegel'), st(x, 0.014), con)
    if SUPER: blk = np.where(is_('heckunten') | is_('fluegelspitze'), 1, blk)
    if SUPER: blk = np.where(is_('seite'), np.maximum(blk, lt(y - (0.40 + (z + 0.3) * 0.35))), blk)
    con = np.where(blk > 0.5, 0, con); main = np.clip(1 - con - blk, 0, 1); sh = 0.35 + 0.65 * np.clip(ao * 1.15, 0, 1); return np.stack([main, con * (1 - blk), sh], -1)

def tint(mask, main, con, dark=(0.012, 0.012, 0.014)):
    m, c = mask[..., :1], mask[..., 1:2]; return np.clip((m * A(main) + c * A(con) + np.clip(1 - m - c, 0, 1) * A(dark)) * mask[..., 2:3], 0, 1) ** (1 / 2.2)

if __name__ == '__main__':
    import time; T0 = time.time(); chassis(); engine(); controls(); tank_seat(); ty, tz = tail_unit()
    (naked_body if NAKED else fairing)(); write_palette()
    from mathutils.bvhtree import BVHTree
    def lay(target, grid, d, off):
        """Puts a grid of points onto the named body panel, looking along d."""
        t = [o for o in body if o.name.split('.')[0] == target]; V, F, k = [], [], 0
        for o in t: V.append(verts_of(o)); F += [[i + k for i in q.vertices] for q in o.data.polygons]; k += len(o.data.vertices)
        bv = BVHTree.FromPolygons(np.concatenate(V).tolist(), F); d = A(d, float); out = []; last = None
        for row in grid:
            for q in row:
                h = bv.ray_cast((A(q, float)).tolist(), d.tolist())
                if h[0] is None: h = bv.find_nearest(last if last is not None else q)
                n_ = A(h[1]); n_ = n_ if n_ @ d < 0 else -n_; last = A(h[0]); out.append(last + n_ * off)
        R_, C_ = len(grid), len(grid[0]); f = [(i * C_ + j, i * C_ + j + 1, (i + 1) * C_ + j + 1, (i + 1) * C_ + j) for i in range(R_ - 1) for j in range(C_ - 1)]
        a, b, c = (A(out[i]) for i in f[len(f) // 2][:3]); 
        if np.cross(b - a, c - a) @ d > 0: f = [q[::-1] for q in f]
        return np.array(out), f
    for nm, tg, g_, d_, off, m_ in PATCH: (lights if m_ is lamp else plain).append(mesh_obj(nm, *lay(tg, g_, d_, off), [m_ if m_ is lamp else pal(m_)]))
    # race number on both sides
    ct, sz, tg = ((.745, -.50), (.062, .085), 'seite') if not NAKED else ((.845, -.335), (.045, .062), 'luftschacht')
    nv, nf = lay(tg, [[(1, ct[0] + sz[0] * v_, ct[1] - sz[1] * u_) for u_ in np.linspace(-1, 1, 7)] for v_ in np.linspace(1, -1, 5)], (-1, 0, 0), .0025); num = mesh_obj('nummer', nv, nf, [mat('nummer')]); uv = num.data.uv_layers.new(name='UVMap'); d2 = dup(num, True)
    for o, fl in ((num, False), (d2, True)):
        for l in o.data.loops: u_ = (l.vertex_index % 7) / 6; o.data.uv_layers[0].data[l.index].uv = (1 - u_ if fl else u_, (l.vertex_index // 7) / 4)
    num = join([num, d2], 'nummer')
    IDS = {}
    for o in body: IDS.setdefault(o.name.split('.')[0], len(IDS) + 1); attr(o, 'rest', verts_of(o)); attr(o, 'pid', np.full((len(o.data.polygons), 3), IDS[o.name.split('.')[0]] / 32), 'FACE')
    paint = join(body, 'lack'); unwrap(paint, 50, 0.004); st = join(plain, 'teile'); st = weld_mirror([st], 'teile'); mono = join(one, 'mono'); st = join([st, mono], 'teile'); cl = weld_mirror(clear, 'glas') if clear else None; li = weld_mirror(lights, 'licht'); wf, wr = wheel(True), wheel(False)
    print(KIND, 'Lack', tris(paint) * 2, 'Teile', tris(st), 'Räder', tris(wf), tris(wr), 'Zeit', round(time.time() - T0, 1))
    for w, z in ((wf, FZ), (wr, RZ)): v = verts_of(w); set_verts(w, v + [0, R0, z])
    red = lambda o, q: modify(o, 'DECIMATE', ratio=q)
    red(st, .52); red(wf, .5); red(wr, .5); mask = livery(paint, 512 if PREVIEW else 1024); full = weld_mirror([paint], 'lack')
    if not PREVIEW:
        for o in (st,): to_palette(o, vertex_ao(o, [st, full, wf, wr]))
        for w, z in ((wf, FZ), (wr, RZ)): sh = vertex_ao(w, [w], dist=.12); set_verts(w, verts_of(w) - [0, R0, z]); to_palette(w, sh)
        full.data.materials.clear(); full.data.materials.append(tex_mat('lack', image(f'bike_{KIND}_mask', mask, False), None, .3)); [full.data.attributes.remove(full.data.attributes[a]) for a in ('rest', 'pid')]; full.data.polygons.foreach_set('material_index', np.zeros(len(full.data.polygons), 'i4'))
        col = np.zeros((len(li.data.vertices), 4), 'f4'); col[:, 3] = 1
        for q in li.data.polygons:
            for i in q.vertices: col[i, :3] = (1, .06, .02) if li.data.materials[q.material_index].name.startswith('rueck') else (1, .95, .86)
        c = li.data.color_attributes.new('Color', 'BYTE_COLOR', 'POINT'); c.data.foreach_set('color', col.ravel()); li.data.color_attributes.active_color = c; li.data.materials.clear(); li.data.materials.append(lamp); li.data.polygons.foreach_set('material_index', np.zeros(len(li.data.polygons), 'i4')); far = []
        for o, q, nm in ((full, .22, 'lackFern'), (st, .13, 'teileFern')): f = o.copy(); f.data = o.data.copy(); f.name = f.data.name = nm; bpy.context.collection.objects.link(f); modify(f, 'DECIMATE', ratio=q); far.append(f)
        for fr_, nm in ((True, 'radVornFern'), (False, 'radHintenFern')): f = far_wheel(fr_, nm); far.append(to_palette(f, vertex_ao(f, [f], dist=.12)))
        print('Rücklicht', round(float(ty), 3), round(float(tz), 3), {o.name: tris(o) for o in [full, st, wf, wr] + far}, 'Zeit', round(time.time() - T0, 1)); export([o for o in [full, st, wf, wr, cl, li, num] + far if o], 'bike-' + KIND, 88)
    else:
        full.data.materials.clear(); full.data.materials.append(tex_mat('lack_t', image('lack_c', tint(mask, (.62, .015, .01), (.85, .85, .85))), None, .3, .1, 1)); full.data.polygons.foreach_set('material_index', np.zeros(len(full.data.polygons), 'i4'))
        V = [(3.9, 1.1, 0.05), (2.5, 1.35, -2.4), (-2.4, 1.5, 2.3), ((.95, 1.0, -1.7), (.05, .78, -.75)), ((1.5, .8, .15), (.1, .5, .0)), ((.7, 1.7, .75), (0, .95, -.35))]
        studio(WORK + f'/bike_{KIND}.png', V, target=(0, 0.6, 0), samples=6, lens=65, res=(560, 416))

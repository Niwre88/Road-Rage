# Rider: CC0 body posed on the bike, racing leathers, gloves, boots and helmet of our own design.
# python rider.py [preview]
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from common import *
import json, human
PREVIEW = 'preview' in sys.argv
POSE = {k: np.array(v).reshape(4, 4).T for k, v in json.load(open(HERE + '/pose.json'))['sport'].items()}
P = {k: m[:3, 3] for k, m in POSE.items()}
norm = lambda v: v / np.linalg.norm(v)
def frame(d, ref):
    d = norm(d); r = norm(ref - d * ref.dot(d)); return np.stack([d, r, np.cross(d, r)], 1)
def rot(axis, deg):
    a = norm(np.asarray(axis, float)); t = math.radians(deg); K = np.array([[0, -a[2], a[1]], [a[2], 0, -a[0]], [-a[1], a[0], 0]])
    return np.eye(3) + math.sin(t) * K + (1 - math.cos(t)) * K @ K

# ---------- dual quaternion skinning (keeps the volume at strongly bent joints) ----------
def quat(R):
    from mathutils import Matrix
    q = Matrix(R.tolist()).to_quaternion(); return np.array([q.w, q.x, q.y, q.z])
def qmul(a, b):
    w, x, y, z = np.moveaxis(a, -1, 0); W, X, Y, Z = np.moveaxis(b, -1, 0)
    return np.stack([w*W-x*X-y*Y-z*Z, w*X+x*W+y*Z-z*Y, w*Y-x*Z+y*W+z*X, w*Z+x*Y-y*X+z*W], -1)
def dqs(v, W, Rs, ts):
    q = np.stack([quat(R) for R in Rs]); q[np.sum(q * q[0], 1) < 0] *= -1
    d = 0.5 * qmul(np.concatenate([np.zeros((len(ts), 1)), ts], 1), q)
    for i in range(1, len(q)):
        pass
    ref = q[W.argmax(1)]; sign = np.sign(ref @ q.T); sign[sign == 0] = 1
    Q = (W * sign) @ q; D = (W * sign) @ d; n = np.linalg.norm(Q, axis=1, keepdims=True); Q /= n; D /= n
    conj = Q * [1, -1, -1, -1]
    vq = np.concatenate([np.zeros((len(v), 1)), v], 1)
    r = qmul(qmul(Q, vq), conj)[:, 1:]; t = 2 * qmul(D, conj)[:, 1:]
    return r + t

# ---------- body in the riding position ----------
def build_body():
    v, faces, groups, bones, w = human.load([('macrodetails/caucasian-male-young', 1), ('macrodetails/universal-male-young-averagemuscle-averageweight', 0.6), ('macrodetails/universal-male-young-maxmuscle-averageweight', 0.4)])
    s = 1.08; v = v * s
    # leathers: smooth the anatomy away, a few millimetres thicker than the body
    a, b = 15328, 18002; tf = [[i - a for i in f] for f in faces if all(a <= i < b for i in f)]; t = v[a:b]
    seat = np.exp(-((t[:, 0] / 0.07) ** 2) - ((t[:, 1] - 0.03) / 0.13) ** 2) * (t[:, 2] > 0)
    for _ in range(3): t = smooth(t, tf, 12, 0.6, 1 - np.clip(seat * 2, 0, 1))
    t = smooth(t, tf, 4); v[a:b] = t + normals(t, tf) * 0.007
    a0_, b0_ = a, b; tedges = np.unique(np.sort(np.array([(f[i], f[(i + 1) % len(f)]) for f in tf for i in range(len(f))]), 1), axis=0); tdeg = np.bincount(tedges.ravel(), minlength=b - a)[:, None]
    bones = {k: (b[0] * s, b[1] * s, b[2]) for k, b in bones.items() if b}
    H = {k: b[0] for k, b in bones.items()}
    names, Rs, ts, pre = [], [], [], {}
    tgt = {}          # bone -> (head target, rotation, stretch along the bone)
    X = np.array([1.0, 0, 0]); F = np.array([0, 0, -1.0]); U = np.array([0, 1.0, 0])
    # spine: pelvis rolled forward, then an even curve up to the base of the neck
    chain = ['pelvis', 'spine_01', 'spine_02', 'spine_03']
    ends = [H['spine_01'], H['spine_02'], H['spine_03'], H['neck_01']]
    seg = [e - H[c] for c, e in zip(chain, ends)]
    start = np.array([0, P['pelvis'][1] + 0.005, P['pelvis'][2] - 0.004]); goal = P['head'] - start
    lean = np.array([34., 50., 58., 62.])
    for _ in range(60):
        R = [rot(X, -a) for a in lean]; k = 1.0
        e = sum(r @ x for r, x in zip(R, seg)); k = np.linalg.norm(goal) / np.linalg.norm(e)
        lean += math.degrees(math.atan2(-goal[2], goal[1]) - math.atan2(-e[2], e[1]))
    print('Rücken', lean.round(), 'Streckung', round(k, 3))
    pos = start
    for c, r, x in zip(chain, R, seg): tgt[c] = (pos, r, k); pos = pos + r @ x * k
    tgt['neck_01'] = (pos, rot(X, -42), 1.0); tgt['head'] = (pos + rot(X, -42) @ (H['head'] - H['neck_01']), rot(X, -10), 1.0)
    chest_R, chest_p = R[3], tgt['spine_03'][0]
    place = lambda p: chest_p + chest_R @ (p - H['spine_03']) * k
    for S, sx in (('l', -1), ('r', 1)):
        K = 'L' if sx < 0 else 'R'
        def aim(b, a, c, rest_end, ref0, ref1):
            d0 = rest_end - H[b]; tgt[b] = (a, frame(c - a, ref1) @ frame(d0, ref0).T, np.linalg.norm(c - a) / np.linalg.norm(d0))
        hip, knee, ank = P['leg' + K], P['knee' + K], P['ankle' + K]
        kn = knee - (hip + ank) / 2
        aim('thigh_' + S, hip, knee, H['calf_' + S], F, kn); aim('calf_' + S, knee, ank, H['foot_' + S], F, kn)
        FR = POSE['ankle' + K][:3, :3]; tgt['foot_' + S] = (ank, FR, 1.0); tgt['ball_' + S] = (ank + FR @ (H['ball_' + S] - H['foot_' + S]), FR, 1.0)
        sh, el, gr = P['arm' + K], P['elbow' + K], P['hand' + K]
        aim('clavicle_' + S, place(H['clavicle_' + S]), sh, H['upperarm_' + S], F, chest_R @ F)
        # hand on the grip: knuckles along the bar, back of the hand up and forward
        bar = norm(np.array([-sx * 0.22, 0.03, -0.06]))                # towards the middle of the bike
        d = np.array([0, -0.02, -1.0]); d = norm(d - bar * d.dot(bar)); palm = np.cross(bar, d) * sx
        m0 = H['middle_01_' + S] - H['hand_' + S]; k0 = norm(H['index_01_' + S] - H['pinky_01_' + S]); d0 = norm(m0); k0 = norm(k0 - d0 * k0.dot(d0)); p0 = np.cross(k0, d0) * sx
        HR = np.stack([d, bar, palm], 1) @ np.stack([d0, k0, p0], 1).T
        if np.linalg.det(HR) < 0: raise SystemExit('Hand gespiegelt')
        mcp = gr - palm * 0.031 + d * 0.012; wr = mcp - HR @ m0
        n0 = np.cross(H['lowerarm_' + S] - H['upperarm_' + S], H['hand_' + S] - H['lowerarm_' + S]); n1 = np.cross(el - sh, wr - el)
        aim('upperarm_' + S, sh, el, H['lowerarm_' + S], n0, n1); aim('lowerarm_' + S, el, wr, H['hand_' + S], n0, n1)
        print(K, 'Unterarm-Streckung', round(tgt['lowerarm_' + S][2], 2), 'Oberarm', round(tgt['upperarm_' + S][2], 2), 'Schenkel', round(tgt['thigh_' + S][2], 2), round(tgt['calf_' + S][2], 2))
        tgt['hand_' + S] = (wr, HR, 1.0)
        # twist the forearm smoothly towards the hand
        f0, f1 = H['hand_' + S] - H['lowerarm_' + S], wr - el
        tgt['twist_' + S] = (el, frame(f1, bar) @ frame(f0, HR.T @ bar).T, tgt['lowerarm_' + S][2]); H['twist_' + S] = H['lowerarm_' + S]
        t = np.clip(((v - H['lowerarm_' + S]) @ norm(f0)) / np.linalg.norm(f0), 0, 1); wl = w['lowerarm_' + S]
        w['twist_' + S] = wl * t; w['lowerarm_' + S] = wl * (1 - t)
        for fi, fan in (('index', 0), ('middle', 0), ('ring', 0), ('pinky', 0)):
            hp = wr + HR @ (H[f'{fi}_01_{S}'] - H['hand_' + S])
            for j, ang in enumerate((58, 138, 196)):
                b = f'{fi}_0{j+1}_{S}'; e = bones[b][1] - bones[b][0]
                want = d * math.cos(math.radians(ang)) + palm * math.sin(math.radians(ang))
                side0 = HR.T @ bar
                RR = frame(want, bar) @ frame(e, side0).T; tgt[b] = (hp, RR, 1.0); hp = hp + RR @ e
        hp = wr + HR @ (H['thumb_01_' + S] - H['hand_' + S])
        for j, (a, b_, c) in enumerate(((0.45, 0.6, 0.75), (0.85, 0.1, 0.62), (0.72, -0.5, 0.35))):
            b = f'thumb_0{j+1}_{S}'; e = bones[b][1] - bones[b][0]; want = norm(d * a + bar * b_ + palm * c)
            RR = frame(want, palm) @ frame(e, HR.T @ palm).T; tgt[b] = (hp, RR, 1.0); hp = hp + RR @ e
    names = [n for n in w if n in tgt]
    W = np.stack([w[n] for n in names], 1); W /= np.maximum(W.sum(1, keepdims=True), 1e-9)
    # stretch first (without rotation), then rotate
    parent = {k: b[2] for k, b in bones.items()}
    a = {n: norm((bones[n] if n in bones else bones['lowerarm_' + n[-1]])[1] - H[n]) for n in names}
    st = np.zeros_like(v)
    for i, n in enumerate(names):
        kk = tgt[n][2]; r = v - H[n]; st += W[:, i:i + 1] * (r + (kk - 1) * (r @ a[n])[:, None] * a[n])      # relative to the own joint
    # rigid part per bone acts on the stretched offset; expressed with a common origin for the blending
    out = np.zeros_like(v)
    Rs = [tgt[n][1] for n in names]
    ref = v
    # joint positions of the stretched rest pose
    HS = {}
    def hs(n):
        if n in HS: return HS[n]
        p = 'lowerarm_' + n[-1] if n.startswith('twist') else n
        q = parent.get(p); q = q if q in tgt else None
        if n.startswith('twist'): HS[n] = hs(p); return HS[n]
        HS[n] = H[n] if q is None else hs(q) + (H[n] - H[q]) + (tgt[q][2] - 1) * ((H[n] - H[q]) @ a[q]) * a[q]
        return HS[n]
    st = sum(W[:, i:i + 1] * (hs(n) + (v - H[n]) + (tgt[n][2] - 1) * ((v - H[n]) @ a[n])[:, None] * a[n]) for i, n in enumerate(names))
    ts = np.stack([tgt[n][0] - tgt[n][1] @ hs(n) for n in names])
    posed = dqs(st, W, Rs, ts)
    t = posed[a0_:b0_]; seat = np.exp(-(t[:, 0] / 0.13) ** 2 - ((t[:, 1] - 0.93) / 0.13) ** 2 - ((t[:, 2] - 0.36) / 0.14) ** 2)
    for _ in range(40):
        E = tedges; avg = np.zeros_like(t); np.add.at(avg, E[:, 0], t[E[:, 1]]); np.add.at(avg, E[:, 1], t[E[:, 0]]); avg /= tdeg; t = t + np.clip(seat * 1.6, 0, 1)[:, None] * 0.6 * (avg - t)
    posed[a0_:b0_] = t + normals(t, tf) * (seat * 0.012)[:, None]
    game = {'pelvis': 'pelvis', 'head': 'head', 'neck_01': 'chest', 'spine_01': 'chest', 'spine_02': 'chest', 'spine_03': 'chest'}
    G = ['pelvis', 'chest', 'head'] + [a_ + b_ for b_ in 'LR' for a_ in ('leg', 'knee', 'ankle', 'arm', 'elbow')]
    GW = np.zeros((len(v), len(G)))
    for i, n in enumerate(names):
        K = {'l': 'L', 'r': 'R'}.get(n[-1], '') if n[-2] == '_' else ''
        b = n[:-2] if K else n
        g = {'thigh': 'leg', 'calf': 'knee', 'foot': 'ankle', 'ball': 'ankle', 'upperarm': 'arm', 'clavicle': 'chest'}.get(b, game.get(b, 'elbow'))
        if g in ('leg', 'knee', 'ankle', 'arm', 'elbow'): GW[:, G.index(g + K)] += W[:, i]
        elif b == 'spine_01': GW[:, 0] += 0.6 * W[:, i]; GW[:, 1] += 0.4 * W[:, i]
        elif b == 'spine_02': GW[:, 0] += 0.2 * W[:, i]; GW[:, 1] += 0.8 * W[:, i]
        elif b == 'clavicle': GW[:, 1] += 0.75 * W[:, i]; GW[:, G.index('arm' + K)] += 0.25 * W[:, i]
        else: GW[:, G.index(g)] += W[:, i]
    return dict(rest=v, posed=posed, faces=faces, groups=groups, H=H, GW=GW, G=G, W=dict(zip(names, W.T)), tgt=tgt)

def part(B, idx_mask, keep=lambda f: True):
    ids = np.flatnonzero(idx_mask); m = -np.ones(len(idx_mask), int); m[ids] = np.arange(len(ids))
    fs = [[m[i] for i in f] for f in B['faces'] if all(idx_mask[i] for i in f)]
    used = np.zeros(len(ids), bool); [used.__setitem__(i, True) for f in fs for i in f]
    k = np.flatnonzero(used); mm = -np.ones(len(ids), int); mm[k] = np.arange(len(k))
    return ids[k], [[mm[i] for i in f] for f in fs]

def smooth(v, faces, n, lam=0.5, fix=None):
    E = np.array([(f[i], f[(i + 1) % len(f)]) for f in faces for i in range(len(f))]); E = np.unique(np.sort(E, 1), axis=0)
    deg = np.bincount(E.ravel(), minlength=len(v))[:, None]
    lamv = np.full((len(v), 1), lam) if fix is None else lam * (1 - fix[:, None])
    for _ in range(n):
        for l in (lamv, -lamv * 1.04):
            a = np.zeros_like(v); np.add.at(a, E[:, 0], v[E[:, 1]]); np.add.at(a, E[:, 1], v[E[:, 0]]); v = v + l * (a / deg - v)
    return v
def normals(v, faces):
    n = np.zeros_like(v)
    for f in faces:
        c = np.cross(v[f[1]] - v[f[0]], v[f[2]] - v[f[0]]) if len(f) == 3 else np.cross(v[f[2]] - v[f[0]], v[f[3]] - v[f[1]])
        for i in f: n[i] += c
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)


# ---------- outfit (only the right half; mirrored at the end) ----------
L = {}          # part id -> name
def outfit(B):
    G, n = B['G'], len(B['rest']); parts = []; leather = mat('leder', 0xb02020, 0.45)
    def add(ob, pid, gw, rest=None):
        v = verts_of(ob); attr(ob, 'rest', v if rest is None else rest); attr(ob, 'pid', np.full((len(ob.data.polygons), 3), pid / 16), 'FACE')
        for g, k in zip(G, np.arange(len(G))):
            w = gw[:, k] if isinstance(gw, np.ndarray) else np.full(len(v), gw.get(g, 0.0))
            if w.max() > 1e-3:
                vg = ob.vertex_groups.new(name=g)
                for i in np.flatnonzero(w > 1e-3): vg.add([int(i)], float(w[i]), 'REPLACE')
        parts.append(ob); return ob
    H = B['H']; ank, kn = P['ankleR'], P['kneeR']; FR = POSE['ankleR'][:3, :3]; loc = lambda p: ank + np.asarray(p, float) @ FR.T
    # suit
    sel = np.zeros(n, bool); sel[15328:18002] = True; r = B['rest']; sel &= (r[:, 0] > -3e-3) & ~(r[:, 1] < H['foot_r'][1] + 0.075)
    ids, fs = part(B, sel); pv, rv = B['posed'][ids].copy(), B['rest'][ids]; mid = np.abs(rv[:, 0]) < 3e-3; pv[mid, 0] = 0
    pv = np.where(mid[:, None], pv, np.maximum(pv, [2e-3, -9, -9]))
    add(mesh_obj('suit', pv, fs, [leather]), 0, B['GW'][ids], rv)
    from mathutils.bvhtree import BVHTree
    bvh = BVHTree.FromPolygons(pv.tolist(), fs)
    def surf(o, d):
        h = bvh.ray_cast(list(map(float, o)), list(map(float, norm(np.asarray(d, float))))); return np.array(h[0]) if h[0] else None
    # hump: a long low teardrop on the back, close behind the helmet
    up = norm(np.array([0, 0.85, 0.52])); st = []
    base = [surf(np.array([0.004, y, z]) + up * 0.4, -up) for y, z in [(1.34, -0.2), (1.32, -0.15), (1.3, -0.1), (1.27, -0.05), (1.24, 0.0), (1.2, 0.05), (1.16, 0.1), (1.13, 0.135)]]
    for p_, w_, h_ in zip(base, (0.03, 0.062, 0.08, 0.086, 0.082, 0.07, 0.05, 0.02), (0.004, 0.034, 0.052, 0.056, 0.05, 0.036, 0.016, 0.0)):
        st.append(dict(c=p_ * [0, 1, 1] - up * 0.02, w=w_, t=0.02 + h_, b=0.01, n=2.5))
    ob = solid('hump', loft(resample(st, 3), 28, up=up), leather)
    bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=(1, 0, 0), clear_inner=True); bm.to_mesh(ob.data); bm.free()
    add(ob, 1, {'chest': 1.0})
    # collar
    nk = B['tgt']['neck_01']; c = nk[0]; dn = nk[1] @ np.array([0, 1.0, 0]); a0 = c + dn * 0.012
    ob = solid('collar', lathe([(0.08, -0.03), (0.076, 0.012), (0.07, 0.04), (0.065, 0.042), (0.06, 0.0)], a0, dn, 28), leather)
    bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=(1, 0, 0), clear_inner=True); bm.to_mesh(ob.data); bm.free()
    add(ob, 2, {'chest': 1.0})
    def outside(vf, a_, d_, gap):
        v, f = vf; v = v.copy(); d_ = norm(d_)
        for i in range(len(v)):
            c = a_ + d_ * ((v[i] - a_) @ d_); q = v[i] - c; l = np.linalg.norm(q)
            if l < 1e-4: continue
            h = surf(c, q / l)
            if h is not None and np.linalg.norm(h - c) < 0.11: v[i] = c + q / l * max(l, np.linalg.norm(h - c) + gap)
        return v, f
    # knee slider, shin guard, elbow slider, shoulder cup: hard shells lying on the leather
    def cup(name, o, d, up_, rx, ry, h, pid, g, lift=0.0, nseg=14):
        d = norm(np.asarray(d, float)); hit = surf(np.asarray(o, float) + d * 0.3, -d)
        x, y, z = frame_of(d, up_); R = np.stack([x, y, z], 1); v, f = [], []; rings = 5
        for i in range(rings + 1):
            t = i / rings
            for k in range(nseg):
                q = 2 * np.pi * k / nseg; co, si = math.cos(q), math.sin(q); sq = (abs(co) ** 3 + abs(si) ** 3) ** (-1 / 3)
                e = np.array([co * rx * sq * t, si * ry * sq * t, 0.0]); p_ = hit + R @ e; s_ = surf(p_ + d * 0.15, -d); s_ = s_ if s_ is not None and (hit - s_) @ d < 0.05 else p_ - d * 0.02
                v.append(s_ + d * (h * (1 - t ** 4) + lift - (0.006 if i == rings else 0)))
        f = [(i * nseg + k, i * nseg + (k + 1) % nseg, (i + 1) * nseg + (k + 1) % nseg, (i + 1) * nseg + k) for i in range(rings) for k in range(nseg)]
        return add(solid(name, (np.array(v), f), leather), pid, {g: 1.0})
    hip = P['legR']; el = P['elbowR']; sh = P['armR']; gr = P['handR']
    out = norm(kn - (hip + ank) / 2)
    cup('kneeguard', kn, out, norm(hip - kn), 0.045, 0.06, 0.012, 3, 'kneeR', 0.002)
    kd = norm(np.array([0.9, -0.05, -0.35])); cup('kneeslider', kn + norm(ank - kn) * 0.02, kd, norm(hip - kn), 0.034, 0.05, 0.026, 4, 'kneeR', 0.004)
    shin = norm(ank - kn); so = norm(out - shin * (out @ shin)); 
    ed = norm(el - (sh + gr) / 2); cup('elbowslider', el + norm(gr - el) * 0.03, ed, norm(gr - el), 0.027, 0.045, 0.016, 5, 'elbowR', 0.003)
    sd = norm(np.array([0.75, 0.55, -0.05])); cup('shoulder', sh, sd, norm(el - sh), 0.05, 0.062, 0.012, 6, 'armR', 0.002)
    # gloves: the real hand, a little thicker, plus a gauntlet over the sleeve
    hw = sum(w for k, w in B['W'].items() if k[-1] == 'r' and (k[:-5] in ('index', 'middle', 'ring', 'pinky', 'thumb') or k.startswith('hand')))
    sel = np.zeros(n, bool); sel[:13380] = hw[:13380] > 0.02; ids, fs = part(B, sel); hv = smooth(B['posed'][ids], fs, 3); hv = hv + normals(hv, fs) * 0.0025
    HR, wr = B['tgt']['hand_r'][1], B['tgt']['hand_r'][0]; hrest = (hv - wr) @ HR + 0
    ob = mesh_obj('hand', hv, fs, [leather]); attr(ob, 'rest', hrest); modify(ob, 'DECIMATE', ratio=0.3)
    a = np.empty(len(ob.data.vertices) * 3, 'f4'); ob.data.attributes['rest'].data.foreach_get('vector', a); add(ob, 7, {'elbowR': 1.0}, a.reshape(-1, 3))
    # knuckle guard
    palm = HR @ norm(np.cross(H['index_01_r'] - H['pinky_01_r'], H['middle_01_r'] - H['hand_r'])); kc = wr + HR @ (sum(H[f'{f}_01_r'] for f in ('index', 'middle', 'ring', 'pinky')) / 4 - H['hand_r'])
    bar = norm(HR @ (H['index_01_r'] - H['pinky_01_r'])); back = -palm; dh = norm(kc - wr); 
    ob = solid('knuckle', loft(resample([dict(c=kc + bar * x + back * z, w=w_, t=h_, b=0.006, n=3) for x, z, w_, h_ in ((-0.042, 0.012, 0.012, 0.004), (-0.03, 0.016, 0.018, 0.008), (0, 0.019, 0.02, 0.01), (0.03, 0.016, 0.018, 0.008), (0.044, 0.012, 0.012, 0.004))], 2), 12, up=back), leather); add(ob, 8, {'elbowR': 1.0})
    fa = norm(el - wr); st = [dict(c=wr + fa * t, w=w_, t=h_, n=2.3) for t, w_, h_ in ((-0.012, 0.036, 0.027), (0.0, 0.037, 0.028), (0.02, 0.0375, 0.031), (0.05, 0.043, 0.038), (0.085, 0.051, 0.046), (0.088, 0.047, 0.042), (0.07, 0.042, 0.037))]
    add(solid('gauntlet', outside(loft(st[:5], 22, cap=False, up=np.cross(bar, fa)), wr, fa, 0.005), leather), 9, {'elbowR': 1.0})
    # boots
    foot = [(0.078, 0.014, -0.02, -0.055), (0.07, 0.031, 0.008, -0.068), (0.045, 0.038, 0.045, -0.074), (0.01, 0.0395, 0.062, -0.074), (-0.03, 0.041, 0.05, -0.07), (-0.07, 0.044, 0.018, -0.069), (-0.115, 0.049, -0.008, -0.072), (-0.155, 0.047, -0.024, -0.073), (-0.185, 0.037, -0.036, -0.07), (-0.202, 0.016, -0.048, -0.063)]
    st = [dict(c=loc((0.004 * (z < -0.05), (t + b) / 2, z)), w=w_, t=(t - b) / 2, n=2.6, up=FR[:, 1]) for z, w_, t, b in foot]
    add(solid('foot', loft(resample(st, 2), 18), leather), 10, {'ankleR': 1.0}, None)
    sole = [(0.082, 0.02), (0.07, 0.037), (0.04, 0.0425), (0.0, 0.041), (-0.05, 0.0435), (-0.1, 0.052), (-0.15, 0.0505), (-0.19, 0.038), (-0.21, 0.016)]
    st = [dict(c=loc((0.004 * (z < -0.05), -0.076 + (0.006 if z < -0.19 else 0), z)), w=w_, t=0.009, b=0.009 if z < -0.02 else 0.016, n=5, up=FR[:, 1]) for z, w_ in sole]
    add(solid('sole', loft(resample(st, 2), 16), leather), 11, {'ankleR': 1.0})
    sl = np.linalg.norm(kn - ank); up_s = norm(kn - ank); fw = norm(np.cross(np.array([1.0, 0, 0]), up_s)); fw = fw if fw @ FR[:, 2] < 0 else -fw
    st = [dict(c=ank + up_s * t + fw * f_, w=w_, t=d_ * 1.02, b=d_ * 1.02, n=2.2) for t, w_, d_, f_ in ((-0.03, 0.036, 0.042, 0.0), (0.0, 0.041, 0.05, -0.002), (0.05, 0.0455, 0.055, -0.004), (0.1, 0.054, 0.061, -0.006), (0.16, 0.062, 0.068, -0.01), (0.2, 0.066, 0.072, -0.012), (0.203, 0.062, 0.068, -0.012), (0.17, 0.056, 0.062, -0.01))]
    add(solid('shaft', outside(loft(resample(st[:6], 2), 22, cap=False, up=-fw), ank, up_s, 0.009), leather), 12, {'kneeR': 1.0})
    st = [dict(c=ank + up_s * t + fw * f_, w=w_, t=h_, b=0.03, n=2.8) for t, w_, f_, h_ in ((0.045, 0.016, 0.044, 0.006), (0.055, 0.026, 0.047, 0.01), (0.1, 0.034, 0.05, 0.012), (0.15, 0.037, 0.053, 0.013), (0.195, 0.032, 0.056, 0.012), (0.212, 0.018, 0.054, 0.006))]
    add(solid('shinplate', outside(loft(resample(st, 2), 14, up=fw), ank, up_s, 0.007), leather), 13, {'kneeR': 1.0})
    ox = FR @ np.array([1.0, 0, 0]); add(solid('ankledisc', lathe([(0.0, 0.014), (0.016, 0.013), (0.022, 0.009), (0.024, 0.0)], loc((0.04, 0.012, 0.012)), ox, 18), leather), 14, {'ankleR': 1.0})
    add(solid('toeslider', loft(resample([dict(c=loc((0.047 - abs(z + 0.14) * 0.12, -0.045, z)), w=w_, t=0.012, n=3, up=FR[:, 1]) for z, w_ in ((-0.105, 0.004), (-0.12, 0.01), (-0.145, 0.012), (-0.17, 0.01), (-0.185, 0.004))], 2), 12), leather), 15, {'ankleR': 1.0})
    return parts

# ---------- helmet (local to the head joint) ----------
HC = np.array([0, 0.09, -0.06])
def shell(d):
    """Surface point of the helmet in direction d (unit vectors)."""
    d = np.asarray(d, float); e = 2.25; ax = np.array([0.124, 0.13, 0.146]); k = (np.abs(d / ax) ** e).sum(-1) ** (-1 / e); p = d * k[..., None]
    x, y, z = p[..., 0], p[..., 1], p[..., 2]; sm = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
    chin = sm(0.0, -0.07, y) * sm(0.02, -0.1, z)
    z = z - 0.03 * chin; x = x * (1 - 0.2 * chin * sm(-0.06, -0.15, z))
    brow = np.exp(-((y - 0.058) / 0.018) ** 2) * sm(0.02, -0.09, z); z = z - 0.007 * brow
    tail = sm(0.03, 0.12, z) * np.exp(-((y - 0.045) / 0.05) ** 2); z = z + 0.022 * tail
    crease = np.exp(-((y + 0.002 - z * 0.25) / 0.012) ** 2) * sm(-0.02, 0.04, z) * (1 - sm(0.09, 0.14, z)); x = x * (1 + 0.035 * crease)
    y = np.where(y < -0.112, -0.112 - (y + 0.112) * 0.25, y)
    return np.stack([x, y, z], -1)
def port(u, v):
    """Eye port: u -1..1 around the front, v 0..1 bottom to top -> direction."""
    az = u * 1.16; r = np.abs(u); lo = -0.034 + 0.03 * r ** 6; hi = 0.05 - 0.022 * r ** 5
    y = lo + (hi - lo) * v; el = y / 0.135; return np.stack([np.sin(az) * np.cos(el), np.sin(el), -np.cos(az) * np.cos(el)], -1)
def helmet():
    m = mat('helm', 0xf0f0f0, 0.25, coat=1); dark = mat('helmdunkel', 0x15161a, 0.6); obs = []
    def add(ob, pid): attr(ob, 'rest', verts_of(ob) - HC); attr(ob, 'pid', np.full((len(ob.data.polygons), 3), pid / 16), 'FACE'); obs.append(ob); return ob
    nu, nv = 22, 30; v, f = [], []
    for j in range(nv + 1):
        el = -np.pi / 2 + np.pi * j / nv
        for i in range(nu + 1): az = np.pi * i / nu; v.append((math.sin(az) * math.cos(el), math.sin(el), -math.cos(az) * math.cos(el)))
    for j in range(nv):
        for i in range(nu): a = j * (nu + 1) + i; f.append((a, a + 1, a + nu + 2, a + nu + 1))
    p = shell(np.array(v)); add(solid('shell', (p + HC, f), m), 0)
    # rubber around the eye port, spoiler, vents, neck roll, visor pivots
    ts = [(0.0, 0.0), (0.4, 0.0), (0.75, 0.0), (0.93, 0.02), (1.0, 0.2), (1.02, 0.5), (1.0, 0.8), (0.93, 0.98), (0.75, 1.0), (0.4, 1.0), (0.0, 1.0)]
    rim = np.array([shell(port(np.array(a), np.array(b))) * 1.012 for a, b in ts]) + HC; add(solid('rim', sweep(rim, 0.0045, 6, 3), m), 1)
    st = [dict(c=np.array([x, y, z]) + HC, w=w_, t=0.005, b=0.012, n=3, d=(1, 0, 0.0)) for x, y, z, w_ in ((0.0, 0.098, 0.105, 0.04), (0.03, 0.096, 0.102, 0.038), (0.055, 0.086, 0.094, 0.032), (0.075, 0.07, 0.085, 0.02), (0.082, 0.058, 0.08, 0.008))]
    add(solid('spoiler', loft(resample(st, 2), 14), m), 2)
    for y, z, x, sx in ((0.119, -0.052, 0.034, 0.013),): add(solid('scoop', loft(resample([dict(c=np.array([x, y + dy, z + dz]) + HC, w=w_, t=h_, b=0.01, n=3) for dz, dy, w_, h_ in ((-0.03, -0.011, 0.008, 0.002), (-0.022, -0.006, sx, 0.007), (0.0, 0.0, sx, 0.009), (0.03, 0.002, sx * 0.8, 0.005), (0.05, 0.0, 0.004, 0.0))], 2), 12), m), 3)
    pc = shell(norm(np.array([0.985, 0.03, -0.16]))); add(solid('pivot', lathe([(0, 0.008), (0.017, 0.007), (0.021, 0.003), (0.022, -0.006)], pc + HC, (1, 0.05, -0.12), 18), m), 4)
    vz = shell(norm(np.array([0.0, -0.075, -0.13]))); add(solid('chinvent', loft(resample([dict(c=np.array([x, -0.078, vz[2] - 0.001 + x * x * 5]) + HC, w=w_, t=h_, n=4, d=(1, 0, 0)) for x, w_, h_ in ((0.0, 0.007, 0.009), (0.022, 0.007, 0.009), (0.036, 0.005, 0.006))], 2), 10), m), 5)
    a = np.linspace(0, np.pi, 19); add(solid('neckroll', sweep(np.stack([0.082 * np.sin(a), -0.108 + 0 * a, -0.106 * np.cos(a) - 0.006], 1) + HC, 0.013, 10, 1, cap=False), m), 6)
    # visor
    U, V = np.meshgrid(np.linspace(0, 1, 13), np.linspace(-0.06, 1.06, 9)); q = shell(port(U * 1.03, V)); edge = np.maximum(np.abs(V - 0.5) * 2 / 1.12, U) > 0.985
    q = q * (1 + np.where(edge, 0.008, 0.024))[..., None]; g = np.arange(q[..., 0].size).reshape(U.shape); f = [(g[i, j], g[i + 1, j], g[i + 1, j + 1], g[i, j + 1]) for i in range(8) for j in range(12)]
    vis = mesh_obj('visor', q.reshape(-1, 3) + HC, f, [mat('visier', 0x101216, 0.05, 0.8, 1)])
    return obs, vis


# ---------- textures: R = suit colour, G = contrast colour, B = shade (both 0 = black leather) ----------
ss = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
def limb_uv(p, a, b, ref):
    d = b - a; L = np.linalg.norm(d); d = d / L; q = p - a; t = q @ d / L; r = norm(ref - d * ref.dot(d)); o = np.cross(d, r); return t, np.arctan2(q @ o, q @ r)
def paint(ob, B, size):
    H = B['H']; rest = bake(ob, size, attr_name='rest'); pid = np.rint(bake(ob, size, attr_name='pid', margin=8)[..., 0] * 16).astype(int); ao = bake(ob, size, 'AO', samples=48, dist=0.1)[..., 0]
    p = rest[..., :3].astype(float); x, y, z = p[..., 0], p[..., 1], p[..., 2]; lab = np.zeros((size, size)); h = np.zeros((size, size)); MAIN, CON = 1, 2
    F = np.array([0, 0, -1.0]); suit = pid == 0
    # which limb of the suit: planes through the shoulder and the groin
    sh, el, wr = H['upperarm_r'], H['lowerarm_r'], H['hand_r']; hip, kn, an = H['thigh_r'], H['calf_r'], H['foot_r']
    arm = (x - sh[0] * 0.86) * 0.93 + (y - sh[1]) * 0.1 > 0; arm &= y - 0.42 > (0.24 - x) * 1.2 - 0.0; arm &= suit; leg = suit & ~arm & (y < hip[1] - 0.055 + (x - 0.02) * 0.75); torso = suit & ~arm & ~leg
    # torso
    lab[torso] = MAIN; back = z > -0.02
    yb = y - 0.36 * np.abs(x) - np.where(back, 0.555, 0.5); lab[torso & (yb > 0) & (yb < 0.055)] = CON; lab[torso & (yb > 0.075) & (yb < 0.086)] = CON; lab[torso & (y > 0.72)] = 0
    lab[torso & (np.abs(x - 0.155 - 0.06 * ss(0.2, 0.5, y)) < 0.02) & (y < 0.5)] = CON      # stripe down the flank
    lab[torso & back & (y < 0.27) & (y > 0.19 - x * 0.2)] = 0                                  # kidney stretch panel
    lab[torso & back & (x < 0.02) & (y < 0.2)] = 0
    lab[torso & ~back & (y < 0.16) & (x < 0.07)] = 0
    acc = torso & (lab == 0); h[acc] += 0.5 * np.sin(y[acc] * 2 * np.pi / 0.011)
    zipm = torso & ~back & (x < 0.007); lab[zipm] = 0; h[zipm] += 0.8 * np.sign(np.sin(y[zipm] * 2 * np.pi / 0.006))
    # arms
    t, a = limb_uv(p, sh, el, F); t2, a2 = limb_uv(p, el, wr, F); fore = arm & (t > 1.0); up_ = arm & ~fore
    lab[arm] = MAIN; out_ = np.array([0.7, 0.7, 0.05]); _, ao1 = limb_uv(p, sh, el, out_); _, ao2 = limb_uv(p, el, wr, out_)
    lab[up_ & (np.abs(ao1) < 0.42)] = CON; lab[up_ & (np.abs(ao1) > 2.2) & (t > 0.1)] = 0; lab[fore & (np.abs(ao2) < 0.35) & (t2 > 0.3)] = CON; lab[fore & (np.abs(ao2) > 2.3)] = 0
    m = arm & (np.abs(t - 1.0) < 0.17) & (np.abs(ao1) > 1.0); lab[m] = 0; m = arm & (lab == 0); h[m] += 0.45 * np.sin(t[m] * 2 * np.pi * 26)
    # legs
    t, _ = limb_uv(p, hip, kn, F); t2, _ = limb_uv(p, kn, an, F); calf = leg & (t > 1.0); th = leg & ~calf; R_ = np.array([1.0, 0, 0]); _, a = limb_uv(p, hip, kn, R_); _, a2 = limb_uv(p, kn, an, R_)
    lab[leg] = MAIN; chev = np.abs((t - 0.52) - np.abs(a) * 0.12); lab[th & (chev < 0.045) & (np.abs(a) < 1.5)] = CON; lab[th & (chev > 0.075) & (chev < 0.1) & (np.abs(a) < 1.5)] = CON
    lab[th & (np.abs(a) > 2.15)] = 0; lab[calf & (np.abs(a2) > 2.1)] = 0; lab[calf & (np.abs(a2) < 0.3) & (t2 > 0.12)] = CON
    fr = np.arctan2(x - 0.16, -(z + 0.03)); m = leg & (np.abs(t - 1.0) < 0.13) & (np.abs(fr) > 1.5); lab[m] = 0
    m = leg & (t > 0.72) & (t < 0.88) & (np.abs(fr) < 1.2); lab[m] = 0; m = leg & (lab == 0) & (np.abs(t - 0.93) < 0.25); h[m] += 0.5 * np.sin(t[m] * 2 * np.pi * 34)
    # the other parts
    for k, l in {1: MAIN, 2: 0, 3: MAIN, 4: 0, 5: 0, 6: CON, 7: 0, 8: 0, 9: MAIN, 10: 0, 11: 0, 12: 0, 13: CON, 14: 0, 15: 0}.items(): lab[pid == k] = l
    m = pid == 1; lab[m & (x < 0.024)] = CON; m = pid == 9; q = (p - B['tgt']['hand_r'][0]) @ norm(P['elbowR'] - B['tgt']['hand_r'][0]); lab[m & (q > 0.062)] = 0; lab[m & (q < 0.018)] = 0
    q = (p - P['ankleR']) @ norm(P['kneeR'] - P['ankleR']); m = pid == 12; lab[m & (q > 0.115) & (q < 0.15)] = CON; h[m & (np.abs((q + 0.0) % 0.05 - 0.025) < 0.002)] -= 1
    fl = (p - P['ankleR']) @ POSE['ankleR'][:3, :3]; m = pid == 10; lab[m & (np.abs(fl[..., 2] + 0.075 - fl[..., 1] * 0.4) < 0.013)] = CON; h[m & (np.abs(fl[..., 2] + 0.02) < 0.05)] += 0.35 * np.sin(fl[..., 2][m & (np.abs(fl[..., 2] + 0.02) < 0.05)] * 2 * np.pi / 0.011)
    m = pid == 11; h[m] += 0.6 * np.sign(np.sin(fl[..., 2][m] * 2 * np.pi / 0.018))
    m = pid == 7; q = p @ norm(H['middle_01_r'] - H['hand_r']); h[m] += 0.0
    # perforation on the big leather panels, seams with stitching along every colour edge
    px = np.arange(size); gx, gy = np.meshgrid(px, px); hole = (np.hypot((gx % 6) - 2.5, ((gy + (gx // 6 % 2) * 3) % 6) - 2.5) < 1.1); per = hole & (lab == MAIN) & (torso & ~back & (y > 0.24) & (y < 0.5) | up_ | th & (t > 0.12) & (t < 0.4))
    L_ = lab + 10 * pid; edge = np.zeros_like(lab, bool)
    for ax in (0, 1): edge |= (np.roll(L_, 1, ax) != L_) & (np.roll(pid, 1, ax) == pid)
    seam = np.clip(blur(edge.astype(float), 2) * 2.6, 0, 1); ridge = np.clip(blur(edge.astype(float), 10) * 5, 0, 1); stitch = np.clip(blur((ridge > 0.42) & (ridge < 0.62) & ((gx + gy) % 6 < 4), 1), 0, 1)
    h += ridge * 0.9 - seam * 2.2 + stitch * 0.7 * suit
    # folds: compressed leather at the joints and the waist, a fine grain everywhere
    w1 = noise(p * [1, 3.2, 1], 16, 1) + 0.5 * noise(p * [1, 2.6, 1], 34, 2); w1 = 1 - np.abs(w1 / 1.5 * 2 - 1); near = lambda c, r: np.exp(-(((p - c) ** 2).sum(-1)) / r ** 2)
    where = np.clip(near(el, 0.1) + near(kn + [0, 0, 0.03], 0.13) + near(hip + [0, 0, -0.06], 0.13) * 1.1 + near(sh + [-0.03, -0.09, 0], 0.09) * 0.7 + near(np.array([0.1, 0.24, -0.05]), 0.12), 0, 1) * suit
    h += w1 ** 3 * where * 5.0 + noise(p, 420, 3) * 0.35 * (pid != 3) + (noise(p, 22, 5) - 0.5) * 2.2 * suit; h[per] -= 1.0
    main = blur((lab == MAIN).astype(float), 1); con = blur((lab == CON).astype(float), 1)
    shade = (0.45 + 0.55 * np.clip(ao, 0, 1)) * (1 - 0.4 * seam) * (1 - 0.35 * per) * (0.93 + 0.14 * (noise(p, 9, 7))) * (1 - 0.18 * w1 ** 3 * where)
    return np.stack([main, con, np.clip(shade, 0, 1)], -1), normal_map(blur(h, 1), 0.42), h
def paint_helmet(ob, size):
    p = bake(ob, size, attr_name='rest')[..., :3].astype(float); pid = np.rint(bake(ob, size, attr_name='pid')[..., 0] * 16).astype(int); ao = bake(ob, size, 'AO', samples=48, dist=0.05)[..., 0]
    x, y, z = p[..., 0], p[..., 1], p[..., 2]; main = np.zeros((size, size)); con = np.zeros((size, size)); s0 = pid == 0; main[s0 | (pid == 2) | (pid == 3)] = 1
    az = np.arctan2(x, -z); u = az / 1.16; ins = s0 & (np.abs(u) < 1.0) & (y > -0.03) & (y < 0.055); main[ins] = 0
    # sweeping flash from the chin along the side to the tail, a crown stripe
    f = y + 0.03 - (z + 0.02) * 0.42; m = s0 & ~ins & (np.abs(f) < 0.02 * ss(-0.13, 0.02, z) + 0.004) & (z > -0.11); con[m] = 1; m = s0 & (np.abs(f - 0.034) < 0.005) & (z > 0.0); con[m] = 1
    con[s0 & (x < 0.03) & (y > 0.066)] = 1; con[s0 & (x < 0.036) & (x > 0.03) & (y > 0.066)] = 0; con[pid == 2] = 1; con[s0 & (y < -0.085)] = 0; main[s0 & (y < -0.1)] = 0
    main = np.where(con > 0, 0, main); sh = 0.5 + 0.5 * np.clip(ao, 0, 1)
    e = (np.roll(main, 1, 0) != main) | (np.roll(main, 1, 1) != main); h = -np.clip(blur((e & s0).astype(float), 1), 0, 1) * 0.25
    return np.stack([blur(main, 1), blur(con, 1), sh], -1), normal_map(h, 0.5)

def mirrored(obs, name):
    o = join(obs, name); d = dup(o, True)
    swap = {g: g.name[:-1] + {'R': 'L', 'L': 'R'}[g.name[-1]] for g in d.vertex_groups if g.name[-1] in 'RL'}
    for g in swap: g.name = '_' + g.name
    for g, n_ in swap.items(): g.name = n_
    o = join([o, d], name); bm = bmesh.new(); bm.from_mesh(o.data); mid = [v for v in bm.verts if abs(v.co.x) < 1e-5]; bmesh.ops.remove_doubles(bm, verts=mid, dist=1e-4)
    if name == 'rider':      # close the gaps along the middle seam
        uv = bm.loops.layers.uv.active; ed = [e for e in bm.edges if e.is_boundary and all(abs(v.co.x) < 0.08 and v.co.z < 1.05 for v in e.verts)]
        known = {v: next((l[uv].uv.copy() for l in v.link_loops), None) for e in ed for v in e.verts}
        new = bmesh.ops.holes_fill(bm, edges=ed, sides=0)['faces']; new = bmesh.ops.triangulate(bm, faces=new)['faces']; print('Naht geschlossen:', len(ed), 'Kanten,', len(new), 'Flächen')
        for f in new:
            f.smooth = True; ref = next(known[l.vert] for l in f.loops)
            for l in f.loops: l[uv].uv = ref
        bmesh.ops.recalc_face_normals(bm, faces=new)
    bm.to_mesh(o.data); bm.free(); return o
def tint(mask, main, con, dark=(0.012, 0.012, 0.015)):
    m, c = mask[..., :1], mask[..., 1:2]; lin = (m * np.array(main) + c * np.array(con) + np.clip(1 - m - c, 0, 1) * np.array(dark)) * mask[..., 2:3]; return np.clip(lin, 0, 1) ** (1 / 2.2)

if __name__ == '__main__':
    reset(); B = build_body(); suit = outfit(B); hel, vis = helmet(); SZ = 512 if PREVIEW else 1024
    s = join(suit, 'rider'); unwrap(s, 60, 0.004); h = join(hel, 'helmet'); unwrap(h, 60, 0.006)
    mask, nrm, _ = paint(s, B, SZ); hm, hn = paint_helmet(h, SZ // 2)
    # race number on the back: a patch that follows the leather
    from mathutils.bvhtree import BVHTree
    sv = verts_of(s); bv = BVHTree.FromPolygons(sv.tolist(), [list(q.vertices) for q in s.data.polygons]); up = norm(np.array([0, 0.85, 0.52])); g = []
    for t in np.linspace(0, 1, 6):
        o = np.array([0, 1.128 - 0.1 * t, 0.142 + 0.085 * t])
        for x in np.linspace(-0.072, 0.072, 9): q = bv.ray_cast((o + [max(abs(x), 0.004), 0, 0] + up * 0.3).tolist(), (-up).tolist())[0]; g.append(np.array([x, q[1], q[2]]) + up * 0.004)
    bib = mesh_obj('bib', g, [(i * 9 + k + 9, i * 9 + k + 10, i * 9 + k + 1, i * 9 + k) for i in range(5) for k in range(8)], [mat('bib', (0.9, 0.9, 0.9))])
    uv = bib.data.uv_layers.new(name='UVMap'); [uv.data.__getitem__(l.index).__setattr__('uv', ((l.vertex_index % 9) / 8, (l.vertex_index // 9) / 5)) for l in bib.data.loops]
    s = mirrored([s], 'rider'); h = mirrored([h], 'helmet'); vis = mirrored([vis], 'visor')
    print('Dreiecke', tris(s), tris(h), tris(vis))
    if PREVIEW:
        for o, a, b, c, d in ((s, mask, nrm, (0.6, 0.02, 0.02), (0.85, 0.85, 0.85)), (h, hm, hn, (0.85, 0.85, 0.85), (0.6, 0.02, 0.02))):
            o.data.materials.clear(); o.data.materials.append(tex_mat(o.name + '_m', image(o.name + '_c', tint(a, c, d)), image(o.name + '_n', b, False), 0.42 if o is s else 0.25, coat=0 if o is s else 1)); o.data.polygons.foreach_set('material_index', np.zeros(len(o.data.polygons), 'i4'))
        for o in (h, vis): set_verts(o, verts_of(o) @ POSE['head'][:3, :3].T + P['head'])
        studio(WORK + '/rider1.png', [(3.0, 1.3, -.2), (1.8, 1.9, -2.4), ((1.0, 1.35, -1.1), (0.15, 1.2, -.4)), ((-1.4, 1.9, 1.8), (0, 1.1, 0)), ((1.3, .8, -.1), (.2, .65, .15)), ((.9, 1.5, -.35), (0, 1.42, -.35))], target=(0, 1.0, 0), samples=16)
    else:
        for o, a, b, r_ in ((s, mask, nrm, 0.45), (h, hm, hn, 0.25)):
            o.data.materials.clear(); o.data.materials.append(tex_mat(o.name, image(o.name + '_mask', a, False), image(o.name + '_normal', b, False), r_)); o.data.polygons.foreach_set('material_index', np.zeros(len(o.data.polygons), 'i4'))
            for at in ('rest', 'pid'): o.data.attributes.remove(o.data.attributes[at])
        modify(s, 'DECIMATE', ratio=0.72); modify(h, 'DECIMATE', ratio=0.6)
        # skeleton: only the names and weights are used, the game knows the joint positions
        arm = bpy.data.objects.new('rig', bpy.data.armatures.new('rig')); bpy.context.collection.objects.link(arm); activate(arm); bpy.ops.object.mode_set(mode='EDIT')
        for g in B['G']: b = arm.data.edit_bones.new(g); b.head = g2b(P[g]); b.tail = b.head + __import__('mathutils').Vector((0, 0, 0.05))
        bpy.ops.object.mode_set(mode='OBJECT'); s.parent = arm; m = s.modifiers.new('a', 'ARMATURE'); m.object = arm
        # simple versions for riders further away
        far = []
        for o, q, nm in ((s, 0.24, 'riderFar'), (h, 0.2, 'helmetFar')):
            f = o.copy(); f.data = o.data.copy(); f.name = nm; f.data.name = nm; bpy.context.collection.objects.link(f); f.modifiers.clear(); modify(f, 'DECIMATE', ratio=q)
            if o is s: m = f.modifiers.new('a', 'ARMATURE'); m.object = arm; f.parent = arm
            print(nm, tris(f)); far.append(f)
        json.dump({k: [round(float(v), 5) for v in m.T.ravel()] for k, m in POSE.items()}, open(ROOT + '/src/render/riderPose.json', 'w'))
        export([s, h, vis, arm, bib] + far, 'rider', 86, skins=True)

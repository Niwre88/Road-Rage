# Shared helpers for the model scripts. Everything is written in the game's axes
# (x right, y up, -z forward, metres) and turned into Blender's axes when the mesh is created.
import bpy, bmesh, numpy as np, math, os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.environ.get('MODEL_OUT', os.path.join(ROOT, 'public', 'models'))
WORK = os.environ.get('MODEL_WORK', '/tmp/road-rage-models')
os.makedirs(OUT, exist_ok=True); os.makedirs(WORK, exist_ok=True)

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    import addon_utils
    for a in ('cycles', 'io_scene_gltf2'): addon_utils.enable(a)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'
    return s

g2b = lambda p: np.stack([p[..., 0], -p[..., 2], p[..., 1]], -1)     # game -> Blender
b2g = lambda p: np.stack([p[..., 0], p[..., 2], -p[..., 1]], -1)

def mesh_obj(name, verts, faces, mats=(), smooth=True, face_mat=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata(g2b(np.asarray(verts, float)).tolist(), [], [list(map(int, f)) for f in faces])
    me.validate(); me.update()
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    for m in mats: me.materials.append(m)
    if face_mat is not None: me.polygons.foreach_set('material_index', np.asarray(face_mat, 'i4'))
    if smooth: me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool))
    return ob

def verts_of(ob):
    a = np.empty(len(ob.data.vertices) * 3); ob.data.vertices.foreach_get('co', a); return b2g(a.reshape(-1, 3))
def set_verts(ob, v):
    ob.data.vertices.foreach_set('co', g2b(np.asarray(v)).ravel()); ob.data.update()

def activate(ob, others=()):
    bpy.ops.object.select_all(action='DESELECT')
    for o in others: o.select_set(True)
    ob.select_set(True); bpy.context.view_layer.objects.active = ob

def modify(ob, kind, apply=True, **kw):
    m = ob.modifiers.new(kind, kind)
    for k, v in kw.items(): setattr(m, k, v)
    if apply: activate(ob); bpy.ops.object.modifier_apply(modifier=m.name)
    return m

def join(obs, name=None):
    obs = [o for o in obs if o]
    activate(obs[0], obs)
    if len(obs) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    if name: o.name = name; o.data.name = name
    return o

def dup(ob, mirror=False):
    o = ob.copy(); o.data = ob.data.copy(); bpy.context.collection.objects.link(o)
    if mirror:
        v = verts_of(o); v[:, 0] *= -1; set_verts(o, v); o.data.flip_normals()
    return o

def mat(name, color=(0.8, 0.8, 0.8), rough=0.5, metal=0.0, coat=0.0, emit=None, alpha=1.0):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name)
    try: m.use_nodes = True
    except Exception: pass
    b = m.node_tree.nodes['Principled BSDF']
    if isinstance(color, int): color = tuple(((c / 255) / 12.92 if c / 255 <= 0.04045 else ((c / 255 + 0.055) / 1.055) ** 2.4) for c in (color >> 16 & 255, color >> 8 & 255, color & 255))
    b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = 0.05; b.inputs['Alpha'].default_value = alpha
    if emit: b.inputs['Emission Color'].default_value = (*emit, 1); b.inputs['Emission Strength'].default_value = 2
    return m

# ---------- rendering for a quick look ----------
def studio(path, views, res=(700, 520), samples=24, target=(0, 0.72, 0), lens=60):
    s = bpy.context.scene
    w = bpy.data.worlds.get('W') or bpy.data.worlds.new('W'); s.world = w
    try: w.use_nodes = True
    except Exception: pass
    w.node_tree.nodes['Background'].inputs[0].default_value = (0.55, 0.6, 0.68, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.7
    tmp = []
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sun.data.energy = 3.2; sun.data.angle = 0.1; sun.rotation_euler = (0.7, 0.35, 0.5); tmp.append(sun)
    ar = bpy.data.objects.new('area', bpy.data.lights.new('area', 'AREA')); ar.data.energy = 160; ar.data.size = 4; ar.location = (-3, -2, 4); ar.rotation_euler = (0.6, -0.6, 0); tmp.append(ar)
    fl = mesh_obj('floor', [(-20, 0, -20), (-20, 0, 20), (20, 0, 20), (20, 0, -20)], [(0, 1, 2, 3)], [mat('floor', (0.25, 0.26, 0.28), 0.8)]); tmp.append(fl)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); cam.data.lens = lens; cam.data.clip_start = 0.01; tmp.append(cam)
    for o in (sun, ar, cam): s.collection.objects.link(o)
    s.camera = cam; s.render.resolution_x, s.render.resolution_y = res; s.cycles.samples = samples; s.cycles.use_denoising = False
    s.view_settings.view_transform = 'AgX'
    from mathutils import Vector
    ims = []
    for i, v in enumerate(views):
        pos, tgt = (v if isinstance(v[0], (tuple, list)) else (v, target))
        p = Vector(g2b(np.array(pos, float))); t = Vector(g2b(np.array(tgt, float)))
        cam.location = p; cam.rotation_euler = (t - p).to_track_quat('-Z', 'Y').to_euler()
        f = f'{WORK}/_v{os.getpid()}_{i}.png'; s.render.filepath = f; bpy.ops.render.render(write_still=True)
        im = bpy.data.images.load(f); a = np.empty(res[0] * res[1] * 4, 'f4'); im.pixels.foreach_get(a); ims.append(a.reshape(res[1], res[0], 4)); bpy.data.images.remove(im); os.remove(f)
    cols = min(2 if len(ims) < 5 else 3, len(ims)); rows = -(-len(ims) // cols)
    sheet = np.ones((rows * res[1], cols * res[0], 4), 'f4')
    for i, a in enumerate(ims):
        r, c = divmod(i, cols); y = (rows - 1 - r) * res[1]; sheet[y:y + res[1], c * res[0]:(c + 1) * res[0]] = a
    save_image(sheet, path)
    for o in tmp: bpy.data.objects.remove(o)

def save_image(a, path, srgb=True):
    h, w = a.shape[:2]
    if a.shape[2] == 3: a = np.concatenate([a, np.ones((h, w, 1), a.dtype)], 2)
    im = bpy.data.images.new('_s', w, h, alpha=True)
    im.pixels.foreach_set(a.astype('f4').ravel()); im.filepath_raw = path; im.file_format = 'PNG'; im.save(); bpy.data.images.remove(im)

# ---------- building blocks (all return verts, faces) ----------
def frame_of(d, ref=(0, 1, 0)):
    d = np.asarray(d, float); d = d / np.linalg.norm(d); r = np.asarray(ref, float)
    if abs(d @ r) > 0.98: r = np.array([1.0, 0, 0])
    x = np.cross(r, d); x /= np.linalg.norm(x); return x, np.cross(d, x), d
def cyl(a, b, r0, r1=None, seg=16, cap=True):
    a, b = np.asarray(a, float), np.asarray(b, float); r1 = r0 if r1 is None else r1
    x, y, d = frame_of(b - a); t = np.arange(seg) / seg * 2 * np.pi; ring = np.cos(t)[:, None] * x + np.sin(t)[:, None] * y
    v = np.concatenate([a + ring * r0, b + ring * r1]); f = [(i, (i + 1) % seg, seg + (i + 1) % seg, seg + i) for i in range(seg)]
    if cap: f += [tuple(range(seg))[::-1], tuple(range(seg, 2 * seg))]
    return v, f

def loft(st, seg=24, cap=True, up=(0, 1, 0)):
    """st: list of dict(c=centre, w=half width, t=up extent, b=down extent, n=exponent, d=direction of travel (optional)).
    Rings are superellipses in the plane across d; w along the horizontal axis, t/b along the up axis."""
    v, f = [], []; c = np.array([s['c'] for s in st], float); a = (np.arange(seg) + 0.5) / seg * 2 * np.pi
    for i, s in enumerate(st):
        d = np.array(s['d'], float) if 'd' in s else c[min(i + 1, len(c) - 1)] - c[max(i - 1, 0)]
        x, y, _ = frame_of(d, s.get('up', up)); n = s.get('n', 2.2); t, b = s.get('t', s['w']), s.get('b', s.get('t', s['w']))
        co, si = np.cos(a), np.sin(a); u = np.sign(co) * np.abs(co) ** (2 / n) * s['w']; h = np.sign(si) * np.abs(si) ** (2 / n); h = np.where(h > 0, h * t, h * b)
        v.append(c[i] + u[:, None] * x + h[:, None] * y)
    m = len(st)
    for i in range(m - 1):
        for k in range(seg): k2 = (k + 1) % seg; f.append((i * seg + k, i * seg + k2, (i + 1) * seg + k2, (i + 1) * seg + k))
    v = np.concatenate(v)
    if cap: f += [tuple(range(seg))[::-1], tuple(range((m - 1) * seg, m * seg))]
    return v, f
def resample(st, k):
    """Catmull-Rom interpolation between the stations (k steps each)."""
    keys = [q for q in st[0] if q != 'd']; out = []
    A = {q: np.array([np.atleast_1d(s[q]) for s in st], float) for q in keys}
    for i in range(len(st) - 1):
        for j in range(k):
            t = j / k; o = {}
            for q in keys:
                p = [A[q][min(max(i + o_, 0), len(st) - 1)] for o_ in (-1, 0, 1, 2)]
                r = 0.5 * (2 * p[1] + (p[2] - p[0]) * t + (2 * p[0] - 5 * p[1] + 4 * p[2] - p[3]) * t * t + (3 * p[1] - p[0] - 3 * p[2] + p[3]) * t ** 3)
                o[q] = r if len(r) > 1 else float(r[0])
            out.append(o)
    out.append({q: st[-1][q] for q in keys}); return out
def sweep(pts, r, seg=10, k=6, cap=True):
    p = np.array(pts, float); st = resample([dict(c=q, w=r if np.isscalar(r) else r[i]) for i, q in enumerate(p)], k); st = [dict(c=s['c'], w=max(s['w'], 1e-4)) for s in st]
    # parallel transport keeps the tube from twisting
    c = np.array([s['c'] for s in st]); T = np.gradient(c, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); x, y, _ = frame_of(T[0]); v = []; a = np.arange(seg) / seg * 2 * np.pi
    for i, s in enumerate(st):
        x = x - T[i] * (x @ T[i]); x /= np.linalg.norm(x); y = np.cross(T[i], x); v.append(s['c'] + s['w'] * (np.cos(a)[:, None] * x + np.sin(a)[:, None] * y))
    f = [(i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j) for i in range(len(st) - 1) for j in range(seg)]
    if cap: f += [tuple(range(seg))[::-1], tuple(range((len(st) - 1) * seg, len(st) * seg))]
    return np.concatenate(v), f
def lathe(prof, a, d, seg=32):
    """prof: [(radius, distance along d)], closed at the ends if the radius is 0."""
    x, y, d = frame_of(d); t = np.arange(seg) / seg * 2 * np.pi; ring = np.cos(t)[:, None] * x + np.sin(t)[:, None] * y
    v = np.concatenate([np.asarray(a, float) + ring * max(r, 1e-5) + d * h for r, h in prof]); m = len(prof)
    f = [(i * seg + k, i * seg + (k + 1) % seg, (i + 1) * seg + (k + 1) % seg, (i + 1) * seg + k) for i in range(m - 1) for k in range(seg)]
    return v, f
def box(c, size, R=np.eye(3)):
    s = np.array([(x, y, z) for x in (-.5, .5) for y in (-.5, .5) for z in (-.5, .5)]) * size
    return np.asarray(c, float) + s @ np.asarray(R).T, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
def ball(c, r, R=np.eye(3), seg=20, rings=12):
    r = np.broadcast_to(np.asarray(r, float), 3); v, f = [], []
    for i in range(rings + 1):
        p = np.pi * i / rings
        for k in range(seg): q = 2 * np.pi * k / seg; v.append((math.sin(p) * math.cos(q), math.cos(p), math.sin(p) * math.sin(q)))
    for i in range(rings):
        for k in range(seg): f.append((i * seg + k, i * seg + (k + 1) % seg, (i + 1) * seg + (k + 1) % seg, (i + 1) * seg + k))
    return np.asarray(c, float) + (np.array(v) * r) @ np.asarray(R).T, f

def outward(ob):
    """Merge doubled points and make all faces point outwards."""
    bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=2e-5)
    bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=1e-6); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(ob.data); bm.free(); ob.data.update(); return ob
def solid(name, vf, m, bevel=0, seg=2, sub=0, smooth=True):
    ob = outward(mesh_obj(name, *vf, [m], smooth))
    if sub: modify(ob, 'SUBSURF', levels=sub, render_levels=sub)
    if bevel: modify(ob, 'BEVEL', width=bevel, segments=seg, limit_method='ANGLE', angle_limit=math.radians(35), harden_normals=False)
    return ob
def tris(ob): return sum(len(p.vertices) - 2 for p in ob.data.polygons)

# ---------- texture baking ----------
def attr(ob, name, data, domain='POINT'):
    a = ob.data.attributes.get(name) or ob.data.attributes.new(name, 'FLOAT_VECTOR', domain); a.data.foreach_set('vector', np.asarray(data, 'f4').ravel())
def bake(ob, size, kind='EMIT', attr_name=None, samples=1, margin=8, dist=0.12):
    s = bpy.context.scene; s.cycles.samples = samples; s.render.engine = 'CYCLES'
    im = bpy.data.images.new('_bake', size, size, alpha=True, float_buffer=True); im.colorspace_settings.name = 'Non-Color'
    m = bpy.data.materials.new('_bake'); 
    try: m.use_nodes = True
    except Exception: pass
    nt = m.node_tree; nt.nodes.clear(); out = nt.nodes.new('ShaderNodeOutputMaterial'); em = nt.nodes.new('ShaderNodeEmission'); nt.links.new(em.outputs[0], out.inputs[0])
    if attr_name: at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = attr_name; nt.links.new(at.outputs['Vector'], em.inputs[0])
    if kind == 'AO':
        ao = nt.nodes.new('ShaderNodeAmbientOcclusion'); ao.samples = 16; ao.inputs['Distance'].default_value = dist; nt.links.new(ao.outputs['AO'], em.inputs[0])
    tn = nt.nodes.new('ShaderNodeTexImage'); tn.image = im; nt.nodes.active = tn
    old = list(ob.data.materials); idx = np.empty(len(ob.data.polygons), 'i4'); ob.data.polygons.foreach_get('material_index', idx)
    ob.data.materials.clear(); ob.data.materials.append(m); ob.data.polygons.foreach_set('material_index', np.zeros(len(idx), 'i4'))
    activate(ob); bpy.ops.object.bake(type='EMIT', margin=margin, margin_type='EXTEND', use_clear=True)
    a = np.empty(size * size * 4, 'f4'); im.pixels.foreach_get(a)
    ob.data.materials.clear()
    for q in old: ob.data.materials.append(q)
    ob.data.polygons.foreach_set('material_index', idx); bpy.data.images.remove(im); bpy.data.materials.remove(m)
    return a.reshape(size, size, 4)
def blur(a, n):
    for _ in range(n): a = (np.roll(a, 1, 0) + np.roll(a, -1, 0) + 2 * a) / 4; a = (np.roll(a, 1, 1) + np.roll(a, -1, 1) + 2 * a) / 4
    return a
def noise(p, f, seed=0):
    """Smooth value noise in 0..1 at the points p (..., 3)."""
    q = np.asarray(p) * f + seed * 17.3; i = np.floor(q).astype('i8'); t = q - i; t = t * t * (3 - 2 * t); r = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                h = (i[..., 0] + dx) * 374761393 + (i[..., 1] + dy) * 668265263 + (i[..., 2] + dz) * 2147483647 + seed * 1274126177
                h = (h ^ (h >> 13)) * 1274126177 & 0xffffffff; h = ((h ^ (h >> 16)) & 0xffff) / 65535
                r = r + h * (t[..., 0] if dx else 1 - t[..., 0]) * (t[..., 1] if dy else 1 - t[..., 1]) * (t[..., 2] if dz else 1 - t[..., 2])
    return r
def normal_map(h, strength):
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * strength; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * strength
    n = np.stack([-gx, -gy, np.ones_like(h)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); return n * 0.5 + 0.5
def image(name, a, srgb=True):
    h, w = a.shape[:2]; a = np.concatenate([a[..., :3], np.ones((h, w, 1))], -1).astype('f4'); im = bpy.data.images.new(name, w, h, alpha=False)
    if not srgb: im.colorspace_settings.name = 'Non-Color'
    im.pixels.foreach_set(a.ravel()); im.filepath_raw = f'{WORK}/{name}.png'; im.file_format = 'PNG'; im.save(); im.pack(); return im
def tex_mat(name, base=None, nrm=None, rough=0.5, metal=0.0, coat=0.0, strength=1.0):
    m = mat(name, (1, 1, 1), rough, metal, coat); nt = m.node_tree; b = nt.nodes['Principled BSDF']
    if base: t = nt.nodes.new('ShaderNodeTexImage'); t.image = base; nt.links.new(t.outputs[0], b.inputs['Base Color'])
    if nrm: t = nt.nodes.new('ShaderNodeTexImage'); t.image = nrm; n = nt.nodes.new('ShaderNodeNormalMap'); n.inputs[0].default_value = strength; nt.links.new(t.outputs[0], n.inputs[1]); nt.links.new(n.outputs[0], b.inputs['Normal'])
    return m
def unwrap(ob, angle=66, margin=0.006):
    activate(ob); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(angle), island_margin=margin, area_weight=0.0, correct_aspect=True, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
def export(obs, name, webp=85, skins=False, attrs=False):
    for o in bpy.data.objects:
        if o not in obs: o.name = 'x_' + o.name
    for o in obs: o.name = o.name.split('.')[0]
    for me in list(bpy.data.meshes): me.name = 'x_' + me.name
    for o in obs:
        if o.type == 'MESH': o.data.name = o.name; o.data.validate(); o.data.update()
    assert len({o.name.split('.')[0] for o in obs}) == len(obs), [o.name for o in obs]
    activate(obs[0], obs)
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/{name}.glb', export_format='GLB', use_selection=True, export_image_format='WEBP', export_image_quality=webp, export_yup=True, export_apply=not skins, export_skins=skins, export_animations=False, export_morph=False, export_attributes=attrs, export_vertex_color='ACTIVE', export_all_influences=False, export_influence_nb=4)
    print('EXPORT', name, os.path.getsize(f'{OUT}/{name}.glb') // 1024, 'KB')

# ---------- palette: all plain parts share one material; the colour cell sits in the UV, the shade in the vertex colour ----------
PALETTE = {
    'black': (0x101113, 0.5, 0.0), 'plastic': (0x1c1e21, 0.62, 0.0), 'rubber': (0x161617, 0.85, 0.0), 'tyre': (0x1b1b1c, 0.8, 0.0), 'tyreside': (0x232324, 0.66, 0.0), 'seat': (0x191a1c, 0.72, 0.0),
    'alu': (0xb9bec5, 0.34, 0.9), 'aludark': (0x6d737b, 0.42, 0.85), 'steel': (0x8f959c, 0.28, 1.0), 'steeldark': (0x3b3e43, 0.42, 0.9), 'titan': (0xa59c90, 0.3, 1.0), 'titanblue': (0x6f7590, 0.28, 1.0),
    'gold': (0xc79a3c, 0.26, 0.9), 'engine': (0x2b2d31, 0.5, 0.55), 'engine2': (0x4a4e54, 0.45, 0.7), 'carbon': (0x15171a, 0.3, 0.1), 'red': (0xc42418, 0.4, 0.2), 'yellow': (0xe8b020, 0.45, 0.0),
    'white': (0xe9e9e6, 0.5, 0.0), 'rim': (0x1c1d20, 0.35, 0.6), 'disc': (0x9a9ea4, 0.3, 1.0), 'orange': (0xf07a10, 0.3, 0.0), 'mirror': (0xc8d4dc, 0.05, 1.0), 'dash': (0x20262c, 0.2, 0.0),
    'chrome': (0xd8dade, 0.12, 1.0), 'glassdark': (0x0c1014, 0.08, 0.2), 'cloth': (0x3b3f46, 0.9, 0.0), 'wood': (0x7a5a3a, 0.85, 0.0), 'cargo': (0xd8d4c8, 0.6, 0.0), 'grey': (0x6c7076, 0.6, 0.1), 'lightgrey': (0xb4b8bc, 0.6, 0.0), 'lens': (0xdde4ea, 0.1, 0.3),
    'blau': (0x1d3c8f, .35, .1), 'felge': (0xa9aeb4, .3, .8), 'bett': (0x1a1b1d, .8, .0),
    'balken': (0x4a3020, .85, 0), 'holzhell': (0x9a7448, .8, 0), 'bretter': (0x7c3b28, .9, 0), 'laden': (0x3f5a3a, .7, 0), 'ladenblau': (0x3a5a78, .7, 0), 'sockel': (0x837d74, .92, 0), 'beton': (0xa3a19b, .9, 0), 'ziegel': (0x8c4a38, .92, 0), 'terrakotta': (0xb4623c, .85, 0), 'rahmen': (0xefebe2, .6, 0), 'tuer': (0x5a3a24, .6, 0), 'kupfer': (0x8a6a50, .45, .6), 'erde': (0x4a3828, .95, 0), 'gruen': (0x3f7a30, .9, 0), 'rosa': (0xd8486a, .8, 0), 'markise': (0xc8402c, .85, 0), 'tankrot': (0xd23020, .4, 0),
}
PNAMES = list(PALETTE)
def pal(name):
    c, r, m = PALETTE[name]; q = mat('p_' + name, c, r, m); return q
def to_palette(ob, shade=None):
    """Turns the materials of the object into palette cells (UV) and the shade per vertex into a vertex colour."""
    me = ob.data; cell = [PNAMES.index(m.name[2:]) for m in me.materials]
    for u in list(me.uv_layers): me.uv_layers.remove(u)
    uv = me.uv_layers.new(name='UVMap'); idx = np.empty(len(me.polygons), 'i4'); me.polygons.foreach_get('material_index', idx); tot = np.empty(len(me.polygons), 'i4'); me.polygons.foreach_get('loop_total', tot)
    l = np.repeat(np.array(cell)[np.minimum(idx, len(cell) - 1)], tot); uv.data.foreach_set('uv', np.stack([(l + 0.5) / 64, np.full(len(l), 0.5)], 1).astype('f4').ravel())
    if shade is None: shade = np.ones(len(me.vertices))
    for a in list(me.color_attributes): me.color_attributes.remove(a)
    c = me.color_attributes.new('Color', 'BYTE_COLOR', 'POINT'); c.data.foreach_set('color', np.stack([shade] * 3 + [np.ones(len(shade))], 1).astype('f4').ravel()); me.color_attributes.active_color = c
    me.materials.clear(); me.materials.append(mat('palette', (1, 1, 1), 0.5)); me.polygons.foreach_set('material_index', np.zeros(len(idx), 'i4')); return ob
def write_palette():
    import json
    json.dump({k: [c, r, m] for k, (c, r, m) in PALETTE.items()}, open(ROOT + '/src/render/palette.json', 'w'), indent=0)
def vertex_ao(ob, others, rays=40, dist=0.35, floor=0.25, bias=0.004):
    """Ambient occlusion per vertex by casting rays against all given objects."""
    from mathutils.bvhtree import BVHTree
    from mathutils import Vector
    V, F, k = [], [], 0
    for o in others:
        v = np.empty(len(o.data.vertices) * 3); o.data.vertices.foreach_get('co', v); V.append(v.reshape(-1, 3)); F += [[i + k for i in q.vertices] for q in o.data.polygons]; k += len(o.data.vertices)
    bv = BVHTree.FromPolygons(np.concatenate(V).tolist(), F); n = len(ob.data.vertices); N = np.empty(n * 3); ob.data.vertices.foreach_get('normal', N); N = N.reshape(-1, 3); P = np.empty(n * 3); ob.data.vertices.foreach_get('co', P); P = P.reshape(-1, 3)
    i = np.arange(rays) + 0.5; z = np.sqrt(1 - i / rays * 0.97); ph = np.pi * (1 + 5 ** 0.5) * i; L = np.stack([np.cos(ph) * np.sqrt(1 - z * z), np.sin(ph) * np.sqrt(1 - z * z), z], 1); out = np.zeros(n)
    A = np.where(np.abs(N[:, 2:3]) < 0.9, [[0, 0, 1.0]], [[1.0, 0, 0]]); X = np.cross(A, N); X /= np.maximum(np.linalg.norm(X, axis=1, keepdims=True), 1e-9); Y = np.cross(N, X); cast = bv.ray_cast
    for k in range(n):
        o = Vector(P[k] + N[k] * bias); s = 0
        for d in L @ np.stack([X[k], Y[k], N[k]]):
            h = cast(o, Vector(d), dist)
            s += 1 if h[0] is None else h[3] / dist * 0.7
        out[k] = s / rays
    return floor + (1 - floor) * np.clip(out * 1.1, 0, 1)

def crease(ob, pairs, value=1.0):
    bm = bmesh.new(); bm.from_mesh(ob.data); bm.verts.ensure_lookup_table(); la = bm.edges.layers.float.get('crease_edge') or bm.edges.layers.float.new('crease_edge'); s = {frozenset(p) for p in pairs}
    for e in bm.edges:
        if frozenset((e.verts[0].index, e.verts[1].index)) in s: e[la] = value
    bm.to_mesh(ob.data); bm.free()
def cut_half(ob):
    bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=(1, 0, 0), clear_inner=True, dist=1e-5); bm.to_mesh(ob.data); bm.free(); return ob
def panel(name, grid, m, inner=None, sub=2, cols=(), rows=(), rim=0.012, thick=0.005):
    """Bodywork panel from a control grid (rows x columns of points on the right side). If the first column lies on the
    centre line the panel is closed across the middle. Returns [outer skin with folded edge, dark inner skin]."""
    g = np.array(grid, float); mid = np.abs(g[:, 0, 0]).max() < 1e-6; c0 = 0
    if mid: g = np.concatenate([g[:, :0:-1] * [-1, 1, 1], g], 1); c0 = len(grid[0]) - 1
    R, C = g.shape[:2]; f = [(i * C + j, i * C + j + 1, (i + 1) * C + j + 1, (i + 1) * C + j) for i in range(R - 1) for j in range(C - 1)]; pr = []
    for c in cols:
        for cc in {c0 + c, c0 - c} if mid else {c}: pr += [(i * C + cc, (i + 1) * C + cc) for i in range(R - 1)]
    for r in rows: pr += [(r * C + j, r * C + j + 1) for j in range(C - 1)]
    # orientation: the skin must look away from the bike's middle line
    a, b, c, d = f[(R // 2 - 0) * (C - 1) - (C - 1) // 4 - 1][:4]; P = g.reshape(-1, 3); n = np.cross(P[c] - P[a], P[d] - P[b]); q = (P[a] + P[c]) / 2; ref = np.array([q[0], q[1] - 0.6, 0.0])
    if n @ ref < 0: f = [t[::-1] for t in f]
    out = []
    o = mesh_obj(name, P, f, [m]); crease(o, pr); modify(o, 'SUBSURF', levels=sub, render_levels=sub, boundary_smooth='PRESERVE_CORNERS')
    if inner is not None:
        k = mesh_obj(name + '_i', P, f, [inner]); crease(k, pr); modify(k, 'SUBSURF', levels=1, render_levels=1, boundary_smooth='PRESERVE_CORNERS'); modify(k, 'DISPLACE', strength=-thick, mid_level=0.0); k.data.flip_normals(); out.append(k)
    if rim: modify(o, 'SOLIDIFY', thickness=rim, offset=-1.0, use_rim_only=True, use_even_offset=False)
    out.insert(0, o)
    if mid: [cut_half(q) for q in out]
    return out
def weld_mirror(obs, name):
    o = join(obs, name); d = dup(o, True); o = join([o, d], name); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=[v for v in bm.verts if abs(v.co.x) < 2e-4], dist=3e-4); bm.to_mesh(o.data); bm.free(); return o
def helix(a, b, r, wire, turns, seg=10, step=12):
    a, b = np.asarray(a, float), np.asarray(b, float); x, y, d = frame_of(b - a); t = np.linspace(0, turns, int(turns * step)); L = np.linalg.norm(b - a); p = a + (t / turns * L)[:, None] * d + r * (np.cos(t * 2 * np.pi)[:, None] * x + np.sin(t * 2 * np.pi)[:, None] * y); return sweep(p, wire, seg, 1)
def bolts(c, d, r, n, size=0.006, h=0.005, seg=6, phase=0.0):
    x, y, d = frame_of(d); V, F = [], []
    for i in range(n):
        t = 2 * np.pi * i / n + phase; q = np.asarray(c, float) + r * (math.cos(t) * x + math.sin(t) * y); v, f = cyl(q, q + d * h, size, seg=seg); F += [tuple(j + len(V) * len(v) for j in k) for k in f]; V.append(v)
    return np.concatenate(V), F
def beam(a, b, w, h, up=(0, 1, 0)):
    return loft([dict(c=a, w=w / 2, t=h / 2, n=8), dict(c=b, w=w / 2, t=h / 2, n=8)], 4, up=up)

def lay_on(targets, grid, d, off, flip=False):
    """Puts a grid of points onto the target objects, looking along d. Returns verts, faces."""
    from mathutils.bvhtree import BVHTree
    V, F, k = [], [], 0
    for o in targets: V.append(verts_of(o)); F += [[i + k for i in q.vertices] for q in o.data.polygons]; k += len(o.data.vertices)
    bv = BVHTree.FromPolygons(np.concatenate(V).tolist(), F); d = np.array(d, float); d /= np.linalg.norm(d); out = []
    for row in grid:
        for q in row:
            h = bv.ray_cast(np.array(q, float).tolist(), d.tolist())
            if h[0] is None: h = bv.find_nearest(np.array(out[-1] if out else q, float).tolist())
            out.append(np.array(h[0]) - d * off)
    R, C = len(grid), len(grid[0]); f = [(i * C + j, i * C + j + 1, (i + 1) * C + j + 1, (i + 1) * C + j) for i in range(R - 1) for j in range(C - 1)]
    a, b, c = (out[i] for i in f[len(f) // 2][:3])
    if np.cross(b - a, c - a) @ d > 0: f = [q[::-1] for q in f]
    return np.array(out), f
def poly_sdf(px, py, pts):
    """Signed distance to a polygon (negative inside)."""
    P = np.array(pts, float); d = np.full(px.shape, 1e9); s = np.ones(px.shape)
    for i in range(len(P)):
        a, b = P[i], P[i - 1]; e = b - a; wx, wy = px - a[0], py - a[1]; t = np.clip((wx * e[0] + wy * e[1]) / (e @ e), 0, 1); d = np.minimum(d, np.hypot(wx - e[0] * t, wy - e[1] * t))
        c1, c2, c3 = py >= a[1], py < b[1], e[0] * wy > e[1] * wx; s = np.where((c1 & c2 & c3) | (~c1 & ~c2 & ~c3), -s, s)
    return d * s
def boolean(ob, cutter, op='DIFFERENCE', remove=True):
    modify(ob, 'BOOLEAN', object=cutter, operation=op, solver='EXACT')
    if remove: bpy.data.objects.remove(cutter)
    return ob

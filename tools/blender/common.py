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
    activate(obs[0], obs)
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/{name}.glb', export_format='GLB', use_selection=True, export_image_format='WEBP', export_image_quality=webp, export_yup=True, export_apply=not skins, export_skins=skins, export_animations=False, export_morph=False, export_attributes=attrs, export_vertex_color='ACTIVE', export_all_influences=False, export_influence_nb=4)
    print('EXPORT', name, os.path.getsize(f'{OUT}/{name}.glb') // 1024, 'KB')

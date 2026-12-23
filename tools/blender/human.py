# Body: MakeHuman base mesh (CC0, https://github.com/makehumancommunity/mpfb2), posed onto the riding position.
import os, json, gzip, numpy as np
DATA = os.path.join(os.environ.get('MPFB', '/home/user/makehumancommunity/mpfb2'), 'src/mpfb/data')

def load(targets):
    v, faces = [], []
    for l in open(f'{DATA}/3dobjs/base.obj'):
        if l.startswith('v '): v.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('f '): faces.append([int(p.split('/')[0]) - 1 for p in l.split()[1:]])
    v = np.array(v)
    for name, w in targets:
        for l in gzip.open(f'{DATA}/targets/{name}.target.gz', 'rt'):
            p = l.split()
            if len(p) == 4 and p[0][0] != '#': v[int(p[0])] += w * np.array([float(x) for x in p[1:]])
    groups = json.load(open(f'{DATA}/mesh_metadata/basemesh_vertex_groups.json'))
    joint = {k: v[np.concatenate([np.arange(a, b + 1) for a, b in g])].mean(0) for k, g in groups.items() if k.startswith('joint-')}
    # decimetres, facing +z  ->  metres, facing -z
    turn = lambda p: np.array(p) * [-0.1, 0.1, -0.1]
    rig = json.load(open(f'{DATA}/rigs/standard/rig.game_engine.json')); rig = rig.get('bones', rig)
    bones = {}
    for n, b in rig.items():
        bones[n] = (turn(joint[b['head']['cube_name']]), turn(joint[b['tail']['cube_name']]), b.get('parent')) if b['head'].get('strategy') == 'CUBE' and b['tail'].get('strategy') == 'CUBE' else None
    W = json.load(open(f'{DATA}/rigs/standard/weights.game_engine.json'))['weights']
    weights = {n: np.zeros(len(v)) for n in W}
    for n, l in W.items():
        for i, w in l: weights[n][i] = w
    return turn(v), faces, groups, bones, weights

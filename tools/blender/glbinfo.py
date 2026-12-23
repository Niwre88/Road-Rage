# python glbinfo.py file.glb : meshes, triangles, images and vertices without weights
import struct, json, sys, numpy as np
f = open(sys.argv[1], 'rb').read(); n = struct.unpack('<I', f[12:16])[0]; j = json.loads(f[20:20 + n]); B = f[28 + n:]
def acc(i):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; T = {5120: 'i1', 5121: 'u1', 5122: '<i2', 5123: '<u2', 5125: '<u4', 5126: '<f4'}[a['componentType']]; k = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
    return np.frombuffer(B, T, a['count'] * k, v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, k)
for m in j['meshes']:
    for p in m['primitives']:
        P = acc(p['attributes']['POSITION']); print(m['name'], j['materials'][p['material']]['name'] if 'material' in p else '-', 'Dreiecke', j['accessors'][p['indices']]['count'] // 3, 'Punkte', len(P), P.min(0).round(2), P.max(0).round(2))
        if 'JOINTS_0' in p['attributes']:
            J = acc(p['attributes']['JOINTS_0']); names = [j['nodes'][k]['name'] for k in j['skins'][0]['joints']]
            if 'neutral_bone' in names:
                b = np.flatnonzero((J == names.index('neutral_bone')).any(1) & (acc(p['attributes']['WEIGHTS_0'])[np.arange(len(J)), (J == names.index('neutral_bone')).argmax(1)] > 0)); print('  ohne Gewicht:', len(b), P[b][:6].round(3).tolist())
print([(i['name'], j['bufferViews'][i['bufferView']]['byteLength'] // 1024) for i in j.get('images', [])], len(f) // 1024, 'KB')

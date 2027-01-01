# Real 3D people for In Deep Trouble (Blender + MPFB, free; people, skins and clothes are CC0). Run with the bpy python; needs setup.py run first (M, L, H, T).
import math, glob, random, re
from mathutils import Vector as V, kdtree
U = L.get_user_data(); TR = L.get_mpfb_data('targets')
def one(p): return sorted(glob.glob(p))[0]
def mat(name, col, rough=.7, metal=0, bump=0, scale=60, emit=0, sheen=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree; p = n.nodes['Principled BSDF']; p.inputs['Base Color'].default_value = (*col, 1); p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal
    if sheen: p.inputs['Sheen Weight'].default_value = sheen
    if emit: p.inputs['Emission Color'].default_value = (*col, 1); p.inputs['Emission Strength'].default_value = emit
    if bump:
        t = n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = scale; t.inputs['Detail'].default_value = 6; b = n.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = bump; b.inputs['Distance'].default_value = .004; c = n.nodes.new('ShaderNodeTexCoord')
        n.links.new(c.outputs['Object'], t.inputs['Vector']); n.links.new(t.outputs['Fac'], b.inputs['Height']); n.links.new(b.outputs['Normal'], p.inputs['Normal'])
    return m
def mesh(name, v, f, m=None, smooth=True):
    d = bpy.data.meshes.new(name); d.from_pydata(v, [], f); d.update(); o = bpy.data.objects.new(name, d); bpy.context.scene.collection.objects.link(o)
    if m: d.materials.append(m)
    if smooth: d.polygons.foreach_set('use_smooth', [True] * len(d.polygons))
    return o
def lathe(name, prof, m, n=48, sx=1, sy=1, bend=None):  # prof: (radius, height)
    v = []; f = []
    for i, (r, z) in enumerate(prof):
        for k in range(n):
            a = 2 * math.pi * k / n; p = [math.cos(a) * r * sx, math.sin(a) * r * sy, z]; v.append(bend(p, i) if bend else p)
    for i in range(len(prof) - 1):
        for k in range(n): f.append((i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k))
    return mesh(name, v, f, m)
UNITS = ['eye-left-closure', 'eye-right-closure', 'eye-left-opened-up', 'eye-right-opened-up', 'eye-left-slit', 'eye-right-slit', 'eyebrows-left-down', 'eyebrows-right-down', 'eyebrows-left-inner-up', 'eyebrows-right-inner-up', 'eyebrows-left-up', 'eyebrows-right-up', 'mouth-open', 'mouth-depression', 'mouth-compression', 'mouth-parling', 'nose-compression']
class Person:
    def __init__(s, age=.72, weight=.5, muscle=.6, height=.6, skin='middleage_caucasian_male', hair='short02', brow='eyebrow001', feats=(), clothes=(), gender=1.0):
        m = T.get_default_macro_info_dict(); m.update(gender=gender, age=age, muscle=muscle, weight=weight, height=height, proportions=.55); m['race'].update(asian=0, caucasian=1, african=0); b = s.b = H.create_human(macro_detail_dict=m)
        for f, w in feats:
            for q in ([f] if '/X-' not in f else [f.replace('X-', 'l-'), f.replace('X-', 'r-')]): T.load_target(b, f'{TR}/{q}.target.gz', weight=w)
        # everything so far is the person's own shape: bake it, then the face movements go on top
        kb = b.data.shape_keys; base = [d.co.copy() for d in kb.reference_key.data]; out = [c.copy() for c in base]
        for k in kb.key_blocks[1:]:
            if abs(k.value) > 1e-4:
                for i, d in enumerate(k.data): out[i] += (d.co - base[i]) * k.value
        b.shape_key_clear(); [setattr(v, 'co', out[i]) for i, v in enumerate(b.data.vertices)]; s.p = out
        s.rig = H.add_builtin_rig(b, 'default'); H.set_character_skin(one(f'{U}/skins/{skin}/*.mhmat'), b, skin_type='ENHANCED_SSS')
        s.skin()
        s.kids = []; add = lambda k, n, t: H.add_mhclo_asset(one(f'{U}/{k}/{n}/*.mhclo'), b, asset_type=t, subdiv_levels=1)
        s.eyes = add('eyes', 'high-poly', 'Eyes'); s.kids += [add('eyebrows', brow, 'Eyebrows'), add('eyelashes', 'eyelashes01', 'Eyelashes')]
        if hair: s.hair = add('hair', hair, 'Hair')
        for c in clothes: add('clothes', c, 'Clothes')
        for u in UNITS: T.load_target(b, f'{TR}/expression/units/caucasian/{u}.target.gz', weight=0, name=u)
        s.keys = {u: [(d.co - s.p[i]) for i, d in enumerate(b.data.shape_keys.key_blocks[u].data)] for u in UNITS}
        t = s.tree = kdtree.KDTree(len(out)); body = b.vertex_groups['body'].index
        for v in b.data.vertices:
            if any(g.group == body for g in v.groups): t.insert(s.p[v.index], v.index)
        t.balance(); [s.follow(k) for k in s.kids]
        for q in b.modifiers:
            if q.type == 'SUBSURF': break
        else: q = b.modifiers.new('sub', 'SUBSURF'); q.levels = 1; q.render_levels = 1
    def skin(s, pore=.5, line=1.0, sss=.07):  # real skin: pores, and the lines in the skin picture become real creases
        m = [x for x in s.b.data.materials if x.name.endswith('body')][0]; g = [n for n in m.node_tree.nodes if n.bl_idname == 'ShaderNodeGroup'][0]
        for k, v in (('Pore scale', 900), ('Pore strength', pore), ('SSS strength', sss), ('Roughness', .5), ('Clearcoat', .04)): g.inputs[k].default_value = v
        t = g.node_tree; B = t.nodes['Bump']; im = t.nodes['DiffuseTexture']; b = t.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = line; b.inputs['Distance'].default_value = .0035; t.links.new(im.outputs['Color'], b.inputs['Height'])
        if B.inputs['Normal'].is_linked: t.links.new(B.inputs['Normal'].links[0].from_socket, b.inputs['Normal'])
        t.links.new(b.outputs['Normal'], B.inputs['Normal'])
    def jn(s, n):
        i = s.b.vertex_groups['joint-' + n].index; q = [s.p[v.index] for v in s.b.data.vertices if any(g.group == i for g in v.groups)]; return sum(q, V()) / len(q)
    def front(s, x, z):  # the point on the skin in front at x, z
        best = None
        for co, i, d in s.tree.find_range(V((x, -.13, z)), .075):
            e = math.hypot(co.x - x, co.z - z)
            if e < .006 and co.y < -.07 and (best is None or co.y < best.y - .001): best = co.copy()
        return best
    def follow(s, o, roots=None):  # a brow, lash or moustache moves with the skin under it
        near = [s.tree.find_n(roots[i] if roots else v.co, 3) for i, v in enumerate(o.data.vertices)]
        if not o.data.shape_keys: o.shape_key_add(name='Basis')
        for u in UNITS:
            k = o.shape_key_add(name=u); k.value = 0
            for i, v in enumerate(o.data.vertices):
                w = [1 / (d + 1e-4) for _, _, d in near[i]]; k.data[i].co = v.co + sum((s.keys[u][j] * q for (_, j, _), q in zip(near[i], w)), V()) / sum(w)
        if o not in s.kids: s.kids.append(o)
    def face(s, t, **k):  # key the face at time t (seconds)
        for n, w in k.items():
            for u in UNITS:
                if u.replace('-left', '').replace('-right', '').replace('-', '_') == n:
                    for o in [s.b] + s.kids: q = o.data.shape_keys.key_blocks[u]; q.value = w; q.keyframe_insert('value', frame=t * FPS + 1)
    def bone(s, n, t, e):  # turn a bone (degrees, in the person's own left/right, forward/back, twist)
        b = s.rig.pose.bones[n]; b.rotation_mode = 'XYZ'; b.rotation_euler = [math.radians(a) for a in e]; b.keyframe_insert('rotation_euler', frame=t * FPS + 1)
    def hang(s, o, bone='head'):  # a hat or moustache worn by a bone
        o.vertex_groups.new(name=bone).add(range(len(o.data.vertices)), 1, 'REPLACE'); a = o.modifiers.new('arm', 'ARMATURE'); a.object = s.rig; o.parent = s.rig
    def moustache(s, col=(.045, .025, .015), n=5200, w=.034, drop=.017, seed=3):
        R = random.Random(seed); z0 = s.jn('mouth').z; lips = [s.p[v.index] for v in s.b.data.vertices if any(g.group == s.b.vertex_groups['lips'].index for g in v.groups)]; top = max(p.z for p in lips); v = []; f = []; roots = []
        for i in range(n):
            x = R.uniform(-1, 1); x = math.copysign(abs(x) ** .8, x) * w * .8; lift = R.random(); z = top + .0005 + lift * .012 * (1 - (abs(x) / w) ** 2 * .6); r = s.front(x, z)
            if not r: continue
            sx = math.copysign(1, x) if abs(x) > .002 else R.choice((-1, 1)); u = abs(x) / w; ln = .010 + .006 * R.random() + u * .008; d = V((sx * (.18 + u * 1.25 + R.uniform(-.07, .07)), -.45, -.85 + u * .25)).normalized(); P = []
            for k in range(6): q = k / 5; P.append(r + d * ln * q + V((sx * .004 * q * q * u, .0055 * q * q, -.005 * q * q * (1 - u) + .003 * q ** 3 * u)))
            side = V((1, 0, 0)) if abs(d.x) < .7 else V((0, 0, 1)); i0 = len(v)
            for k, c in enumerate(P):
                th = .00016 * (1 - .75 * (k / 5) ** 2); a = (P[min(5, k + 1)] - P[max(0, k - 1)]).normalized(); e1 = a.cross(side).normalized(); e2 = a.cross(e1)
                for h in range(3): an = h * 2.094; v.append(c + (e1 * math.cos(an) + e2 * math.sin(an)) * th); roots.append(r)
            for k in range(5):
                for h in range(3): f.append((i0 + k * 3 + h, i0 + k * 3 + (h + 1) % 3, i0 + k * 3 + 3 + (h + 1) % 3, i0 + k * 3 + 3 + h))
        m = bpy.data.materials.new('hair'); m.use_nodes = True; p = m.node_tree.nodes['Principled BSDF']; p.inputs['Base Color'].default_value = (*col, 1); p.inputs['Roughness'].default_value = .45
        o = mesh('moustache', v, f, m); s.hang(o); s.follow(o, roots); return o
    def coat(s, col=(.012, .016, .032), z0=.55, out=.013):  # a heavy police tunic grown from the person's own body
        b = s.b; nk = s.jn('neck'); hand = abs(s.jn('l-hand').x); body = b.vertex_groups['body'].index; keep = set(); gall = {g.index: g.name for g in b.vertex_groups}
        for v in b.data.vertices:
            p = s.p[v.index]
            if any(re.match('finger|metacarpal|wrist', gall[g.group]) and g.weight > .25 for g in v.groups): continue
            if any(g.group == body for g in v.groups) and z0 < p.z < nk.z + .010 + max(0, p.y + .02) * .25 and abs(p.x) < hand - .012: keep.add(v.index)
        idx = {}; vs = []; fs = []
        for p in b.data.polygons:
            if all(i in keep for i in p.vertices): fs.append([idx.setdefault(i, len(idx)) for i in p.vertices])
        vs = [None] * len(idx); nr = [None] * len(idx)
        for i, k in idx.items(): vs[k] = s.p[i].copy(); nr[k] = b.data.vertices[i].normal.copy()
        m = mat('wool', col, 1, 0, .25, 900, 0, .15); o = mesh('coat', [v + n * out for v, n in zip(vs, nr)], fs, m)
        gn = {g.index: g.name for g in b.vertex_groups}; bones = {q.name for q in s.rig.data.bones}
        for i, k in idx.items():
            for g in b.data.vertices[i].groups:
                if gn[g.group] in bones: (o.vertex_groups.get(gn[g.group]) or o.vertex_groups.new(name=gn[g.group])).add([k], g.weight, 'REPLACE')
        # cloth lies over the body: smooth the muscles away first, then folds
        q = o.modifiers.new('soft', 'SMOOTH'); q.factor = .6; q.iterations = 14; a = o.modifiers.new('arm', 'ARMATURE'); a.object = s.rig; o.parent = s.rig; q = o.modifiers.new('sub', 'SUBSURF'); q.levels = 2; q.render_levels = 2
        tx = bpy.data.textures.new('fold', 'CLOUDS'); tx.noise_scale = .13; q = o.modifiers.new('fold', 'DISPLACE'); q.texture = tx; q.strength = .028; q.mid_level = .45; q.texture_coords = 'LOCAL'; q = o.modifiers.new('thick', 'SOLIDIFY'); q.thickness = .007; q.offset = 1; s.cloth = o; s.wool = m
        n = 48; c0 = V((0, nk.y - .006, nk.z + .006)); v = []; f = []  # the stiff collar
        for i, (r, z) in enumerate([(.078, -.030), (.077, -.022), (.0735, .004), (.0705, .030), (.0665, .032), (.065, .010)]):
            for k in range(n): a = 2 * math.pi * k / n; fr = (1 - math.sin(a)) / 2; v.append(c0 + V((math.cos(a) * r, math.sin(a) * r * 1.16, z - fr * .006 + (0 if abs(a - 4.712) > .07 else -.004))))
        for i in range(5):
            for k in range(n): f.append((i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k))
        c = mesh('collar', v, f, m); s.hang(c, 'spine01'); q = c.modifiers.new('sub', 'SUBSURF'); q.levels = 1; q.render_levels = 1
        br = mat('brass', (.75, .50, .2), .3, 1); dg = None
        dg = bpy.context.evaluated_depsgraph_get(); ev = o.evaluated_get(dg)
        for z in [nk.z - .075 - i * .083 for i in range(7)]:
            ok, r, nn, _ = ev.ray_cast(V((0, -2, z)), V((0, 1, 0)))
            d = lathe('button', [(0, -.006), (.006, -.0052), (.0095, -.002), (.0098, .001), (.007, .002)], br, 20)
            for w in d.data.vertices: w.co = V((w.co.x, w.co.z, -w.co.y)) + V((0, r.y - .001, z))
            s.hang(d, 'spine01' if z > nk.z - .24 else 'spine03')
    def helmet(s, col=(.010, .013, .026)):
        hd = s.jn('head-2'); h = s.jn('head'); cy = h.y - .012; z = hd.z - .050; m = mat('felt', col, .85, 0, .35, 700, 0, .3); br = mat('silver', (.62, .64, .68), .32, 1)
        def bend(p, i): fr = -p[1]; return [p[0], p[1] + cy + (z * 0), p[2] + z - (fr * .28 if i < 5 else fr * .10)]
        prof = [(.096, .004), (.118, -.010), (.121, -.012), (.120, -.008), (.100, .010), (.098, .020), (.0985, .050), (.095, .090), (.084, .128), (.065, .158), (.040, .177), (.016, .184), (.0, .185)]
        o = lathe('helmet', prof, m, 64, .93, 1.16, bend); q = o.modifiers.new('sub', 'SUBSURF'); q.levels = 2; q.render_levels = 2; s.hang(o)
        o = lathe('band', [(.1000, .016), (.1015, .018), (.1015, .034), (.1000, .036)], mat('bandm', (.006, .006, .009), .4), 64, .935, 1.165, lambda p, i: [p[0], p[1] + cy, p[2] + z + p[1] * .1]); s.hang(o)
        pts = [(0, 0)]; star = []; k = 16
        for i in range(k): a = math.pi * i * 2 / k; r = .027 if i % 2 == 0 else .0155; star.append((math.sin(a) * r, math.cos(a) * r))
        fy = cy - .0955 * 1.16 - .004; fz = z + .078; v = [V((0, fy - .007, fz))] + [V((x, fy + abs(x) * .28, fz + y)) for x, y in star]; o = mesh('badge', v, [(0, 1 + i, 1 + (i + 1) % k) for i in range(k)], br, False); s.hang(o)
        o = lathe('boss', [(0, .006), (.007, .005), (.0095, 0)], br, 24)
        for w in o.data.vertices: w.co = V((w.co.x, fy - .006 - w.co.z, fz + w.co.y))
        s.hang(o)
        if getattr(s, 'hair', None):  # only the hair below the brim shows
            g = s.hair.vertex_groups.new(name='show'); g.add([v.index for v in s.hair.data.vertices if v.co.z < z - .004 - (.2 if v.co.y < cy - .005 else 0)], 1, 'REPLACE'); q = s.hair.modifiers.new('cut', 'MASK'); q.vertex_group = 'show'; s.hair.modifiers.move(len(s.hair.modifiers) - 1, 0)
        st = []; J = s.jn('jaw')  # chin strap
        for i in range(25):
            a = math.pi * i / 24; x = math.cos(a) * .0755; d = math.sin(a); st.append(V((x, h.y - .035 - d * .052, z + .008 - d ** .55 * (z - J.z + .031))))
        v = [];
        for p in st: v += [p + V((0, -.003, .004)), p + V((0, .003, -.004))]
        o = mesh('strap', v, [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(24)], mat('leather', (.008, .006, .005), .45)); q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = .002; s.hang(o); s.strap = o

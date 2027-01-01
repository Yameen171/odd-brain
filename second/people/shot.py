exec(open('/tmp/claude-0/s/237804757908/scratchpad/bl/setup.py').read())
import time,sys
bpy.ops.preferences.addon_enable(module='cycles')
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
FPS=30; A=26.2; Z=33.6; CUT=31.55
exec(open('/home/user/odd-brain/second/people/people.py').read())
from mathutils import Euler
p=Person(age=.8,weight=.45,muscle=.6,skin=(sys.argv[1] if len(sys.argv)>1 else 'middleage_caucasian_male'),hair='short02',brow='eyebrow009',feats=[('cheek/X-cheek-bones-incr',.5),('cheek/X-cheek-volume-decr',.55),('nose/nose-hump-incr',.45),('eyes/X-eye-bag-incr',.6),('chin/chin-prominent-incr',.3),('head/head-age-incr',.6)])
p.coat(); p.helmet(); p.moustache()
sc=bpy.context.scene; h=p.jn('head').z
T_=lambda t: t-A
fr=lambda t: (t-A)*FPS+1
# ---- the place: brick wall on his right running away down the street, houses, a lamp, mist
def brick(o,sc_=3.2,dark=2.6):
    m=bpy.data.materials.new('brick'); m.use_nodes=True; n=m.node_tree; P=n.nodes['Principled BSDF']; c=n.nodes.new('ShaderNodeTexCoord'); b=n.nodes.new('ShaderNodeTexBrick'); b.inputs['Scale'].default_value=sc_; b.inputs['Color1'].default_value=(.16*dark,.075*dark,.055*dark,1); b.inputs['Color2'].default_value=(.085*dark,.045*dark,.04*dark,1); b.inputs['Mortar'].default_value=(.02,.018,.018,1); b.inputs['Mortar Size'].default_value=.022; b.inputs['Mortar Smooth'].default_value=.3
    z=n.nodes.new('ShaderNodeTexNoise'); z.inputs['Scale'].default_value=7; z.inputs['Detail'].default_value=9; z.inputs['Roughness'].default_value=.7; mx=n.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=.85; rp=n.nodes.new('ShaderNodeValToRGB'); rp.color_ramp.elements[0].position=.35; rp.color_ramp.elements[1].position=.68; rp.color_ramp.elements[0].color=(.12,.11,.11,1)
    K=n.links.new; K(c.outputs['UV'],b.inputs['Vector']); K(c.outputs['UV'],z.inputs['Vector']); K(z.outputs['Fac'],rp.inputs['Fac']); K(b.outputs['Color'],mx.inputs[6]); K(rp.outputs['Color'],mx.inputs[7]); K(mx.outputs[2],P.inputs['Base Color']); P.inputs['Roughness'].default_value=.82
    bm=n.nodes.new('ShaderNodeBump'); bm.inputs['Strength'].default_value=.8; bm.inputs['Distance'].default_value=.02; ad=n.nodes.new('ShaderNodeMath'); ad.operation='MULTIPLY_ADD'; ad.inputs[1].default_value=-1; K(b.outputs['Fac'],ad.inputs[0]); z2=n.nodes.new('ShaderNodeTexNoise'); z2.inputs['Scale'].default_value=55; z2.inputs['Detail'].default_value=5; K(c.outputs['UV'],z2.inputs['Vector']); K(z2.outputs['Fac'],ad.inputs[2]); K(ad.outputs[0],bm.inputs['Height']); K(bm.outputs['Normal'],P.inputs['Normal']); o.data.materials.append(m); return m,mx
def plane(a,b,c,d,uv): 
    o=mesh('plane',[V(q) for q in (a,b,c,d)],[(0,1,2,3)],None,False); l=o.data.uv_layers.new()
    for i,q in enumerate(uv): l.data[i].uv=q
    return o
side=plane((-2.15,-1.9,0),(-5.0,9,0),(-5.0,9,5),(-2.15,-1.9,5),[(0,0),(10.9,0),(10.9,5),(0,5)]); brick(side)
wall=plane((3.2,-1.55,0),(-1.05,-1.55,0),(-1.05,-1.55,4.5),(3.2,-1.55,4.5),[(0,0),(4.25,0),(4.25,4.5),(0,4.5)]); m,mx=brick(wall,3.0)
# chalk on that wall
n=m.node_tree; im=n.nodes.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(S+'/chalk.png'); im.extension='CLIP'; c=n.nodes.new('ShaderNodeTexCoord'); mp=n.nodes.new('ShaderNodeMapping'); mp.vector_type='TEXTURE'; mp.inputs['Location'].default_value=(2.35,1.62,0); mp.inputs['Rotation'].default_value=(0,0,math.radians(3)); mp.inputs['Scale'].default_value=(1.05,.70,1)
K=n.links.new; K(c.outputs['UV'],mp.inputs['Vector']); K(mp.outputs['Vector'],im.inputs['Vector']); gn=n.nodes.new('ShaderNodeTexNoise'); gn.inputs['Scale'].default_value=70; gn.inputs['Detail'].default_value=4; K(c.outputs['UV'],gn.inputs['Vector']); mr=n.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=.36; mr.inputs[2].default_value=.56; mr.inputs[3].default_value=.15; K(gn.outputs['Fac'],mr.inputs[0]); mu=n.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY'; K(im.outputs['Alpha'],mu.inputs[0]); K(mr.outputs[0],mu.inputs[1]); m2=n.nodes.new('ShaderNodeMix'); m2.data_type='RGBA'; K(mu.outputs[0],m2.inputs[0]); K(mx.outputs[2],m2.inputs[6]); m2.inputs[7].default_value=(.8,.78,.72,1); K(m2.outputs[2],n.nodes['Principled BSDF'].inputs['Base Color'])
g=plane((-6,-3,0),(6,-3,0),(6,14,0),(-6,14,0),[(0,0),(12,0),(12,17),(0,17)]); g.data.materials.append(mat('wet',(.02,.022,.03),.28,0,.9,9))
blk=mat('house',(.012,.016,.028),1)
for i in range(7):
    x=-7.5+i*1.5; H=3.2+((i*37)%10)*.16; y=10.5+(i%2)*.8; mesh('house',[V(q) for q in((x,y,0),(x+1.45,y,0),(x+1.45,y,H),(x+.72,y,H+.7),(x,y,H))],[(0,1,2,3,4)],blk,False)
sky=plane((-14,13,-1),(14,13,-1),(14,13,12),(-14,13,12),[(0,0),(1,0),(1,1),(0,1)]); sm=bpy.data.materials.new('sky'); sm.use_nodes=True; q=sm.node_tree; q.nodes.clear(); e=q.nodes.new('ShaderNodeEmission'); o_=q.nodes.new('ShaderNodeOutputMaterial'); gr=q.nodes.new('ShaderNodeValToRGB'); tc=q.nodes.new('ShaderNodeTexCoord'); sp=q.nodes.new('ShaderNodeSeparateXYZ'); q.links.new(tc.outputs['UV'],sp.inputs[0]); q.links.new(sp.outputs[1],gr.inputs[0]); gr.color_ramp.elements[0].color=(.075,.10,.17,1); gr.color_ramp.elements[1].color=(.012,.018,.036,1); gr.color_ramp.elements[1].position=.75; q.links.new(gr.outputs[0],e.inputs[0]); e.inputs[1].default_value=.9; q.links.new(e.outputs[0],o_.inputs[0]); sky.data.materials.append(sm)
def light(q,c,en,r,name='l'):
    d=bpy.data.lights.new(name,'POINT'); d.color=c; d.energy=en; d.shadow_soft_size=r; o=bpy.data.objects.new(name,d); o.location=q; sc.collection.objects.link(o); return o
# a far street lamp, soft in the mist
gl=mat('glow',(1,.62,.25),1,emit=16)
for x,y in((-1.15,4.9),(-5.6,9.4)):
    o=lathe('lamp',[(0,-.12),(.07,-.1),(.10,.1),(0,.14)],gl,12); o.location=(x,y,2.75); q=lathe('post',[(.035,0),(.03,2.6)],blk,8); q.location=(x,y,0); light((x,y-.3,2.7),(1,.6,.28),45,.1)
light((-3,6,7),(.42,.55,1),420,.6,'moon'); light((1.5,1.6,2.5),(.42,.55,1),26,.4,'rim'); light((-1.5,1.0,2.3),(.42,.55,1),40,.4,'rim2'); light((1.0,-2.6,2.2),(.5,.6,1),5,.6,'fill')
# the man in the mist
def figure():
    prof=[(.15,0),(.16,.02),(.15,.4),(.19,.75),(.235,1.0),(.215,1.2),(.25,1.40),(.20,1.50),(.13,1.56),(.10,1.62),(.10,1.70),(.10,1.76),(.095,1.80),(.175,1.805),(.175,1.82),(.112,1.825),(.120,2.10),(0,2.105)]
    o=lathe('him',prof,mat('blackest',(.001,.001,.002),1),28,1,.75); return o
him=figure()
for i in range(0,70):
    t=28.05+i*.035; u=(t-28.05)/2.1
    if u>1: break
    him.location=(.25-1.0*(1-(1-u)**2)+0*(u*2.4),2.75,abs(math.sin(t*5.2))*.03-.01); him.rotation_euler=(0,math.sin(t*5.2)*.025,0); him.keyframe_insert('location',frame=fr(t)); him.keyframe_insert('rotation_euler',frame=fr(t))
# mist in layers, drifting
for k,(y,al) in enumerate(((1.6,.08),(3.0,.34),(5.6,.42),(8.2,.5))):
    o=plane((-9,y,-.2),(7,y,-.2),(7,y,5),(-9,y,5),[(0,0),(1,0),(1,1),(0,1)]); m=bpy.data.materials.new('mist'); m.use_nodes=True; q=m.node_tree; q.nodes.clear(); N=q.nodes.new; K=q.links.new; tc=N('ShaderNodeTexCoord'); mp=N('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.35,1,1); mp.inputs['Location'].default_value=(k*3.1,0,0); mp.inputs['Location'].keyframe_insert('default_value',frame=1); mp.inputs['Location'].default_value=(k*3.1+.5+.1*k,.3,0); mp.inputs['Location'].keyframe_insert('default_value',frame=230); nz=N('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=1.1; nz.inputs['Detail'].default_value=4; sp=N('ShaderNodeSeparateXYZ'); mr=N('ShaderNodeMapRange'); mr.inputs[1].default_value=.9; mr.inputs[2].default_value=.1; m1=N('ShaderNodeMapRange'); m1.inputs[1].default_value=.3; m1.inputs[2].default_value=.72; mu=N('ShaderNodeMath'); mu.operation='MULTIPLY'; m3=N('ShaderNodeMath'); m3.operation='MULTIPLY'; m3.inputs[1].default_value=al; mx=N('ShaderNodeMixShader'); tr=N('ShaderNodeBsdfTransparent'); em=N('ShaderNodeEmission'); em.inputs[0].default_value=(.10,.135,.23,1) if k!=2 else (.17,.15,.17,1); em.inputs[1].default_value=.9; ou=N('ShaderNodeOutputMaterial')
    K(tc.outputs['Object'],mp.inputs[0]); K(mp.outputs[0],nz.inputs['Vector']); K(nz.outputs['Fac'],m1.inputs[0]); K(tc.outputs['UV'],sp.inputs[0]); K(sp.outputs[1],mr.inputs[0]); K(m1.outputs[0],mu.inputs[0]); K(mr.outputs[0],mu.inputs[1]); K(mu.outputs[0],m3.inputs[0]); K(m3.outputs[0],mx.inputs[0]); K(tr.outputs[0],mx.inputs[1]); K(em.outputs[0],mx.inputs[2]); K(mx.outputs[0],ou.inputs[0]); o.data.materials.append(m); o.visible_shadow=False; o.visible_diffuse=False; o.visible_glossy=False
# ---- lantern
iron=mat('iron',(.012,.013,.016),.45,.8); lan=bpy.data.objects.new('lantern',None); sc.collection.objects.link(lan)
for nme,prof,mt in(('base',[(0,-.085),(.05,-.085),(.052,-.07),(.04,-.065)],iron),('cap',[(.044,.065),(.052,.07),(.030,.10),(.016,.125),(0,.127)],iron),('flame',[(0,-.045),(.011,-.03),(.013,-.015),(.006,.012),(0,.03)],mat('flame',(1,.58,.2),1,emit=14))): o=lathe(nme,prof,mt,24); o.parent=lan
gz=bpy.data.materials.new('glass'); gz.use_nodes=True; P=gz.node_tree.nodes['Principled BSDF']; P.inputs['Base Color'].default_value=(.25,.13,.05,1); P.inputs['Alpha'].default_value=.07; P.inputs['Roughness'].default_value=.05; o=lathe('glass',[(.040,-.066),(.045,0),(.040,.066)],gz,24); o.parent=lan; o.visible_shadow=False
for k in range(4): a=math.pi*(k/2+.25); o=lathe('bar',[(.0022,-.07),(.0022,.07)],iron,6); o.location=(math.cos(a)*.046,math.sin(a)*.046,0); o.parent=lan
hv=[];hf=[]
for i in range(17): a=math.pi*i/16; hv+=[V((math.cos(a)*.046,-.002,.07+math.sin(a)*.085)),V((math.cos(a)*.046,.002,.07+math.sin(a)*.085))]
o=mesh('handle',hv,[(2*i,2*i+1,2*i+3,2*i+2) for i in range(16)],iron); q=o.modifiers.new('t','SOLIDIFY'); q.thickness=.003; o.parent=lan
fl=light((0,0,0),(1,.60,.30),9,.03,'flamelight'); fl.parent=lan
# ---- arms: hands go where they are told, elbows bend by themselves
for sd in 'LR':
    for bn in('upperarm02','lowerarm02'):
        b=p.rig.pose.bones[f'{bn}.{sd}']; b.lock_ik_x=b.lock_ik_y=b.lock_ik_z=True
hand={}
for sd,sx in(('L',1),('R',-1)):
    e=bpy.data.objects.new('ik'+sd,None); sc.collection.objects.link(e); pl=bpy.data.objects.new('pole'+sd,None); sc.collection.objects.link(pl); pl.location=(sx*.75,.45,1.0); c=p.rig.pose.bones[f'lowerarm02.{sd}'].constraints.new('IK'); c.target=e; c.chain_count=4; hand[sd]=e
E_=lambda o,t,q: (setattr(o,'location',V(q)),o.keyframe_insert('location',frame=fr(t)))
low=(.24,-.46,h-.33); mid=(.25,-.47,h-.33); up=(.33,-.52,h-.02)
for t,q in((A-.5,low),(27.2,(.20,-.47,h-.31)),(27.9,(.25,-.45,h-.34)),(28.3,(.25,-.44,h-.34)),(28.95,(.30,-.36,h-.36)),(30.0,(.30,-.37,h-.37)),(30.75,mid),(31.4,up),(32.3,(.28,-.56,h+.03)),(33.2,(.40,-.57,h+.05)),(Z,(.41,-.57,h+.05))): E_(hand['L'],t,q)
E_(hand['R'],A,(-.30,-.10,.95))
for sd in 'L':
    for f in range(2,6):
        for k,a in((1,55),(2,70),(3,45)):
            b=p.rig.pose.bones.get(f'finger{f}-{k}.{sd}')
            if b: b.rotation_mode='XYZ'; b.rotation_euler=(math.radians(a),0,0)
# the lantern hangs from the hand and swings late
import numpy as np
NF=int((Z-A)*FPS)+2; ob=[None]*NF
# ---- head, neck, eyes: eyes first, then the head, then the shoulders
B=lambda n,ks: [p.bone(n,t-A,e) for t,e in ks]
def turn(ks):  # (t, side, down): side + = towards his left
    for t,sd,dn in ks:
        for n_,w,lag in(('head',.45,0),('neck02',.3,.05),('neck01',.25,.08)): p.bone(n_,t+lag-A,(dn*w,sd*w,0))
turn([(A-.3,16,13),(27.5,8,17),(28.42,8,16),(28.95,62,2),(29.5,60,1),(30.25,58,2),(30.85,4,10),(31.45,6,-9),(Z,8,-12)])
B('spine01',[(A-.3,(5,0,0)),(28.5,(5,0,0)),(29.15,(1,12,0)),(30.35,(1,12,0)),(31.0,(3,0,0)),(31.6,(-2,0,0)),(Z,(-3,0,0))])
for sd in 'LR': B('eye.'+sd,[(A-.3,(10,2,0)),(27.0,(11,-5,0)),(27.9,(10,2,0)),(28.16,(9,2,0)),(28.26,(-2,26,0)),(28.6,(-2,26,0)),(28.95,(0,6,0)),(29.4,(0,10,0)),(29.9,(0,-4,0)),(30.42,(0,-22,0)),(30.9,(4,0,0)),(31.15,(-12,0,0)),(Z,(-9,0,0))])
# face
def F(t,**k): p.face(t-A,**k)
base=dict(eye_closure=.10,eye_opened_up=0,eyebrows_down=.35,eyebrows_inner_up=.1,eyebrows_up=0,mouth_open=0,mouth_compression=.25,mouth_depression=.25,nose_compression=.1,mouth_parling=0)
F(A-.3,**base); F(28.1,**base); F(28.35,**{**base,'eye_closure':0,'eye_opened_up':.55,'eyebrows_down':0,'eyebrows_inner_up':.5,'mouth_compression':0}); F(29.05,**{**base,'eye_closure':0,'eye_opened_up':.9,'eyebrows_down':.1,'eyebrows_inner_up':.8,'eyebrows_up':.3,'mouth_open':.28,'mouth_compression':0,'mouth_depression':.4}); F(30.2,**{**base,'eye_closure':0,'eye_opened_up':.7,'eyebrows_down':.2,'eyebrows_inner_up':.7,'mouth_open':.18,'mouth_compression':0,'mouth_depression':.4}); F(30.9,**{**base,'eyebrows_inner_up':.35}); F(31.5,**{**base,'eye_closure':0,'eye_opened_up':.8,'eyebrows_down':0,'eyebrows_inner_up':.6,'eyebrows_up':.5,'mouth_open':.35,'mouth_compression':0})
for t in(26.75,30.55): F(t-.07,eye_closure=.1); F(t,eye_closure=1); F(t+.05,eye_closure=1); F(t+.14,eye_closure=.05)
# ---- cameras
cam=[]
for nme,lens,fs in(('c1',50,2.0),('c2',34,3.2)):
    c=bpy.data.cameras.new(nme); c.lens=lens; c.sensor_fit='VERTICAL'; c.sensor_height=36; c.dof.use_dof=True; c.dof.aperture_fstop=fs; o=bpy.data.objects.new(nme,c); sc.collection.objects.link(o); cam.append(o)
def look(o,t,frm,to,foc=None):
    o.location=V(frm); d=V(to)-V(frm); o.rotation_mode='QUATERNION'; o.rotation_quaternion=d.to_track_quat('-Z','Y'); o.keyframe_insert('location',frame=fr(t)); o.keyframe_insert('rotation_quaternion',frame=fr(t)); o.data.dof.focus_distance=foc or d.length; o.data.dof.keyframe_insert('focus_distance',frame=fr(t))
hd=V((0,-.10,h+.03))
N_=lambda t,k: (math.sin(t*1.3+k)+math.sin(t*2.9+k*2)*.4)*.0035
t=A
while t<=Z+.05:
    u=(t-A)/(CUT-A); s=u*u*(3-2*u) if u<1 else 1; o=V((.58-s*.18+N_(t,0),-1.50+s*.34+N_(t,2),h-.30+s*.20+N_(t,4))); look(cam[0],t,o,hd+V((.06-s*.015,0,-.13+s*.095)),(hd-o).length-.02)
    w=(t-CUT)/(Z-CUT); o=V((.22+w*.10+N_(t,1)*1.6,1.02-w*.42,h+.12+N_(t,3)*1.6)); look(cam[1],t,o,V((.52,-1.55,h+.10)),None); t+=.1
mk=sc.timeline_markers; a=mk.new('a',frame=1); a.camera=cam[0]; a=mk.new('b',frame=round(fr(CUT))); a.camera=cam[1]; sc.camera=cam[0]
# lantern physics from the moving hand
sc.render.fps=FPS; sc.frame_start=1; sc.frame_end=NF-1; PB=p.rig.pose.bones; pos=[]
for f in range(1,NF+1): sc.frame_set(f); m_=p.rig.matrix_world@PB['finger3-1.L'].tail; pos.append(m_.copy())
an=V((0,0)); ve=V((0,0)); pv=pos[0]; lv=V((0,0,0))
for f in range(NF):
    v=(pos[f]-pv)*FPS; ac=(v-lv)*FPS if f>1 else V((0,0,0)); pv=pos[f]; lv=v
    for _ in range(4): 
        for k in(0,1): ve[k]+=(-46*an[k]-max(-9,min(9,ac[k]))*2.2-1.6*ve[k])/FPS/4; an[k]+=ve[k]/FPS/4
    lan.rotation_euler=(-an[1],an[0],.3); R=Euler(lan.rotation_euler).to_matrix(); lan.location=pos[f]-R@V((0,0,.150)); lan.keyframe_insert('location',frame=f+1); lan.keyframe_insert('rotation_euler',frame=f+1); fl.data.energy=(15 if f<160 else 26)*(1+.05*math.sin(f*.9)+.04*math.sin(f*2.1)); fl.data.keyframe_insert('energy',frame=f+1)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.02,.03,.07,1); w.node_tree.nodes['Background'].inputs[1].default_value=.22
sc.render.engine='CYCLES'; sc.cycles.samples=16; sc.cycles.use_denoising=True; sc.cycles.max_bounces=4; sc.cycles.caustics_reflective=False; sc.cycles.caustics_refractive=False; sc.render.use_persistent_data=True; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.render.use_motion_blur=False
sc.render.resolution_x=720; sc.render.resolution_y=1280
bpy.ops.wm.save_as_mainfile(filepath=S+'/'+(sys.argv[2] if len(sys.argv)>2 else 'shot')+'.blend')

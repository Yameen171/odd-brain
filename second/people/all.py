import bpy,sys,time,os
S='/tmp/claude-0/s/237804757908/scratchpad/bl'; os.makedirs(S+'/out2',exist_ok=True)
bpy.ops.preferences.addon_enable(module='cycles'); bpy.ops.wm.open_mainfile(filepath=S+'/shot.blend'); sc=bpy.context.scene; sc.cycles.samples=10; n=sc.frame_end
for st in (1,3,2,4):
    for f in range(st,n+1,4):
        p=f'{S}/out2/{f:04d}.png'
        if os.path.exists(p): continue
        sc.frame_set(f); sc.render.filepath=p; bpy.ops.render.render(write_still=True)
open(S+'/out2/done','w').write('ok')

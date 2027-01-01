import sys,os
S='/tmp/claude-0/s/237804757908/scratchpad/bl'
import bpy
U=bpy.utils.user_resource('EXTENSIONS',path='user_default',create=True)
if not os.path.exists(U+'/mpfb'): os.symlink(S+'/src/mpfb2/src/mpfb',U+'/mpfb')
import addon_utils
r=bpy.context.preferences.extensions.repos
if 'user_default' not in [q.module for q in r]: r.new(name='User Default',module='user_default',custom_directory='')
addon_utils.extensions_refresh()
bpy.ops.preferences.addon_enable(module='bl_ext.user_default.mpfb')
import importlib
def M(p,k): return getattr(importlib.import_module('bl_ext.user_default.mpfb.'+p),k)
L=M('services.locationservice','LocationService'); H=M('services.humanservice','HumanService'); T=M('services.targetservice','TargetService'); O=M('entities.objectproperties','HumanObjectProperties')

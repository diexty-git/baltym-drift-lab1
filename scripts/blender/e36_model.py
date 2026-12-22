"""BMW E36 325i coupe - game panel preview.
Front is +Y, up is +Z. Studio wheels stand in for the configurable in-game wheels.
"""
import bpy, math
from mathutils import Vector
from pathlib import Path

ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/"garage"; OUT.mkdir(parents=True,exist_ok=True)
bpy.ops.object.select_all(action="SELECT"); bpy.ops.object.delete(use_global=False)
for m in list(bpy.data.materials): bpy.data.materials.remove(m)

def mat(n,c,metal=0,rough=.32):
    m=bpy.data.materials.new(n); m.diffuse_color=(*c,1); m.use_nodes=True
    p=m.node_tree.nodes.get("Principled BSDF"); p.inputs["Base Color"].default_value=(*c,1)
    p.inputs["Metallic"].default_value=metal; p.inputs["Roughness"].default_value=rough
    return m
blue=mat("Estoril blue metallic",(0.018,.105,.27),.68,.23)
glass=mat("Smoked glass",(.008,.018,.026),.28,.13)
black=mat("Black trim",(.012,.016,.02),.12,.34)
rubber=mat("Tyre rubber",(.009,.011,.014),0,.8)
silver=mat("Brushed aluminium",(.48,.53,.58),.82,.22)
lens=mat("Headlamp glass",(.72,.83,.92),.45,.12)
red=mat("Tail lamp red",(.48,.008,.014),.2,.18)
amber=mat("Indicator amber",(1,.22,.012),.12,.2)
dark=mat("Grille shadow",(.003,.005,.007),.05,.48)

def mesh(n,v,f,m,smooth=False):
    me=bpy.data.meshes.new(n); me.from_pydata(v,[],f); me.materials.append(m); me.update()
    ob=bpy.data.objects.new(n,me); bpy.context.collection.objects.link(ob)
    if smooth:
        for p in me.polygons: p.use_smooth=True
    return ob
def cube(n,loc,scale,m,bev=.03):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc); o=bpy.context.object; o.name=n
    o.dimensions=scale; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(m)
    if bev:
        b=o.modifiers.new("Rounded stamped edges","BEVEL"); b.width=bev; b.segments=4
        o.modifiers.new("Weighted normals","WEIGHTED_NORMAL")
    return o
def line(n,pts,m,r=.012,cyclic=False):
    c=bpy.data.curves.new(n,"CURVE"); c.dimensions="3D"; c.resolution_u=16; c.bevel_depth=r; c.bevel_resolution=4
    s=c.splines.new("POLY"); s.points.add(len(pts)-1)
    for p,v in zip(s.points,pts): p.co=(*v,1)
    s.use_cyclic_u=cyclic; o=bpy.data.objects.new(n,c); bpy.context.collection.objects.link(o); o.data.materials.append(m); return o
from math import sin, cos, pi

def disc(name,pos,r,d,material,front=False):
    bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=r,depth=d,location=pos,
        rotation=(pi/2,0,0) if front else (0,pi/2,0))
    o=bpy.context.object
    o.name=name
    o.data.materials.append(material)
    return o

import json, subprocess
batches=json.loads(subprocess.check_output(['node',str(ROOT/'scripts/blender/e36-mesh.mjs')]))
def xyz(p):
    x,y,z=p
    return (x,-z,y)
def chunks(a):
    return [a[i:i+3] for i in range(0,len(a),3)]
for key,m in dict(paint=blue,metal=silver,trim=black,glass=glass,emissive=lens,brakes=red,reversing=lens).items():
    batch=batches[key]
    if batch['p']:
        mesh(key,[xyz(p) for p in chunks(batch['p'])],chunks(batch['idx']),m,True)
    for kind,*args in batch['primitives']:
        if kind=='face':
            pts,color=args
            mesh(key,[xyz(p) for p in pts],[list(range(len(pts)))],amber if color==0xe6791b else blue if color==0x168eda else lens if color==0xffffff and key=="trim" else m)
        elif kind=='pipe':
            line(key,[xyz(p) for p in args[:2]],m,args[2])
        else:
            x,y,z,w,h,d,color,*params=args
            o=cube(key,(x,-z,y),(w,d,h),m,params[1] if len(params)>1 else 0)
            if params and params[0]: o.rotation_euler.z=params[0][1]
cube("Floor pan",(0,-.15,.28),(1.2,3.7,.23),black)
for a in [-1,1]:
    for y in [1.128,-1.296]:
        disc("Liner",(a*.51,y,.31),.339,.08,black)
        tyre=disc("Tyre",(a*.716,y,.298),.298,.224,rubber)
        b=tyre.modifiers.new("Sidewall","BEVEL")
        b.width=.034
        b.segments=5
        for x,r,d,m in [(.842,.235,.018,silver),(.852,.213,.008,dark),(.859,.164,.006,black),(.88,.054,.023,silver),(.895,.031,.009,black)]:
            disc("Alloy",(a*(x-.017),y,.298),r,d,m)
        for i in range(10):
            t=i*pi/5
            o=cube("Spoke",(a*.851,y+.127*cos(t),.298+.127*sin(t)),(.027,.197,.028),silver,.009)
            o.rotation_euler.x=t
floor=mat("Studio floor",(.018,.024,.034),.1,.55)
cube("Studio floor",(0,0,-.04),(1200,1200,.08),floor,.005)
scene=bpy.context.scene
scene.world.color=(.18,.18,.18)
bpy.ops.object.camera_add(location=(5.65,5.3,2.16)); cam=bpy.context.object; cam.name="Front three quarter camera"
cam.rotation_euler=(Vector((0,-.16,.71))-cam.location).to_track_quat("-Z","Y").to_euler(); cam.data.lens=55; scene.camera=cam
for loc,power,size in [((0,5,2.4),650,3),((4,1,6),1050,5),((-4,-2,4),850,4),((0,-5,5),1100,4)]:
    bpy.ops.object.light_add(type="AREA",location=loc); l=bpy.context.object
    l.data.energy=power; l.data.shape="DISK"; l.data.size=size
    l.rotation_euler=(Vector((0,0,.7))-l.location).to_track_quat("-Z","Y").to_euler()
scene.render.engine="CYCLES"; scene.cycles.use_denoising=False; scene.cycles.samples=48
scene.render.resolution_x=1600; scene.render.resolution_y=1000; scene.render.resolution_percentage=100
scene.render.image_settings.file_format="PNG"; scene.render.filepath=str(OUT/"BMW-E36-325i-preview.png")
scene.camera.data.dof.use_dof=False; scene.view_settings.view_transform="AgX"
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/"BMW-E36-325i.blend"))
bpy.ops.render.render(write_still=True)
print("Created revised BMW E36 coupe shape study",flush=True)

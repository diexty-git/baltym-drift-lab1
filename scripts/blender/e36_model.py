"""BMW E36 325i coupe - second, shape-focused procedural model study.
Front is +Y, up is +Z. This is a Blender source study, not yet a game-ready asset.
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

def loft(name,sections,material):
    v=[]
    for y,w,b,t in sections:
        v.extend([(-w,y,b),(-w,y,t),(w,y,t),(w,y,b)])
    f=[(3,2,1,0)]
    for i in range(0,len(v)-4,4):
        for j in range(4):
            k=(j+1)%4
            f.append((i+j,i+k,i+4+k,i+4+j))
    f.append(tuple(range(len(v)-4,len(v))))
    return mesh(name,v,f,material)

shell=loft("Monocoque",[(-2.16,.81,.16,.89),(-1.96,.855,.15,.91),
    (-1.4,.855,.15,.925),(.91,.855,.15,.87),(1.85,.855,.15,.794),(2.14,.81,.16,.76)],blue)
axles=(-1.28,1.42)
for y in axles:
    cut=disc("Arch tool",(0,y,.31),.349,2.1,dark)
    bpy.context.view_layer.objects.active=shell
    mod=shell.modifiers.new("Wheel opening","BOOLEAN")
    mod.operation="DIFFERENCE"
    mod.object=cut
    bpy.ops.object.modifier_apply(modifier=mod.name)
    bpy.data.objects.remove(cut,do_unlink=True)
    disc("Wheel well",(0,y,.31),.346,1.21,dark)
bevel=shell.modifiers.new("Panel radii","BEVEL")
bevel.width=.022
bevel.segments=4
shell.modifiers.new("Normals","WEIGHTED_NORMAL")

# Shared glass and pillar corners
for a in (-1,1):
    def panel(n,pts,m):
        return mesh(n,pts,[tuple(range(len(pts)))],m)
    A=(a*.812,.96,.859)
    B=(a*.652,.245,1.301)
    C=(a*.652,-.871,1.301)
    D=(a*.812,-1.62,.90)
    panel("Side frame",[A,B,C,D],blue)
    def side(y,z):
        return (a*(.655+.367*(1.301-z)),y,z)
    # Plane of the side glass
    panel("Quarter surround",[side(y,z) for y,z in [(.94,.865),(.24,1.3),(-.87,1.3),(-1.59,.885)]],blue)
    for outline in [[(.793,.91),(.208,1.264),(-.418,1.264),(-.418,.93)],
                    [(-.472,.931),(-.472,1.264),(-.819,1.264),(-1.328,.997),(-1.23,.944)]]:
        pts=[(x+a*.019,y,z) for x,y,z in [side(*p) for p in outline]]
        panel("Tinted window",pts,glass)
        line("Window seal",pts,black,.014,True)
    for p,q in [(A,B),(B,C),(C,D)]:
        line("Pillar",[p,q],blue,.032)
    line("Door gap",[(a*.857,y,z) for y,z in [(.843,.854),(.843,.24),(.77,.194),(-.37,.194),(-.447,.26),(-.447,.886)]],dark,.004)
    cube("Handle",(a*.86,-.279,.754),(.024,.158,.039),black,.012)
    cube("Rocker",(a*.838,.07,.159),(.084,2.075,.084),blue,.018)
    cube("Door strip",(a*.855,.07,.495),(.027,2.218,.05),black,.009)
    line("Shoulder crease",[(a*.856,y,z) for y,z in [(-1.94,.828),(.91,.789),(1.853,.733)]],blue,.009)
    line("Mirror stalk",[side(.69,.933),(a*.946,.66,.934)],black,.027)
    cube("Mirror",(a*.969,.65,.967),(.193,.124,.101),blue,.043)
    line("Bonnet seam",[(a*.62,.927,.871),(a*.532,1.85,.795),(a*.511,2.133,.761)],dark,.004)
    for y in axles:
        line("Arch lip",[(a*.852,y+.351*cos(t),.31+.351*sin(t)) for t in [-.394+i*3.93/48 for i in range(49)]],blue,.014)
        tyre=disc("Tyre",(a*.733,y,.31),.31,.224,rubber)
        b=tyre.modifiers.new("Sidewall","BEVEL")
        b.width=.034
        b.segments=5
        for x,r,d,m in [(.842,.235,.018,silver),(.852,.213,.008,dark),(.859,.164,.006,black),(.88,.054,.023,silver),(.895,.031,.009,black)]:
            disc("Alloy",(a*x,y,.31),r,d,m)
        for i in range(10):
            t=i*pi/5
            o=cube("Spoke",(a*.868,y+.127*cos(t),.31+.127*sin(t)),(.027,.197,.028),silver,.009)
            o.rotation_euler.x=t
    x=a*.478
    cube("Light housing",(x,2.151,.633),(.425,.036,.155),black,.018)
    for offset in (-.094,.094):
        for yy,r,m in [(2.17,.066,silver),(2.174,.054,glass),(2.18,.042,lens)]:
            disc("Projector",(x+offset,yy,.633),r,.008,m,True)
    cube("Corner lamp",(a*.748,2.139,.633),(.104,.052,.149),amber,.017)
    for yy,w,h,m in [(2.154,.218,.14,silver),(2.163,.20,.122,dark)]:
        cube("Kidney",(a*.123,yy,.63),(w,.026,h),m,.012)
    for i in range(7):
        cube("Slat",(a*(.047+.025*i),2.178,.63),(.009,.009,.114),black,.003)
    cube("Fog",(a*.596,2.224,.276),(.196,.025,.077),lens,.01)
    cube("Tail",(a*.596,-2.16,.697),(.399,.042,.175),red,.024)
    cube("Rear signal",(a*.69,-2.184,.735),(.193,.012,.065),amber,.005)
for y,z,top in [(.96,.859,.245),(-1.62,.90,-.871)]:
    panel("Windscreen",[(-.812,y,z),(.812,y,z),(.652,top,1.301),(-.652,top,1.301)],glass)
cube("Roof",(0,-.313,1.313),(1.347,1.169,.065),blue,.032)
for a in (-1,1):
    cube("Bumper",(0,a*2.114,.331),(1.687,.225,.381),blue,.059)
    cube("Rub strip",(0,a*2.132,.456),(1.703,.222,.067),black,.029)
    cube("Lip",(0,a*2.128,.145),(1.707,.228,.049),black,.019)
cube("Intake",(0,2.226,.271),(.846,.019,.153),dark,.009)
for z in (.234,.27,.306):
    cube("Louvre",(0,2.237,z),(.832,.011,.009),black,.003)
floor=mat("Studio floor",(.018,.024,.034),.1,.55)
cube("Studio floor",(0,0,-.04),(200,200,.08),floor,.005)
scene=bpy.context.scene
scene.world.color=(.18,.18,.18)
bpy.ops.object.camera_add(location=(5.2,6.3,2.65)); cam=bpy.context.object; cam.name="Front three quarter camera"
cam.rotation_euler=(Vector((0,0,.78))-cam.location).to_track_quat("-Z","Y").to_euler(); cam.data.lens=55; scene.camera=cam
for loc,power,size in [((4,4,6),2100,5),((-4,-2,4),1500,4),((0,-5,5),1700,4)]:
    bpy.ops.object.light_add(type="AREA",location=loc); l=bpy.context.object
    l.data.energy=power; l.data.shape="DISK"; l.data.size=size
    l.rotation_euler=(Vector((0,0,.7))-l.location).to_track_quat("-Z","Y").to_euler()
scene.render.engine="CYCLES"; scene.cycles.use_denoising=False; scene.cycles.samples=32
scene.render.resolution_x=1600; scene.render.resolution_y=1000; scene.render.resolution_percentage=100
scene.render.image_settings.file_format="PNG"; scene.render.filepath=str(OUT/"BMW-E36-325i-preview.png")
scene.camera.data.dof.use_dof=False; scene.view_settings.view_transform="AgX"
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/"BMW-E36-325i.blend"))
bpy.ops.render.render(write_still=True)
print("Created revised BMW E36 coupe shape study",flush=True)

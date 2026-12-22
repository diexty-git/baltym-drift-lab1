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
def rounded_rect_front(n,x,y,z,w,h,depth,m):
    o=cube(n,(x,y,z),(w,depth,h),m,min(w,h)*.18)
    return o

# E36 coupe proportions: long bonnet, swept windscreen, low roof, distinct C-pillar and short boot.
# Side shell is a shaped, subtly crowned panel rather than a paper-flat silhouette.
stations=[
 (2.43,.78,.57),(2.34,.83,.78),(2.02,.86,.88),(1.60,.87,.94),
 (1.30,.84,1.02),(1.08,.79,1.37),(.73,.76,1.48),
 (.20,.76,1.49),(-.48,.77,1.47),(-.82,.80,1.39),
 (-1.13,.85,1.06),(-1.48,.86,.96),(-2.10,.82,.87),(-2.38,.77,.68),(-2.40,.75,.55)
]
# Body side silhouette with arch cutouts, both sides; curved cross-width profile gives shoulder and sill volume.
for side in (-1,1):
    outline=[(2.42,.55),(2.40,.76),(2.08,.87),(1.60,.92),(1.30,1.00),(1.08,1.36),
             (.74,1.47),(.20,1.48),(-.48,1.46),(-.82,1.38),(-1.13,1.04),(-1.55,.94),
             (-2.12,.84),(-2.38,.68),(-2.40,.55),(-1.78,.43)]
    # arches are integrated into lower contour, not drawn as detached semicircles
    lower=[]
    for center in (-1.18,1.18):
        for i in range(25):
            a=math.pi-math.pi*i/24
            lower.append((center+.49*math.cos(a),.43+.49*math.sin(a)))
    outline += [(-.68,.43),(.68,.43)] + lower[25:] + [(1.78,.43)]
    # remove duplicate / sort contour order manually in rear-to-front direction
    contour=[(-2.40,.55),(-2.38,.68),(-2.12,.84),(-1.55,.94),(-1.13,1.04),
             (-.82,1.38),(-.48,1.46),(.20,1.48),(.74,1.47),(1.08,1.36),
             (1.30,1.00),(1.60,.92),(2.08,.87),(2.40,.76),(2.42,.55),
             (1.78,.43)]
    # arch at front, moving from rear edge to front edge
    for i in range(25):
        a=math.pi-math.pi*i/24
        contour.append((1.18+.49*math.cos(a),.43+.49*math.sin(a)))
    contour += [(.68,.43),(-.68,.43)]
    for i in range(25):
        a=math.pi-math.pi*i/24
        contour.append((-1.18+.49*math.cos(a),.43+.49*math.sin(a)))
    contour += [(-1.78,.43)]
    # y,z outline extruded into a subtly convex outer skin
    verts=[]
    for y,z in contour:
        shoulder=max(0,min(1,(z-.43)/.75))
        x=side*(.80 + .045*math.sin(shoulder*math.pi) + .018*max(0,(z-.95)))
        verts.append((x,y,z))
    ob=mesh(("Left" if side<0 else "Right")+" sculpted body side",verts,[tuple(range(len(verts)))],blue)
    sol=ob.modifiers.new("Panel thickness","SOLIDIFY"); sol.thickness=.035
    bev=ob.modifiers.new("Soft body edges","BEVEL"); bev.width=.018; bev.segments=3
    # wheel arch lips follow body surface
    for center in (-1.18,1.18):
        pts=[]
        for i in range(33):
            a=math.pi-math.pi*i/32
            pts.append((side*.852,center+.515*math.cos(a),.43+.515*math.sin(a)))
        line("Rolled wheel arch lip",pts,blue,.018)
    # Large frameless coupe door glass, rear quarter glass, and black seals
    def pane(name, yz):
        coords=[(side*.815,y,z) for y,z in yz]
        mesh(name,coords,[(0,1,2,3)],glass)
        line(name+" rubber seal",coords,black,.014,True)
    pane("E36 long door glass",[(.92,1.02),(.78,1.39),(-.48,1.37),(-.57,1.02)])
    pane("E36 rear quarter window",[(-.62,1.03),(-.78,1.35),(-.88,1.32),(-1.10,1.05)])
    line("Door shut line",[(side*.845,.88,.98),(side*.845,.82,.72),(side*.845,.72,.48),(side*.845,-.50,.46),(side*.845,-.59,.60),(side*.845,-.56,.99)],black,.006)
    cube("Flush door handle",(side*.855,.10,.96),(.025,.18,.035),silver,.012)
    # E36 mirror with a tapered stalk and rounded housing
    line("Mirror stalk",[(side*.80,.91,1.04),(side*.91,.94,1.07)],black,.025)
    cube("E36 side mirror",(side*.94,.96,1.10),(.19,.25,.12),black,.05)
    # crisp sill and shoulder crease
    line("Side character crease",[(side*.84,1.65,.84),(side*.87,.7,.87),(side*.87,-.6,.86),(side*.84,-1.7,.79)],blue,.018)

# Crowned top panels with cross-section curvature.
def top_panel(name,y0,y1,w0,w1,z0,z1,crown=.07,rows=28):
    v=[]; f=[]
    for j in range(rows+1):
        t=j/rows; y=y0+(y1-y0)*t; w=w0+(w1-w0)*t; z=z0+(z1-z0)*t
        for i in range(17):
            u=-1+2*i/16; v.append((u*w,y,z+crown*(1-u*u)))
    for j in range(rows):
        for i in range(16):
            a=j*17+i; f.append((a,a+1,a+18,a+17))
    o=mesh(name,v,f,blue,True)
    sub=o.modifiers.new("Panel surface smoothing","SUBSURF"); sub.levels=1
    return o
top_panel("Long sculpted bonnet",1.24,2.38,.79,.73,.96,.72,.075)
top_panel("Low E36 coupe roof",-.84,.80,.72,.72,1.43,1.47,.055)
top_panel("Short raised boot lid",-2.38,-1.22,.73,.79,.70,1.00,.055)
# Windscreen and rear screen, with painted frame borders
mesh("Sloped windscreen",[(-.70,1.10,1.47),(.70,1.10,1.47),(.77,1.72,.97),(-.77,1.72,.97)],[(0,1,2,3)],glass)
mesh("Rear coupe screen",[(-.70,-1.20,1.00),(.70,-1.20,1.00),(.69,-.83,1.43),(-.69,-.83,1.43)],[(0,1,2,3)],glass)
for s in (-1,1):
    line("Slim A pillar",[(s*.76,1.72,.96),(s*.70,1.10,1.48)],blue,.055)
    line("E36 C pillar",[(s*.69,-.83,1.43),(s*.78,-1.22,1.00)],blue,.065)
    line("Roof drip moulding",[(s*.72,-.83,1.46),(s*.73,-.1,1.50),(s*.72,.80,1.49)],black,.012)

# Front fascia: low, wide E36 face, twin kidney grilles and paired projector lamps.
cube("Front bumper cover",(0,2.37,.49),(1.78,.26,.30),blue,.105)
cube("Front lower valance",(0,2.39,.34),(1.58,.12,.13),black,.045)
cube("Front lip spoiler",(0,2.43,.265),(1.70,.12,.055),black,.022)
# Twin kidney grilles as tall narrow rounded openings, with vertical ribs.
for x in (-.105,.105):
    cube("Kidney chrome surround",(x,2.515,.795),(.17,.045,.30),silver,.055)
    cube("Kidney dark insert",(x,2.542,.795),(.135,.025,.265),dark,.045)
    for k in range(6):
        cube("Kidney vertical rib",(x-.047+k*.0188,2.56,.795),(.008,.012,.235),silver,.003)
# Headlamp housings: broad horizontal E36 glass units with two circular reflectors each
for s in (-1,1):
    x=s*.55
    cube("E36 headlamp black gasket",(x,2.485,.79),(.48,.055,.265),black,.055)
    cube("E36 clear headlamp lens",(x,2.52,.79),(.435,.025,.225),lens,.045)
    for dx in (-.105,.105):
        bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=.078,depth=.018,location=(x+dx,2.54,.79),rotation=(math.pi/2,0,0))
        o=bpy.context.object; o.name="Twin projector reflector"; o.data.materials.append(silver)
        for p in o.data.polygons: p.use_smooth=True
    cube("Front corner indicator",(s*.82,2.47,.68),(.12,.05,.10),amber,.025)
    # Rear E36 tail lamp blocks
    cube("Rear lamp gasket",(s*.66,-2.405,.73),(.32,.055,.22),black,.035)
    cube("Rear red lamp lens",(s*.66,-2.44,.74),(.285,.025,.18),red,.025)
    cube("Rear amber indicator",(s*.76,-2.46,.74),(.075,.018,.13),amber,.012)
cube("Rear bumper",(0,-2.40,.48),(1.76,.24,.27),blue,.09)
cube("Rear lower valance",(0,-2.42,.32),(1.55,.13,.12),black,.035)
# Kidney/bumper detailing and side skirts
for s in (-1,1): cube("M-tech inspired side skirt",(s*.83,0,.34),(.10,1.30,.12),black,.035)
cube("Underbody",(0,0,.27),(1.45,3.8,.12),black,.04)

# Wheels: wider performance tyres, five-spoke alloys, properly exposed at all four corners.
for y in (-1.18,1.18):
  for s in (-1,1):
    bpy.ops.mesh.primitive_torus_add(major_radius=.365,minor_radius=.105,major_segments=64,minor_segments=16,location=(s*.875,y,.43),rotation=(0,math.pi/2,0))
    tire=bpy.context.object; tire.name="225 45 R17 tyre"; tire.data.materials.append(rubber)
    bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=.285,depth=.105,location=(s*.91,y,.43),rotation=(0,math.pi/2,0))
    rim=bpy.context.object; rim.name="E36 five spoke alloy"; rim.data.materials.append(silver)
    for p in rim.data.polygons: p.use_smooth=True
    for k in range(5):
      a=2*math.pi*k/5
      line("Alloy spoke",[(s*.975,y,.43),(s*.975,y+.245*math.cos(a),.43+.245*math.sin(a))],silver,.027)
    bpy.ops.mesh.primitive_cylinder_add(vertices=32,radius=.067,depth=.025,location=(s*.99,y,.43),rotation=(0,math.pi/2,0))
    bpy.context.object.name="Wheel centre cap"; bpy.context.object.data.materials.append(black)

# Studio setup: three-quarter front view, with a second orthographic side camera stored in the file.
floor=mat("Studio floor",(.018,.024,.034),.1,.55)
cube("Studio floor",(0,0,-.055),(200,200,.08),floor,.005)
scene=bpy.context.scene
scene.world.color=(.18,.18,.18)
bpy.ops.object.camera_add(location=(7.1,8.0,4.0)); cam=bpy.context.object; cam.name="Front three quarter camera"
cam.rotation_euler=(Vector((0,0,.78))-cam.location).to_track_quat("-Z","Y").to_euler(); cam.data.lens=55; scene.camera=cam
for loc,power,size in [((4,4,6),2100,5),((-4,1,4),1500,4),((0,-5,5),1700,4)]:
    bpy.ops.object.light_add(type="AREA",location=loc); l=bpy.context.object
    l.data.energy=power; l.data.shape="DISK"; l.data.size=size
    l.rotation_euler=(Vector((0,0,.7))-l.location).to_track_quat("-Z","Y").to_euler()
engine_items=scene.render.bl_rna.properties["engine"].enum_items
engines={i.identifier for i in engine_items}
scene.render.engine="BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in engines else ("BLENDER_EEVEE" if "BLENDER_EEVEE" in engines else "BLENDER_WORKBENCH")
eevee=getattr(scene,"eevee",None)
if eevee is not None and hasattr(eevee,"taa_render_samples"): eevee.taa_render_samples=64
scene.render.resolution_x=1600; scene.render.resolution_y=1000; scene.render.resolution_percentage=100
scene.render.image_settings.file_format="PNG"; scene.render.filepath=str(OUT/"BMW-E36-325i-preview.png")
scene.camera.data.dof.use_dof=False; scene.view_settings.view_transform="AgX"
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/"BMW-E36-325i.blend"))
bpy.ops.render.render(write_still=True)
print("Created revised BMW E36 coupe shape study",flush=True)

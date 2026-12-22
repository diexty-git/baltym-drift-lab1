"""Procedural first-pass BMW E36 325i coupe body study.
Run: blender -b --factory-startup --python scripts/blender/e36_model.py
Coordinates: front +Y, up +Z, metres. This is a visual blockout, not yet a game asset.
"""
import bpy
import math
from mathutils import Vector
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "garage"
OUT.mkdir(parents=True, exist_ok=True)
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
for block in bpy.data.materials:
    bpy.data.materials.remove(block)

def material(name, color, metallic=0.0, roughness=0.35):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*color, 1)
    m.use_nodes = True
    p = m.node_tree.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value = (*color, 1)
    p.inputs["Metallic"].default_value = metallic
    p.inputs["Roughness"].default_value = roughness
    return m

paint = material("E36 | Estoril blue study", (0.025, 0.16, 0.34), 0.72, 0.24)
glass = material("E36 | Tinted glass", (0.012, 0.035, 0.052), 0.32, 0.12)
rubber = material("E36 | Rubber", (0.012, 0.014, 0.017), 0.0, 0.78)
trim = material("E36 | Satin black trim", (0.025, 0.03, 0.035), 0.25, 0.38)
chrome = material("E36 | Bright metal", (0.58, 0.64, 0.69), 0.82, 0.2)
lamp = material("E36 | Headlamp glass", (0.72, 0.82, 0.9), 0.42, 0.13)
red = material("E36 | Tail lamp red", (0.55, 0.012, 0.018), 0.22, 0.18)
amber = material("E36 | Indicator amber", (1.0, 0.24, 0.018), 0.12, 0.2)
wheelmat = material("E36 | Wheel graphite", (0.075, 0.085, 0.095), 0.82, 0.26)

def mesh_obj(name, verts, faces, mat, smooth_faces=False):
    me = bpy.data.meshes.new(name + " mesh")
    me.from_pydata(verts, [], faces)
    me.materials.append(mat)
    me.update()
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    if smooth_faces:
        for p in me.polygons: p.use_smooth = True
    return ob

def bevel_cube(name, loc, scale, mat, bevel=0.04, segments=3):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    ob = bpy.context.object
    ob.name = name
    ob.dimensions = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    ob.data.materials.append(mat)
    mod = ob.modifiers.new("Soft stamped edges", "BEVEL")
    mod.width = bevel
    mod.segments = segments
    ob.modifiers.new("Weighted corner normals", "WEIGHTED_NORMAL")
    return ob

def curve_obj(name, points, mat, radius=0.012, cyclic=False):
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "3D"
    cu.resolution_u = 16
    cu.bevel_depth = radius
    cu.bevel_resolution = 3
    sp = cu.splines.new("POLY")
    sp.points.add(len(points)-1)
    for p, co in zip(sp.points, points):
        p.co = (*co, 1)
    sp.use_cyclic_u = cyclic
    ob = bpy.data.objects.new(name, cu)
    bpy.context.collection.objects.link(ob)
    ob.data.materials.append(mat)
    return ob

# Main side profile: long bonnet, low coupe roof, short boot, two wheel openings.
profile = [
    (2.34,.38),(2.29,.62),(2.10,.76),(1.72,.84),(1.34,.91),
    (1.13,1.31),(.78,1.43),(.34,1.46),(-.52,1.46),(-.91,1.39),
    (-1.22,1.02),(-1.68,.94),(-2.20,.84),(-2.32,.62),(-2.30,.38),
]
# Trace the lower edge from rear to front, carving wheel arches into the silhouette.
lower = [(-2.30,.38),(-1.88,.36),(-1.72,.36)]
def arch_points(center):
    # Concave wheel opening follows a near-semicircle from rear to front along the sill.
    pts=[]
    for i in range(17):
        a=math.pi - math.pi*i/16
        y=center + .49*math.cos(a)
        z=.36 + .49*math.sin(a)
        pts.append((y,z))
    return pts
lower += arch_points(-1.18)
lower += [(-.62,.36),(.68,.36),(.70,.36)]
lower += arch_points(1.18)
lower += [(1.76,.36),(2.20,.37),(2.34,.38)]
side_outline = profile + lower[1:-1]
# Use a polygon in Y/Z, duplicated for both outer sides.
for sign in (-1,1):
    x = sign*.865
    verts=[(x,y,z) for y,z in side_outline]
    mesh_obj(("Left" if sign<0 else "Right")+" outer quarter and door shell",verts,[tuple(range(len(verts)))],paint)
    # Wheel arch rolled lips.
    for center in (-1.18,1.18):
        pts=[]
        for i in range(33):
            a=math.pi + math.pi*i/32
            y=center + .515*math.cos(a)
            z=.36 + .515*math.sin(a)
            pts.append((sign*.883,y,z))
        curve_obj("Rolled wheel arch",pts,paint,.018)
    # Side glazing: frameless coupe door glass and rear quarter glass.
    def sidepane(name, coords):
        mesh_obj(name,[(sign*.873,y,z) for y,z in coords],[(0,1,2,3)],glass)
        curve_obj(name+" black seal",[(sign*.881,y,z) for y,z in coords],trim,.012,True)
    sidepane("Long frameless door glass",[(.92,.98),(.77,1.35),(-.45,1.35),(-.55,.99)])
    sidepane("Rear quarter glass",[(-.60,1.00),(-.77,1.34),(-.91,1.31),(-1.12,1.00)])
    # Door shut line and handle.
    curve_obj("Coupe door shut line",[(sign*.873,.88,.94),(sign*.873,.82,.72),(sign*.873,.75,.48),(sign*.873,-.48,.43),(sign*.873,-.60,.55),(sign*.873,-.55,.98)],trim,.004)
    bevel_cube("Door handle",(sign*.887,.12,.91),(.018,.19,.035),chrome,.012)
    # Mirror pod.
    bevel_cube("Door mirror",(sign*.94,.92,1.02),(.16,.22,.11),trim,.045)

# Main upper shell surfaces: hood, roof, boot. Each is a crowned quad grid.
def top_surface(name, y0, y1, width0, width1, z0, z1, mat, crown=.045, rows=18):
    verts=[]; faces=[]
    for j in range(rows+1):
        t=j/rows; y=y0+(y1-y0)*t
        w=width0+(width1-width0)*t
        z=z0+(z1-z0)*t
        for i in range(13):
            u=-1+2*i/12
            verts.append((u*w,y,z+crown*(1-u*u)))
    for j in range(rows):
        for i in range(12):
            a=j*13+i; faces.append((a,a+1,a+14,a+13))
    return mesh_obj(name,verts,faces,mat,True)

top_surface("Long E36 bonnet",1.24,2.29,.82,.76,.91,.69,paint,.035)
top_surface("Coupe roof",-.86,.83,.72,.72,1.40,1.43,paint,.055)
top_surface("Short boot lid",-2.29,-1.23,.76,.82,.70,.99,paint,.035)
# Front and rear glass as sloped panes.
mesh_obj("Windscreen",[
    (-.70,1.13,1.43),(.70,1.13,1.43),(.78,1.70,.94),(-.78,1.70,.94)
],[(0,1,2,3)],glass)
mesh_obj("Rear screen",[
    (-.70,-1.19,.99),(.70,-1.19,.99),(.69,-.82,1.40),(-.69,-.82,1.40)
],[(0,1,2,3)],glass)
# A pillars, C pillars and roof edge rails.
for s in (-1,1):
    curve_obj("A pillar",[(s*.74,1.68,.94),(s*.69,1.13,1.43)],paint,.045)
    curve_obj("C pillar",[(s*.69,-.82,1.40),(s*.78,-1.20,.99)],paint,.055)
    curve_obj("Roof gutter",[(s*.72,-.82,1.44),(s*.73,0,1.48),(s*.72,.82,1.47)],trim,.012)

# Front fascia and classic E36 twin kidney grilles.
bevel_cube("Front bumper",(0,2.29,.48),(1.72,.25,.27),trim,.075)
bevel_cube("Front valance",(0,2.22,.34),(1.52,.18,.12),paint,.035)
for s in (-1,1):
    # Rectangular twin-lamp assemblies with four round optical elements.
    bevel_cube("Headlamp housing",(s*.55,2.275,.72),(.48,.045,.22),trim,.055)
    for dx in (-.115,.115):
        bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=.075, depth=.025,
            location=(s*.55+dx,2.304,.72), rotation=(math.pi/2,0,0))
        ob=bpy.context.object; ob.name="Twin round headlamp"; ob.data.materials.append(lamp)
        for p in ob.data.polygons: p.use_smooth=True
    bevel_cube("Front indicator",(s*.80,2.29,.63),(.12,.04,.075),amber,.02)
    # Kidney opening, dark backing and bright surround.
    bevel_cube("Kidney grille surround",(s*.145,2.315,.72),(.125,.035,.23),chrome,.035)
    bevel_cube("Kidney grille black core",(s*.145,2.337,.72),(.094,.025,.195),rubber,.025)
    for k in range(7):
        bevel_cube("Kidney vertical slat",(s*.145,2.355,.64+k*.026),(.008,.012,.014),chrome,.004,1)
    bevel_cube("Lower air intake",(s*.0,2.34,.43),(.70,.025,.08),rubber,.02)
    # Rear lamps.
    bevel_cube("Tail lamp housing",(s*.67,-2.30,.72),(.30,.05,.19),trim,.035)
    bevel_cube("Tail lamp red lens",(s*.67,-2.335,.73),(.25,.02,.15),red,.025)
    bevel_cube("Rear indicator",(s*.76,-2.35,.72),(.07,.018,.12),amber,.01)

bevel_cube("Rear bumper",(0,-2.30,.48),(1.72,.24,.25),trim,.07)
# Sills and underbody.
for s in (-1,1):
    bevel_cube("Side skirt",(s*.84,0,.32),(.10,1.28,.11),trim,.025)
bevel_cube("Floor pan",(0,0,.29),(1.48,3.55,.13),trim,.045)

# Wheels: 17-inch style five-spoke placeholders with correct stance.
for y in (-1.18,1.18):
    for s in (-1,1):
        bpy.ops.mesh.primitive_torus_add(major_radius=.36,minor_radius=.105,major_segments=48,minor_segments=12,
            location=(s*.89,y,.43),rotation=(0,math.pi/2,0))
        tire=bpy.context.object; tire.name="225/45 R17 tyre"; tire.data.materials.append(rubber)
        bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=.285,depth=.12,
            location=(s*.91,y,.43),rotation=(0,math.pi/2,0))
        rim=bpy.context.object; rim.name="17 inch alloy wheel"; rim.data.materials.append(wheelmat)
        for p in rim.data.polygons: p.use_smooth=True
        for k in range(5):
            a=2*math.pi*k/5
            curve_obj("Five spoke",[(s*.98,y,.43),(s*.98,y+.24*math.cos(a),.43+.24*math.sin(a))],chrome,.022)
        bpy.ops.mesh.primitive_cylinder_add(vertices=24,radius=.065,depth=.025,
            location=(s*.99,y,.43),rotation=(0,math.pi/2,0))
        bpy.context.object.name="Wheel hub"; bpy.context.object.data.materials.append(chrome)

# Studio floor and camera.
floor=material("Studio floor",(0.025,.032,.043),.12,.52)
bevel_cube("Studio floor",(0,0,-.045),(200,200,.08),floor,.01,1)
world=bpy.context.scene.world
world.color=(.18,.18,.18)
bpy.ops.object.camera_add(location=(6.8,7.8,4.0))
cam=bpy.context.object; cam.name="E36 three-quarter camera"
direction=Vector((0,0,.72))-cam.location
cam.rotation_euler=direction.to_track_quat("-Z","Y").to_euler()
cam.data.lens=52
bpy.context.scene.camera=cam
for loc,power,size in [((4,4,6),1800,5),((-4,1,4),1300,4),((0,-5,5),1600,4)]:
    bpy.ops.object.light_add(type="AREA",location=loc)
    lightob=bpy.context.object; lightob.data.energy=power; lightob.data.shape="DISK"; lightob.data.size=size
    lightob.rotation_euler=(Vector((0,0,.7))-lightob.location).to_track_quat("-Z","Y").to_euler()

scene=bpy.context.scene
# Blender versions expose different Eevee engine identifiers.
engine_items = scene.render.bl_rna.properties["engine"].enum_items
available_engines = {item.identifier for item in engine_items}
if "BLENDER_EEVEE_NEXT" in available_engines:
    scene.render.engine = "BLENDER_EEVEE_NEXT"
elif "BLENDER_EEVEE" in available_engines:
    scene.render.engine = "BLENDER_EEVEE"
else:
    scene.render.engine = "BLENDER_WORKBENCH"

# Set Eevee quality only when this Blender version exposes the legacy settings.
eevee_settings = getattr(scene, "eevee", None)
if eevee_settings is not None and hasattr(eevee_settings, "taa_render_samples"):
    eevee_settings.taa_render_samples = 48
scene.render.resolution_x=1400; scene.render.resolution_y=900; scene.render.resolution_percentage=100
scene.render.image_settings.file_format="PNG"
scene.render.filepath=str(OUT/"BMW-E36-325i-preview.png")
scene.camera.data.dof.use_dof=False
scene.view_settings.view_transform="AgX"
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/"BMW-E36-325i.blend"))
bpy.ops.render.render(write_still=True)
print("Created BMW E36 coupe study", flush=True)

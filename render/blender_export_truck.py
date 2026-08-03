# SPEEDY TL – Blender-Headless-Skript: fh16.fbx -> public/models/truck.glb
# (Draco-komprimiert, Web-tauglich). Läuft NICHT in dieser Sandbox (kein
# Blender/Netzwerk hier verfügbar) – bitte im eigenen Terminal ausführen,
# wo echtes Blender installiert werden kann (siehe README, Abschnitt
# "3D-Modell optimieren").
#
# Aufruf:
#   blender --background --python blender_export_truck.py -- \
#     "/pfad/zu/Long-Haul Truck/fh16.fbx" \
#     "/pfad/zu/speedy/public/models/truck.glb"

import bpy
import sys

argv = sys.argv[sys.argv.index("--") + 1:]
if len(argv) < 2:
    raise SystemExit(
        "Nutzung: blender --background --python blender_export_truck.py -- <input.fbx> <output.glb>"
    )
in_path, out_path = argv[0], argv[1]

# Leere Szene statt Blenders Standard-Startup-Cube/-Licht/-Kamera.
bpy.ops.wm.read_factory_settings(use_empty=True)

bpy.ops.import_scene.fbx(filepath=in_path)

bpy.ops.export_scene.gltf(
    filepath=out_path,
    export_format="GLB",
    export_draco_mesh_compression_enable=True,
    export_draco_mesh_compression_level=6,
    export_materials="EXPORT",
    export_yup=True,  # Y-up ist die three.js/R3F-Konvention.
)

print(f"Fertig: {out_path}")

# Real 3D people for IDT (test, 1 January; the owner chose "Blender with MPFB")
Free. Blender as a Python package (`pip install bpy`, 5.3.1, Python 3.13) plus MPFB2 from github.com/makehumancommunity/mpfb2. People, skins and clothes: MakeHuman system assets, CC0, from files.makehumancommunity.org/asset_packs.
- `setup.py` loads Blender and MPFB. `people.py` builds a person: own face shape, skin with real lines, hair, moustache, police coat, helmet, face movements (`face`), bones (`bone`).
- `shot.py` is the test shot (the writing on the wall). `all.py` renders it, every 4th frame first. About 28 s a frame at 720x1280 while another render runs.
- Not for any video until the owner has seen the moving test and said yes. Invented faces only, never a real person's likeness.

# Real 3D people for IDT (test, 1 January; the owner chose "Blender with MPFB")
Free. Blender as a Python package (`pip install bpy`, 5.3.1, Python 3.13) plus MPFB2 from github.com/makehumancommunity/mpfb2. People, skins and clothes: MakeHuman system assets, CC0, from files.makehumancommunity.org/asset_packs.
- `setup.py` loads Blender and MPFB. `people.py` builds a person: own face shape, skin with real lines, hair, moustache, police coat, helmet, face movements (`face`), bones (`bone`).
- `shot.py` is the test shot (the writing on the wall). `all.py` renders it, every 4th frame first. About 28 s a frame at 720x1280 while another render runs.
- Not for any video until the owner has seen the moving test and said yes. Invented faces only, never a real person's likeness.

## Test result (1 January, 02:48)
`test/3d-policeman.mp4`: 223 frames in about 80 minutes beside other renders (about 21 s each). Waiting for the owner's answer.
At that speed a whole 75-second video is about 13 hours, so 5 a day needs: 24 pictures a second, pausing other renders, lower samples, still backgrounds rendered once with only the people moving, and a library of people and streets used again. Test the speed before promising anything.
To improve: coat should hang looser over the chest, thumb closed round the handle.
- Speed test, 02:50, beside another render: 4 samples and 2 bounces is 11 s a frame (10 samples: 20 s) and looks the same. At 24 pictures a second a 75-second video is then about 5.5 hours. FAST denoising softens the skin: do not use it.

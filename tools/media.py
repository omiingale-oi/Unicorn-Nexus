# One-off: makes the light images and videos in public/ from the old site's originals.
import sys, glob, os, subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
src, out = sys.argv[1].rstrip('/\\'), sys.argv[2].rstrip('/\\')
def img(f):
    rel = os.path.relpath(f, src).replace('\\', '/'); im = Image.open(f).convert('RGB')
    d = os.path.join(out, os.path.splitext(rel)[0] + '.webp'); os.makedirs(os.path.dirname(d), exist_ok=True)
    a = im.copy(); a.thumbnail((1100, 1100)); a.save(d, quality=78, method=6)
    b = im.copy(); b.thumbnail((1200, 1200)); b.save(os.path.join(out, 'og', os.path.splitext(os.path.basename(f))[0] + '.jpg'), quality=80, optimize=True)
for pat in ('services/**/*.png', 'services/**/*.jpg', 'knowledge-hub/*', 'gallery/*'):
    for f in glob.glob(f'{src}/{pat}', recursive=True): img(f)
for n in ('logo', 'logo-black'):
    im = Image.open(f'{src}/{n}.png').convert('RGBA'); im.thumbnail((560, 560)); im.save(f'{out}/{n}.png', optimize=True)
def vid(f):
    d = os.path.join(out, os.path.relpath(f, src)); os.makedirs(os.path.dirname(d), exist_ok=True)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-vf',"scale='min(720,iw)':-2",'-c:v','libx264','-crf','27','-preset','slow','-pix_fmt','yuv420p','-threads','4','-c:a','aac','-b:a','96k','-movflags','+faststart',d], check=True)
with ThreadPoolExecutor(2) as ex: list(ex.map(vid, glob.glob(f'{src}/services/**/*.mp4', recursive=True)))
t = lambda p: sum(os.path.getsize(os.path.join(r, x)) for r, _, fs in os.walk(p) for x in fs) / 1e6
print(f'{t(src):.1f} MB -> {t(out):.1f} MB')

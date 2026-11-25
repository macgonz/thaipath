#!/usr/bin/env python3
"""Build ThaiPath: inline CSS/JS/data into one offline index.html, plus PWA + Capacitor files.

Outputs:
  www/                       -> web assets (Capacitor webDir, or upload to any static host as a PWA)
  dist/ThaiPath.html         -> single standalone file (open directly in a browser)
"""
import json, os, shutil
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')
WWW = os.path.join(ROOT, 'www')
DIST = os.path.join(ROOT, 'dist')
VERSION = '1.0.0'

def read(p):
    with open(os.path.join(SRC, p), encoding='utf-8') as f:
        return f.read()

data = '\n'.join(read(f'data/l{i}.js') for i in range(1, 7))
css = read('styles.css')
app = read('app.js')
tpl = read('index.html')

PWA_TAGS = ('<link rel="manifest" href="manifest.webmanifest">\n'
            '<link rel="icon" type="image/png" href="icons/icon-192.png">\n'
            '<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">')

def page(pwa):
    h = tpl.replace('/*CSS*/', css).replace('/*DATA*/', data.replace('</script', '<\\/script')).replace('/*APP*/', app.replace('</script', '<\\/script'))
    return h.replace('<!--PWA-->', PWA_TAGS if pwa else '')

# fresh output folders
for d in (WWW, DIST):
    shutil.rmtree(d, ignore_errors=True)
    os.makedirs(d)
os.makedirs(os.path.join(WWW, 'icons'))

with open(os.path.join(WWW, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(page(True))
with open(os.path.join(DIST, 'ThaiPath.html'), 'w', encoding='utf-8') as f:
    f.write(page(False))

# ---- icons ----
def font(size):
    for p in ['/usr/share/fonts/truetype/noto/NotoSansThai-Bold.ttf', '/usr/share/fonts/opentype/noto/NotoSansThai-Bold.ttf',
              '/usr/share/fonts/truetype/tlwg/Garuda-Bold.ttf', '/usr/share/fonts/truetype/thai/Garuda-Bold.ttf',
              '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size), p
            except Exception:
                pass
    return ImageFont.load_default(), None

def icon(size, maskable=False):
    s = size * 4
    im = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    pad = 0 if maskable else int(s * 0.04)
    rad = 0 if maskable else int(s * 0.22)
    # gradient background
    top, bot = (59, 42, 138), (90, 69, 196)
    grad = Image.new('RGBA', (s, s))
    gd = ImageDraw.Draw(grad)
    for y in range(s):
        t = y / s
        gd.line([(0, y), (s, y)], fill=tuple(int(top[i] + (bot[i] - top[i]) * t) for i in range(3)) + (255,))
    mask = Image.new('L', (s, s), 0)
    ImageDraw.Draw(mask).rounded_rectangle([pad, pad, s - pad, s - pad], radius=rad, fill=255)
    im.paste(grad, (0, 0), mask)
    # gold sun disc
    r = int(s * 0.30)
    cx, cy = s // 2, int(s * 0.50)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(217, 154, 30, 255))
    f, path = font(int(s * (0.40 if maskable else 0.46)))
    txt = 'ก' if path and 'DejaVu' not in path else 'T'
    bb = d.textbbox((0, 0), txt, font=f)
    w, h = bb[2] - bb[0], bb[3] - bb[1]
    d.text((cx - w / 2 - bb[0], cy - h / 2 - bb[1]), txt, font=f, fill=(255, 255, 255, 255))
    return im.resize((size, size), Image.LANCZOS)

for n in (192, 512):
    icon(n).save(os.path.join(WWW, 'icons', f'icon-{n}.png'))
    icon(n, True).save(os.path.join(WWW, 'icons', f'maskable-{n}.png'))
icon(180, True).convert('RGB').save(os.path.join(WWW, 'icons', 'apple-touch-icon.png'))
icon(1024, True).convert('RGB').save(os.path.join(ROOT, 'resources', 'icon.png')) if os.path.isdir(os.path.join(ROOT, 'resources')) else None

# ---- manifest ----
manifest = {
    'name': 'ThaiPath – Learn Thai', 'short_name': 'ThaiPath', 'id': '/', 'start_url': './index.html', 'scope': './',
    'display': 'standalone', 'orientation': 'any', 'background_color': '#f7f3ec', 'theme_color': '#3b2a8a',
    'description': 'Learn Thai step by step, from beginner to expert. English & Tagalog. Works offline.',
    'lang': 'en', 'categories': ['education'],
    'icons': [
        {'src': 'icons/icon-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'any'},
        {'src': 'icons/icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any'},
        {'src': 'icons/maskable-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'maskable'},
        {'src': 'icons/maskable-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'},
    ],
}
with open(os.path.join(WWW, 'manifest.webmanifest'), 'w', encoding='utf-8') as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)

# ---- service worker (cache-first, fully offline after first visit) ----
sw = f"""const CACHE = 'thaipath-{VERSION}';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => {{ e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); }});
self.addEventListener('activate', e => {{ e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); }});
self.addEventListener('fetch', e => {{
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {{ ignoreSearch: true }}).then(r => r || fetch(e.request).then(res => {{
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
  }}).catch(() => caches.match('./index.html'))));
}});
"""
with open(os.path.join(WWW, 'sw.js'), 'w', encoding='utf-8') as f:
    f.write(sw)

print('Built', VERSION, '->', WWW, 'and', os.path.join(DIST, 'ThaiPath.html'))
print('index.html size: %.0f KB' % (os.path.getsize(os.path.join(WWW, 'index.html')) / 1024))

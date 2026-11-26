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
VERSION = '2.1.0'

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

FONT_CSS = 'https://fonts.googleapis.com/css2?family=Anuphan:wght@400;500;600;700&family=Noto+Sans+Thai+Looped:wght@400;500;600&display=swap'

def bundle_fonts():
    """Download the web fonts into www/fonts so the installed app looks right offline. Needs internet (works on GitHub Actions)."""
    import re, urllib.request
    try:
        ua = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'}
        css = urllib.request.urlopen(urllib.request.Request(FONT_CSS, headers=ua), timeout=30).read().decode()
        os.makedirs(os.path.join(WWW, 'fonts'), exist_ok=True)
        files = []
        for i, url in enumerate(dict.fromkeys(re.findall(r'url\((https://[^)]+)\)', css))):
            name = 'f%02d.woff2' % i
            data = urllib.request.urlopen(urllib.request.Request(url, headers=ua), timeout=30).read()
            open(os.path.join(WWW, 'fonts', name), 'wb').write(data)
            css = css.replace(url, name); files.append('fonts/' + name)
        open(os.path.join(WWW, 'fonts', 'fonts.css'), 'w').write(css)
        print('Bundled', len(files), 'font files')
        return files
    except Exception as e:
        print('Font bundling skipped (offline?):', e)
        return None

TALK_URL_FILE = os.path.join(ROOT, 'server', 'url.txt')
TALK_SERVER = open(TALK_URL_FILE).read().strip() if os.path.exists(TALK_URL_FILE) else ''

def page(pwa):
    cfg = 'window.THAIPATH_TALK_SERVER=' + json.dumps(TALK_SERVER) + ';\n'
    h = tpl.replace('/*CSS*/', css).replace('/*DATA*/', cfg + '/*DATA*/', 1).replace('/*DATA*/', data.replace('</script', '<\\/script')).replace('/*APP*/', app.replace('</script', '<\\/script'))
    return h.replace('<!--PWA-->', PWA_TAGS if pwa else '')

# fresh output folders
for d in (WWW, DIST):
    shutil.rmtree(d, ignore_errors=True)
    os.makedirs(d)
os.makedirs(os.path.join(WWW, 'icons'))

FONT_FILES = bundle_fonts()
html = page(True)
if FONT_FILES:
    import re as _re
    html = _re.sub(r'<link rel="preconnect"[^\n]*\n<link href="https://fonts.googleapis.com[^"]*" rel="stylesheet">', '<link rel="stylesheet" href="fonts/fonts.css">', html)
with open(os.path.join(WWW, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(html)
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
    top, bot = (224, 112, 42), (200, 92, 30)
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
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(255, 255, 255, 60))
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
    'display': 'standalone', 'orientation': 'any', 'background_color': '#ffffff', 'theme_color': '#e0702a',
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
sw = (f"""const CACHE = 'thaipath-{VERSION}';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'].concat(%s);
self.addEventListener('install', e => {{ e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); }});
self.addEventListener('activate', e => {{ e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); }});
self.addEventListener('fetch', e => {{
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {{ ignoreSearch: true }}).then(r => r || fetch(e.request).then(res => {{
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
  }}).catch(() => caches.match('./index.html'))));
}});
""") % json.dumps((['./fonts/fonts.css'] + ['./' + x for x in FONT_FILES]) if FONT_FILES else [])
with open(os.path.join(WWW, 'sw.js'), 'w', encoding='utf-8') as f:
    f.write(sw)

print('Built', VERSION, '->', WWW, 'and', os.path.join(DIST, 'ThaiPath.html'))
print('index.html size: %.0f KB' % (os.path.getsize(os.path.join(WWW, 'index.html')) / 1024))

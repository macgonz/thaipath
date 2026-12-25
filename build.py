#!/usr/bin/env python3
"""Build ThaiPath: inline CSS/JS/data into one offline index.html, plus PWA + Capacitor files.

Outputs:
  www/                       -> web assets (Capacitor webDir, or upload to any static host as a PWA)
  dist/ThaiPath.html         -> single standalone file (open directly in a browser)
"""
import json, os, shutil

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')
WWW = os.path.join(ROOT, 'www')
DIST = os.path.join(ROOT, 'dist')
VERSION = '2.8.0'
# A unique stamp per build, so phones notice every update.
import time
BUILD = (os.environ.get('GITHUB_SHA') or str(int(time.time())))[:10]

def read(p):
    with open(os.path.join(SRC, p), encoding='utf-8') as f:
        return f.read()

DATA_FILES = [f'data/l{i}.js' for i in range(1, 7)] + [f'data/tr{i}.js' for i in range(1, 7)] + ['data/phrases.js', 'data/ui-cjk.js', 'data/zht.js', 'data/strokes.js', 'data/pics.js']
data = '\n'.join(read(f) for f in DATA_FILES)
css = read('styles.css') + '\n' + read('glass.css')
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
    cfg = 'window.THAIPATH_TALK_SERVER=' + json.dumps(TALK_SERVER) + ';window.THAIPATH_VERSION=' + json.dumps(VERSION) + ';window.THAIPATH_BUILD=' + json.dumps(BUILD) + ';\n'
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

# ---- privacy policy page (linked from Settings › About and Talk; also needed for the Play Store) ----
shutil.copy(os.path.join(ROOT, 'src', 'privacy.html'), os.path.join(WWW, 'privacy.html'))

# ---- icons (elephant artwork, pre-rendered in assets/) ----
ASSETS = os.path.join(ROOT, 'assets')
for name in ['icon-192.png', 'icon-512.png', 'maskable-192.png', 'maskable-512.png', 'apple-touch-icon.png']:
    shutil.copy(os.path.join(ASSETS, name), os.path.join(WWW, 'icons', name))

# ---- manifest ----
manifest = {
    'name': 'ThaiPath – Learn Thai', 'short_name': 'ThaiPath', 'id': '/', 'start_url': './index.html', 'scope': './',
    'display': 'standalone', 'orientation': 'any', 'background_color': '#e4e7eb', 'theme_color': '#e4e7eb',
    'description': 'Learn Thai step by step, from beginner to upper-intermediate. Explained in English, Filipino, Chinese or Japanese. Works offline.',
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
sw = (f"""// ThaiPath offline helper. Build {VERSION}-{BUILD}
const CACHE = 'thaipath-{VERSION}-{BUILD}';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'].concat(%s);
self.addEventListener('install', e => {{ e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); }});
self.addEventListener('activate', e => {{ e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); }});
self.addEventListener('fetch', e => {{
  const req = e.request;
  if (req.method !== 'GET') return;
  const page = req.mode === 'navigate' || /\/(index\.html)?$/.test(new URL(req.url).pathname);
  if (page) {{
    // The app page: always try the internet first so updates show at once; use the saved copy when offline.
    e.respondWith(fetch(req, {{ cache: 'no-store' }}).then(res => {{ const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res; }})
      .catch(() => caches.match('./index.html')));
    return;
  }}
  e.respondWith(caches.match(req, {{ ignoreSearch: true }}).then(r => r || fetch(req).then(res => {{
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
  }}).catch(() => caches.match('./index.html'))));
}});
""") % json.dumps((['./fonts/fonts.css'] + ['./' + x for x in FONT_FILES]) if FONT_FILES else [])
with open(os.path.join(WWW, 'sw.js'), 'w', encoding='utf-8') as f:
    f.write(sw)

print('Built', VERSION, '->', WWW, 'and', os.path.join(DIST, 'ThaiPath.html'))
print('index.html size: %.0f KB' % (os.path.getsize(os.path.join(WWW, 'index.html')) / 1024))

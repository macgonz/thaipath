"""Build src/data/strokes.js: handwriting tracing guides (100 x 100 box, y down).
Letters are drawn as centre lines in writing order, starting at the head (loop) where the letter has one.
Vowel examples are composed from the letter and vowel-sign shapes below, then fitted into the box.
Run: python3 tools/strokes.py"""
import json, math, re, os

def head(cx, cy, ang, r=7, sweep=1):
    """Full loop starting and ending at the point on the circle at angle `ang` (0 right, 90 down, 180 left, 270 up)."""
    a = math.radians(ang)
    px, py = cx + r * math.cos(a), cy + r * math.sin(a)
    qx, qy = 2 * cx - px, 2 * cy - py
    f = lambda v: ('%.1f' % v).rstrip('0').rstrip('.')
    return 'M%s %s A%s %s 0 0 %d %s %s A%s %s 0 0 %d %s %s' % (f(px), f(py), f(r), f(r), sweep, f(qx), f(qy), f(r), f(r), sweep, f(px), f(py))

H = lambda cx, cy, ang, rest, r=7, sweep=1: {'h': 1, 'd': head(cx, cy, ang, r, sweep) + ' ' + rest}
P = lambda d: {'d': d}

# Shared shapes
ARCH = 'C27 38 37 32 50 32 C63 32 72 38 72 48 L72 80'                       # left stem top -> arch -> right stem down
ARCH_NOTCH = 'C27 38 31 33 36 32 C41 31 46 35 50 39 C54 35 58 31 63 32 C69 33 72 39 72 48 L72 80'
FLICK = P('M70 38 C72 32 75 27 79 22')                                      # rising tail on the top right (ศ ษ ส ช ซ ฮ)

C = {
  # mid class
  'ก': [H(31, 52, 270, 'C31 38 39 32 50 32 C62 32 71 37 71 47 L71 80')],
  'จ': [H(37, 52, 90, 'C37 66 40 74 44 78 C48 82 62 82 66 74 L68 46 C68 37 61 32 50 32 C41 32 33 35 29 41')],
  'ฎ': [H(30, 70, 300, 'C36 60 38 54 37 48 C36 45 33 43 30 41 C35 35 41 32 50 32 C63 32 72 38 72 48 L72 97'), P('M63 75 L39 93 C34 97 39 100 45 97 C51 93 57 93 62 97')],
  'ฏ': [H(30, 70, 300, 'C36 60 38 54 37 48 C36 45 33 43 30 41 C35 35 41 32 50 32 C63 32 72 38 72 48 L72 97'), P('M63 75 L39 93 C34 97 39 100 45 97 L54 90 L59 97')],
  'ด': [H(41, 51, 135, 'C38 62 34 72 30 80 C27 70 26 58 27 48 ' + ARCH)],
  'ต': [H(41, 51, 135, 'C38 62 34 72 30 80 C27 70 26 58 27 48 ' + ARCH_NOTCH)],
  'บ': [H(30, 39, 45, 'C35 46 36 50 36 56 L36 79 L70 79 L70 32')],
  'ป': [H(30, 39, 45, 'C35 46 36 50 36 56 L36 79 L70 79 L70 8')],
  'อ': [H(40, 57, 135, 'C36 64 33 70 33 79 L68 79 L68 46 C68 37 60 32 50 32 C40 32 32 34 28 40')],
  # high class
  'ข': [H(30, 40, 30, 'C38 44 42 48 42 56 L42 79 L70 79 L70 32')],
  'ฃ': [H(28, 42, 300, 'C31 34 36 30 40 30 L47 39 L47 79 L70 79 L70 32')],
  'ฉ': [H(31, 52, 75, 'L35 80 L60 66 C66 62 74 66 74 73 C74 80 66 81 64 76 C62 71 66 66 68 62 L68 48 C68 38 60 32 50 32 C40 32 31 34 27 39')],
  'ฐ': [H(35, 57, 160, 'C27 64 30 79 45 79 C58 79 65 72 65 60 L65 42'), P('M27 40 C36 30 48 38 57 33 C63 30 68 27 73 23'), P('M33 96 C39 88 48 86 53 91 C58 86 64 86 69 94')],
  'ถ': [H(40, 70, 180, 'C31 64 31 56 32 50 C32 46 31 44 28 42 C33 35 41 32 50 32 C62 32 71 37 71 47 L71 80')],
  'ผ': [H(30, 38, 45, 'C35 44 35 48 35 54 L35 79 L50 50 L64 79 C66 81 69 79 69 76 L69 32')],
  'ฝ': [H(30, 38, 45, 'C35 44 35 48 35 54 L35 79 L50 50 L64 79 C66 81 69 79 69 76 L69 8')],
  'ศ': [H(50, 53, 135, 'C46 62 40 70 35 80 C30 70 27 58 27 48 C27 38 37 32 50 32 C62 32 70 37 70 45 L70 80'), FLICK],
  'ษ': [H(30, 39, 45, 'C35 46 36 50 36 56 L36 79 L70 79 L70 32'), H(53, 51, 0, 'L69 45', r=5)],
  'ส': [H(36, 69, 200, 'C29 58 29 46 33 40 C37 34 43 32 49 32 C60 32 70 37 70 46 L70 80'), FLICK],
  'ห': [H(29, 36, 60, 'L33 80 L37 80 C42 64 50 52 57 45 C61 41 64 38 64 34 A5 5 0 1 1 70 40 L70 80')],
  # low class
  'ค': [H(50, 53, 135, 'C46 62 40 70 35 80 C30 70 27 58 27 48 ' + ARCH)],
  'ฅ': [H(50, 53, 135, 'C46 62 40 70 35 80 C30 70 27 58 27 48 ' + ARCH_NOTCH)],
  'ฆ': [H(27, 44, 300, 'C32 34 36 28 40 28 L45 36 L45 72 C45 80 53 81 53 73 C53 67 56 65 60 68 L71 79 L71 28')],
  'ง': [H(60, 35, 90, 'L61 70 C61 78 56 80 51 80 C45 80 42 76 41 70 C40 62 39 54 35 47')],
  'ช': [H(28, 40, 300, 'C34 34 40 34 44 38 L47 42 L47 79 L70 79 L70 40'), FLICK],
  'ซ': [H(28, 41, 300, 'C31 33 36 29 40 29 L45 36 L50 31 L51 40 L51 79 L72 79 L72 40'), P('M72 38 C74 32 77 27 81 22')],
  'ฌ': [H(33, 68, 210, 'C28 50 30 40 36 36 C40 33 44 32 47 32 C52 32 54 36 54 42 L54 72 C54 80 62 81 62 73 C62 68 64 66 67 68 L76 79 L76 28')],
  'ญ': [H(33, 68, 210, 'C28 50 30 40 36 36 C40 33 44 32 47 32 C52 32 54 36 54 42 L54 74 C54 80 62 81 66 78 L72 74 L72 26'), P('M44 88 C50 94 64 96 72 86')],
  'ฑ': [H(28, 40, 300, 'C33 32 37 28 40 28 L45 36 L44 80 L60 42 C62 36 65 32 68 32 C72 32 74 36 74 42 L74 80')],
  'ฒ': [H(38, 52, 135, 'C34 62 30 72 28 80 C25 70 24 58 25 48 C26 38 29 32 33 31 C37 30 40 34 42 37 C44 33 47 31 49 33 C51 36 52 40 52 46 L52 72 C52 80 60 81 61 74 L74 80 L74 26')],
  'ณ': [H(33, 68, 210, 'C28 50 30 40 36 36 C40 33 44 32 47 32 C52 32 54 36 54 42 L54 76 C54 81 60 81 63 77 L74 66 C78 63 80 68 78 72 C76 76 72 76 70 72')],
  'ท': [H(30, 37, 60, 'L36 80 L56 40 C58 35 62 32 66 32 C70 32 72 36 72 42 L72 80')],
  'ธ': [H(34, 49, 90, 'L34 79 L68 79 L68 46'), P('M27 39 C38 31 50 41 60 33 C64 30 68 28 73 26')],
  'น': [H(31, 36, 60, 'L34 80 L60 64 C66 60 74 64 74 71 C74 78 66 80 64 74 C62 70 64 66 66 62 L66 24')],
  'พ': [H(30, 38, 45, 'C35 44 35 48 35 54 L35 79 L50 30 L64 79 C66 81 69 79 69 76 L69 32')],
  'ฟ': [H(30, 38, 45, 'C35 44 35 48 35 54 L35 79 L50 30 L64 79 C66 81 69 79 69 76 L69 8')],
  'ภ': [H(29, 70, 300, 'C34 62 38 54 38 48 C38 44 35 42 31 41 C35 35 41 32 50 32 C63 32 72 38 72 48 L72 80')],
  'ม': [H(31, 32, 70, 'L33 74 C33 81 42 81 42 73 C42 66 46 64 52 68 L70 79 L70 32')],
  'ย': [H(31, 33, 80, 'L33 80 L70 80 L70 30'), P('M33 54 L50 54 L50 44')],
  'ร': [H(38, 70, 60, 'C44 80 56 81 62 74 C65 70 65 62 64 52 L64 44'), P('M27 39 C38 31 50 41 60 33 C64 30 68 28 73 26')],
  'ล': [H(36, 69, 200, 'C29 58 29 46 33 40 C37 34 43 32 49 32 C60 32 67 37 67 46 L67 80')],
  'ว': [H(53, 72, 30, 'C62 81 66 77 66 70 L66 46 C66 37 58 32 48 32 C40 32 33 35 28 40')],
  'ฬ': [H(30, 38, 45, 'C35 44 35 48 35 54 L35 79 L50 30 L64 79 C66 81 69 79 69 76 L69 14 C69 6 78 4 82 10')],
  'ฮ': [H(40, 55, 150, 'C33 62 32 66 32 70 L32 79 L68 79 L68 40'), P('M29 42 C33 32 52 30 62 34 C66 36 69 30 73 24')],
  'ฤ': [H(40, 70, 180, 'C31 64 31 56 32 50 C32 46 31 44 28 42 C33 35 41 32 50 32 C62 32 71 37 71 47 L71 97')],
}
# extents of each base shape (left, right) for laying out words
EXT = {k: (22, 78) for k in C}

# vowel signs drawn in the frame of the letter they belong to
V = {
  'ะ': ([H(5, 44, 0, 'C12 42 13 38 12 34', r=4), H(5, 68, 0, 'C12 66 13 62 12 58', r=4)], (0, 15)),
  'า': ([P('M3 40 C4 34 8 32 12 32 C17 32 19 36 19 42 L19 80')], (0, 22)),
  'เ': ([H(10, 73, 180, 'L5 32', r=5)], (0, 15)),
  'แ': ([H(10, 73, 180, 'L5 32', r=5), H(24, 73, 180, 'L19 32', r=5)], (0, 29)),
  'โ': ([H(11, 73, 180, 'L6 22 C6 14 12 12 17 16', r=5)], (0, 19)),
  'ใ': ([H(11, 73, 180, 'L6 20 C6 10 17 8 18 15 C19 21 11 22 11 16', r=5)], (0, 21)),
  'ไ': ([H(11, 73, 180, 'L6 18 C6 12 10 9 15 10 C18 11 20 14 20 17', r=5)], (0, 22)),
}
MARK = {
  'ิ': [P('M36 24 C44 14 58 14 66 22')],
  'ี': [P('M36 24 C44 14 58 15 64 20 L64 10')],
  'ึ': [P('M36 24 C44 14 56 15 62 19'), H(65, 16, 180, 'L62 18', r=3)],
  'ื': [P('M36 24 C44 14 58 15 64 20 L64 10'), P('M55 12 L55 19')],
  'ุ': [P('M60 85 L60 96 C60 99 66 99 68 96')],
  'ู': [P('M58 85 L58 95 C58 101 69 101 69 94 C69 89 63 89 63 94')],
  'ั': [H(42, 22, 0, 'C52 26 60 24 66 16', r=3.5)],
  '็': [P('M40 23 C40 14 51 14 51 20 C51 26 62 26 62 17')],
  'ํ': [H(64, 21, 90, 'L64 21', r=4)],
}
def tf(d, s, tx, ty):
    out, toks, i = [], re.findall(r'[MLCA]|-?\d*\.?\d+', d), 0
    cmd = None; nums = []
    f = lambda v: ('%.2f' % v).rstrip('0').rstrip('.')
    for tk in toks:
        if tk in 'MLCA': cmd = tk; out.append(tk); nums = []; continue
        nums.append(float(tk))
        if cmd == 'A':
            if len(nums) == 7:
                rx, ry, rot, la, sw, x, y = nums
                out.append('%s %s %d %d %d %s %s' % (f(rx * s), f(ry * s), rot, la, sw, f(x * s + tx), f(y * s + ty))); nums = []
        elif len(nums) == 2:
            out.append('%s %s' % (f(nums[0] * s + tx), f(nums[1] * s + ty))); nums = []
    return ' '.join(out)
def pts(d):
    toks, cmd, nums, out = re.findall(r'[MLCA]|-?\d*\.?\d+', d), None, [], []
    for tk in toks:
        if tk in 'MLCA': cmd = tk; nums = []; continue
        nums.append(float(tk))
        if cmd == 'A' and len(nums) == 7: out.append((nums[5], nums[6])); nums = []
        elif cmd != 'A' and len(nums) == 2: out.append((nums[0], nums[1])); nums = []
    return out
def compose(text):
    if text in C and len(text) == 1: return C[text]
    strokes, cur, last = [], 0.0, None
    chars = list(text.replace('ำ', 'ํา'))
    for ch in chars:
        if ch in MARK:
            ox = last if last is not None else cur
            strokes += [dict(st, d=tf(st['d'], 1, ox, 0)) for st in MARK[ch]]; continue
        if ch in C: shapes, (x0, x1) = C[ch], EXT[ch]
        elif ch in V: shapes, (x0, x1) = V[ch]
        else: raise SystemExit('no shape for ' + ch + ' in ' + text)
        ox = cur - x0
        strokes += [dict(st, d=tf(st['d'], 1, ox, 0)) for st in shapes]
        if ch in C: last = ox
        cur += (x1 - x0) + 2
    allp = [p for st in strokes for p in pts(st['d'])]
    xs, ys = [p[0] for p in allp], [p[1] for p in allp]
    minx, maxx = min(xs) - 4, max(xs) + 4
    s = min(1.0, 88 / (maxx - minx), 88 / max(1, (max(ys) - min(ys) + 8)))
    cx, cy = (minx + maxx) / 2, (min(ys) + max(ys)) / 2
    tx = 50 - cx * s
    ty = (54 - cy * s) if s < 1 else 0
    return [dict(st, d=tf(st['d'], s, tx, ty)) for st in strokes]

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOWELS = 'อะ อา อิ อี อึ อือ อุ อู เอะ เอ แอะ แอ โอะ โอ เอาะ ออ เออ เกิด เอีย เอือ อัว ไอ ใจ เอา อำ กัน เด็ก ฤ'.split()
out = {k: v for k, v in C.items()}
for w in VOWELS: out[w] = compose(w)
js = '// Generated by tools/strokes.py: handwriting tracing guides (100 x 100 box, y down).\n// Each entry: strokes in writing order; h:1 = starts with the round head (no arrows on the head).\nwindow.THAI_STROKES = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(os.path.join(ROOT, 'src/data/strokes.js'), 'w', encoding='utf-8').write(js)
print(len(out), 'guides written')

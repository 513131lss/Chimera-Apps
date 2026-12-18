from PIL import Image, ImageDraw, ImageFont, ImageFilter
A='/var/minis/workspace/Sola-Apps/docs/assets/'
FB='/usr/share/fonts/noto/NotoSansCJK-Bold.ttc'
FR='/usr/share/fonts/noto/NotoSansCJK-Regular.ttc'

def font(size, bold=True):
    return ImageFont.truetype(FB if bold else FR, size, index=2)

def rounded_paste(dst, src, x, y, w, h, radius=24):
    im = src.resize((w, h), Image.LANCZOS).convert('RGBA')
    mask = Image.new('L', (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w - 1, h - 1), radius, fill=255)
    sm = Image.new('L', dst.size, 0)
    ImageDraw.Draw(sm).rounded_rectangle((x + 5, y + 12, x + w + 5, y + h + 12), radius, fill=110)
    sm = sm.filter(ImageFilter.GaussianBlur(12))
    sh = Image.new('RGBA', dst.size, (20, 45, 40, 255)); sh.putalpha(sm); dst.alpha_composite(sh)
    dst.paste(im, (x, y), mask)

def make_banner(lang):
    W, H = 1600, 400
    bg = Image.new('RGBA', (W, H))
    d = ImageDraw.Draw(bg)
    for y in range(H):
        t = y / H
        d.line([(0, y), (W, y)], fill=(int(232 + 14 * t), int(241 + 6 * t), int(236 + 2 * t), 255))
    blob = Image.new('RGBA', (W, H), (0, 0, 0, 0)); bd = ImageDraw.Draw(blob)
    bd.ellipse((900, -260, 1500, 420), fill=(168, 222, 196, 120))
    bd.ellipse((1250, 150, 1950, 640), fill=(244, 214, 160, 110))
    bd.ellipse((20, -200, 460, 240), fill=(190, 224, 210, 110))
    blob = blob.filter(ImageFilter.GaussianBlur(80))
    bg = Image.alpha_composite(bg, blob); d = ImageDraw.Draw(bg)
    if lang == 'zh':
        d.rounded_rectangle((40, 38, 470, 84), 22, fill=(226, 242, 230, 255))
        d.text((58, 44), 'CHIMERA DESIGN  /  MATERIAL 3', font=font(24), fill=(24, 79, 63, 255))
        d.text((40, 106), 'Material 3', font=font(92), fill=(18, 63, 52, 255))
        d.text((40, 226), '六款 2.0 · 一套界面', font=font(50), fill=(24, 90, 70, 255))
        d.text((44, 316), '拾光相框 2.0 · 实时续航 2.0 · 余量查询 2.0', font=font(24, False), fill=(64, 96, 86, 255))
        d.text((44, 352), '屏幕呼吸 2.0 · 留剪 2.0 · 内外屏联动 2.0', font=font(24, False), fill=(64, 96, 86, 255))
    else:
        d.rounded_rectangle((40, 38, 440, 84), 22, fill=(226, 242, 230, 255))
        d.text((58, 44), 'CHIMERA DESIGN  /  MATERIAL 3', font=font(23), fill=(24, 79, 63, 255))
        d.text((40, 106), 'Material 3', font=font(88), fill=(18, 63, 52, 255))
        d.text((40, 222), 'Six 2.0 apps · one look', font=font(44), fill=(24, 90, 70, 255))
        d.text((44, 312), 'Shiguang · Xuke · Pulse · Breath', font=font(24, False), fill=(64, 96, 86, 255))
        d.text((44, 348), 'Liujian · Neiwai Link', font=font(24, False), fill=(64, 96, 86, 255))
    names = [('shiguang20-wide', '拾光相框 2.0', 'Shiguang 2.0'), ('xuke20-wide', '实时续航 2.0', 'Xuke 2.0'), ('pulse20-wide', '余量查询 2.0', 'Pulse 2.0'),
             ('breath20-wide', '屏幕呼吸 2.0', 'Breath 2.0'), ('liujian20-wide', '留剪 2.0', 'Liujian 2.0'), ('neiwai20-wide', '内外屏联动 2.0', 'Neiwai Link 2.0')]
    x0, gap, tw, th, top = 590, 16, 150, 232, 30
    for i, (f, zh, en) in enumerate(names):
        x = x0 + i * (tw + gap)
        rounded_paste(bg, Image.open(A + f + '.jpg'), x, top, tw, th, 18)
        d = ImageDraw.Draw(bg)
        cap = zh if lang == 'zh' else en
        fs = 15 if (lang == 'en' and len(cap) > 15) else 17
        d.text((x + tw / 2, top + th + 14), cap, font=font(fs), fill=(24, 79, 63, 255), anchor='mt')
    if lang == 'zh':
        bg.convert('RGB').save(A + 'banner-m3.jpg', quality=88, optimize=True)
    else:
        bg.convert('RGB').save(A + 'banner-m3-en.jpg', quality=88, optimize=True)

def icon_tile(im, size=88):
    im = im.convert('RGBA').resize((size, size), Image.LANCZOS)
    mask = Image.new('L', (size, size), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, size - 1, size - 1), 20, fill=255)
    out = Image.new('RGBA', (size, size), (0, 0, 0, 0)); out.paste(im, (0, 0), mask); return out

def make_share(lang):
    W, H = 1200, 630
    bg = Image.new('RGBA', (W, H), (12, 56, 43, 255)); d = ImageDraw.Draw(bg)
    cx, cy = 1250, 90
    for r in range(300, 1500, 48):
        d.arc((cx - r, cy - r, cx + r, cy + r), 90, 180, fill=(22, 70, 56, 255), width=2)
    logo = Image.new('RGBA', (66, 66), (0, 0, 0, 0)); ld = ImageDraw.Draw(logo)
    ld.rounded_rectangle((0, 0, 65, 65), 18, fill=(28, 84, 68, 255))
    ld.ellipse((30, 12, 52, 34), fill=(245, 158, 95, 255))
    ld.pieslice((8, 26, 60, 78), 180, 360, fill=(164, 224, 185, 255))
    bg.alpha_composite(logo, (70, 72)); d = ImageDraw.Draw(bg)
    d.text((152, 76), 'Chimera Apps', font=font(44), fill=(240, 246, 240, 255))
    if lang == 'zh':
        d.text((66, 300), '给折叠屏做的', font=font(48), fill=(168, 222, 196, 255))
        d.text((62, 380), '六个小工具', font=font(96), fill=(244, 244, 236, 255))
        d.text((68, 508), '无需 Root  ·  按需授权  ·  免费试用', font=font(30, False), fill=(190, 216, 206, 255))
    else:
        d.text((66, 300), 'Six tools for', font=font(52), fill=(168, 222, 196, 255))
        d.text((62, 380), 'your Android.', font=font(92), fill=(244, 244, 236, 255))
        d.text((68, 508), 'No root. No accounts. Local by default.', font=font(30, False), fill=(190, 216, 206, 255))
    icons = ['shiguang.png', 'xuke.png', 'breath.png', 'pulse.png', 'liujian.png', 'neiwai.png']
    d.text((920, 250), '6 ×', font=font(60), fill=(94, 150, 132, 255)) if False else None
    tile, gap = 104, 8
    start_x = 500; start_y = 150
    tile_bg = [(15, 58, 47, 255), (14, 22, 26, 255), (12, 25, 33, 255), (17, 35, 45, 255), (17, 59, 57, 255), (13, 24, 33, 255)]
    for i, n in enumerate(icons):
        gx = start_x + i * (tile + gap); gy = start_y
        d.rounded_rectangle((gx, gy, gx + tile - 1, gy + tile - 1), 24, fill=tile_bg[i])
        ico = icon_tile(Image.open(A + n), 74)
        bg.alpha_composite(ico, (gx + (tile - 74) // 2, gy + (tile - 74) // 2))
    bg.convert('RGB').save(A + ('share.jpg' if lang == 'zh' else 'share-en.jpg'), quality=90, optimize=True)

make_banner('zh'); make_banner('en')
make_share('zh'); make_share('en')
print('done')

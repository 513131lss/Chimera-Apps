"""Build the bilingual public overview artwork from the release registry and app icons.
Versions live in the accessible HTML, not baked into these images.
Run with Pillow and Noto Sans CJK installed: python3 .make_banner.py
"""
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

DOC = Path(__file__).resolve().parent / 'docs'
A = DOC / 'assets'
APPS = json.loads((DOC / 'releases.json').read_text())['apps']
ICONS = {'foldlog': 'foldlog-icon.png'}
FONT = Path('/usr/share/fonts/noto')

def font(size, bold=True):
    return ImageFont.truetype(str(FONT / ('NotoSansCJK-Bold.ttc' if bold else 'NotoSansCJK-Regular.ttc')), size, index=2)

def label(app, lang):
    zh, en = app['name'].split(' / ')
    return zh if lang == 'zh' else ('Liujian' if app['id']=='liujian' else en)

def icon(bg, app, x, y, size):
    src = Image.open(A / ICONS.get(app['id'], app['id'] + '.png')).convert('RGBA')
    src = src.resize((size,size), Image.Resampling.LANCZOS)
    tile = Image.new('RGBA', (size,size), '#f7f9f4')
    tile.alpha_composite(src)
    mask = Image.new('L',(size,size),0)
    ImageDraw.Draw(mask).rounded_rectangle((0,0,size-1,size-1),radius=round(size*.23),fill=255)
    bg.paste(tile,(x,y),mask)

def center_text(d, text, x, y, width, size, color):
    f = font(size)
    while d.textlength(text,font=f) > width and size > 14:
        size -= 1; f=font(size)
    d.text((x,y),text,font=f,fill=color,anchor='mt')

def brand(d,x,y,dark):
    fg='#f4faf4' if dark else '#174e40'
    d.rounded_rectangle((x,y,x+56,y+56),radius=16,fill='#245f4d')
    d.ellipse((x+31,y+10,x+48,y+27),fill='#faad6c')
    d.polygon([(x+9,y+19),(x+22,y+35),(x+47,y+30),(x+30,y+48),(x+12,y+40)],fill='#a5e0b9')
    d.text((x+72,y+29),'Chimera Apps',font=font(36),fill=fg,anchor='lm')

def make(lang,share):
    W,H=(1200,630) if share else (1600,400)
    bg=Image.new('RGB',(W,H),'#123b31' if share else '#e6f1e9'); d=ImageDraw.Draw(bg)
    fg='#f4faf4' if share else '#174e40'; muted='#b9e4c8' if share else '#48685a'
    brand(d,44,40,share)
    if share:
        texts=['九款免费','Android 小工具'] if lang=='zh' else ['Nine free','Android tools']
        for i,t in enumerate(texts): d.text((44,196+i*78),t,font=font(62),fill=fg,anchor='lt')
        d.text((46,380),'为折叠屏，也为日常' if lang=='zh' else 'For foldables and daily life',font=font(30,False),fill=muted)
        d.text((46,535),'独立安装 · 按需授权' if lang=='zh' else 'Install only what you need',font=font(27),fill=fg)
        startx,starty,cols,cw,ch,sz=624,27,3,180,190,106
    else:
        d.text((44,126),'九款免费 Android 小工具' if lang=='zh' else 'Nine free Android tools',font=font(45),fill=fg)
        d.text((46,204),'为折叠屏，也为日常' if lang=='zh' else 'For foldables and daily life',font=font(34,False),fill=muted)
        d.text((46,313),'独立安装 · 按需授权' if lang=='zh' else 'Install only what you need',font=font(26),fill=fg)
        startx,starty,cols,cw,ch,sz=660,14,5,182,186,104
    for i,app in enumerate(APPS):
        row,col=divmod(i,cols)
        count=min(cols,len(APPS)-row*cols)
        x=startx+col*cw+(cols-count)*cw//2
        y=starty+row*ch
        tilebg='#1c493e' if share else '#f9fcf9'
        d.rounded_rectangle((x+5,y+5,x+cw-5,y+ch-5),radius=22,fill=tilebg)
        icon(bg,app,x+(cw-sz)//2,y+15,sz)
        center_text(d,label(app,lang),x+cw/2,y+15+sz+15,cw-24,25,fg)
    basename='share' if share else 'banner-m3'
    bg.save(A/(basename+('-en' if lang=='en' else '')+'.jpg'),quality=91,optimize=True)

for lang in ('zh','en'):
    for share in (True,False): make(lang,share)
print('Bilingual artwork generated from',len(APPS),'public apps.')

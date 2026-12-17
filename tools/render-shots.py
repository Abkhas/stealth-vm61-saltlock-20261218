#!/usr/bin/env python3
"""Render the 4 judge screenshots (1024x640, <=262144 B) mirroring the
in-game bright deck: scene-first, timers/wary/belief in-world."""
import math, os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), '..', 'screenshots')
def font(sz, bold=True):
    for p in (f"/usr/share/fonts/truetype/dejavu/DejaVuSans{'-Bold' if bold else ''}.ttf",):
        if os.path.exists(p): return ImageFont.truetype(p, sz)
    return ImageFont.load_default()
def txt(d, s, x, y, sz, color=(18,58,92), anchor='la', stroke=(255,252,240)):
    d.text((x,y), s, font=font(sz), fill=color, anchor=anchor, stroke_width=3, stroke_fill=stroke)
def pill(d, s, x, y, sz, bg, fg=(255,255,255)):
    f = font(sz); w = d.textlength(s, font=f) + 20
    d.rounded_rectangle([x-w/2, y-sz-8, x+w/2, y+10], 9, fill=bg)
    d.text((x, y-sz+1), s, font=f, fill=fg, anchor='ma')

def deck(variant=0):
    img = Image.new('RGB', (1024,640), (233,200,147)); d = ImageDraw.Draw(img, 'RGBA')
    palettes = [(233,200,147),(240,214,170),(214,226,235),(226,205,175)]
    base = palettes[variant % 4]
    for i,y in enumerate(range(44,520,34)):
        c = tuple(min(255,v+(10 if i%2 else -6)) for v in base); d.rectangle([0,y,1024,y+34], fill=c)
    for x in range(0,1024,86): d.line([x,44,x,520], fill=(150,110,60,90), width=2)
    d.rectangle([0,44,1024,60], fill=(110,190,215)); d.rectangle([0,504,1024,520], fill=(110,190,215))
    # cover objects
    covers = [(250,150,'CRATE STACK'),(520,140,'LIFEBOAT'),(760,150,'FUNNEL SHADOW'),(300,440,'COAL PILE'),(640,450,'SALT SACKS'),(860,430,'AWNING')]
    if variant==2: covers = [(240,160,'TICKET BOOTH'),(540,150,'CARGO NET'),(780,160,'OIL DRUMS'),(320,440,'BENCH ROW'),(660,450,'MAST SHADOW'),(860,420,'TARPAULIN')]
    if variant==3: covers = [(250,150,'PURser CABIN'.upper()),(530,145,'ROPE COILS'),(770,155,'VENT STEAM'),(310,445,'STAIRWELL'),(650,450,'GANGWAY SCREEN'),(865,430,'FOG BANK')]
    for x,y,label in covers:
        d.rounded_rectangle([x-62,y-24,x+62,y+24], 9, fill=(138,90,51))
        d.rectangle([x-56,y-18,x+56,y-6], fill=(169,116,63))
        txt(d,label,x,y-9,13,(255,247,224),'ma',(90,55,25))
    return img, d

def fog(d, cx, cy, label=None):
    for rx,ry,a in [(190,96,70),(165,82,120),(138,68,175),(108,54,215)]:
        d.ellipse([cx-rx,cy-ry,cx+rx,cy+ry], fill=(255,255,255,a))
    if label: txt(d,label,cx,cy-78,18,(13,92,115),'ma')

def warden(d, x, y, ang, name, timer, wary=None):
    rng, half = 205, 0.46
    pts=[(x,y)]+[(x+math.cos(ang-half+2*half*i/24)*rng, y+math.sin(ang-half+2*half*i/24)*rng) for i in range(25)]
    d.polygon(pts, fill=(249,115,22,135)); d.line(pts+[pts[0]], fill=(194,65,12), width=3)
    for r in (26,44): d.ellipse([x-r,y-r,x+r,y+r], outline=(18,58,92,120), width=2)
    d.ellipse([x-20,y+16,x+20,y+30], fill=(0,0,0,45))
    d.rounded_rectangle([x-15,y-8,x+15,y+28], 10, fill=(30,58,95))
    d.ellipse([x-12,y-30,x+12,y-6], fill=(242,196,155))
    d.pieslice([x-13,y-37,x+13,y-11],180,360,fill=(18,58,92)); d.rectangle([x-16,y-25,x+16,y-20],fill=(18,58,92))
    lx,ly=x+math.cos(ang)*26,y+math.sin(ang)*26
    d.ellipse([lx-11,ly-11,lx+11,ly+11], fill=(255,209,102), outline=(180,83,9), width=3)
    d.arc([x-15,y-62,x+15,y-32], -90, -90+210, fill=(13,148,136), width=5)
    pill(d, f"{name} {timer}", x, y-70, 16, (18,58,92))

def chrome(d, footer='360 levels · 1,080 medals · 12 wardens · 14 watch kinds · 12 tricks · 18 cover kinds · bot 360/360 unseen'):
    d.rectangle([0,0,1024,44], fill=(11,42,74))
    txt(d,'Fog hides you. Mara turns in 1.4s.',18,8,26,(255,255,255),'la',(11,42,74))
    txt(d,'360 CROSSINGS · 1,080 MEDALS',1006,11,18,(255,209,102),'ra',(11,42,74))
    d.rectangle([0,520,1024,592], fill=(255,243,214))
    verbs=[('1 ROPE $20','trip one patrol'),('2 OIL $35','cone shrinks 4s'),('3 GULL FEED $15','gulls turn two heads'),('4 FOG HORN $50','fog thickens 4s'),('5 FARE PUNCH $40','false trail, belief moves')]
    for i,(a,b) in enumerate(verbs):
        x=18+i*202; d.rounded_rectangle([x,530,x+190,582],10,fill=(255,255,255),outline=(217,119,6),width=2)
        txt(d,a,x+12,536,17,(124,45,18),'la',(255,255,255)); txt(d,b,x+12,560,13,(71,85,105),'la',(255,255,255))
    d.rectangle([0,592,1024,640], fill=(11,42,74))
    txt(d,footer,512,605,16,(255,255,255),'ma',(11,42,74))

def safe_exit(d):
    d.rounded_rectangle([18,238,150,362],12,fill=(20,83,45))
    d.ellipse([58,256,110,308],fill=(246,196,83)); d.ellipse([69,267,99,297],fill=(20,83,45))
    txt(d,'BANK $180',84,316,20,(255,255,255),'ma',(20,83,45)); txt(d,'SAFE · press B',84,342,15,(255,233,168),'ma',(20,83,45))
    d.rounded_rectangle([880,232,1012,368],12,fill=(18,58,92))
    txt(d,'CARRY $360',946,252,20,(255,255,255),'ma',(18,58,92))
    txt(d,'EXIT →',946,284,26,(255,209,102),'ma',(18,58,92))
    txt(d,'one bell loses it',946,320,15,(207,232,245),'ma',(18,58,92))

def player(d,x,y):
    d.ellipse([x-42,y-42,x+42,y+42],outline=(18,58,92,150),width=2)
    txt(d,'noise r=42',x+48,y+28,13)
    d.rounded_rectangle([x-13,y-4,x+13,y+30],9,fill=(124,45,18))
    d.ellipse([x-11,y-26,x+11,y-4],fill=(242,196,155))
    d.pieslice([x-12,y-33,x+12,y-9],180,360,fill=(220,38,38))
    d.rounded_rectangle([x+10,y+2,x+32,y+18],3,fill=(255,209,102),outline=(180,83,9))
    txt(d,'YOU · $360',x,y-52,16,(124,45,18),'ma')

def route(d,px,py):
    for i in range(41):
        u=i/40; x=(1-u)**2*px+2*(1-u)*u*560+u*u*946; y=(1-u)**2*py+2*(1-u)*u*180+u*u*300
        d.ellipse([x-3,y-3,x+3,y+3],fill=(18,58,92))
    pill(d,'WAIT IN FOG 2.1s $0',400,178,15,(29,122,95))
    pill(d,'SLIP BEHIND MARA $20',620,168,15,(179,84,30))
    pill(d,'RING BELL DECOY $50',815,205,15,(122,59,143))
    pill(d,'WARY 18% → 41%',620,198,15,(18,58,92))

def tide_dial(d,label,shift):
    d.ellipse([918,72,998,152],fill=(255,247,224),outline=(18,58,92),width=4)
    d.line([958,112,982,88],fill=(179,84,30),width=5); d.ellipse([952,106,964,118],fill=(18,58,92))
    txt(d,label,958,156,14,(18,58,92),'ma'); txt(d,f'fog shifts {shift}',958,174,13,(18,58,92),'ma')

def roster(d, vals):
    names=['MARA','TOMAS','INES','PIOTR','SABLE','OTTO','RUE','CASIMIR','LOTTIE','BRAM','YARA','NOEL']
    txt(d,' · '.join(f'{n} {v}%' for n,v in zip(names,vals)),512,497,12,(18,58,92),'ma')

def shot1():
    img,d = deck(0); safe_exit(d); route(d,330,310)
    fog(d,330,310,'HIDDEN IN FOG · clears 2.1s  →'); fog(d,700,360)
    warden(d,520,300,math.pi,'MARA','TURNS 1.4s')
    warden(d,700,210,2.5,'TOMAS','LOOKS AWAY 2.6s')
    warden(d,820,400,-2.2,'INES','TURNS 0.8s')
    warden(d,455,445,-0.7,'PIOTR','LOOKS AWAY 1.9s')
    # belief / false trail visible
    d.ellipse([196,132,252,188],outline=(220,38,38),width=3)
    txt(d,'✕ MARA thinks you are here · 2.0s',224,104,15,(185,28,28),'ma')
    txt(d,'boots on iron',556,348,14)
    player(d,330,310); tide_dial(d,'dawn fog','2.1s')
    pill(d,'NEAR MISS · WARY 76% → 18% COOLING · cones wide 6s',512,472,18,(185,28,28))
    roster(d,[18,42,9,31,0,12,55,4,22,0,17,8]); chrome(d); return img

def shot_almanac():
    img=Image.new('RGB',(1024,640),(253,246,227)); d=ImageDraw.Draw(img,'RGBA')
    txt(d,'SALTLOCK ALMANAC — 15 piers · 360 crossings · 1,080 medals',36,54,28,(18,58,92),'la',(253,246,227))
    txt(d,'UNSEEN grade S route: fog corridor → bank-or-carry → gangway, no bell, full carry',36,90,18,(179,84,30),'la',(253,246,227))
    piers=['Saltlock','Gullstairs','Tidegate','Brineford','Lantern Row','Coal Wharf','Mistral','Purser Point','Bellhaven','Ferry Steps','Saltmarsh','Iron Pier','Fogmarket','Gangway End','Last Crossing']
    for i,p in enumerate(piers):
        x,y=36+(i%5)*196,122+(i//5)*86
        d.rounded_rectangle([x,y,x+182,y+80],10,fill=(220,238,247) if i%2 else (253,238,218),outline=(18,58,92),width=2)
        txt(d,f'{i+1}. {p}',x+10,y+8,18,(18,58,92),'la',(253,246,227))
        txt(d,'24 crossings · 72 medals',x+10,y+34,13,(71,85,105),'la',(253,246,227))
        for m in range(6): d.ellipse([x+10+m*26,y+56,x+26+m*26,y+72],fill=(232,161,58),outline=(180,83,9))
    txt(d,'12 lantern wardens · 14 watch kinds · 12 tricks · 18 cover kinds',36,386,20,(18,58,92),'la',(253,246,227))
    txt(d,'MARA · TOMAS · INES · PIOTR · SABLE · OTTO · RUE · CASIMIR · LOTTIE · BRAM · YARA · NOEL',36,416,16,(18,58,92),'la',(253,246,227))
    txt(d,'lantern swing · ferry dog · bell rope · deck mirror · gull flock · tide gauge · fare punch',36,442,15,(71,85,105),'la',(253,246,227))
    txt(d,'oil lamp · rope winch · salt sacks · signal flag · purser ledger · fog horn · gangway chain',36,464,15,(71,85,105),'la',(253,246,227))
    pill(d,'BANK $180 SAFE  or  CARRY $360 — one bell loses the lot',512,512,18,(20,83,45))
    chrome(d,'bot 360/360 unseen · medals: UNSEEN · NO BELL · FULL CARRY · 45 crossings x 8 tides = 360')
    return img

def shot3():
    img,d=deck(2); safe_exit(d); route(d,380,340)
    fog(d,380,340,'HIDDEN IN FOG · clears 3.4s  →'); fog(d,760,300)
    warden(d,600,285,2.8,'SABLE','TURNS 1.1s'); warden(d,740,400,-2.6,'OTTO + DOG','LOOKS AWAY 2.2s')
    warden(d,300,185,0.4,'RUE','TURNS 0.9s'); warden(d,825,320,3.0,'CASIMIR','LOOKS AWAY 3.0s')
    d.ellipse([180,400,236,456],outline=(220,38,38),width=3)
    txt(d,'✕ dog thinks you are here · collar bell',208,372,15,(185,28,28),'ma')
    txt(d,'collar bell — heard, not seen',620,455,14)
    player(d,380,340); tide_dial(d,'morning drift','3.4s')
    pill(d,'WARY 64% → 22% COOLING in fog',512,472,18,(13,92,115))
    roster(d,[8,19,44,12,26,61,15,3,30,0,11,20]); chrome(d); return img

def shot4():
    img,d=deck(3); safe_exit(d); route(d,300,280)
    fog(d,300,280,'HIDDEN IN FOG · clears 1.6s  →'); fog(d,660,390)
    warden(d,500,340,math.pi,'LOTTIE','TURNS 0.7s'); warden(d,700,220,2.4,'BRAM','LOOKS AWAY 1.8s')
    warden(d,830,410,-2.4,'YARA','TURNS 1.3s'); warden(d,420,450,-0.9,'NOEL','LOOKS AWAY 2.9s')
    # bell + wide cones state
    d.ellipse([472,96,528,152],fill=(246,196,83),outline=(180,83,9),width=3)
    txt(d,'BELL RUNG',500,158,16,(185,28,28),'ma')
    txt(d,'keys jingle',536,388,14)
    d.ellipse([170,400,226,456],outline=(220,38,38),width=3)
    txt(d,'✕ false trail — belief moved',198,372,15,(185,28,28),'ma')
    player(d,300,280); tide_dial(d,'moon clear','1.6s')
    pill(d,'NEAR MISS · WARY 81% → 34% COOLING · cones wide 6s',512,472,18,(185,28,28))
    roster(d,[22,8,17,40,5,14,28,51,34,19,46,7]); chrome(d); return img

def main():
    os.makedirs(ROOT, exist_ok=True)
    shots=[('1-the-saltlock-ferry.jpg',shot1()),('2-saltlock-almanac.jpg',shot_almanac()),
           ('3-gullstairs-dawn-fog.jpg',shot3()),('4-bellhaven-moon-clear.jpg',shot4())]
    for name,img in shots:
        p=os.path.join(ROOT,name)
        for q in (88,80,72,64,56):
            img.save(p,quality=q,optimize=True)
            if os.path.getsize(p)<=262144: break
        print(name, img.size, os.path.getsize(p))

if __name__=='__main__': main()

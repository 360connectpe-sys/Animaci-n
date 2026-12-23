import json, numpy as np
from PIL import Image, ImageDraw, ImageFont
f=ImageFont.truetype('/tmp/claude-0/s/919874634468/scratchpad/bi/anton.ttf',405)
W,H=860,560; im=Image.new('L',(W,H),0); d=ImageDraw.Draw(im); b=d.textbbox((0,0),'IGUAL',font=f); d.text(((W-(b[2]-b[0]))/2-b[0],(H-(b[3]-b[1]))/2-b[1]),'IGUAL',font=f,fill=255); a=np.asarray(im)>128
print(b); P=[]
for j,y in enumerate(range(16,H,31)):
    for x in range(6+(j%2)*8,W,17):
        w=a[max(0,y-10):y+11,max(0,x-4):x+5]
        if w.size and w.mean()>.74: P.append([x-W//2,y-H//2])
print(len(P)); json.dump(P,open('/home/user/Animaci-n/src/planeta/data/igual.json','w'),separators=(',',':'))

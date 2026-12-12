import sys,glob,os
from PIL import Image,ImageDraw
# mont.py out.jpg cols width files...
out,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); fs=[]
for a in sys.argv[4:]: fs+=sorted(glob.glob(a)) if '*' in a else [a]
ims=[]
for f in fs:
    im=Image.open(f).convert('RGB'); h=im.height*w//im.width; im=im.resize((w,h),Image.LANCZOS)
    ImageDraw.Draw(im).text((6,h-14),os.path.basename(f),fill=(255,200,80)); ims.append(im)
h=max(i.height for i in ims); r=-(-len(ims)//cols)
M=Image.new('RGB',(cols*w,r*h))
for k,i in enumerate(ims): M.paste(i,(k%cols*w,k//cols*h))
M.save(out,quality=88)

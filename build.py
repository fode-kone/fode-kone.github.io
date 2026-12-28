from pathlib import Path
import base64, json, math
root=Path(__file__).resolve().parent
def file(path):
    return base64.b64encode((root/path).read_bytes()).decode('ascii')
def uri(path,mime):
    return 'data:'+mime+';base64,'+file(path)
names=['AeroPredict','DataFlow','NetGuard','TalentMatch','Commerce360']
apps=[file('media/'+n+'.html') for n in names]+[file('atelier.html')]
pics=[uri('media/'+n+'.jpg','image/jpeg') for n in names]
films=[uri('media/'+n+'.mp4','video/mp4') for n in names]
points=[]
for i in range(32):
    a=math.pi*i/16
    r=64 if i%2==0 else 31
    points.append(f'{437+r*math.cos(a):.2f},{107+r*math.sin(a):.2f}')
subs={'CSS':(root/'style.css').read_text(encoding='utf-8'),'PORTRAIT':uri('portrait.jpg','image/jpeg'),'STAR':'<polygon points="'+' '.join(points)+'"/>','ELLIPSES':''.join(f'<ellipse cx="270" cy="265" rx="{k}" ry="{k//3}"/>' for k in range(117,351,14)),'APPS':json.dumps(apps),'IMAGES':json.dumps(pics),'VIDEOS':json.dumps(films),'CV':uri('CV_Fode_Kone.pdf','application/pdf')}
s=(root/'template.html').read_text(encoding='utf-8')
for k,v in subs.items():
    s=s.replace('@@'+k+'@@',v)
assert '@@' not in s
(root/'index.html').write_text(s,encoding='utf-8',newline='\n')
print(len(s))
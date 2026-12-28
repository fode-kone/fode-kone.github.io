from pathlib import Path
import base64, json
root=Path(__file__).resolve().parent
def file(path):
    return base64.b64encode((root/path).read_bytes()).decode('ascii')
def uri(path,mime):
    return 'data:'+mime+';base64,'+file(path)
names=['AeroPredict','DataFlow','NetGuard','TalentMatch','Commerce360']
apps=[file('media/'+n+'.html') for n in names]+[file('atelier.html'),file('ticket.html')]
pics=[uri('media/'+n+'.jpg','image/jpeg') for n in names]
films=[uri('media/'+n+'.mp4','video/mp4') for n in names]
subs={'CSS':(root/'style.css').read_text(encoding='utf-8'),
      'PORTRAIT':uri('portrait.jpg','image/jpeg'),
      'ELLIPSES':''.join(f'<ellipse cx="270" cy="265" rx="{k}" ry="{k//3}"/>' for k in range(117,351,14)),
      'APPS':json.dumps(apps),'IMAGES':json.dumps(pics),'VIDEOS':json.dumps(films),'CV':uri('CV_Fode_Kone.pdf','application/pdf')}
for name in ['sculpture','gallery','interface']:
    subs[name.upper()]=(root/(name+'.js')).read_text(encoding='utf-8')
subs['GALLERY']=subs['GALLERY'].replace('turbine.webp',uri('turbine.webp','image/webp'))
s=(root/'template.html').read_text(encoding='utf-8')
for k,v in subs.items():
    s=s.replace('@@'+k+'@@',v)
assert '@@' not in s
(root/'index.html').write_text(s,encoding='utf-8',newline='\n')
print(len(s))
import json, pathlib, hashlib, re
D=pathlib.Path('shards1000'); A=json.load(open('goldbach-r56-independent-audit.json'))
prior=json.load(open('goldbach-r59-correction-joined.json')); out=[]
for p in sorted(D.glob('chord6-next5000-r60-s*.json')):
 c=json.load(open(p)); j=c['j']; assert (c['offset'],c['limit'],c['cut'],c['rows'])==(800,5000,6,5000)
 top=json.load(open(D/f'chord6-top800-r59-s{j}.json')); assert (top['rows'],top['limit'],top['cut'],top.get('offset',0))==(800,800,6,0);
 h=json.load(open(D/f'merged-s{j}.json')); assert h['hist']==A['shards'][j]['hist']; rr=sorted(h['rows'],key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))
 r0=rr[:800];r1=rr[800:5800];assert len(r1)==5000 and not set(x[0] for x in r0).intersection(x[0] for x in r1)
 cnt=eligible=0; maxe=0
 for r in r1:
  bits=bin(int(r[0],16))[2:]; e=0
  for b in re.finditer('1+|0+', bits):
   g=1000+len(bits)-b.end();v=min(1112,1000+len(bits)-b.start());
   if b[0][0]=='1':e+=2
   elif e and g<v:
    cnt+=1
    if e<=6:eligible+=1;maxe=max(maxe,e)
 assert cnt==c['gaps'] and eligible==c['exactUsed'] and c['maxE']==maxe,(j,cnt,eligible,c)
 assert c['exactUsed']==c['counts'][0] and c['tightened']<=c['exactUsed']; L,U=map(int,c['six']);l,u=map(int,c['newSix']);assert L<=l<=u<=U and l-L==int(c['lowerIncrease']) and U-u==int(c['upperDecrease'])
 out.append(dict(j=j,row_interval=[800,5800],gaps=cnt,eligible=eligible,used=c['exactUsed'],tightened=c['tightened'],lowerIncrease=c['lowerIncrease'],upperDecrease=c['upperDecrease'],sha256=hashlib.sha256(p.read_bytes()).hexdigest()))
print(json.dumps(out));print('sum',sum(int(x['lowerIncrease']) for x in out),sum(int(x['upperDecrease']) for x in out))

import json,pathlib,re,hashlib
D=pathlib.Path('shards1000');A=json.load(open('goldbach-r56-independent-audit.json'));res=[]
for p in sorted(D.glob('vol6-tail-r64-s*.json')):
 r=json.loads(p.read_text());j=r['j'];a=json.loads((D/f'merged-s{j}.json').read_text());assert a['hist']==A['shards'][j]['hist'];rows=sorted(a['rows'],key=lambda z:(-abs(int(z[2])-int(z[3])),z[0]));assert r['offset']==5800 and r['rows']==len(rows)-5800 and r['limit']==0 and r['cut']==6
 gaps=used=mx=0
 for row in rows[5800:]:
  bits=bin(int(row[0],16))[2:];E=[]
  for m in re.finditer('1+|0+',bits):
   v=1000+len(bits)-m.start();g=v-len(m[0]);
   if m[0][0]=='1':E.extend(((g,-1),(v,1)));continue
   v=min(v,1112)
   if g>=v or not E:continue
   gaps+=1
   if len(E)<=6:continue
   mx=max(mx,len(E));E0=[]
   for i in range(0,len(E),2):
    l=E[i][0];u=min(E[i+1][0],10000-5*g)
    if l<u:E0.extend(((l,-1),(u,1)))
   if E0:
    M1=-sum(c*(max(10000-5*g-x,0)**5-max(10000-5*v-x,0)**5) for x,c in E0)
    used+=M1>0
 assert (gaps,used,mx)==(r['gaps'],r['counts'][0],r['maxE']),(j,gaps,used,mx,r)
 L,U=map(int,r['six']);l,u=map(int,r['newSix']);assert L<=l<=u<=U and l-L==int(r['lowerIncrease']) and U-u==int(r['upperDecrease'])
 res.append({'j':j,'rows':r['rows'],'gaps':gaps,'eligible':used,'maxE':mx,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
print(json.dumps({'scope':[1000,1112,16],'verified':res},separators=(',',':')))

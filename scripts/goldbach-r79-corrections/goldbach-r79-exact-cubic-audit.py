import json, hashlib, pathlib, re
D=pathlib.Path('shards1000')
def rj(p):return json.loads(pathlib.Path(p).read_text())
def sha(p):return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
def sortkey(r):return (-abs(int(r[2])-int(r[3])),r[0])
def support(rr):
 hash=hashlib.sha256(); gaps=used=mx=0
 for row in rr:
  bits=bin(int(row[0],16))[2:]; E=[]
  for r in re.finditer('1+|0+',bits):
   v=1000+len(bits)-r.start(); g=1000+len(bits)-r.end()
   if r[0][0]=='1': E.extend(((g,-1),(v,1)));continue
   v=min(v,1112)
   if g>=v or not E: continue
   gaps+=1
   if len(E)<=6:continue
   mx=max(mx,len(E))
   # same feasible cap as rank6, cap=S−5g and positive null domains may skip
   E0=[]
   for i in range(0,len(E),2):
    l=E[i][0]; u=min(E[i+1][0],10000-5*g)
    if l<u:E0.extend(((l,-1),(u,1)))
   if not E0: continue
   # mark volume's one occurrence integral positive criterion
   M1=-sum(c*(max(10000-5*g-x,0)**5-max(10000-5*v-x,0)**5) for x,c in E0)
   if M1<=0:continue
   used+=1
   hash.update(json.dumps([row[0],g,v,E0],separators=(',',':')).encode()+b'\n')
 return (gaps,used,mx,hash.hexdigest())

base76=rj('goldbach-r76-final-joined.json')
assert sha('goldbach-r76-final-joined.json')=='fda9d37e9f56a1c06d673ac2742d70b42ca9d508ac84181c9b5c32fd24cf713b'
old={}
for r in base76['new']['rank6_second_moment']:
 c=r['receipt'];key=c['j'],c['offset'],c['offset']+c['rows'];assert key not in old
 old[key]=r
result=[];total=[0,0];seen=set()
for p in sorted(D.glob('exactcubic-6-*-r79-s*.json')):
 c=rj(p);j,a,n=c['j'],c['offset'],c['rows'];b=a+n;k=(j,a,b)
 assert c['cut']==6 and c['mode']=='rank6' and c['limit']==n and (a,b)==(0,200)
 assert k in old and k not in seen
 r=old[k];q=D/f'merged-s{j}.json';input_hash=sha(q);rr=sorted(rj(q)['rows'],key=sortkey);sub=support(rr[a:b])
 assert sub[:3]==(c['gaps'],c['counts'][0],c['maxE']) and sub[3]==r['support_hash'] and input_hash==r['input_sha256']
 bp=r['path'];prev=rj(bp);assert sha(bp)==r['sha256'] and prev==r['receipt']
 for key in ('six','volumeOnlySix','counts','gaps','maxE','exactUsed','exactEvaluated'):
  assert c[key]==prev[key]
 L,U=map(int,prev['newSix']);l,u=map(int,c['newSix']);assert L<=l<=u<=U
 d=[l-L,U-u];total=[x+y for x,y in zip(total,d)];seen.add(k)
 result.append(dict(path=str(p),sha256=sha(p),receipt=c,sorted_row_interval=[a,b],predicate='rank6-E>6',kind='exact-cubic-upgrade',baseline_path=bp,baseline_sha256=sha(bp),baseline_receipt=prev,original_path=bp,original_sha256=sha(bp),input_sha256=input_hash,support_hash=sub[3],incrementalLowerIncrease=str(d[0]),incrementalUpperDecrease=str(d[1])))
print(json.dumps(dict(scope=[1000,1112,16],scale=str(10**24),r76sha256=sha('goldbach-r76-final-joined.json'),new=result,total=list(map(str,total))),separators=(',',':')))

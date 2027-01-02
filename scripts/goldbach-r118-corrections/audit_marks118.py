import pathlib,json,hashlib,re,itertools,math
from fractions import Fraction as F
# Share exact prior-manifest and scope verification with the minimum-slice audit.
prefix=pathlib.Path("r118-numeric/prefix118.py").read_text()
exec(compile(prefix,"r115-prefix","exec"))
D=pathlib.Path("shards1000");W=pathlib.Path("r118-numeric")
assert sha("goldbach-r59-correction-joined.json")=="09c7ab1b79491d11a1b219a346192c7844afe4be808f2f3265ba03aa33777f90"
assert sha("goldbach-r64-joined.json")=="2d82c2cbba76ac22889fb17ce4cc86385e37000793ebc3ac12d4c97f3fa0a79e"
assert sha("goldbach-r82-marksplit-window.js")=="6e7217eb6664a23a91d96b2579011fa260d96df0b516bc647f94298d0ee3d6f9"
assert sha("goldbach-r59-rank6-correction-selected-offset-worker.js")==c100["scripts_sha256"]["goldbach-r59-rank6-correction-selected-offset-worker.js"]
allbase=load("goldbach-r59-correction-joined.json")["rank6"]+load("goldbach-r64-joined.json")["new"]["rank6_base"]+base
def gaps(h):
 bits=bin(int(h,16))[2:];top=1000+len(bits);E=[];out=[]
 for m in re.finditer('1+|0+',bits):
  v=top-m.start();g=v-len(m[0])
  if m[0][0]=='1':E.extend([[g,-1],[v,1]]);continue
  v=min(v,1112)
  if v>g and E:out.append((g,v,E[:]))
 return out
n=5;S=10000;den=math.factorial(n)**2*60*S**n
def direct(E,g,v):
 result=0
 for r in range(1,n+1):
  a=0
  for z in itertools.product(E,repeat=r):
   tot=sum(t[0] for t in z);c=math.prod(t[1] for t in z)
   a+=c*(max(0,S-(n+1-r)*g-tot)**n-max(0,S-(n+1-r)*v-tot)**n)
  result-=math.comb(n,r)*(60//(n+1-r))*a
 return F(result,den)
out=[];total=[0,0];count=0;seen=set();direct_receipts=[]
frozen=load(W/"marksplit-frozen-paths.json");assert frozen==sorted(set(frozen)) and frozen
for j in range(16):
 f=D/f"merged-s{j}.json";doc=load(f);ih=sha(f);assert ih==byj[j]["input_sha256"] and doc["hist"]==A["shards"][j]["hist"]
 rows=sorted(doc["rows"],key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))
 for lo,hi,bleft,bright in ((24800,25800,20800,25800),):
  p=W/f"marksplit6-o{lo}-n{hi-lo}-r118-s{j}.json"
  if str(p) not in frozen:continue
  assert (j,lo,hi) not in frozen109_mark and (j,lo,hi) not in frozen112 and (j,lo,hi) not in frozen115
  x=load(p)
  assert x["scope"]==[1000,1112,16] and x["j"]==j and x["sortedRowInterval"]==[lo,hi] and x["limit"]==hi-lo and len(x["selected"])==x["rows"]<=hi-lo
  prior=[next115j[j]]
  assert len(prior)==1;prior=prior[0]
  assert hashlib.sha256(json.dumps(prior["receipt"],separators=(',',':')).encode()+b'\n').hexdigest()==prior["sha256"]
  if "input_sha256" in prior:assert prior["input_sha256"]==ih
  sp=hashlib.sha256();booked=0
  for row in rows[bleft:bright]:
   for g,v,E in gaps(row[0]):
    if len(E)>6:continue
    booked+=1;sp.update(json.dumps([row[0],g,v,len(E)],separators=(',',':')).encode()+b'\n')
  assert booked==prior["receipt"]["exactUsed"]
  if "support_sha256" in prior:assert prior["support_sha256"]==sp.hexdigest()
  pg=p.with_name(p.stem+"-pergap.json");op=p.with_name(p.stem+"-original.json")
  pergap=load(pg);orig=load(op)
  assert {k:v for k,v in pergap.items() if k!="oldRows"}==orig
  assert orig["offset"]==lo and orig["limit"]==hi-lo and orig["j"]==j and orig["cut"]==6
  oldgap={(z["hex"],z["g"],z["v"]):z for z in pergap["oldRows"]}
  assert len(oldgap)==len(pergap["oldRows"])==orig["exactUsed"]
  assert [sum(int(z["oldSigned"][i]) for z in pergap["oldRows"]) for i in (0,1)]==list(map(int,orig["newSix"]))
  rd={z[0]:i for i,z in enumerate(rows[lo:hi],lo)};bl=bu=nl=nu=0;prev=-1
  for z in x["selected"]:
   h=z["hex"];key=(j,h);assert key not in seen and key not in old109 and key not in old112 and key not in old115 and h in rd and rd[h]>prev
   seen.add(key);prev=rd[h]
   gg=gaps(h);assert len(gg)==1 and gg[0]==(z["g"],z["v"],z["E"]) and len(z["E"])<=6
   E=z["E"];l=[];u=[];cut=(E[0][0]+E[-1][0])//2
   for i in range(0,len(E),2):
    a,b=E[i][0],E[i+1][0]
    if a<min(b,cut):l.extend([[a,-1],[min(b,cut),1]])
    if max(a,cut)<b:u.extend([[max(a,cut),-1],[b,1]])
   assert z["cut"]==cut and z["lo"]==l and z["hi"]==u and l and u
   fm,hm,lm=(list(map(int,z[k])) for k in ("fullMoment","highMoment","lowMoment"))
   assert F(fm[0],fm[1])==F(hm[0],hm[1])+F(lm[0],lm[1])
   assert F(fm[2],fm[3])==F(hm[2],hm[3])+F(lm[2],lm[3]) and min(hm[2],lm[2])>0
   assert oldgap[(h,z["g"],z["v"])]["oldSigned"]==z["baseline"]
   L,U=map(int,z["baseline"]);a,b=map(int,z["new"]);assert L<=a<=b<=U and [a-L,U-b]==[int(z["incrementalLowerIncrease"]),int(z["incrementalUpperDecrease"])]
   bl+=L;bu+=U;nl+=a;nu+=b
  assert [bl,bu]==list(map(int,x["baseline"])) and [nl,nu]==list(map(int,x["new"]))
  di=[nl-bl,bu-nu];assert di==[int(x["incrementalLowerIncrease"]),int(x["incrementalUpperDecrease"])]
  for z in (x["selected"][0],x["selected"][-1]) if x["rows"] else ():
   full=direct(z["E"],z["g"],z["v"]);high=direct(z["hi"],z["g"],z["v"])
   assert full==F(int(z["fullMoment"][2]),int(z["fullMoment"][3])) and high==F(int(z["highMoment"][2]),int(z["highMoment"][3]))
   assert full-high==F(int(z["lowMoment"][2]),int(z["lowMoment"][3]));count+=2
   direct_receipts.append([j,lo,z["hex"],str(full),str(high)])
  total=[a+b for a,b in zip(total,di)]
  out.append(dict(path=str(p),sha256=sha(p),receipt=x,input_sha256=ih,baseline_path=str(pg),baseline_sha256=sha(pg),original_path=str(op),original_sha256=sha(op),prior_chord_path=prior["path"],prior_chord_sha256=prior["sha256"],prior_chord_support_sha256=sp.hexdigest(),prior_chord_support_count=booked,incrementalLowerIncrease=str(di[0]),incrementalUpperDecrease=str(di[1])))
assert len(out)==len(frozen) and sorted(r["path"] for r in out)==frozen
print(json.dumps(dict(scope=[1000,1112,16],scale=str(T),r115fulljoinsha256=sha(p115),new=out,total=list(map(str,total)),rows=sum(r["receipt"]["rows"] for r in out),checked_exact_layer_volumes=count,direct_receipts_sha256=hashlib.sha256(json.dumps(direct_receipts,separators=(',',':')).encode()).hexdigest()),separators=(',',':')))

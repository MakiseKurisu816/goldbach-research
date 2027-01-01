import json, hashlib, pathlib, sys
D=pathlib.Path(sys.argv[1]); Q=10**24; MOD=2**127-1
FAMS=('even24','even6','even8','odd')
def read(n): return json.loads((D/(n+'.json')).read_text())
def sha(n):return hashlib.sha256((D/(n+'.json')).read_bytes()).hexdigest()
def total(rows):
    s=[0]*4;h=[0]*4;ab=0
    for m,w in rows.items():
        x=int(m,16)%MOD
        for i,a in enumerate(w):s[i]+=a;h[i]=(h[i]+x*a)%MOD
        ab+=max(abs(w[0]-w[3]),abs(w[1]-w[2]))
    return dict(rows=len(rows),abs=str(ab),sum=list(map(str,s)),hash=list(map(str,h)))
def pairadd(a,b):return [str(int(a[i])+int(b[i])) for i in range(2)]
ms={f:read(f+'-manifest') for f in FAMS}
out={'scope':[1000,1112,16],'shards':[],'gaps':0,'r5':['0','0'],'six':['0','0'],'seven':['0','0'],'eight':['0','0'],'nine':['0','0']}
s=[0]*4;h=[0]*4;ab=nr=0;globalp={}
for j in range(16):
    pn='price-s'+str(j);an='P-s'+str(j)
    p=read(pn);a=read(an);rows={}
    assert (p['BASE'],p['END'],p['B'],p['j'],p['projectOut'])==(1000,1112,16,j,True)
    for f in FAMS:
        z=read(f+'-s'+str(j))
        assert z['h']==ms[f]['parts'][j]
        local={}
        for m,*w in z['rows']:
            w=list(map(int,w)); assert m not in local;local[m]=w
            t=rows.setdefault(m,[0]*4)
            for i in range(4):t[i]+=w[i]
        assert total(local)==z['h'],(f,j)
    h0=total(rows);assert h0==p['hist'],j
    for i in range(4):s[i]+=int(h0['sum'][i]);h[i]=(h[i]+int(h0['hash'][i]))%MOD
    nr+=h0['rows'];ab+=int(h0['abs'])
    assert all(a[k]==v for k,v in p['p0'].items() if k in a)
    assert p['r5']['count']==p['z']['gaps']==a['gapCount']
    for k,sk in [('AL','sumL'),('AU','sumU'),('BL','checkBL'),('BU','checkBU')]:
        x=list(map(int,a[k]));assert sum(x)==int(a[sk]),(j,k)
        if k not in globalp:globalp[k]=x
        else:globalp[k]=[x+y for x,y in zip(globalp[k],x,strict=True)]
    for l,u in [('AL','AU'),('BL','BU')]:
        assert all(int(x)<=int(y) for x,y in zip(a[l],a[u],strict=True))
    out['gaps']+=a['gapCount'];out['r5']=pairadd(out['r5'],p['r5']['net'])
    for k in ['six','seven','eight','nine']:out[k]=pairadd(out[k],p['z'][k])
    out['shards'].append({'j':j,'hist':h0,'gaps':a['gapCount'],'price_sha256':sha(pn),'projection_sha256':sha(an)})
    print('verified',j,flush=True)
out['hist']=dict(rows=nr,abs=str(ab),sum=list(map(str,s)),hash=list(map(str,h)))
out['projection_sums']={k:str(sum(v)) for k,v in globalp.items()}
out['projection_nonzero']={l:sum(x!=0 or y!=0 for x,y in zip(globalp[l],globalp[u],strict=True)) for l,u in [('AL','AU'),('BL','BU')]}
c=read('complete')
for k in ['hist','gaps','r5','six','seven','eight','nine']: assert c[k]==out[k],k
from importlib.machinery import SourceFileLoader
rank34=SourceFileLoader('rank34','goldbach-r56-rank34-python-audit.py').load_module().audit(globalp)
assert all(c['r34'][k]==v for k,v in rank34.items()),rank34
out['independent_r34']=rank34
z=rank34['net']
for k in ['r5','six','seven','eight','nine']:z=pairadd(z,c[k])
assert z==c['net'] and pairadd(z,c['base'])==c['selected']
out['complete_sha256']=sha('complete')
out['selected']=c['selected']
(D/'independent-audit.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
print('AUDIT PASS',out['hist'],out['gaps'],out['selected'],out['projection_sums'])

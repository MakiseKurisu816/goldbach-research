import json, hashlib, re, sys
from pathlib import Path
P=Path(__file__).parent; D=P/'shards1000'; Q=10**24; MOD=2**127-1
A=json.loads((P/'goldbach-r56-independent-audit.json').read_text())
J=json.loads((P/'goldbach-r59-correction-joined.json').read_text())
oldJ={x['receipt']['j'] for x in J['rank5']};assert oldJ==set(range(16))-{9,10,11,15}
new=[]
for j in map(int,sys.argv[1:]):
    assert j in {9,10,11,15}
    r=json.loads((D/f'merged-s{j}.json').read_text());assert [r[x] for x in ('BASE','END','B','j')]==[1000,1112,16,j]
    counts=[0]*4;hs=[0]*4;ab=0;mask_seen=set();gap_count=0;maxE=0
    for key,*w in r['rows']:
        assert key not in mask_seen; mask_seen.add(key); x=int(key,16); w=list(map(int,w))
        for k,z in enumerate(w):counts[k]+=z;hs[k]=(hs[k]+z*x)%MOD
        ab+=max(abs(w[0]-w[3]),abs(w[1]-w[2]))
        if not(w[0]>w[3] or w[1]<w[2]):continue
        bits=bin(x)[2:];top=1000+len(bits);e=0
        for mt in re.finditer(r'1+|0+',bits):
            v=top-mt.start();g=v-len(mt[0])
            if mt[0][0]=='1':e+=2;continue
            if min(v,1112)>g and e:gap_count+=1;maxE=max(maxE,e)
    hist=dict(rows=len(r['rows']),abs=str(ab),sum=list(map(str,counts)),hash=list(map(str,hs)))
    assert hist==r['hist']==A['shards'][j]['hist'],j
    assert gap_count==A['shards'][j]['gaps'],j
    p=D/f'cap5-s{j}.json';b=json.loads(p.read_text());assert b['mode']=='cap5' and b['j']==j and b['limit']==b['offset']==0
    assert b['rows']==hist['rows'] and b['gaps']==b['priced']==gap_count and b['maxE']==maxE
    assert b['caps']==[3500,3400,3300,3200,3100,3000]
    assert min(int(b['lowerIncrease']),int(b['upperDecrease']))>0
    print('verified',j,b,flush=True)
    new.append({'path':str(p.relative_to(P)),'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'input_sha256':hashlib.sha256((D/f'merged-s{j}.json').read_bytes()).hexdigest(),'receipt':b})
print(json.dumps({'scope':[1000,1112,16],'passes':new,'total':{f:str(sum(int(x['receipt'][f]) for x in new)) for f in ('lowerIncrease','upperDecrease')}},separators=(',',':')))

"use strict";
const D=1000000n,bound=430000n,Kcap=498000n,softCap=499000n,eta=10000n;
const ck=(x,m)=>{if(!x)throw Error(m)};
const loK=D-2n*bound,maxK=Kcap-loK,loFree=D-maxK-bound,minQ=D-bound;
ck(loK===140000n&&maxK===358000n&&loFree===212000n&&minQ===570000n,"true no-long scales");
const gap=(500000n-softCap)/2n;
ck(gap===500n&&minQ>bound+100000n,"cross-cusp margin and no giant");
const oldRight=1000000n-(430000n+180000n+100n);
ck(oldRight+loK>Kcap+1000n,"disjoint selected nine-factor word");
let a=[100000n,120000n,380000n,400000n],b=[110000n,130000n,370000n,390000n];
ck(a.reduce((x,y)=>x+y,0n)===D&&b.reduce((x,y)=>x+y,0n)===D,"sample row products");
ck(a[0]+a[1]+b[0]+b[1]===460000n&&[a[2],a[3],b[2],b[3]].every(v=>v<bound)&&a[0]>eta&&b[0]>eta,"sample genuine no-long open cell");
function score(x){const y=D-2n*x;return 4n*D*y*y-D*D*y-3n*y*y*y}
ck(score(a[2])===-51072000000000000n&&score(b[2])===-42328000000000000n,"t=.75 sharp profile nonzero");
console.log(JSON.stringify({loK,maxK,loFree,minQ,gap,oldRight,exampleK:a[0]+a[1]+b[0]+b[1],score:[score(a[2]),score(b[2])]},(k,x)=>typeof x==="bigint"?x.toString():x));

// R112 exact receiving-factorability geometry and greedy packing audit.
// Exponents in integer millionths. Not a proof of a numerical raw contribution.
'use strict';
const S=1000000n,thetaNum=7n,thetaDen=32n,ell=1000n,smooth=500n,reserve=300n;
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function geometry(sig,B,l,v,a=sig+200n,d=200n){
 const qmax=B+ell,qmin=499000n;
 const t2min=2n*qmin-S+2n*a+d;
 const c3min=S-qmax-v-a-d;
 const first=a-sig, second=d;
 const thirdNum=(5n*thetaDen-thetaNum)*S-(8n*qmax+7n*a+3n*d+3n*sig)*thetaDen;
 // fourth coefficient 8-6θ, 7-6θ, 3-4θ, constant -3+4θ.
 const fourthNum=(5n*thetaDen-4n*thetaNum)*S-(8n*thetaDen-6n*thetaNum)*qmax-(7n*thetaDen-6n*thetaNum)*a-(3n*thetaDen-4n*thetaNum)*(d+sig);
 if(!(l>a&&v>2n*l&&3n*v>S&&3n*qmax+2n*l<2n*S&&t2min>0n&&c3min>sig+ell+smooth&&first>0n&&second>0n&&thirdNum>0n&&fourthNum>0n))throw Error('geometry margin');
 return {sig,B,l,v,a,d,qmax,t2min,c3min,first,second,thirdNum,fourthNum};
}
const rows=[
 [5000n,590000n],[10000n,583000n],[20000n,570000n],[30000n,558000n],[50000n,533000n],[70000n,508000n],
];
let certs=rows.map(([sig,B])=>geometry(sig,B,max(40000n,sig+2200n),340000n));
function intervalUnion(qlo,qhi,atoms,l=100000n,v=335000n,sig=5000n,a=sig+200n,d=200n){
 const c2=2n*qlo-S+2n*a+d-reserve;
 let ints=[];function walk(i,x,y,z){
  if(y>c2)return;
  if(i===atoms.length){let lo=max(l,x+a+reserve),hi=min(v,S-qhi-a-d-sig-ell-smooth-reserve-z);if(lo<=hi)ints.push([lo,hi]);return;}
  walk(i+1,x+atoms[i],y,z);walk(i+1,x,y+atoms[i],z);walk(i+1,x,y,z+atoms[i]);
 }
 walk(0,0n,0n,0n);ints.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
 const union=[];for(const [lo,hi]of ints){if(union.length&&lo<=union.at(-1)[1])union.at(-1)[1]=max(union.at(-1)[1],hi);else union.push([lo,hi]);}
 return {intervals:ints,union,covered:union.some(([x,y])=>x<=l&&y>=v)};
}
const example=intervalUnion(570800n,571100n,[200000n,150000n,80000n]);
if(!example.covered)throw Error('explicit receiving profile lost');
let seed=112;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
let tested=0,eligible=0;for(let i=0;i<100000;i++){
 let caps=[1+Number(rng()%200),1+Number(rng()%200),1+Number(rng()%200)],r=1+rng()%8,a=[];
 for(let j=0;j<r;j++)a.push(1+Number(rng()%90));tested++;let sum=a.reduce((s,x)=>s+x,0),am=Math.max(...a),cap=caps.reduce((s,x)=>s+x,0);if(sum+2*am>cap)continue;eligible++;
 let k=0,c=caps.slice();for(let x of a){while(k<c.length&&x>c[k])k++;if(k>=c.length)throw Error('three-bin greedy theorem');c[k]-=x}
}
const p=x=>JSON.parse(JSON.stringify(x,(_,v)=>typeof v==='bigint'?v.toString():v));
const out=p({geometry:certs,example,tested,eligible,failed:0});if(typeof text==='function')text(out);else console.log(JSON.stringify(out,null,2));

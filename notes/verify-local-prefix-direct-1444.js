// GPT and ZL. Finite source-prefix search and new disjoint cell gain.
function test(UL,UH){
 const D=574000,v=148100,w=210900,T=62500,A=UL-2,C=UH-2;
 let calls=0;
 function fit(l,h,m){
  const L=[0],H=[0];for(let i=0;i<m;i++)for(let j=0;j<(1<<i);j++){L[j+(1<<i)]=L[j]+l[i];H[j+(1<<i)]=H[j]+h[i]}
  const F=(1<<m)-1;
  for(let p=0;p<=F;p++){
   let b=H[p];if(b>w)continue;if(b<=w-T)b=Math.max(b,v);else if(L[p]<v)continue;
   const r=F^p;
   for(let q=r;;q=(q-1)&r){if(H[q]<=A&&H[F]-H[p]-H[q]<=D-b-C)return true;if(!q)break;}
  }
  return false;
 }
 function visit(l,h,m){
  if(++calls>2e6)return false;
  for(let i=m-2;i>=0;i--)l[i]=Math.max(l[i],l[i+1]);
  for(let i=1;i<m;i++)h[i]=Math.min(h[i],h[i-1]);
  let z=0;
  for(let i=0;i<m;i++){
   const k=i%2?3:2,r=D-z-k*l[i];
   if(r<0)return true;
   h[i]=Math.min(h[i],l[i]+Math.floor(r/k));
   for(let j=0;j<i;j++)h[j]=Math.min(h[j],l[j]+r);
   z+=l[i];
  }
  for(let i=0;i<m;i++){if(i)h[i]=Math.min(h[i],h[i-1]);if(h[i]<l[i])return true;}
  if(fit(l,h,m))return true;
  let j=0;for(let i=1;i<m;i++)if(h[i]-l[i]>h[j]-l[j])j=i;
  if(h[j]===l[j])return false;
  const mid=Math.floor((l[j]+h[j])/2),hh=h.slice(),ll=l.slice();
  hh[j]=mid;ll[j]=mid+1;
  return visit(l.slice(),hh,m)&&visit(ll,h.slice(),m);
 }
 for(let m=1;m<=7;m++)if(!visit(Array(m).fill(T),Array(m).fill(135200),m))return false;
 return true;
}
const bands=[[115000,124500],[128000,138500],[144000,191000],[191500,210500],[215500,253500],[255500,282000],[287500,308500],[320500,333500]];
for(const [l,h] of bands)for(let u=l;u<h;u+=500)if(!test(u,u+500))throw Error('unproved prefix');
const G=4000,B=232800,Q=10n**24n,up=(a,b)=>(a+b-1n)/b;
const has=i=>bands.some(([l,h])=>250*i>=l&&250*(i+1)<=h);
const old=i=>i>=960&&i+1<=1998&&Math.min(999500-250*(i+1),356150+150*i)>571350;
const w=i=>197*Math.max(1164-i,0);let R2=0n,R3=0n,n2=0,n3=0;
for(let i=460;i<1334;i++)if(has(i)){R2+=Q*BigInt(G*(B-w(i)))/BigInt(B*(i+1)*(G-i));n2++}
for(let r=1;r<=2;r++){const m=G-r;
 for(let i=460;3*i<=m;i++)for(let j=Math.max(i,1146-i);2*j<=m-i;j++){
  let k=m-i-j;if(!(has(i)||has(j)||has(k)))continue;
  if([i,j,k,G-i-1,G-j-1,G-k-1].some(old))continue;
  let W=B-w(i)-w(j)-w(k);if(W<=0)continue;
  let f=i===k?6:(i===j||j===k?2:1);
  R3+=Q*BigInt(G*W)/(BigInt(2*B*f)*BigInt((i+1)*(j+1)*(k+1)));n3++;
 }}
function g(D,upper){const A=135100n,z=D-4n*A,x=D-2n*A;let L=0n;
 for(let i=1n;i<=101n;i+=2n)L+=2n*Q*x**i/(i*D**i);if(upper)L+=52n;const div=upper?up:((u,v)=>u/v);
 return div(2000000n*L,D)+div(Q*2000000n*z**3n*(4n*A-z), D*24n*A*A*(3n*A+z)*(2n*A+z));}
const gap=g(573980n,false)-g(571350n,true),C2=998n*R2*gap/(1000n*Q),C3=998n*R3*gap/(1000n*Q);
const rough=9495136237195421022936628n+C2+C3;
const aug=7263234000000000000000000n-rough+3621975000000000000000000n+1000000000000000000000n;
const result=aug+54923430137381626098055n;
if(result>=1444n*Q/1000n||aug>=1389n*Q/1000n)throw Error("ledger");
console.log([n2,n3,R2,R3,gap,C2,C3,rough,result,aug].map(String).join(' '));

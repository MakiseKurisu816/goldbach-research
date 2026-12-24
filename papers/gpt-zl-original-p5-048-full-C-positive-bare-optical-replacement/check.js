
const cp=[];
const T=10n**25n,E=1000000n,J=20000n,jn=Number(J),Th=499650n,K=999000n,a=157330n,end=200000n;
const min=(...q)=>q.reduce((a,b)=>a<b?a:b),max=(...q)=>q.reduce((a,b)=>a>b?a:b);
function fl(a,b){return a>=0n?a/b:-((-a+b-1n)/b);}
function ce(a,b){return -fl(-a,b);}
const Rl=[],Ru=[],Sl=[0n],Su=[0n],Bl=[],Bu=[],Ol=[],Ou=[];
const pad=ce(T,4n*J**3n),cv=ce(3n*T,8n*J**2n);
for(let i=0;i<=15*jn;i++){const z=BigInt(i);
 Ru[i]=i<=jn?T:ce(Su[i]-Su[i-jn],z);
 Rl[i]=i<=jn?T:max(0n,fl(Sl[i]-Sl[i-jn+1],z-1n));
 Su[i+1]=Su[i]+Ru[i];Sl[i+1]=Sl[i]+Rl[i];
 Bu[i]=i<=2*jn?T:Bu[i-1]+ce(Bu[i-jn-1],2n*(z-J-1n))+ce(Bu[i-jn],2n*(z-J))+pad;
 Bl[i]=i<=2*jn?T:Bl[i-1]+fl(Bl[i-jn-1],2n*(z-J-1n))+fl(Bl[i-jn],2n*(z-J))-pad;
 if(i>=jn){Ol[i]=fl(J*Bl[i],z);Ou[i]=ce(J*Bu[i],z);}
}
function rr(L,U,d){return [fl(Rl[Number(ce((U-d)*J,d))]*d,U),ce(Ru[Number(fl((L-d)*J,d))]*d,L)];}
function oo(L,U,d){
 let x=Number(fl(L*J,d)),y=Number(ce(U*J,d)),l=Ol[x],u=Ou[x];
 for(let i=x+1;i<=y;i++){if(Ol[i]<l)l=Ol[i];if(Ou[i]>u)u=Ou[i];}
 return [l-cv,u+cv];
}
const mul=(a,b)=>{const p=a.flatMap(x=>b.map(y=>x*y));return [fl(min(...p),T),ce(max(...p),T)];};
const sum=(a,b)=>[a[0]+b[0],a[1]+b[1]], sub=(a,b)=>[a[0]-b[1],a[1]-b[0]];
const p2=a=>mul(a,a);
const int=(a,n,d)=>[fl(a[0]*n,d),ce(a[1]*n,d)];


const b=48000n,h=100n,eps=51n;function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
const v=x=>min((E+x)/2n,(32n*E-34n*x)/39n,(57n*E-96n*x)/64n);
const F2=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
function flw(s,d,low){
 if(s<=2n*d)return 0n;
 if(s>15n*d)return low?0n:ce(2n*T,3n);
 const o=oo(s,s,d),r=rr(s,s,d);
 return low?max(0n,o[0]-r[1]):max(0n,o[1]-r[0]);
}
let G=0n,A=0n,small=0n,big=0n,nb=0,nn=0;
for(let x=b;x<a;x+=h){
 const X=min(x+h,a),D=min(v(x),v(X))-eps;cp.push([x,G-A]);
 const Tfloor=(E-X-isqrt(2n*X*E-3n*X*X)-1n)/2n-10n;if(Tfloor<=a||D-X<=Tfloor||D-x>3n*Tfloor)throw Error('root linear index');
 G+=ce(2n*T*E*F2(X)*(X-x),x*(D-X)*E**5n);
 for(let y=10000n;y<min(Tfloor,200000n);y+=h){
  const Y=min(y+h,Tfloor),ma=max(X,Y),mi=min(X,Y);
  let cap=D;
  for(let [l,u,cond] of [[x,X,X+2n*Y],[y,Y,Y+2n*X],[x+y,X+Y,0n]]){
   const c=min(v(l),v(u))-eps;
   if(c>max(2n*ma,ma+2n*mi,cond))cap=max(cap,c);
  }
  if(cap<=D||cap-X-Y<=2n*Y)continue;
  const gain=max(0n,flw(cap-X-Y,Y,true)-flw(D-x-y,y,false));
  if(!gain)continue;
  let val=fl(F2(x)*gain*(X-x)*(Y-y),X*Y*Y*E**4n);
  A+=val;if(Y<=x)small+=val;else big+=val;nn++;
 }nb++;
}
const ans=[nb,nn,G,A,small,big,G-A].join(",");if(ans!=="1094,1008555,10259566639940841419306700,378505353995000545560665,17270893700242317901857,361234460294758227658808,9881061285945840873746035")throw Error(ans);cp.push([a,G-A]);

const R=10n**12n;
const groups=[];
for(let j=0;j<cp.length-1;j+=10){
 const i=Math.min(cp.length-1,j+10),L=cp[j][0],U=cp[i][0],K0=cp[i][1]-cp[j][1];
 if(K0<0n)throw Error("negative whole C bin");
 
 groups.push([Number(L),Number(U),K0,L,U]);
}
const normal=12n*E**4n,cfs=[30n,-100n,120n,-48n],way=new Map(),rCache=new Map();
function direct(d,j){
 let key=d*1000+ j;if(rCache.has(key))return rCache.get(key);
 const D=BigInt(d),[, ,K,L,U]=groups[j];if(D<=U||D-L>600000n)throw Error("invalid total");
 const Q=30n*D*E**3n-100n*D**2n*E**2n+120n*D**3n*E-48n*D**4n;
 if(Q<=0n)throw Error("P(D)<0");
 let q=0n;
 for(let k=1;k<=4;k++)for(let i=0;i<k;i++){
   q+=cfs[k-1]*D**BigInt(k-1-i)*(U**BigInt(i+1)-L**BigInt(i+1))*(12n/BigInt(i+1))*E**BigInt(4-k);
 }
 // Q * log term / E^4 minus the exact polynomial integral with denominator 12 E^4.
 const A0=ce(2n*(12n*Q*Llog(D-L,D-U)-T*q),normal);
 const val = K>A0?K-A0:0n;
 rCache.set(key,val);return val;
}
function directFixed(rr,j){
 const key=-rr*1000-j;if(rCache.has(key))return rCache.get(key);
 const D=BigInt(rr),[, ,K,L,U]=groups[j];if(D<=0n)throw Error("invalid fixed residual");
 let q=0n;
 for(let k=1;k<=4;k++)q+=cfs[k-1]*(U**BigInt(k+1)-L**BigInt(k+1))*(60n/BigInt(k+1))*E**BigInt(4-k);
 const A0=ce(2n*T*q,60n*E**4n*D),val=K>A0?K-A0:0n;
 rCache.set(key,val);return val;
}
const Llog=(x,y)=>{
 if(x<y||x>3n*y)throw Error("log domain");
 if(x===y)return 0n;
 const z=ce(T*(x-y),x+y), zz=ce(z*z,T);let t=z,S=0n;
 for(let k=0n;k<56n;k++){S+=ce(t,2n*k+1n);t=ce(t*zz,T);}
 return 2n*(S+ce(T*t,113n*(T-zz)));
};
function alpha(lo0,hi0){
 const lo=Math.floor(lo0/500)*500,hi=Math.ceil(hi0/500)*500;
 if(lo<220000||hi>=500000||lo>hi)return null;
 const at=lo*1000000+hi;if(way.has(at))return way.get(at);
 const A=lo-600,g=[];
 for(let j=0;j<groups.length;j++){
   const [L,X]=groups[j];
   const fb=t=>Math.min(1000000-2*hi-2*t,Math.floor((57000000-32*hi-32*A-64*t)/160),Math.floor((32000000-23*hi-16*A-39*t)/73))-200;
   const b0=fb(0),b1=fb(X);
   const C=Math.min(Math.floor((1000000-2*hi-X)/2),Math.floor((57000000-32*hi-32*A-160*X)/64),Math.floor((32000000-23*hi-16*A-73*X)/39))-200;
   const live=(b0>=0&&X<=Math.max(A,b0))?A+b0:0,res=Math.max(b1>=0?A+b1:0,C>=0?A+C:0);
   if(Math.max(live,res+X)>600000)throw Error("optical cap too big");
   const D=Math.floor(live/100)*100,Rr=Math.floor(res/100)*100;
   let val=D>499990?direct(D,j):0n;
   if(Rr+X>499990) val=max(val,directFixed(Rr,j));
   if(val>0n)g.push([j,val]);
 }
 way.set(at,g);return g;
}
function density(r,Lo,Hi,scope){
 let l=BigInt(Lo[0]+Lo[1]),u=BigInt(Hi[0]+Hi[1]),t=E-u,U=E-l;
 if(r===3){const g=R*60n*max(0n,2n*(BigInt(Lo[0])**2n+BigInt(Lo[1])**2n+BigInt(Lo[2])**2n)-E**2n)/E**2n;return scope===2?max(g,R*60n*t*max(0n,E-3n*u)/E**2n):g;}
 if(r===4) return 16n*max(0n,fl(R*30n*t,E)-ce(R*15n*E,t)+fl(R*15n*l**2n,E*U)-ce(R*3n*u**3n,E*t**2n)+fl(R*5n*l*E,U**2n));
 if(r===5)return R*2880n;
 if(r===6){const V=Hi.slice(0,6).reduce((n,k)=>n+BigInt(k)**2n,0n),q=isqrt(V);return R*5760n*E/(q*q<V?q+1n:q);}
 throw Error("rank");
}
function run(r,step,scope) {
 const grid=[];
 for(let l=48000;l<500000;){let h=Math.min(500000,l+step);if(l<157330&&h>157330)h=157330;grid.push([l,h]);l=h;}
 const picked=[],Lo=[],Hi=[],rs=r-1;let tot=0n,rankMass=0n,boxes=0,use=0,maxScore=0n;
 const denom=R*E**BigInt(rs),facts=[1n,1n,2n,6n,24n,120n,720n];
 function leaf(S,U) {
   Lo[rs]=1000000-U;Hi[rs]=1000000-S;
   let Z=density(r,Lo,Hi,scope);if(Z<=0n)return;
   let V=1n,Ties=1n,num=0;
   for(let i=0;i<rs;i++){V*=BigInt(Hi[i]-Lo[i]);num++;if(i===rs-1||picked[i+1]!==picked[i]){Ties*=facts[num];num=0}}
   rankMass+=fl(T*V*Z,denom*Ties);boxes++;
   const val=new Array(groups.length).fill(0n),kk=new Set();
   for(let m=1;m<(1<<r)-1;m++){
    let l=0,h=0;
    // Use the exact dependent last angle: if selected, take complement.
    if((m>>rs)&1){
     l=1000000;h=l;
     for(let j=0;j<rs;j++)if(!((m>>j)&1)){l-=Hi[j];h-=Lo[j];}
    }else{
     for(let j=0;j<rs;j++)if((m>>j)&1){l+=Lo[j];h+=Hi[j];}
    }
    const k0=Math.floor(l/500)*500*1000000+Math.ceil(h/500)*500;
    if(kk.has(k0))continue;
    kk.add(k0);const v=alpha(l,h);if(v)for(const [j,w] of v)if(w>val[j])val[j]=w;
   }
   let gain=0n;for(const p of val)gain+=p;
   if(gain>0n){tot+=fl(Z*V*gain,denom*Ties);use++;maxScore=max(maxScore,gain);}
 }
 function walk(i,j,S,U) {
  if(i===rs){leaf(S,U);return;}
  for(let k=j;k<grid.length;k++){
    const [l,h]=grid[k];
    if(scope!==0&&i===0&&h>157330)break;
    if(scope===0&&i===0&&l<157330)continue;
    if(scope===2&&i===1&&h>157330)break;
    if(scope===1&&i===1&&l<157330)continue;
    if(U+(r-i)*h>1000000)break;
    picked[i]=k;Lo[i]=l;Hi[i]=h;walk(i+1,k,S+l,U+h);
  }
 }
 walk(0,0,0,0);
 return [scope,r,step,boxes,use,rankMass,tot,maxScore].map(String);
}
const output=[run(3,2000,2),run(4,2200,2),run(5,4000,2),run(6,8500,2),run(3,2000,1),run(4,3000,1),run(5,5000,1),run(6,9000,1),run(3,2500,0),run(4,3500,0),run(5,5000,0),run(6,10000,0)];
const g2=output.slice(0,4).reduce((a,x)=>a+BigInt(x[6]),0n);
const g1=output.slice(4,8).reduce((a,x)=>a+BigInt(x[6]),0n);
const g0=output.slice(8).reduce((a,x)=>a+BigInt(x[6]),0n), gain=g0+g1+g2;
const IB=213329266150267851122580n,ID=10929538529286803361444137n;
const old=ce((G-A)*(IB+ID),T),remain=old-gain;
const ticks=[g2,g1,g0,gain,old,remain,2n*remain,2n*gain].map(String);
const counts=[groups.length,way.size,rCache.size,...output.flatMap(x=>x.slice(3,5))].join(",");
if(counts!=="110,3990,145800,1540,576,159500,157799,432094,432067,61985,61887,2256,2220,61648,61648,24320,24320,197,196,9,9,8262,8253,1342,1342,0,0")throw Error(counts);
if(ticks.join(",")!=="115998799048818511012522,40451945645800589212310,2452956637894249556350,158903701332513349781182,11010335958790592382395375,10851432257458079032614193,21702864514916158065228386,317807402665026699562364")throw Error(ticks.join(","));
console.log(JSON.stringify({output,counts,ticks}));


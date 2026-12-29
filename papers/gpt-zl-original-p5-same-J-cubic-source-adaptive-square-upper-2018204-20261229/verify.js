"use strict";
function cubicBook(){
"use strict";
const rr=ratesExact(),hlist=rr.hlist,rates=rr.rates;
const Q=10n**24n,E=1000000n,max=(...x)=>x.reduce((a,b)=>a>b?a:b),fl=(x,d)=>x>=0n?x/d:-((-x+d-1n)/d),ce=(x,d)=>-fl(-x,d);
const T=Q,N0=1000000,R=10n**12n, facts=[1n,1n,2n,6n,24n,120n,720n];
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function density(r,Lo,Hi){
 let l=BigInt(Lo[0]+Lo[1]),u=BigInt(Hi[0]+Hi[1]),t=E-u,U=E-l;
 if(r===3){const g=R*60n*max(0n,2n*(BigInt(Lo[0])**2n+BigInt(Lo[1])**2n+BigInt(Lo[2])**2n)-E**2n)/E**2n;return max(g,R*60n*t*max(0n,E-3n*u)/E**2n);}
 if(r===4){
 const old=16n*max(0n,fl(R*30n*t,E)-ce(R*15n*E,t)+fl(R*15n*l**2n,E*U)-ce(R*3n*u**3n,E*t**2n)+fl(R*5n*l*E,U**2n));
 const [p,q,v,w,W]=[Lo[0],Lo[1],Lo[2],Lo[3],Hi[3]].map(BigInt);
 const base=fl(R*720n*w,E)+fl(R*240n*(p*p+q*q+v*v),E*W)-ce(R*120n*E,w);
 const pot=a=>40n*E*E*a**3n-96n*a**5n;
 let tail=0n;for(let m=0;m<8;m++){
   let length0=E/2n-W,length1=E/2n-w,n=0;
   for(let j=0;j<3;j++)if(m>>j&1){length0-=BigInt(Hi[j]);length1-=BigInt(Lo[j]);n++;}
   tail+=n%2?-pot(max(0n,length1)):pot(max(0n,length0));
 }
 let den=E*(tail>=0n?W*Hi.slice(0,3).reduce((a,b)=>a*BigInt(b),1n):w*p*q*v);
 return max(old,base+fl(R*tail,den));
}
 if(r===5)return R*2880n;
 if(r===6){const V=Hi.slice(0,6).reduce((n,k)=>n+BigInt(k)**2n,0n),q=isqrt(V);return R*5760n*E/(q*q<V?q+1n:q);}
 throw Error("rank");
}
function hIndex(l,u){
 if(l<48000||u>500000)return -1;
 let i=Math.min(hlist.length-1,Math.floor((l-48000)/10000));
 if(l<hlist[i][0]||u>hlist[i][1])return -1;return i;
}
let src=[];
for(let r=3;r<=6;r++){
 const rs=r-1,step=[0,0,0,1000,2000,4000,6500][r];
 const grid=[];for(let l=48000;l<500000;){let h=Math.min(500000,l+step);grid.push([l,h]);l=h;}
 const picked=[],Lo=[],Hi=[];let tot=0n,rankMass=0n,selMass=0n,boxes=0,use=0,maxScore=0n;
 const den=R*E**BigInt(rs);
 function leaf(S,U){
  Lo[rs]=N0-U;Hi[rs]=N0-S;
  let Z=density(r,Lo,Hi);if(Z<=0n)return;
  let V=1n,Ties=1n,num=0;
  for(let i=0;i<rs;i++){V*=BigInt(Hi[i]-Lo[i]);num++;if(i===rs-1||picked[i+1]!==picked[i]){Ties*=facts[num];num=0}}
  let mass=fl(T*V*Z,den*Ties);rankMass+=mass;boxes++;
  let best=0n;
  for(let mask=1;mask<(1<<r)-1;mask++){
    let l=0,h=0;
    if(mask>>rs&1){l=N0;h=N0;for(let j=0;j<rs;j++)if(!((mask>>j)&1)){l-=Hi[j];h-=Lo[j]}}
    else for(let j=0;j<rs;j++)if((mask>>j)&1){l+=Lo[j];h+=Hi[j]}
    let ix=hIndex(l,h);if(ix>=0&&rates[ix]>best)best=rates[ix];
  }
  if(best>0n){tot+=fl(Z*V*best,den*Ties);selMass+=mass;use++;maxScore=max(maxScore,best)}
 }
 function walk(i,j,S,U){
  if(i===rs){leaf(S,U);return}
  for(let k=j;k<grid.length;k++){
    const [l,h]=grid[k];if(U+(r-i)*h>N0)break;
    picked[i]=k;Lo[i]=l;Hi[i]=h;walk(i+1,k,S+l,U+h)
  }
 }
 walk(0,0,0,0);src.push([r,step,boxes,use,String(rankMass),String(selMass),String(tot),String(maxScore)]);
}

const gain=src.reduce((a,b)=>a+BigInt(b[6]),0n);
const B=23n,BD=20n,IJlo=1091692436758394166144817n;
const baseS=18674988866319437723970052n, oldTau=1465000000000000000n;
const lo=fl(baseS*IJlo,10n*Q)-ce(oldTau*B,BD)+gain;
const old=2128083930913598876696488n, updated=old-gain;
const cert={src,target:rr.counts, first:rr.minFirst, total:rr.maxTotal, level:rr.maxE,
             gain:String(gain),lowerJS:String(lo),JJup:String(updated)};
return cert;
function ratesExact(){
"use strict";
const print=x=>{};

const T=10n**24n,E=1000000n,J=20000n,jn=Number(J),Th=499650n,K=999000n,a=157330n,end=200000n;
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

const vn=new Int32Array(600001);
for(let a=0;a<vn.length;a++){
 const x=BigInt(a);
 vn[a]=Number(min((E+x)/2n,(32n*E-34n*x)/39n,(57n*E-96n*x)/64n));
}
const profile=new Map();
function pr(t){
 if(profile.has(t))return profile.get(t);
 const x=BigInt(t);
 if(x<48000n)throw Error("marked residual s");
 const r=rr(x,x,48000n),o=oo(x,x,48000n);
 const row=[o[0]+r[0],o[1]+r[1],max(0n,o[0]-r[1]),max(0n,o[1]-r[0])];
 profile.set(t,row);return row;
}

const N0=1000000,B=48000,oldOrd=499990;
const hlist=[];for(let h=B;h<500000;h+=10000)hlist.push([h,Math.min(h+10000,500000)]);
// All mark/placement arithmetic uses exactly representable nonnegative integers.
// A rounded LP candidate is used only if the literal integer walls pass.
const W=[[1,0,0],[0,1,2],[1,5,2],[16,73,39],[1,1,1]];
const P=[[0,1],[0,2],[1,2]].map(([i,j])=>{
 const vx=W.map(r=>r[i]),vy=W.map(r=>r[j]),vs=[];
 for(let r=0;r<W.length;r++)for(let s=r+1;s<W.length;s++){
  const det=vx[r]*vy[s]-vx[s]*vy[r];if(det)vs.push([r,s,det]);
 }return {i,j,vx,vy,vs};
});
function oldCapUpper(x,st){
 let acc=0,full=0,old=oldOrd;
 for(let v of x){full=Math.max(full,acc+2*(v-st));acc+=v-st}
 for(let m=1;m<(1<<x.length);m++){
  let hi=0,lo=0,c=0,comp=0;
  for(let j=0;j<x.length;j++){
   let u=x[j],l=u-st;if(m>>j&1){hi+=u;lo+=l}
   else{comp=Math.max(comp,c+2*l);c+=l}
  }
  // ceil rather than floor is an outward upper of every old selected cap.
  let D=Math.min(Math.ceil((N0+hi)/2),Math.ceil((32*N0-34*lo)/39),Math.ceil((57*N0-96*lo)/64))-51;
  if(D>old&&D>full&&D>lo+comp)old=D;
 }
 return old;
}
function assignments(x){
 let A=[],seen=new Set();function go(i,a,c,d){
  if(i===x.length){let key=a+":"+c+":"+d;if(!seen.has(key)){seen.add(key);A.push([a,c,d])}return}
  let v=x[i];go(i+1,a+v,c,d);go(i+1,a,c+v,d);go(i+1,a,c,d+v)
 }go(0,0,0,0);return A;
}
let capCalls=0,winning=0,wallMax=[0,0,0],minFirst=Infinity,maxTotal=0,maxE=0;
function cap(A,h,H,tot,oldResidual){
 // An outward upper cap on all possible placements eliminates early failures.

 let best=oldResidual+10,bestW=null;
 for(const a of A){
  let [aa,cc,dd]=a;
  let C=[h-1000-aa,998000-2*H-cc-2*dd,
      1996000-218750-H-aa-5*cc-2*dd,16*1996000-23*H-16*aa-73*cc-39*dd,
      599000-tot];
  if(C.some(c=>c<0))continue;capCalls++;
  for(const {i,j,vx,vy,vs} of P){
   let x0=Infinity,y0=Infinity;
   for(let r=0;r<W.length;r++){
    if(vx[r])x0=Math.min(x0,Math.floor(C[r]/vx[r]));
    if(vy[r])y0=Math.min(y0,Math.floor(C[r]/vy[r]));
   }
   if(x0+y0<=best)continue;
   function accept(x,y){
    if(x<0||y<0||!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||x+y<=best)return;
    for(let r=0;r<W.length;r++)if(vx[r]*x+vy[r]*y>C[r])return;
    let q=[aa,cc,dd];q[i]+=x;q[j]+=y;
    if(q[0]>h-1000||2*H+q[1]+2*q[2]>998000||
    218750+H+q[0]+5*q[1]+2*q[2]>1996000||
    23*H+16*q[0]+73*q[1]+39*q[2]>16*1996000||q.reduce((a,b)=>a+b,0)>599000)throw Error("actual wall");
    best=x+y;bestW=q;
   }
   accept(x0,0);accept(0,y0);
   for(let [r,s,det] of vs){
    let x=Math.floor((C[r]*vy[s]-C[s]*vy[r])/det),y=Math.floor((vx[r]*C[s]-vx[s]*C[r])/det);
    accept(x,y)
   }
  }
 }
 if(bestW){
  winning++;
  minFirst=Math.min(minFirst,h-bestW[0]);wallMax[0]=Math.max(wallMax[0],2*H+bestW[1]+2*bestW[2]);
  wallMax[1]=Math.max(wallMax[1],218750+H+bestW[0]+5*bestW[1]+2*bestW[2]);
  wallMax[2]=Math.max(wallMax[2],23*H+16*bestW[0]+73*bestW[1]+39*bestW[2]);
  maxTotal=Math.max(maxTotal,bestW.reduce((a,b)=>a+b,0));maxE=Math.max(maxE,best-10);
 }
 return best-10;
}
function Cfloor(x){let R=E-2n*BigInt(x);return fl(T*(5n*R**3n*E**2n-3n*R**5n),2n*E**5n)}
function Cceil(x){let R=E-2n*BigInt(x);return ce(T*(5n*R**3n*E**2n-3n*R**5n),2n*E**5n)}
const rates=hlist.map(()=>0n),byRank=[],counts=[];
for(let k=0;k<=4;k++){
 let step=[1,500,1500,4000,8000][k],gains=hlist.map(()=>0n),n=0,nWin=0;
 const lo=[],up=[];
 function go(j,sum,last){
  if(j===k){
   let su=sum+k*step;n++;
   let old=oldCapUpper(up,step),oldResidual=old-sum;
   const A=assignments(up),oldP=pr(oldResidual),C=Cfloor(su);
   const V=BigInt(step)**BigInt(k)*E,den=T*BigInt(B)*up.reduce((a,b)=>a*BigInt(b),1n);
   for(let i=0;i<hlist.length;i++){
    let [h,H]=hlist[i],Enew=cap(A,h,H,su,oldResidual);
    if(Enew<=oldResidual||Enew<B)continue;
    const p=pr(Enew),diff=k%2?oldP[0]-p[1]:p[2]-oldP[3];
    if(diff<=0n)continue;
    const g=fl(C*diff*V,den);gains[i]+=g;nWin++;
   }
   return;
  }
  for(let x=B;x<=last;x+=step){
   if(sum+x+(k-j-1)*B+k*step>451990)break;
   lo[j]=x;up[j]=x+step;go(j+1,sum+x,x-step);
  }
 }
 go(0,0,451990);
 const rankGain=gains.reduce((a,b)=>a>b?a:b);for(let i=0;i<rates.length;i++)rates[i]+=gains[i];
 byRank.push(gains.map(String));counts.push([k,step,n,nWin,String(rankGain)]);
 print({k,step,n,nWin,rankGain:String(rankGain)});
}

return {hlist,rates,counts,capCalls,winning,wallMax,minFirst,maxTotal,maxE,oo,emScale:T,disc:Rl,discUp:Ru};}

}
function roughBook(){
"use strict";
const Q=10n**24n,E=1000000n,b=48000n,J=20000,mesh=4000,ib=13,O=62;
const min=(...z)=>z.reduce((a,b)=>a<b?a:b),max=(...z)=>z.reduce((a,b)=>a>b?a:b);
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]],neg=x=>[-x[1],-x[0]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>{let z=[x[0]*y[0],x[0]*y[1],x[1]*y[0],x[1]*y[1]];return [fl(min(...z),Q),ce(max(...z),Q)]},times=(x,n)=>n>=0n?[x[0]*n,x[1]*n]:[x[1]*n,x[0]*n],divint=(x,n)=>[fl(x[0],n),ce(x[1],n)];
function div(x,y){if(y[0]<=0n)throw Error("nonpositive interval divisor");return mul(x,[fl(Q*Q,y[1]),ce(Q*Q,y[0])])}
const one=[Q,Q],zero=[0n,0n];
function ln(a,b){a=BigInt(a);b=BigInt(b);if(a===b)return zero;if(a<b)throw Error("negative log argument");let x=a-b,y=a+b,l=0n,u=0n;for(let j=0;j<30;j++){let k=BigInt(2*j+1),N=2n*Q*x**k,D=k*y**k;l+=fl(N,D);u+=ce(N,D)}let k=61n;u+=ce(2n*Q*x**k*y*y,k*y**k*(y*y-x*x));return [l,u]}
function rootceil(x){if(x<0n)throw Error("negative root");let l=0n,u=1n;while(u*u<x)u*=2n;while(u-l>1n){let m=(u+l)>>1n;if(m*m>=x)u=m;else l=m}return x===0n?0n:u}
function Hroot(x){x=BigInt(x);let n=30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;return rootceil(ce(n*Q*Q,E**5n))}
function eMinusGamma(){let n=65536n,HL=0n,HU=0n;for(let i=1n;i<=n;i++){HL+=fl(Q,i);HU+=ce(Q,i)}let L=ln(2,1),gl=HL-16n*L[1]-ce(Q,2n*n),gu=HU-16n*L[0]-fl(Q,2n*n)+ce(Q,12n*n*n);if(gl<=0n||gu>=Q)throw Error("gamma");function expTrunc(x,k){let r=one,t=one;for(let j=1n;j<=BigInt(k);j++){t=divint(mul(t,[x,x]),j);r=j%2n?sub(r,t):add(r,t)}return r}return [expTrunc(gu,31)[0],expTrunc(gl,30)[1]]}
const emg=eMinusGamma(),V=[fl(emg[0]*E,b),ce(emg[1]*E,b)];
// A rigorous positive Rosen/DHR profile table (normalization F=omega+rho(s-1)/s etc).
const Rl=[],Ru=[],Sl=[0n],Su=[0n],Bl=[],Bu=[];
for(let i=0;i<=16*J;i++){let z=BigInt(i),j=BigInt(J);
 Ru[i]=i<=J?Q:ce(Su[i]-Su[i-J],z);Rl[i]=i<=J?Q:max(0n,fl(Sl[i]-Sl[i-J+1],z-1n));
 Su[i+1]=Su[i]+Ru[i];Sl[i+1]=Sl[i]+Rl[i];
 if(i<=2*J){Bl[i]=Q;Bu[i]=Q}
 else {Bl[i]=Bl[i-1]+fl(Bl[i-J-1],z-j);Bu[i]=Bu[i-1]+ce(Bu[i-J],z-j-1n)}
}
const pcache=new Map();
function prof(R){if(pcache.has(R))return pcache.get(R);if(R<=0)throw Error("ineligible physical residual");let r=BigInt(R),U,L=0n;
 if(r<=3n*b)U=ce(2n*Q*E,r);
 else{let i=Number(fl(r*BigInt(J),b)),j=Number(ce(r*BigInt(J),b));
   U=ce((Bu[j]+Ru[i-J])*E,r); // B(s)=s omega(s), and rho(s-1); normalized remaining /b.
 }
 if(r>2n*b){let i=Number(fl(r*BigInt(J),b)),j=Number(ce(r*BigInt(J),b));
  L=max(0n,fl((Bl[i]-Ru[i-J])*E,r)); // B_l at floor, rho_U at floor for lower.
 }
 let row=[U,L];pcache.set(R,row);return row
}
// Exact finite divisor support. d itself uses the real rounded log-prime labels.
// No unrough source nor growing-rank ideal identity.
const ell=Array.from({length:O+1},(_,i)=>i>=ib?ln(i,i-1):zero),records=[],cnt=new Int16Array(O+1),arr=[];
let G=zero,M=Array.from({length:O+1},()=>zero),Mat=Array.from({length:O+1},()=>Array.from({length:O+1},()=>zero));
function rec(k,t,p){
 records.push({arr:arr.slice(),p});G=add(G,p);for(let i of arr){M[i]=add(M[i],p);for(let j of arr)Mat[i][j]=add(Mat[i][j],p)}
 for(let j=k;j<=O-t;j++){cnt[j]++;arr.push(j);rec(j,t+j,divint(mul(p,ell[j]),BigInt(cnt[j])));arr.pop();cnt[j]--}
}
rec(ib,0,one);
const mean=M.map(x=>div(x,G)),Cov=Mat.map((row,i)=>row.map((x,j)=>sub(div(x,G),mul(mean[i],mean[j]))));
const target=Array.from({length:O+1},(_,i)=>i>=ib?Hroot(i*mesh)+ce(5n*Q,10000n):0n);
const def=Array.from({length:O+1},(_,i)=>i>=ib?mean[i][1]-fl(ell[i][0]*(Q-target[i]),Q):0n);
// The real tilt proposal is now frozen; every following inequality is exact.
const ct=[0,0,0,0,0,0,0,0,0,0,0,0,0,185344,198543,211797,225076,238355,251616,264842,278014,291118,304138,317055,329852,342505,354991,367312,379474,391483,403349,415084,426705,438238,449714,461178,472689,484328,496198,507318,517590,526888,535059,541904,547167,550513,551489,549473,543584,532531,514350,545325,575565,605077,633867,661941,689308,715973,741944,767227,791829,815758,839021].map(BigInt),c=ct.map(x=>x*Q/E);
let CM=zero,variance=zero,margin=Q;
for(let i=ib;i<=O;i++){CM=add(CM,mul([c[i],c[i]],mean[i]));let z=0n;
 for(let j=ib;j<=O;j++){z+=fl(c[j]*Cov[i][j][0],Q);variance=add(variance,mul(mul([c[i],c[i]],[c[j],c[j]]),Cov[i][j]))}
 margin=min(margin,z-def[i])
}
if(margin<0n)throw Error("actual tilt obstacle");
const ideal=mul(V,div(add(one,variance),G));
const LAM=new Map(),subarr=[];
for(let rec of records){
 let a=rec.arr,w=add(one,CM);for(let i of a)w=sub(w,[c[i],c[i]]);
 let v=div(mul(rec.p,w),G);
 function sb(k,z){
  if(k===a.length){let key=subarr.join(","),oo=LAM.get(key)||zero;LAM.set(key,add(oo,mul(v,z)));return}
  let j=a[k],end=k+1;while(end<a.length&&a[end]===j)end++;
  sb(end,z);let p=one;
  for(let l=1;l<=end-k;l++){subarr.push(j);p=div(times(p,BigInt(end-k+1-l)),ell[j]);sb(end,mul(z,p))}
  subarr.length-=end-k
 }sb(0,one)
}
let lamUnit=LAM.get("");if(lamUnit[0]>Q||lamUnit[1]<Q)throw Error("unit");LAM.set("",one);
let minA=Q;
for(let i=ib;i<=O;i++){let A=Q-LAM.get(String(i))[1],g=A-Hroot(i*mesh);minA=min(minA,g);if(g<ce(4n*Q,10000n))throw Error("true singleton obstacle");}
for(let rec of records)rec.w=times(LAM.get(rec.arr.join(",")),rec.arr.length%2?-1n:1n);
// Full signed reciprocal lcm book, grouped before the one-sided price.
const qmap=new Map(),qq=[],N=records.length;
for(let ii=0;ii<N;ii++)for(let jj=ii;jj<N;jj++){
 let a=records[ii],b=records[jj],s=times(mul(mul(a.w,b.w),mul(a.p,b.p)),ii===jj?1n:2n),i=0,j=0,grp=[];
 while(i<a.arr.length||j<b.arr.length){let k=Math.min(a.arr[i]||999,b.arr[j]||999),u=0,v=0;while(a.arr[i]===k){i++;u++}while(b.arr[j]===k){j++;v++}grp.push([k,u,v])}
 function qp(k,p){if(k===grp.length){let key=qq.join(","),o=qmap.get(key)||zero;qmap.set(key,add(o,mul(s,p)));return}
  let [z,u,v]=grp[k],m=Math.min(u,v),r=one;for(let l=0;l<u+v;l++)qq.push(z);
  for(let l=0;l<=m;l++){qp(k+1,mul(p,r));if(l<m){qq.pop();r=divint(div(times(r,BigInt((u-l)*(v-l))),ell[z]),BigInt(l+1))}}
  qq.length-=u+v-m
 }qp(0,one)
}
function vcap(x){let a=Math.floor((1000000+x)/2),b=Math.floor((32000000-34*x)/39),c=Math.floor((57000000-96*x)/64);return Math.min(a,b,c)}
function cap(x){
 let t=x.reduce((a,b)=>a+b,0),best=499980-t,full=0,p=0,n=x.length;
 for(let i=n-1;i>=0;i--){full=Math.max(full,p+2*x[i]);p+=x[i]}
 for(let mask=1;mask<(1<<n);mask++){
  let hi=0,lo=0,c=0,comp=0;for(let i=n-1;i>=0;i--){let z=x[i];if(mask>>i&1){hi+=z;lo+=z-mesh}else{comp=Math.max(comp,c+2*z);c+=z}}
  let d=Math.min(vcap(lo),vcap(hi))-51;if(d>full&&d>hi+comp)best=Math.max(best,d-t-10);
 }
 return best
}

const book=Array.from(qmap,([k,s])=>[k,s[0].toString(),s[1].toString()]);
const hlist=[];for(let h=48000;h<500000;h+=10000)hlist.push([h,Math.min(h+10000,500000)]);
const W=[[1,0,0],[0,1,2],[1,5,2],[16,73,39],[1,1,1]],P=[[0,1],[0,2],[1,2]].map(([i,j])=>{
 const vx=W.map(r=>r[i]),vy=W.map(r=>r[j]),vs=[];
 for(let r=0;r<W.length;r++)for(let s=r+1;s<W.length;s++){const det=vx[r]*vy[s]-vx[s]*vy[r];if(det)vs.push([r,s,det])}
 return {i,j,vx,vy,vs}
});
function corrAt(s,R){const [U,L]=prof(R);return ce(max(0n,s[1])*max(0n,U-V[0])+max(0n,-s[0])*max(0n,V[1]-L),Q)}
let boxes=[],nskip=0;
function asgn(x){let s=new Set;function g(i,a,c,d){if(i===x.length){s.add((a*130+c)*130+d);return}let z=x[i];g(i+1,a+z,c,d);g(i+1,a,c+z,d);g(i+1,a,c,d+z)}g(0,0,0,0);return [...s]}
for(let [key,l,u] of book){let x=key?key.split(",").map(Number):[],n=x.length;if(n>4)continue;let s=[BigInt(l),BigInt(u)],R=cap(x.map(k=>k*mesh)),old=corrAt(s,R);
 if(n===4&&old<10n**17n){nskip++;continue}boxes.push({x,s,R,old,A:asgn(x)})
}
let checks=0,calls=0,maxWall=[0,0,0],minFirst=Infinity,maxTot=0,maxRes=0;
function hp(h,H){
 let cache=new Map;
 function get(key){if(cache.has(key))return cache.get(key);calls++;
   let d=(key%130)*mesh,c=(Math.floor(key/130)%130)*mesh,a=Math.floor(key/16900)*mesh,tot=a+c+d;
   let C=[h-1000-a,998000-2*H-c-2*d,1996000-218750-H-a-5*c-2*d,16*1996000-23*H-16*a-73*c-39*d,599000-tot];
   if(C.some(x=>x<0)){cache.set(key,0);return 0}
   let best=0,bestQ;
   for(let {i,j,vx,vy,vs} of P){
     let x0=Infinity,y0=Infinity;
     for(let k=0;k<W.length;k++){if(vx[k])x0=Math.min(x0,Math.floor(C[k]/vx[k]));if(vy[k])y0=Math.min(y0,Math.floor(C[k]/vy[k]))}
     if(x0+y0<=best)continue;
     function accept(x,y){
       if(x<0||y<0||!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||x+y<=best)return;
       for(let k=0;k<W.length;k++)if(vx[k]*x+vy[k]*y>C[k])return;
       let q=[a,c,d];q[i]+=x;q[j]+=y;
       if(q[0]>h-1000||2*H+q[1]+2*q[2]>998000||218750+H+q[0]+5*q[1]+2*q[2]>1996000||23*H+16*q[0]+73*q[1]+39*q[2]>16*1996000||q.reduce((s,z)=>s+z,0)>599000)throw Error("actual group wall");
       best=x+y;bestQ=q
     }
     accept(x0,0);accept(0,y0);
     for(let [r,s,det] of vs)accept(Math.floor((C[r]*vy[s]-C[s]*vy[r])/det),Math.floor((vx[r]*C[s]-vx[s]*C[r])/det))
   }
   if(bestQ){maxWall[0]=Math.max(maxWall[0],2*H+bestQ[1]+2*bestQ[2]);maxWall[1]=Math.max(maxWall[1],218750+H+bestQ[0]+5*bestQ[1]+2*bestQ[2]);maxWall[2]=Math.max(maxWall[2],23*H+16*bestQ[0]+73*bestQ[1]+39*bestQ[2]);minFirst=Math.min(minFirst,h-bestQ[0]);maxTot=Math.max(maxTot,bestQ.reduce((s,z)=>s+z,0));maxRes=Math.max(maxRes,best-10)}
   let R=Math.max(0,best-10);cache.set(key,R);return R
 }
 let g=[0n,0n,0n,0n,0n],n=0;
 for(let x of boxes){let best=x.R;for(let a of x.A)best=Math.max(best,get(a));if(best<=x.R||best<48000)continue;
   let diff=x.old-corrAt(x.s,best);if(diff>0n){g[x.x.length]+=diff;n++;checks++}
 }
 return [g.reduce((a,b)=>a+b,0n),n,g]
}
const rates=[],rows=[];
for(let [h,H] of hlist){let [g,n,parts]=hp(h,H);rates.push(g);rows.push([h,H,String(g),n,parts.map(String)]);}
const adRec={rows,nskip,boxes:boxes.length,checks,calls,maxWall,minFirst,maxTot,maxRes};
const T=Q,N0=1000000,R=10n**12n, facts=[1n,1n,2n,6n,24n,120n,720n];
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function density(r,Lo,Hi){
 let l=BigInt(Lo[0]+Lo[1]),u=BigInt(Hi[0]+Hi[1]),t=E-u,U=E-l;
 if(r===3){const g=R*60n*max(0n,2n*(BigInt(Lo[0])**2n+BigInt(Lo[1])**2n+BigInt(Lo[2])**2n)-E**2n)/E**2n;return max(g,R*60n*t*max(0n,E-3n*u)/E**2n);}
 if(r===4){
 const old=16n*max(0n,fl(R*30n*t,E)-ce(R*15n*E,t)+fl(R*15n*l**2n,E*U)-ce(R*3n*u**3n,E*t**2n)+fl(R*5n*l*E,U**2n));
 const [p,q,v,w,W]=[Lo[0],Lo[1],Lo[2],Lo[3],Hi[3]].map(BigInt);
 const base=fl(R*720n*w,E)+fl(R*240n*(p*p+q*q+v*v),E*W)-ce(R*120n*E,w);
 const pot=a=>40n*E*E*a**3n-96n*a**5n;
 let tail=0n;for(let m=0;m<8;m++){
   let length0=E/2n-W,length1=E/2n-w,n=0;
   for(let j=0;j<3;j++)if(m>>j&1){length0-=BigInt(Hi[j]);length1-=BigInt(Lo[j]);n++;}
   tail+=n%2?-pot(max(0n,length1)):pot(max(0n,length0));
 }
 let den=E*(tail>=0n?W*Hi.slice(0,3).reduce((a,b)=>a*BigInt(b),1n):w*p*q*v);
 return max(old,base+fl(R*tail,den));
}
 if(r===5)return R*2880n;
 if(r===6){const V=Hi.slice(0,6).reduce((n,k)=>n+BigInt(k)**2n,0n),q=isqrt(V);return R*5760n*E/(q*q<V?q+1n:q);}
 throw Error("rank");
}
function hIndex(l,u){
 if(l<48000||u>500000)return -1;
 let i=Math.min(hlist.length-1,Math.floor((l-48000)/10000));
 if(l<hlist[i][0]||u>hlist[i][1])return -1;return i;
}
let src=[];
for(let r=3;r<=6;r++){
 const rs=r-1,step=[0,0,0,1000,2000,4000,6500][r];
 const grid=[];for(let l=48000;l<500000;){let h=Math.min(500000,l+step);grid.push([l,h]);l=h;}
 const picked=[],Lo=[],Hi=[];let tot=0n,rankMass=0n,selMass=0n,boxes=0,use=0,maxScore=0n;
 const den=R*E**BigInt(rs);
 function leaf(S,U){
  Lo[rs]=N0-U;Hi[rs]=N0-S;
  let Z=density(r,Lo,Hi);if(Z<=0n)return;
  let V=1n,Ties=1n,num=0;
  for(let i=0;i<rs;i++){V*=BigInt(Hi[i]-Lo[i]);num++;if(i===rs-1||picked[i+1]!==picked[i]){Ties*=facts[num];num=0}}
  let mass=fl(T*V*Z,den*Ties);rankMass+=mass;boxes++;
  let best=0n;
  for(let mask=1;mask<(1<<r)-1;mask++){
    let l=0,h=0;
    if(mask>>rs&1){l=N0;h=N0;for(let j=0;j<rs;j++)if(!((mask>>j)&1)){l-=Hi[j];h-=Lo[j]}}
    else for(let j=0;j<rs;j++)if((mask>>j)&1){l+=Lo[j];h+=Hi[j]}
    let ix=hIndex(l,h);if(ix>=0&&rates[ix]>best)best=rates[ix];
  }
  if(best>0n){tot+=fl(Z*V*best,den*Ties);selMass+=mass;use++;maxScore=max(maxScore,best)}
 }
 function walk(i,j,S,U){
  if(i===rs){leaf(S,U);return}
  for(let k=j;k<grid.length;k++){
    const [l,h]=grid[k];if(U+(r-i)*h>N0)break;
    picked[i]=k;Lo[i]=l;Hi[i]=h;walk(i+1,k,S+l,U+h)
  }
 }
 walk(0,0,0,0);src.push([r,step,boxes,use,String(rankMass),String(selMass),String(tot),String(maxScore)]);
}


const gain=src.reduce((a,b)=>a+BigInt(b[6]),0n); const change=gain-105163168617309474259888n;
return {src,gain:String(gain),change:String(change)};
}
function nativeBook(){
"use strict";
const hlist=[];for(let h=48000;h<500000;h+=10000)hlist.push([h,Math.min(h+10000,500000)]);const rates=hlist.map(()=>0n);
const Q=10n**24n,E=1000000n,max=(...x)=>x.reduce((a,b)=>a>b?a:b),fl=(x,d)=>x>=0n?x/d:-((-x+d-1n)/d),ce=(x,d)=>-fl(-x,d);
const T=Q,N0=1000000,R=10n**12n, facts=[1n,1n,2n,6n,24n,120n,720n];
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function density(r,Lo,Hi){
 let l=BigInt(Lo[0]+Lo[1]),u=BigInt(Hi[0]+Hi[1]),t=E-u,U=E-l;
 if(r===3){const g=R*60n*max(0n,2n*(BigInt(Lo[0])**2n+BigInt(Lo[1])**2n+BigInt(Lo[2])**2n)-E**2n)/E**2n;return max(g,R*60n*t*max(0n,E-3n*u)/E**2n);}
 if(r===4){
 const old=16n*max(0n,fl(R*30n*t,E)-ce(R*15n*E,t)+fl(R*15n*l**2n,E*U)-ce(R*3n*u**3n,E*t**2n)+fl(R*5n*l*E,U**2n));
 const [p,q,v,w,W]=[Lo[0],Lo[1],Lo[2],Lo[3],Hi[3]].map(BigInt);
 const base=fl(R*720n*w,E)+fl(R*240n*(p*p+q*q+v*v),E*W)-ce(R*120n*E,w);
 const pot=a=>40n*E*E*a**3n-96n*a**5n;
 let tail=0n;for(let m=0;m<8;m++){
   let length0=E/2n-W,length1=E/2n-w,n=0;
   for(let j=0;j<3;j++)if(m>>j&1){length0-=BigInt(Hi[j]);length1-=BigInt(Lo[j]);n++;}
   tail+=n%2?-pot(max(0n,length1)):pot(max(0n,length0));
 }
 let den=E*(tail>=0n?W*Hi.slice(0,3).reduce((a,b)=>a*BigInt(b),1n):w*p*q*v);
 return max(old,base+fl(R*tail,den));
}
 if(r===5)return R*2880n;
 if(r===6){const V=Hi.slice(0,6).reduce((n,k)=>n+BigInt(k)**2n,0n),q=isqrt(V);return R*5760n*E/(q*q<V?q+1n:q);}
 throw Error("rank");
}
function hIndex(l,u){
 if(l<48000||u>500000)return -1;
 let i=Math.min(hlist.length-1,Math.floor((l-48000)/10000));
 if(l<hlist[i][0]||u>hlist[i][1])return -1;return i;
}
let src=[];
for(let r=3;r<=6;r++){
 const rs=r-1,step=[0,0,0,250,500,2000,2000][r];
 const grid=[];for(let l=157330;l<500000;){let h=Math.min(500000,l+step);grid.push([l,h]);l=h;}
 const picked=[],Lo=[],Hi=[];let tot=0n,rankMass=0n,selMass=0n,boxes=0,use=0,maxScore=0n;
 const den=R*E**BigInt(rs);
 function leaf(S,U){
  Lo[rs]=N0-U;Hi[rs]=N0-S;
  let Z=density(r,Lo,Hi);if(Z<=0n)return;
  let V=1n,Ties=1n,num=0;
  for(let i=0;i<rs;i++){V*=BigInt(Hi[i]-Lo[i]);num++;if(i===rs-1||picked[i+1]!==picked[i]){Ties*=facts[num];num=0}}
  let mass=fl(T*V*Z,den*Ties);rankMass+=mass;boxes++;
  return; let best=0n;
  for(let mask=1;mask<(1<<r)-1;mask++){
    let l=0,h=0;
    if(mask>>rs&1){l=N0;h=N0;for(let j=0;j<rs;j++)if(!((mask>>j)&1)){l-=Hi[j];h-=Lo[j]}}
    else for(let j=0;j<rs;j++)if((mask>>j)&1){l+=Lo[j];h+=Hi[j]}
    let ix=hIndex(l,h);if(ix>=0&&rates[ix]>best)best=rates[ix];
  }
  if(best>0n){tot+=fl(Z*V*best,den*Ties);selMass+=mass;use++;maxScore=max(maxScore,best)}
 }
 function walk(i,j,S,U){
  if(i===rs){leaf(S,U);return}
  for(let k=j;k<grid.length;k++){
    const [l,h]=grid[k];if(U+(r-i)*h>N0)break;
    picked[i]=k;Lo[i]=l;Hi[i]=h;walk(i+1,k,S+l,U+h)
  }
 }
 walk(0,0,0,0);src.push([r,step,boxes,use,String(rankMass),String(selMass),String(tot),String(maxScore)]);
}


const a=157330n, J5=fl(Q*(E-5n*a)**4n,E**4n);
const native=src.reduce((a,b)=>a+(b[0]===5?J5:BigInt(b[4])),0n);
const I=1091692436758394166144817n+native;
const gain=77968077741712975062996n;
const lo=fl(18674988866319437723970052n*I,10n*Q)-ce(1465000000000000000n*23n,20n)+gain;
return {src,native:String(native),J5:String(J5),I:String(I),Slo:String(lo)};
}
const ss=cubicBook(),qq=roughBook(),na=nativeBook(),gain=BigInt(ss.gain)+BigInt(qq.change),
j2=2128083930913598876696488n-gain,
hj=4027139221116571032569773n-BigInt(qq.change),
out={cubic:ss,rough:qq,native:na,gain:String(gain),wholeSS:na.Slo,J2Upper:String(j2),HJUpper:String(hj)};
if(ss.gain!=="77968077741712975062996" || qq.gain!=="137074503510333793307805" ||
na.native!=="19536737003285569254521" || na.Slo!=="2153185637784584666474597" ||
out.J2Upper!=="2018204518278861582585575")throw Error("complete genuine two-price original J, J square");
console.log(JSON.stringify(out));
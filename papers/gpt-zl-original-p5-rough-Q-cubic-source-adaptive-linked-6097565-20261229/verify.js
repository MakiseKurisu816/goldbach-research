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
    const p=pr(Enew),diff=k%2?p[2]-oldP[3]:oldP[0]-p[1];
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
function qExact(){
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

return {qmap,V,emg,ln,mul,div,Q,fl,ce};}

const rr=ratesExact(), qq=qExact(), D=1000000n, b=48000n;
const {Q,fl,ce,ln,mul,div,emg,qmap}=qq; 
if(rr.emScale!==Q)throw Error("scales");
const src=[];
for(let [id,v] of qmap){const a=id?id.split(",").map(Number):[], at=a.reduce((t,x)=>t+4000*x,0);src.push([a,v,at]);}
const ww=new Map(), ell=new Map();
function omega(l,u,h){
 const key=l+":"+u+":"+h;if(ww.has(key))return ww.get(key);
 const x=BigInt(1000000-u),y=BigInt(1000000-l), d=BigInt(h), cap=15n*d;
 const bnd=ce(Q,14n*6227020800n);
 let ans=x>=cap?[emg[0]-bnd,emg[1]+bnd]:rr.oo(x,y<cap?y:cap,d);
 if(x<cap&&y>cap)ans=[ans[0]<emg[0]-bnd?ans[0]:emg[0]-bnd,ans[1]>emg[1]+bnd?ans[1]:emg[1]+bnd];
 ww.set(key,ans);return ans;
}
function IQ(h){
 let lo=0n,hi=0n,m=0,dh=BigInt(h),j0=Math.floor(h/4000)+1;
 let rem=h%4000;
 let frac=rem?div(ln(4000*j0,h),ln(j0,j0-1)):[Q,Q];
 let px=[[Q,Q]];for(let j=1;j<=8;j++)px[j]=mul(px[j-1],frac);
 for(let [a,v,at] of src){
   if(a.length&&a[0]<j0)continue;
   let k=0;if(rem)while(a[k]===j0)k++;
   let loT=at-4000*a.length+rem*k, o=omega(loT,at,h);
   let z=mul(mul(v,px[k]),o);lo+=fl(z[0]*D,dh);hi+=ce(z[1]*D,dh);m++;
 }
 return [lo,hi,m];
}
function ir(x){if(!x)return 0n;let z=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let w=(z+x/z)>>1n;if(w>=z)return z;z=w;}}
const dh=10n,hh=new Map([[500000,[0n,0n]]]);
const pH=x=>30n*x*x*D**3n-100n*x**3n*D**2n+120n*x**4n*D-48n*x**5n;
let loH=0n,hiH=0n;
for(let x=500000n-dh;x>=48000n;x-=dh){
 let y=x+dh;
 loH+=fl(Q*pH(x)*dh,D**4n*y*(D-y)); hiH+=ce(Q*pH(y)*dh,D**4n*x*(D-x));
 if(3n*y<D){
   let C=2n*x*D-3n*x*x, r=ir(C), op=D-3n*y;
   let a=(r<op?r:op)/2n;
   loH+=fl(Q*60n*(3n*C*a-4n*a**3n)*dh,3n*D**4n);
 }
 if(3n*x<D){
   let C=2n*x*D-3n*x*x, U=3n*y<D?2n*y*D-3n*y*y:ce(D**2n,3n), 
       rp=ir(U), r=ir(C), op=D-3n*x, ol=(D>3n*y?D-3n*y:0n);
   if(rp*rp<U)rp++;
   let a=ce(rp<op?rp:op,2n), low=(r<ol?r:ol)/2n;
   hiH+=ce(Q*60n*(3n*U*a-4n*low**3n)*dh,3n*D**4n);
 }
 if((x-48000n)%10000n===0n)hh.set(Number(x),[loH,hiH]);
}
const G=rr.rates.slice();
let gain=fl(G[0]*546083222952971185046626n,Q), cells=[];
for(let j=1;j<G.length;j++){
 if(G[j]===G[j-1])continue;
 let [h]=rr.hlist[j], [l,u,n]=IQ(h); const [lH,hH]=hh.get(h);
 const TU=u-Q-lH,TL=l-Q-hH<0n?0n:l-Q-hH;
 if(TU<0n||TU<TL)throw Error("T positive");
 gain+=fl((G[j]-G[j-1])*(G[j]>G[j-1]?TL:TU),Q);
 cells.push([h,n,String(l),String(u),String(lH),String(hH),String(TL),String(TU)]);
}
const BASE=1152806652913606497620657n, Ql=7224964426755748614591187n;
const link=Ql-BASE+gain, affine=3798077580201265826968101n+5944719253273781444725n-link;
const pHai=3698478471231689539583263n,Vhi=5944719253273781444725n;
const gPrime=20753587035128940715982343n, prior=-299294829693398637854570n;
const a0=pHai+Vhi-link, u0=a0+ce(gPrime,10n);
let out={counts:rr.counts, capCalls:rr.capCalls, winning:rr.winning, wallMax:rr.wallMax, first:rr.minFirst, total:rr.maxTotal, level:rr.maxE, G:G.map(String), cells, omega:ww.size, gain:String(gain), upperT:String(BASE-gain), link:String(link), affineMinimax:String(affine), affineRelaxed:String(a0), uniformRelaxed:String(u0), uniformGain:String(prior-u0)};
if(out.counts.length!==5 || out.cells.length!==43 || out.omega!==2878 || out.gain!=="25407876706186458066300" || out.upperT!=="1127398776207420039554357" || out.link!=="6097565650548328575036830" || out.uniformRelaxed!=="-317783756550471182410607")throw Error("exact old-Q source-adaptive linked replacement");
console.log(JSON.stringify(out));

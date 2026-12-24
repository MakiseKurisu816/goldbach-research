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
 if(r===4)return 16n*max(0n,fl(R*30n*t,E)-ce(R*15n*E,t)+fl(R*15n*l**2n,E*U)-ce(R*3n*u**3n,E*t**2n)+fl(R*5n*l*E,U**2n));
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
 const rs=r-1,step=[0,0,0,2000,3000,5000,9000][r];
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

const K=3855891247155459895490053n,HJ=4132302389733880506829661n,JJ=2233247099530908350956376n,Dgap=246046218110752488268127n;
const result={...adRec,src,gain:String(gain),newHJ:String(HJ-gain),newJJ:String(JJ-gain),newDgap:String(Dgap+gain)};
if(result.nskip!==9554||result.boxes!==46992||result.checks!==579047||result.calls!==5694616||result.gain!=="105163168617309474259888"||result.newHJ!=="4027139221116571032569773"||result.newJJ!=="2128083930913598876696488"||result.newDgap!=="351209386728061962528015")throw Error("complete actual J source-adaptive finite rough Q");
console.log(JSON.stringify(result));

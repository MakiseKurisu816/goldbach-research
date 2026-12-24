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
let ref=zero,corr=0n,tails=0,counts=[],direct=0n,minR=1e9,maxR=0,zeroSign=0;
for(let [key,s] of qmap){
 let x=key?key.split(",").map(z=>+z*mesh):[],n=x.length,R=cap(x),[U,L]=prof(R),z=ce(max(0n,s[1])*max(0n,U-V[0])+max(0n,-s[0])*max(0n,V[1]-L),Q);
 ref=add(ref,mul(s,V));corr+=z;
 direct+=s[1]>=0n?ce(s[1]*U,Q):ce(s[1]*L,Q);
 minR=Math.min(minR,R);maxR=Math.max(maxR,R);if(s[0]<0n&&s[1]>0n)zeroSign++;
 if(!counts[n])counts[n]=[0,0n,0n,0n];counts[n][0]++;counts[n][1]+=z;counts[n][2]+=s[0];counts[n][3]+=s[1];
}
if(ref[0]>ideal[1]||ref[1]<ideal[0])throw Error("actual signed lcm energy return");
const upper=ref[1]+corr;
const output={mesh,ib,O,G:G.map(String),CM:CM.map(String),variance:variance.map(String),ct:ct.map(String),margin:String(margin),minA:String(minA),emg:emg.map(String),ideal:ideal.map(String),records:N,qnum:qmap.size,ref:ref.map(String),corr:String(corr),direct:String(direct),upper:String(upper),minR,maxR,zeroSign,counts:counts.map(r=>r.map(String))};

function floorroot(n){let z=rootceil(n);return z*z===n?z:z-1n}
function Hpoly(x){return 30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n}
let H3min=Q,H3at=0n,H3cells=0;
for(let s=333333n;s<500000n;s+=100n){
 const S=min(s+100n,500000n),a=floorroot(fl(Hpoly(s-250000n)*Q*Q,E**5n))+floorroot(fl(Hpoly(250000n)*Q*Q,E**5n))-Q;
 if(a<=0n)throw Error("two-short signed amplitude");
 const l=fl(a*a,Q),u=ce(15n*Q*S*S*(E-S)**2n*(3n*S-E),E**5n);
 if(l-u<H3min){H3min=l-u;H3at=s}H3cells++;
}
if(H3min<=0n)throw Error("entire two-short H3 obstacle");
const tn=[0n,48000n,60000n,72000n,84000n,96000n,108000n,249980n],un=[0n,242852n,297110n,348921n,398323n,445356n,490059n,1000000n];
let chiEL=0n;
for(let k=1;k<tn.length;k++){
 let dt=tn[k]-tn[k-1],du=un[k]-un[k-1],loss=k===1?10n:20n;
 chiEL+=fl(Q*du*du*(dt-loss),E*dt*dt)
}
const chiLower=4081271775430756300000000n;
if(chiEL<chiLower)throw Error("original concave profile lower energy");
const PJdebit=164266250329745342249321n,IJlo=1091692436758394166144817n,IJhi=1114286779543707121256672n,HSlow=4003718020178361958882558n,HVup=5944719253273781444725n;
const HJup=ce(upper*IJhi,Q)-PJdebit,leg=upper-HSlow+HVup,gap=fl((chiLower-upper)*IJlo,Q),JJalt=2486858731713783646178907n-gap,PJalt=2219551181464245187423136n-(chiLower-upper);
Object.assign(output,{H3cells,H3min:String(H3min),H3at:String(H3at),chiEL:String(chiEL),chiLower:String(chiLower),HJup:String(HJup),leg:String(leg),gap:String(gap),JJalt:String(JJalt),PJalt:String(PJalt)});
if(output.records!==1020||output.qnum!==194009||output.upper!=="3855891247155459895490053"||output.HJup!=="4132302389733880506829661"||output.leg!=="-141882053769628281947780"||output.gap!=="246046218110752488268127"||output.JJalt!=="2240812513603031157910780"||output.PJalt!=="1994170653188948782913189"||output.H3min!=="40719705168451388205046")throw Error("complete directed original rough finite-Selberg replay");
const dS=1867498886631943772397005n,dAbs=15311112742478026201266n,dSP=1869151299533792736699252n,VP=ce(1301840794428403588543n*4003n,1000n);
const directOp=upper-dS,JJdirect=ce(directOp*IJhi,Q)+ce(dAbs*23n,20n),PJdirect=upper-dSP+VP;
Object.assign(output,{directOp:String(directOp),JJdirect:String(JJdirect),PJdirect:String(PJdirect)});
if(output.directOp!=="1988392360523516123093048"||output.JJdirect!=="2233247099530908350956376"||output.PJdirect!=="1991951216321764058355739")throw Error("direct actual J operator");
console.log(JSON.stringify(output));


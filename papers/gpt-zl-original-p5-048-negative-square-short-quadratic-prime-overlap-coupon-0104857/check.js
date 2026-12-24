
"use strict";
// Exact directed original .048 short-quadratic overlap coupon.
// Node.js, no dependencies; all arithmetic receipts use integers.
const ARGS={}, print=x=>console.log(JSON.stringify(x));
const E=1000000, B=249985, d=249980, eta=5, b=48000,Q=10n**16n;
const q=Number(Q);
const min=(...a)=>a.reduce((x,y)=>x<y?x:y),max=(...a)=>a.reduce((x,y)=>x>y?x:y);
const ceil=(a,b)=>(a+b-1n)/b;
const pU=(a,b)=>ceil(a*b,Q),pL=(a,b)=>a*b/Q;
function lg(l,u) {
  let m=BigInt(u-l),n=BigInt(u+l),m2=m*m,n2=n*n,M=m,N=n,L=0n,U=0n;
  // positive atanh 12-term enclosure
  for(let j=0;j<12;j++){let dj=BigInt(2*j+1);L+=2n*Q*M/(N*dj);U+=ceil(2n*Q*M,N*dj);M*=m2;N*=n2;}
  U+=ceil(2n*Q*M*n2,N*25n*(n2-m2));
  return [L,U];
}
function chi(x,upper) {
  if(x===0)return Q;
  x+=upper?-eta:eta;
  if(x>=d)return 0n;
  let D=BigInt(d),X=BigInt(x),A=(D-X)*(5n*D-2n*X);
  if(upper)return min(Q,ceil(Q*A,5n*D*D));
  return Q*A/(5n*D*D+2n*BigInt(eta)**2n);
}
const shift=160n, mask=(1n<<shift)-1n;
function pack(a){
 let x=0n;for(let i=a.length-1;i>=0;i--)x=(x<<shift)+a[i];
 return x;
}
const sum=a=>a.reduce((x,y)=>x+y,0n);
function conv(a,b,n){
 if(!a.length||!b.length)return [];
 if(sum(a)*sum(b)>mask)throw Error('packed coefficient overflow');
 let x=pack(a)*pack(b),z=Array(Math.min(n,a.length+b.length-1));
 for(let i=0;i<z.length;i++){z[i]=x&mask;x>>=shift}
 return z;
}
function powers(step,m,lower=false){
 let lim=Math.ceil(B/step)+12,p=Array(lim+1).fill(0n), table=[[Q]];
 if(b%step||m%step)throw Error('aligned');
 for(let x=b;x<m&&x<=B;x+=step)p[x/step+1]=lg(x,x+step)[lower?0:1];
 while(p.length&&p.at(-1)===0n)p.pop();
 for(let k=1;k<=5;k++){
  let arr=conv(table[k-1],p,lim+1),den=BigInt(k)*Q;
  table[k]=arr.map(v=>lower?v/den:ceil(v,den));
  while(table[k].length&&table[k].at(-1)===0n)table[k].pop();
 }
 return table;
}

const phase=ARGS.phase??"both";
let idealTick=null,correctionTick=null;
const t0=Date.now();
const rawYup=Q*561460n/1000000n,rawYlo=Q*561459n/1000000n;
{
 // Certify the range for e^-gamma by the classical H_n error
 // 0 < gamma-(H_n-log n-1/(2n)) < 1/(12n^2), with n=1024.
 let n=1024n,L=0n,U=0n;
 for(let i=1n;i<=n;i++){L+=Q/i;U+=ceil(Q,i);}
 const [l,u]=lg(1,2);
 let gL=L-10n*u-ceil(Q,2n*n),gU=U-10n*l-Q/(2n*n)+ceil(Q,12n*n*n);
 function alt(x,degree,upper){
   let sum=Q,a=1n,b=1n;
   for(let i=1n;i<=degree;i++){a*=x;b*=Q*i;
     let f=Q*a/b,c=ceil(Q*a,b);
     if(i&1n)sum-=upper?f:c;else sum+=upper?c:f;
   }
   return sum;
 }
 if(!(0n<gL&&gL<gU&&gU<Q&&alt(gU,19n,false)>rawYlo&&alt(gL,20n,true)<rawYup))
   throw Error('e^(-gamma) interval');
}
const vu=ceil(rawYup*BigInt(E),BigInt(b)),vl=rawYlo*BigInt(E)/BigInt(b);
if(phase!=="corr"){
 const step=ARGS.iStep??100;
 let L=powers(step,Math.ceil(B/step)*step,true),U=powers(step,Math.ceil(B/step)*step,false),Z=0n,AA=0n,count=0;
 for(let rz=0;rz<=5;rz++)for(let iz=0;iz<U[rz].length;iz++){
  let w=U[rz][iz];if(!w)continue;count++;
  let z0=(iz-rz)*step,z1=iz*step,lo=0n,hi=0n;
  for(let r=0;r<=5;r++)for(let i=0;i<U[r].length;i++){
   let cu=chi(z0+(i-r)*step,true),cl=chi(z1+i*step,false);
   let ll=pL((L[r][i]??0n),cl),uu=pU(U[r][i],cu);
   if(r&1){lo-=uu;hi-=ll}else{lo+=ll;hi+=uu}
  }
  let u=max(lo*lo,hi*hi);Z+=ceil(w*u,Q*Q);
 }
 AA=pU(Z,vu);idealTick=AA;
 print({ideal:A(AA),frozen: String(Z),boxes:count,sec:(Date.now()-t0)/1000})
}
function A(x){return (Number(x)/q).toFixed(12)}
if(phase!=="ideal"){
 const S=20000,sN=14*S;
 const vL=Array(sN+1).fill(Q),vU=Array(sN+1).fill(Q),rL=Array(sN+1).fill(Q),rU=Array(sN+1).fill(Q);
 for(let i=S+1;i<=sN;i++){
  const k=BigInt(i),j=k-BigInt(S);
  rL[i]=max(0n,rL[i-1]-ceil(rU[i-1-S],k-1n));rU[i]=rU[i-1]-rL[i-S]/k;
  if(i>2*S){vL[i]=vL[i-1]+vL[i-1-S]/j;vU[i]=vU[i-1]+ceil(vU[i-S],j-1n);}
 }
 const Ccap = ceil(2n*BigInt(E)**2n*Q,BigInt(b)**2n);
 
 function getD(low,high,tU,tL,rKnown){
   let z=499650,rank=rKnown||Math.max(1,Math.floor((tL+high-1)/high));
   let full = rank<=1 ? tU+high : Math.max(2*high,tU+Math.min(high,tU-low-(rank-2)*b));
   if(rKnown===1)full=2*high;
   
   const v=x=>Math.min(Number(BigInt(E+x)/2n),Number(BigInt(32*E-34*x)/39n),Number(BigInt(57*E-96*x)/64n));
   let first=Math.min(597400,v(low)-100,v(high)-100);
   if(full<=first-40) z=Math.max(z,first);
   let prefix=Math.min(597400,Math.floor((38250000-24*high)/64)-150,Math.floor((66*E-34*high)/107)-150, Math.floor((E+tL)/2)-150);
   // (2.390625-.000...) term in exact microticks: 2.390625 E = 2390625.
   let start=2*(prefix+60)-E+1;
   let end=start+high;
   if(start>0&&tL>=start&&full<=prefix-40&&Math.min(v(start),v(end))>=prefix+80)z=Math.max(z,prefix);
   let L=111450,U=223100;
   if(high<=U&&tL>=L&&full<=555640)z=Math.max(z,555700);
   return z;
 }
 function gap(tU,tL,mL,mU,rKnown){
   let D=getD(mL,mU,tU,tL,rKnown),R=D-tU-10,Fu=Ccap,fl=0n;
   if(R>0){
     if(R<=3*b)Fu=min(Fu,ceil(2n*BigInt(E)*Q,BigInt(R)));
     else{
       let i=Math.floor(S*R/b);
       Fu=min(Fu,ceil(BigInt(S*E)*(vU[i]+rU[i-S]),BigInt(i*b)));
     }
     if(R>2*b){
       let i=Math.floor(S*R/b);
       fl=max(0n,BigInt(S*E)*(vL[i]-rU[i-S])/BigInt(i*b));
     }
   }
   return max(0n,Fu-vl,vu-fl)
 }
 const step=ARGS.step??500, mstep=ARGS.mstep??2000,lim=2*Math.ceil(B/step)+20;
 const i0=Math.floor(S*499640/b);
 const unit=max(0n,ceil(BigInt(S*E)*(vU[i0]+rU[i0-S]),BigInt(i0*b))-vl);
 let all=unit,report=[],run=0,maxc=0n;
 if(mstep%step||b%step)throw Error('alignment correction');
 for(let mL=b;mL<B;mL+=mstep){
  let mU=mL+mstep,mass=lg(mL,mU)[1],P=powers(step,mU,false),start=new Map(),ec=Array(lim+1);
  if(mL+b>=B) {
    let cm=chi(mL,true),v=0n,n=0;
    for(let r=0;r<=5;r++)for(let i=0;i<P[r].length;i++)if(P[r][i]){
      let ch=chi((i-r)*step,true);if(!ch)continue;
      let u=Math.min(2*B,i*step+mU),l=(i-r)*step+mL;
      let g=gap(u,l,mL,mU,r+1),score=r===0?2n*cm+pU(cm,cm):2n*pU(cm,ch);
      n++;v+=ceil(P[r][i]*g*score,Q*Q);
    }
    let y=pU(v,mass);all+=y;run+=n;if(y>maxc)maxc=y;
    if(ARGS.trace)report.push([mL,A(y),n]);
    continue;
  }
  function mk(begin){
    if(start.has(begin))return start.get(begin);
    let arr=Array(Math.ceil(B/step)+12).fill(0n);
    for(let r=0;r<=5;r++)for(let i=0;i<P[r].length;i++)if(P[r][i]){
      let C=chi(begin+(i-r)*step,true);
      if(C)arr[i]+=pU(P[r][i],C);
    }
    while(arr.length&&arr.at(-1)===0n)arr.pop();
    let v=[arr,pack(arr),sum(arr)];start.set(begin,v);return v;
  }
  for(let k=0;k<=lim;k++){let tU=k*step+mU,tL=k*step+mL-9*step;ec[k]=gap(Math.min(tU,2*B),tL,mL,mU);}
  let val=0n,visited=0;
  for(let r=0;r<=5;r++)for(let iz=0;iz<P[r].length;iz++){
    let w=P[r][iz],a=(iz-r)*step;if(!w||a+mL>=B)continue;
    let [A0,A1,AΣ]=mk(a),[B0,B1,BΣ]=mk(a+mL);
    if(!B0.length)continue;visited++;
    // distinct marked largest prime in X or Y gives 2*A*B, or in Z gives B^2.
    // pack separate products then add: per coefficient remains far below 160 bits.
    if(2n*AΣ*BΣ+BΣ*BΣ>mask)throw Error('packed absolute offspring overflow');
    let x=2n*A1*B1+B1*B1,LEN=A0.length+B0.length-1,sum=0n;
    for(let i=0;i<LEN;i++){let v=x&mask;if(v&&i+iz<=lim)sum+=v*ec[i+iz];x>>=shift}
    val+=ceil(sum*w,Q**3n);
  }
  let y=pU(val,mass);all+=y;run+=visited;if(y>maxc)maxc=y;
  if(ARGS.trace)report.push([mL,A(y),visited]);
 }
 correctionTick=all;
 print({corr:A(all),unit:String(unit),cTicks:String(all),max:A(maxc),loops:run,sec:(Date.now()-t0)/1000,report});
}

if(phase==="both"){
   const K=10n**26n,dB=BigInt(d),eB=BigInt(E),hB=BigInt(eta);
   const c0N=79n*eB,c0D=75n*dB,tN=hB*eB*(3n*dB+4n*hB)**2n,tD=25n*dB**4n;
   const cLow=Q*(c0N*tD-tN*c0D)*(5n*dB*dB)**2n/(c0D*tD*(5n*dB*dB+2n*hB*hB)**2n);
   const upper=idealTick+correctionTick,diff=cLow-upper;
   if(diff<=0n)throw Error("no genuine directed coupon");
   const old1=176473146877542343718033951n,old2=178857171930586503381460172n;
   const gain1=(2n*diff*625n*(K/Q))/1024n,gain2=(2n*diff*10000n*(K/Q))/17689n;
   const receipts=[idealTick,correctionTick,cLow,upper,diff,old1+gain1,old2+gain2].map(String);
   const exact=["40448257985656755","639584809274281","42136416194739674","41087842794931036","1048573399808638","189273115136925131803971451","190712826855213537131248175"];
   if(JSON.stringify(receipts)!==JSON.stringify(exact))throw Error("directed receipt mismatch");
   print({clow:String(cLow),upper:String(upper),coupon:String(diff),gain1:String(gain1),gain2:String(gain2),bound1:String(old1+gain1),bound2:String(old2+gain2)});
}

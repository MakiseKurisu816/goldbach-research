# Unequal Hölder and a common envelope in the fixed-even .033 ledger

**GPT and ZL.** Keep the [native fixed-even .033 setup and CRT/Selberg ledger](fixed-even-flat-paired-033-directional-rank-14-core.md): same physical centre, squarefree target-unit rows, original detector, and normalization \(M=\mathfrak S(N)J_N\). We improve an upper bound on the negative part of the actual total-rank-at-least-15 block, not a bound on the full Goldbach count.

## 1. Unequal exponents on the wrong-sign Fourier tail

Let \(r\) be an even rank, and \(x_1=L\ge x_2\ge\cdots\ge x_r>.033\) be the true normalized widths with sum one. In the exact representation in the companion note, both preferred-sign Fourier components (\(m=4,6\)) are nonnegative before \(\xi=\pi/L\); hence their adverse contributions are no larger than the absolute integrals after this point. Take exponents \((p,q)=(2,14)\) at rank 8 and \((4,12)\) at rank 10, assigning the first exponent to the largest width. In either case \(1/p+(r-1)/q=1\). With \(T_{j,m}(z)=\pi^{-1}\int_z^\infty |\sin t|^j t^{-m}\,dt\) and \(A_{r,m}=T_{r,m}(0)\), rescaling under Hölder gives the following bound, in units of the full equal-width moment \(A_{r,m}r^{1-m}\), raised to the power \(q\):
```text
[T_p,m(pi)^(q/p) / A_r,m^q]
  * F^(m-1) * (r L)^((q-r)(m-1))
  * product_{i=2..r} T_q,m(pi x_i/L),
F = r^r product_i x_i.
```
In particular this does not use the divergent full moment at the smaller exponents. On a panel \([\ell,h]\) for \(L\), the grouped AM–GM envelope is \(F\le r^r\ell((1-\ell)/(r-1))^{r-1}\), since \(L\ge1/r\); also \(x_i/L\ge\max(.033/h,(1-(i-1)h)/((r-i+1)h))\). Intersect the former with the available marked angular product cap. Before that cap becomes active, the factors depending on the right panel endpoint are nondecreasing in that endpoint, so the prefix maximum is attained at the last such panel; use an explicit suffix maximum on the others.

For the normalized large-exponent tail ratio subtract a **lower** partial integral from one. Its mesh is at the exact rational coordinate \(u_i=(\pi_{\rm lo})i/2000\), not at a rounded value of \(\pi i/2000\); the truncated endpoint lies within the true partial interval. Concavity of sine bounds each cell below by the smaller endpoint value, and a signed Taylor polynomial yields a directed lower at each rational endpoint. The denominator uses the upper enclosure for \(\pi\) times the exact finite-binomial sine moment. For the small-exponent shifted tails, the substitution \(t=\pi(k+v)\) permits upper cosine panels and an elementary integral bound past the sixtieth period. All turn points, root searches, and sums below have directed rational rounding.

## 2. A single majorant for true ordered rank-(8,8) pairs

For an actual rank-eight row and each of its retained compatible marked subsets, write \(U\) for a local upper bound on the normalized absolute score, and \(W\) for the local upper bound on the positive part from Section 1 (rank eight has preferred negative sign). Set \(H_s=\max(U,W/s)\). For each actual ordered pair whose product is negative, exactly one score is positive, so the magnitude is at most \(sH_s(n)H_s(N-n)\) in product weight units. The bound is also valid for the negative part of any other pair (which is zero). This inequality holds **for each actual compatible pair of marked subsets**. Multiply by the nonnegative retained weights, sum, and use the existing rowwise lower normalizations before applying the same positive CRT/Selberg bound. This does not require independence of the signs or the marks, and there is no second orientation factor for equal ranks. Unequal ranks retain the ordinary exchange factor two.

The best replayed choice is \(s=.340\), with asymmetric true literal mark caps \(.325\) and \(.500\). The previous bounds are valid fallbacks. The rank-ten improvement uses the new tail only where the companion argument already requires the wrong rank-ten sign. No assumptions on lower ranks are used in the high-rank estimate.

## 3. Directed receipts and what is still open

At scale 10^24 the exact directed replay gives:

```text
(8,8) adverse     116602193697219690899182
rank 15 adverse    67713315365618544924232
rank 16 adverse    193048820854951880255348
rank >=17 absolute 65784754736802082330318
combined upper     326546890957372507509897
```

The direct identity supplies \(>.410102475171521M\) before this tail. First remove in full the [complete .033–.0425 positive square](fixed-even-flat-paired-033-to-0425-square.md), worth \(>.02562142M\), and the [expanded disjoint low-rank bank](fixed-even-flat-033-weighted-tag-positive-rim.md), worth \(>.00333011M\) (replacing, not adding to, the prior bank), then use the adverse-tail majorant on the exterior only. The remaining true total-rank-at-most-14 block would suffice with a uniform lower of \(-.11250700M\); without either selection, the corresponding whole-block target is \(-.08355558M\). These are sufficient thresholds, not proved lower bounds. No older nested square or separate route is added.

## Standalone directed replay

Run the following JavaScript in a runtime with BigInt support. The preceding companion notes specify the unchanged true-mark retention and CRT/Selberg inputs.

```js



const QD=10n**45n,K=100,J=64;
const fl=(n,d)=> n>=0n?n/d:-((-n+d-1n)/d);
const cdceil=(n,d)=>-fl(-n,d);
let U=[],L=[];const tail=(34n*QD+2n**BigInt(K+1)-1n)/(2n**BigInt(K+1));
for(let j=0;j<4;j++){U[j]=Array(K+1).fill(0n);L[j]=Array(K+1).fill(0n);U[j][0]=L[j][0]=QD;}
for(let j=4;j<=J;j++){
 const m=BigInt(j),l=[],u=[];
 u[0]=U[j-1].reduce((a,b)=>a+b,0n)+tail;
 l[0]=L[j-1].reduce((a,b)=>a+b,0n)-tail;
 for(let n=0;n<K;n++){
  let h=0n,g=0n,d=BigInt(n+1)*m;
  for(let k=n;k>=0;k--){
   if((n-k)%2===0){h+=cdceil(-L[j-4][k],d);g+=fl(-U[j-4][k],d);}
   else {h+=cdceil(U[j-4][k],d);g+=fl(L[j-4][k],d);}
   d*=m;
  }
  u[n+1]=h;l[n+1]=g;
 }
 U[j]=u;L[j]=l;
}
function evalU(n,d){const m=4n*n,j=Number(m/d),x=m%d;let up=0n,lo=0n;
for(let i=K;i>=0;i--){up=U[j][i]+cdceil(x*up,d);lo=L[j][i]+fl(x*lo,d);}
return [lo-tail,up+tail]
}

const D=10000,Ev=10000n,bl=33n,Q=10n**45n,CAP=[0,...Array.from({length:451},(_,i)=>200+i),...Array.from({length:31},(_,i)=>660+10*i)],T=Math.ceil(D*993/33);
const ceil=(n,d)=>(n+d-1n)/d;
const f=[1n];for(let i=1;i<=70;i++)f[i]=f[i-1]*BigInt(i);
const sj=Array.from({length:21},()=>[]);
for(let n=0;n<=T;n++)sj[1][n]=n>=D?Q:0n;
for(let k=2;k<=20;k++)for(let n=0;n<=T;n++)sj[k][n]=n>k*D?sj[k][n-1]+ceil(BigInt(k)*sj[k-1][n-D],BigInt(n-D-1)):0n;
const E=Ev;
function shape(r,j,s,v,full=false) {
 if(v*r>=j*E)return [1n,1n];
 const rj=r-j;
 if(full)return [r**r*v**j*(E-v)**rj,E**r*j**j*rj**rj];
 if(j>=s)return [(v*r)**(s-1n),(E*j)**(s-1n)];
 const B=s-j;return [r**(s-1n)*s*v**j*(E-v)**B*rj,
 E**(s-1n)*j**j*rj**B*(v*rj+B*(E-v))];
}
function fourier(r,m){
 const rm=Number(r),p=2n*BigInt(m)-1n;let s=0n;
 for(let k=0;k<rm/2;k++){const z=BigInt(k);s+=(k%2?-1n:1n)*f[rm]/f[k]/f[rm-k]*(r-2n*z)**p;}
 if((rm/2+m)%2)s=-s;
 return m===2?[5n*s,2n*r**3n]:[3n*s,2n*r**5n];
}

const QW=10n**24n,QRoot=10n**12n,SW=2000n,MG=10000n,GG=1000n,pl=314159n,ph=314160n,pd=100000n;
const WF=[1n];for(let i=1;i<=32;i++)WF.push(WF[i-1]*BigInt(i));
const wf=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d),wc=(n,d)=>-wf(-n,d);
const sinlo=(i)=>{let z=0n;const t=i*pl,d=SW*pd;for(let j=0;j<10;j++){const k=BigInt(2*j+1);z+=wf((j&1?-1n:1n)*QW*t**k,WF[2*j+1]*d**k);}return z>0n?z:0n;};
const A1=[];for(let i=0n;i<=SW;i++)A1.push(sinlo(i));
const RatPi={
 8:[8320429793593655806067987325n,353011530189730040252202235n],
 10:[9509035914269334522541433382n,525046407757367132186415316n],
 12:[10320902485087418160823558260n,654104856051155084756520611n]
};
function iRat(r,m){let z=0n;for(let k=0;k<r/2;k++)z+=(k&1?-1n:1n)*WF[r]/WF[k]/WF[r-k]*BigInt(r-2*k)**BigInt(m-1);if((r/2+m/2)%2)z=-z;return [z,2n**BigInt(r)*WF[m-1]];}
const WTab=new Map();
for(const r of [8,10,12])for(const m of [4,6]){
 const q=BigInt(r),p=BigInt(m),[J,K]=iRat(r,m),tr=RatPi[r][m===4?0:1];
 const T=[QW];let sum=0n;const base=(pd*SW)**(p-1n)*pd*K;
 const den=(QW**(q-1n))*pl**(p-1n)*ph*J;
 for(let i=1n;i<=SW;i++){
  const a=A1[Number(i-1n)]<A1[Number(i)]?A1[Number(i-1n)]:A1[Number(i)];
  sum+=base*a**q/(den*i**p);T.push(sum<QW?QW-sum:0n);
 }
 const cap=[],ra=[],su=[];
 const it=10000-330*(r-1),start=Math.floor(10000/r);
 for(let i=start;i<it;i++){
  const l=BigInt(i),h=l+1n;
  const C=l*q<=MG?QW:wc(QW*q**q*l*(MG-l)**(q-1n),MG**q*(q-1n)**(q-1n));
  const s2=SW*(MG-h)/((q-1n)*h),smin=SW*33n*MG/(1000n*h);
  const R=T[Number(s2)]*T[Number(smin)]**(q-2n)*tr;
  cap.push(C);ra.push(R);su.push(C**(p-1n)*R);
 }
 for(let i=su.length-2;i>=0;i--)if(su[i]<su[i+1])su[i]=su[i+1];
 const table=[0n],den2=QW**(p+q-2n)*10n**30n;
 for(let i=1n;i<=GG;i++){
  const g=QW*i/GG;
  let l=-1,h=cap.length;
  while(h-l>1){let m=Math.floor((h+l)/2);if(cap[m]>=g)l=m;else h=m;}
  let best=l>=0?g**(p-1n)*ra[l]:0n;if(h<cap.length&&su[h]>best)best=su[h];
  best*=QRoot**q;
  let a=0n,b=QRoot;
  while(b-a>1n){let z=(a+b)/2n;if(z**q*den2>=best)b=z;else a=z;}
  table.push(b);
 }
 WTab.set(r+":"+m,table);
}


const QT4=10n**30n,DT4=5000n,PT4=3141592653589793n,PD4=1000000000000000n;
function cosUp4(n,d){let z=0n;for(let j=0;j<=8;j++){let k=BigInt(2*j);z+=wc((j&1?-1n:1n)*QT4*n**k,d**k*WF[2*j]);}return z<QT4?z:QT4;}
const V4U=[];for(let i=0n;i<DT4;i++){const x=i>=DT4/2n?i-DT4/2n:i+1n<=DT4/2n?DT4/2n-i-1n:0n;V4U.push(cosUp4(PT4*x,PD4*DT4));}
function first4(m){let s=0n;const p=BigInt(m);for(let i=0n;i<DT4;i++){let u=0n;
for(let k=1n;k<=60n;k++)u+=wc(QT4*DT4**p,(k*DT4+i)**p);
u+=wc(QT4*DT4**(p-1n),(p-1n)*(60n*DT4+i)**(p-1n));
s+=wc(V4U[Number(i)]**4n*u,DT4*QT4**4n);}
return wc(s*PD4**p,PT4**p);
}
for(const m of [4,6]){
 const q=10n,p=BigInt(m),k0=p-1n,rr=12n,[J,K]=iRat(12,m),[J10,K10]=iRat(10,m),first=first4(m);
 const T=[QW];let sum=0n;const base=(pd*SW)**(p-1n)*pd*K;
 const den=(QW**(rr-1n))*pl**(p-1n)*ph*J;
 for(let i=1n;i<=SW;i++){
  const a=A1[Number(i-1n)]<A1[Number(i)]?A1[Number(i-1n)]:A1[Number(i)];
  sum+=base*a**rr/(den*i**p);T.push(sum<QW?QW-sum:0n);
 }
 const cap=[],ra=[],su=[];
 const it=10000-330*9,start=1000;
 for(let i=start;i<it;i++){
   const l=BigInt(i),h=l+1n;
   const C=l*q<=MG?QW:wc(QW*q**q*l*(MG-l)**(q-1n),MG**q*(q-1n)**(q-1n));
   const smin=SW*33n*MG/(1000n*h);
   let R=(q*h)**(2n*k0);
   for(let k=2n;k<=q;k++){
     const pp=MG-(k-1n)*h,ls=pp>0n?SW*pp/((q-k+1n)*h):0n;
     R*=T[Number(ls>smin?ls:smin)];
   }
   cap.push(C);ra.push(R);su.push(C**k0*R);
 }
 for(let i=su.length-2;i>=0;i--)if(su[i]<su[i+1])su[i]=su[i+1];
 const table=[0n],den2=QT4**3n*K**9n*J10**12n*MG**(2n*k0)*QW**(k0+q-1n),
       num2=first**3n*J**9n*K10**12n*QRoot**rr;
 for(let i=1n;i<=GG;i++){
   const g=QW*i/GG;let l=-1,h=cap.length;
   while(h-l>1){const m=Math.floor((h+l)/2);if(cap[m]>=g)l=m;else h=m;}
   let best=l>=0?g**k0*ra[l]:0n;if(h<cap.length&&su[h]>best)best=su[h];
   best*=num2;
   let a=0n,b=2n*QRoot;
   if(b**rr*den2<best)throw Error("Hölder root bracket");
   while(b-a>1n){const v=(a+b)/2n;if(v**rr*den2>=best)b=v;else a=v;}
   table.push(b);
 }
 const old=WTab.get("10:"+m);
 WTab.set("10:"+m,table.map((v,i)=>v<old[i]?v:old[i]));
 console.log(["mixed Holder first",m,String(first),"new coefficient",String(table.at(-1))]);
}

function first2(m){let s=0n;const p=BigInt(m);for(let i=0n;i<DT4;i++){let u=0n;
for(let k=1n;k<=60n;k++)u+=wc(QT4*DT4**p,(k*DT4+i)**p);
u+=wc(QT4*DT4**(p-1n),(p-1n)*(60n*DT4+i)**(p-1n));
s+=wc(V4U[Number(i)]**2n*u,DT4*QT4**2n);}
return wc(s*PD4**p,PT4**p);
}
for(const m of [4,6]){
 const q=8n,p=BigInt(m),k0=p-1n,rr=14n,[J,K]=iRat(14,m),[J10,K10]=iRat(8,m),first=first2(m);
 const T=[QW];let sum=0n;const base=(pd*SW)**(p-1n)*pd*K;
 const den=(QW**(rr-1n))*pl**(p-1n)*ph*J;
 for(let i=1n;i<=SW;i++){
  const a=A1[Number(i-1n)]<A1[Number(i)]?A1[Number(i-1n)]:A1[Number(i)];
  sum+=base*a**rr/(den*i**p);T.push(sum<QW?QW-sum:0n);
 }
 const cap=[],ra=[],su=[];
 const it=10000-330*7,start=1250;
 for(let i=start;i<it;i++){
   const l=BigInt(i),h=l+1n;
   const C=l*q<=MG?QW:wc(QW*q**q*l*(MG-l)**(q-1n),MG**q*(q-1n)**(q-1n));
   const smin=SW*33n*MG/(1000n*h);
   let R=(q*h)**(6n*k0);
   for(let k=2n;k<=q;k++){
     const pp=MG-(k-1n)*h,ls=pp>0n?SW*pp/((q-k+1n)*h):0n;
     R*=T[Number(ls>smin?ls:smin)];
   }
   cap.push(C);ra.push(R);su.push(C**k0*R);
 }
 for(let i=su.length-2;i>=0;i--)if(su[i]<su[i+1])su[i]=su[i+1];
 const table=[0n],den2=QT4**7n*K**7n*J10**14n*MG**(6n*k0)*QW**(k0+q-1n),
       num2=first**7n*J**7n*K10**14n*QRoot**rr;
 for(let i=1n;i<=GG;i++){
   const g=QW*i/GG;let l=-1,h=cap.length;
   while(h-l>1){const m=Math.floor((h+l)/2);if(cap[m]>=g)l=m;else h=m;}
   let best=l>=0?g**k0*ra[l]:0n;if(h<cap.length&&su[h]>best)best=su[h];
   best*=num2;
   let a=0n,b=2n*QRoot;
   if(b**rr*den2<best)throw Error("Hölder root bracket");
   while(b-a>1n){const v=(a+b)/2n;if(v**rr*den2>=best)b=v;else a=v;}
   table.push(b);
 }
 const old=WTab.get("8:"+m);
 WTab.set("8:"+m,table.map((v,i)=>v<old[i]?v:old[i]));
 console.log(["mixed Holder rank8 first",m,String(first),"new coefficient",String(table.at(-1))]);
}

const capmin=(n,d,k,q)=>n*q<=k*d?[n,d]:[k,q];
const rr=[];
const kinds=[], sp=[340n,360n,380n,400n,420n,440n,460n,480n,500n,520n];for(let slot=2;slot<=37+sp.length;slot++){
 const rn=slot<=30?slot:slot===31?8:slot===32?10:slot===35||slot===37?12:slot>=38?8:3, mode=slot>=31?slot-30:0;
 const ss=slot>=38?sp[slot-38]:0n;
 if(rn>=7&&rn%2)continue;
 const r=BigInt(rn);let sn,sd;
 if(rn<=6){[sn,sd]=[[0n,1n],[0n,1n],[1n,1n],[14981360n,9000000n],[75n,32n],[2880n,3125n],[31n,27n]][rn];}
 else{sn=2n**r*(10n*r*r+99n);sd=4n*r**5n;}
 const fn4=rn>=6?fourier(r,2):null,fn6=rn>=6?fourier(r,3):null;
 const raw4=fn4?.slice(),raw6=fn6?.slice();
 if(mode===2){fn4[0]*=628n;fn4[1]*=1000n;fn6[0]*=470n;fn6[1]*=1000n;}
 if(mode===5){fn4[0]*=684n;fn4[1]*=1000n;fn6[0]*=543n;fn6[1]*=1000n;}
 if(rn>=6){
  sn=fn4[0]*fn6[1]+fn6[0]*fn4[1];sd=fn4[1]*fn6[1];
  if(mode===2||mode===5){const aa=WTab.get(rn+":4")[1000],bb=WTab.get(rn+":6")[1000];sn=raw4[0]*aa*raw6[1]+raw6[0]*bb*raw4[1];sd=raw4[1]*raw6[1]*QRoot;}
 }
 if(rn===3){if(mode===3){sn=96n;sd=625n;}else if(mode===6){sn=20n*684n;sd=27000n;}else{sn=20n;sd=27n;}}
 const TP4=[],TP6=[],TB=1000n;
 if(rn>=6)for(let t=1n;t<=TB;t++){
  const v=(p)=>[(r-p)*t**r,p*TB**r,r*TB**p*t**(r-p)];
  TP4[Number(t)]=v(3n);TP6[Number(t)]=v(5n);
 }
 if(ss){
 const t=1000n*(raw4[0]*WTab.get("8:4")[1000]*raw6[1]+raw6[0]*WTab.get("8:6")[1000]*raw4[1]);
 const e=ss*raw4[1]*raw6[1]*QRoot;
 if(t*sd>sn*e){sn=t;sd=e;}
 }
 const bins=CAP.map(c=>[c,ceil(sn*Q,sd),0]);
 for(let jn=1;jn<rn&&jn<=19;jn++){
 const j=BigInt(jn),bn=f[rn]/(f[jn]*f[rn-jn]);let p0=0n,p1=0n,p2=0n,p3=0n,idx=Number(10n*bl*j);
 for(let ci=1;ci<CAP.length;ci++){
 const c=BigInt(CAP[ci]),X=10n*c;
 while(idx<Number(X)){
  const i=BigInt(idx),v=i+1n,u=Number(ceil(BigInt(D)*v,10n*bl)),s=sj[jn][u];
  let b;
  if(rn<=5){
    const [n,d]=shape(r,j,r,v,true);b=ceil(sn*Q*n,sd*d);
 if(rn===3&&mode!==4){let p=ceil(14981360n*Q*n,9000000n*d);const cap=ceil(96n*Q,625n);if(p>cap)p=cap;if(mode===3||b<p)b=p;}
    if(rn===2){
      let t=5000n-v,n0=E**5n-(20n*t**3n*E**2n-48n*t**5n);
      const bx=v<=5000n?ceil(Q*n0,E**5n):Q;b=bx;
    }
  }else{
    const [n,d]=shape(r,j,4n,v),[m,e]=shape(r,j,6n,v);
    const [u,v0]=shape(r,j,r,v,true);
    const index=Math.max(1,Math.min(1000,Math.round(1000*Math.pow(Number(u)/Number(v0),1/rn))));
    const V4=TP4[index],V6=TP6[index];
    const F4=[fn4[0]*(V4[0]*v0+V4[1]*u),fn4[1]*V4[2]*v0];
    let c4=mode&&!ss?F4:capmin(2n**r*10n*n,4n*r**3n*d,...F4);
    const F6=[fn6[0]*(V6[0]*v0+V6[1]*u),fn6[1]*V6[2]*v0];
    let c6=mode&&!ss?F6:capmin(2n**r*(rn===6?198n:99n)*m,4n*r**5n*e,...F6);
    if(mode===2||mode===5){
      const aa=Number(ceil(1000n*u,v0));
      c4=capmin(...c4,raw4[0]*WTab.get(rn+":4")[aa],raw4[1]*QRoot);
      c6=capmin(...c6,raw6[0]*WTab.get(rn+":6")[aa],raw6[1]*QRoot);
    }
    b=ceil(Q*(c4[0]*c6[1]+c6[0]*c4[1]),c4[1]*c6[1]);
 if(ss){const a=Number(ceil(1000n*u,v0));const z=ceil(1000n*Q*(raw4[0]*WTab.get("8:4")[a]*raw6[1]+raw6[0]*WTab.get("8:6")[a]*raw4[1]),ss*QRoot*raw4[1]*raw6[1]);if(z>b)b=z;}
  }
  const z=ceil(s*b,Q*f[jn]*i);p0+=z;p1+=z*i;p2+=z*i*i;p3+=z*i**3n;
  idx++;
 }
 let p=0n,q=1n;
 if(c*r>1000n*j){p=c*r-1000n*j;q=(c-bl*j)*r;}
 for(let k=2;k*jn<=rn;k++){
  let z=BigInt(k),m=c>bl*j?z+1n-ceil(1000n-bl*r,c-bl*j):0n;
  if(m>0n&&m*q>p*z){p=m;q=z;}
 }
 if(p>0n){const v=ceil(p0*q,bn*p);if(v<bins[ci][1])bins[ci]=[Number(c),v,jn];}
 if(c*r>1000n*j){
  const U=[0n,X*p0-p1,X*X*p0-2n*X*p1+p2,X**3n*p0-3n*X*X*p1+3n*X*p2-p3];
  for(let h=1;h<=3;h++){
    const b=BigInt(h),v=ceil(U[h]*(1000n*r)**b,bn*E**b*(c*r-1000n*j)**b);
    if(v<bins[ci][1])bins[ci]=[Number(c),v,-jn-100*h];
  }
 }
 }
 }
 (mode?kinds:rr).push({r:rn,bins});
}

const H=4000n,PR=2_000_000n,br=66000n,scale=10n**7n,umax=22000;
const A=[0n],B=[0n],memo=new Map();
for(let i=1;i<=umax;i++){const x=evalU(BigInt(i),H)[0];A.push(x>0n?x:0n);B.push(B.at(-1)+A.at(-1));}
function DM(Rn){
 const ii=Math.min(umax,Number(Rn*H/br));
 if(!memo.has(ii)){let s=0n;for(let i=1;i<ii;i++)s+=A[i]*B[ii-i];memo.set(ii,s);}
 return memo.get(ii);
}
function coef(c,d){
 const Rn=1000n*BigInt(1000-c-d)-1n,yn=Rn<3n*br?Rn:3n*br;
 const K=ceil(scale*317n*(3n*PR)**2n*3n*Rn,1000n*yn**2n*(3n*Rn-2n*yn));
 const Rd=Rn<br?Rn:br;
 const K2=ceil(scale*20001n*PR**2n,10000n*Rd**2n);
 let best=K<K2?K:K2;
 if(Rn>br){
   const t=Rn<217800n?Rn:217800n,m=t-br,n=t+br;
   let log=0n;for(let j=0n;j<20n;j++){const k=2n*j+1n;log+=ceil(2n*Q*m**k,k*n**k);}
   log+=ceil(2n*Q*m**41n,41n*n**39n*(n*n-m*m));
   const low=(2n*t*(t-br)+br*br/2n)*Q-t**2n*log;
   const K3=ceil(scale*100001n*PR**2n*Q,100000n*low);
   if(K3<best)best=K3;
 }
 const s=DM(Rn);
 if(s>0n){const z=ceil(scale*100001n*QD**2n*H**2n*PR**2n,100000n*br**2n*s);if(z<best)best=z;}
 return best;
}
const mem=Array.from({length:991},(_,i)=>coef(i,0));const coeff=CAP.map(c=>CAP.map(d=>c+d<=990?mem[c+d]:null));

function price(x,y){
 let z=null,O;
 for(let i=0;i<CAP.length;i++)for(let j=0;j<CAP.length;j++){
   const g=coeff[i][j];if(g===null)continue;
   const v=x.bins[i][1]*y.bins[j][1]*g;if(z===null||v<z){z=v;O=[CAP[i],CAP[j],x.bins[i][2],y.bins[j][2]];}
 }
 return [z,O];
}

const P=10n**24n,C=scale*Q*Q,out=[];
const sums={15:0n,16:0n};
for(const x of rr)for(const y of rr)if(x.r<=y.r&&(x.r+y.r===15||x.r+y.r===16)){
 const rank=x.r+y.r;let [q,O]=price(x,y),ts=[];
 if(rank===15&&x.r===3){
   const t=price(kinds[2],y),u=price(kinds[3],kinds[4]),w=price(kinds[5],kinds[6]);
   if(t[0]+u[0]<q){q=t[0]+u[0];O=[t[1],u[1]];}
   if(w[0]<q){q=w[0];O=w[1];}
 }else if((rank===15&&x.r===5)||(rank===16&&x.r===6)){
   const t=price(x,kinds[1]);if(t[0]<q){q=t[0];O=t[1];}
 }else if(rank===16&&x.r===8){
   const t=price(kinds[0],kinds[0]),z=ceil(550n*t[0],1000n);
   if(z<q){q=z;O=t[1];}
 for(let k=0;k<sp.length;k++){const a=price(kinds[7+k],kinds[7+k]),u=ceil(sp[k]*a[0],1000n);if(u<q){q=u;O=[String(sp[k]),a[1]];}}
 }
 sums[rank]+=(x.r===y.r?1n:2n)*q;
 out.push([x.r,y.r,ceil(q*P,C).toString(),O]);
}
let high=0n;
for(const x of rr)for(const y of rr)if(x.r<=y.r&&x.r+y.r>=17)
 high+=(x.r===y.r?1n:2n)*price(x,y)[0];
console.log({out,Tail15:ceil(sums[15]*P,C).toString(),Tail16:ceil(sums[16]*P,C).toString(),Tail17P:ceil(high*P,C).toString(),Total:ceil((sums[15]+sums[16]+high)*P,C).toString()});



```

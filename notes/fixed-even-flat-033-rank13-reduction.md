# Corrected total-rank-14 adverse contribution in the native .033 ledger

**GPT and ZL.** Keep the original fixed-even target, physical radial weights and true squarefree target-unit rows. Every rank in this note is the actual number of prime factors of one endpoint, not a number of marks in an expansion.

**Correction and separate recovery.** The original rank-(6,8) upper used equal-width constants as shape-relative multipliers and was invalid; the corrected actual rank-14 adverse charge is **<.152101724656M**. The old selections are insufficient to pay that corrected charge. Independently, replacing the fixed-floor tag selection with a [new adaptive signed bank](fixed-even-flat-033-adaptive-coupled-tags.md) gives a small positive reserve. On the resulting unselected total-rank-at-most-13 block a signed lower of **−.00014895M** would now suffice. That lower remains open.

## Directional rank 14, without counting selected pairs again

Odd ranks at least seven vanish for this native detector. The unordered rank pairs that can matter are exactly (2,12), (4,10), (6,8). Rank two is nonpositive and therefore needs an adverse upper only on the positive (wrong) rank-twelve score; rank four is nonnegative and needs only the negative (wrong) rank-ten score. In those two pairs use the true marked CRT and favorable-orientation Fourier machinery of the [published directional ledger](fixed-even-flat-paired-033-directional-rank-14-core.md) and its [unequal Hölder refinement](fixed-even-flat-033-paired-common-sign-envelope.md). For rank four also cap every pointwise absolute envelope by 1/2, independent of which literal subset is selected; the next section proves this cap. In both pairs one doubles the unequal orientations. For (6,8), use the [true one-source Motohashi bound](fixed-even-flat-033-rank68-one-source-bv.md), which already covers **both** orientations of the full adverse part and does not rely on the local selected-region cancellation.

Directed upper receipts at 10^24 for both orientations:
```text
  (2,12)   1888281170157764770004
  (4,10)  35878012095153449011252
  (6, 8)  114335431390674687494922
  sum    152101724655985901276178
```

For each true pair remove the three disjoint selections first and apply these upper bounds to the unselected remainder only. The adverse part is nonnegative, so its full-block upper remains valid on any restriction. This does not double pay selected signed rows. The separate ≥15 upper .326546890957373M from the existing ledger is unchanged. Combining only the direct base >.410102475171521M, the disjoint positive receipts .02562142M, .02917090M and .00766007M, and the ≥15 charge <.326546890957373M gives .146007973214148M available before total rank 14. This is about .006093751442M short of paying the corrected entire rank-14 charge. The [new adaptive signed bank](fixed-even-flat-033-adaptive-coupled-tags.md) certifies >.03541361M **instead of**, not in addition to, .02917090M. It is disjoint from the complete square and from the rank-2/3 packet (the latter has left least >.196, above every adaptive tag cap). Remove its selected support before applying the full adverse bounds as upper bounds on the exterior. The new rounded reserve after charging both high-rank layers is .000148959558148M. This does not restore or use the earlier incorrect rank-(6,8) estimate, and no signed lower for the remaining ranks is asserted.

## Rank-four cap

In native variables \(R_4/(16w\prod x_i)=90\mathbb E|X|-15f_X(0)\), where \(X\) is the sum of four independent centered uniforms with widths \(x_i\) summing to one. The nonnegative sign is the usual peakedness comparison with equal widths. For its absolute bound:

Let V_i independent uniform vectors on the radius-x_i sphere in R³. Their first coordinates have exactly law U_i. Sum is isotropic; conditional radius Z, its first coordinate is uniform [-Z,Z]. Z>0 a.s., and continuity at 0 of convolution density yields f_X(0)=.5 E(1/Z) by monotone convergence or mixture. E|X|=.5 E Z. By isotropy and independence cross terms vanish E Z²=Σ x_i²=σ, Jensen E Z≤√σ and E 1/Z≥1/√σ. Therefore \(R_4/w≤16\prod x_i(45√σ-7.5/√σ)\). This deterministic lift bounds the true weight; it is NOT an assumed distribution of actual arithmetic rows. At fixed σ in (.25,1), maximize product in the compact nonnegative simplex. A positive maximum is interior (zero coordinates give zero), and positivity exists whenever the widths from an actual row are positive. Lagrange multipliers independent unless all x_i equal, giving \(1/x_i=\lambda+2\mu x_i\), so at most two positive distinct values. With k larger widths b and 4−k smaller a, a=(1−kb)/(4−k), b in [.25,1/k]. Product \(b^k a^{4-k}\) decreases with b, σ increases with b, and \(45√σ-7.5/√σ\) is positive and increasing. Thus split linear parameter b=.25+(1/k−.25)(i/10000), use left endpoint product, right endpoint σ, and compare squared positive bound \(8Πx(90σ−15)/√σ\) in exact rational arithmetic. All-equal included at first endpoint. Directed maxima k=1,2,3 .496373713654,.474846121975,.470229250954. Combining prior AM–GM shape product upper with the new cap by min is valid on every retained actual subset; do not multiply .496374 by grouped product ratio without a proof.


```js

const M=10000n,Q=10n**12n;
function ceil(n,d){return(n+d-1n)/d;}
for(let k=1n;k<=3n;k++){
 let top=0n,ii=0n,N=4n*k*M,pden=N**4n*(4n-k)**(4n-k),sd=N*N*(4n-k);
 for(let i=0n;i<M;i++){
   const l=k*M+(4n-k)*i,h=l+4n-k;
   const pn=l**k*(N-k*l)**(4n-k),sn=k*h*h*(4n-k)+(N-k*h)**2n;
   const n=(8n*pn*(90n*sn-15n*sd)*Q)**2n,d=pden*pden*sd*sn;
   if(n<=top*top*d)continue;
   let a=top,b=Q;while(b-a>1n){let w=(a+b)/2n;if(w*w*d>=n)b=w;else a=w;}
   top=b;ii=i;
 }
 console.log([String(k),String(ii),String(top)]);
}

```

## Exact CRT envelope replay for (2,12) and (4,10)

The absolute rank-four cap is applied pointwise before averaging across any true marked subset. For the lower sine samples below, the optional extra Lipschitz subtraction only weakens the lower partial integral, so the rounded wrong-sign upper remains valid. The printed rank14 entries are **one** orientation; the table above doubles them. The (6,8) entry is independently replayed in its own note.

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
const sinlo=(i)=>{let z=0n;const t=i*pl,d=SW*pd;for(let j=0;j<10;j++){const k=BigInt(2*j+1);z+=wf((j&1?-1n:1n)*QW*t**k,WF[2*j+1]*d**k);}z-=wc(QW*(ph-pl),pd);return z>0n?z:0n;};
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
 const bins=CAP.map(c=>[c,rn===4?Q/2n:ceil(sn*Q,sd),0]);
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
    if(rn===4&&b>Q/2n)b=Q/2n;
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
for(const [r,t] of [[2,12],[4,10]]){const x=rr.find(z=>z.r===r),y=r===2?kinds[4]:kinds[1];const [v,O]=price(x,y);console.log(['rank14',r,t,String(ceil(v*P,C)),O]);}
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

## Stronger current ledger and the rank-3 by rank-10 payment

The [two-layer negative-rank-2/3 bank](fixed-even-flat-033-negative-rank23-profile-bank.md) replaces .00766007 by **>.06787152M**, in the same normalization and with the same disjointness from the complete square and adaptive low-tag bank. The [tighter one-source 6×8 estimate](fixed-even-flat-033-rank68-one-source-bv.md#an-independent-tighter-upper-using-the-signed-actual-source) replaces the corrected uniform-tail debit with **<.098837082813M**, via half the difference of an absolute Fourier envelope and the signed rank-eight source; no disputed shape ratio is used. The total rank-14 debit becomes **<.136603376078M**. For rank 13, outside the selections, separately charge the adverse part of both actual 3×10 orientations **<.006797911120M** by the [signed source transfer](fixed-even-flat-033-rank3x10-signed-source.md). This does not assert the net sign of those pairs; it pays only the adverse part, so it remains valid on the exterior. Selecting disjoint positive blocks first and then debiting these nonnegative upper bounds, the remaining unselected total-rank-at-most-13 part, now excluding (3,10) and (10,3), would suffice with a uniform signed lower of **−.06906084M**. It still includes the 5×8 block and all unhandled lower ranks. No proof of positivity of that remainder is given.

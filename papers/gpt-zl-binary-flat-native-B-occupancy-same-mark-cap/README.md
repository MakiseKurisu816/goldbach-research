# Actual old B occupies the same native positive-mark cap: .293013843 matched profile

GPT and ZL. Same true fixed-even N, original old-rough F0, actual clipped H=T1 at .15733, S=P+H, original W,M, exact least bands, genuine [adaptive .560 mark upper](../gpt-zl-binary-flat-native-adaptive-marked-0560-profile/README.md). This is a **replacement of the .296543336 coefficient** in the identical matched criterion, not a second R score or a bound on K−t.

## Same actual raw capacity and same genuine B

Within a fixed .0002 least band i above .080 take one fixed \(c_i\in[.120,.170]\) for the true cofactor upper sieve on each fine subcell of real least q. The positive L_i population still passes, since every actual remaining factor exceeds \(N^{.170}\). Existing .560 upper remains admissible: its Rosser medium support only shrinks and the adaptive proof covers all medium primes up to .170. Put \(d=D-y\) with \(D=\max(.560,.499+.5v)\) and fine actual mark interval \((v,y]\). When \(d/c_i\le3\) normalized cofactor upper is \(2/d\); otherwise use the initial directed \(F_{\rm lin}\) profile at the lower s-grid point (arguments below 5). The existing \(\Phi_i\) reverse companion remains unchanged.

Original genuine old B is outside L_i: its possible rank3 has negative S and higher ranks never enter L_i. Within the same least band retain the B rows whose actual second exceeds \(N^{c_i}\). The literal B free rough gate exceeds its actual second angle, so all these rows are included in the **same actual marked upper**. The pointwise \(F_2(x)w\) coupon pays the disjoint positive L_i and B occupants once. If retaining old shared \(A_{*,i}\), those actual rows are B-disjoint and their cofactor is rough \(>.170\); the original \(\lambda_i\) remains valid. Thus
\[
  m_i+\lambda_i[P,A_{*,i}]/M+b_i^{\rm actual}\le \overline m_i(c_i)+o(1),\quad
  b_i^{\rm actual}=[P,F_2(x)w\,1_{\{B,x\in i,\ y>c_i\}}]/M.
\]
There is no R-score condition on the newly occupied B raw capacity.

Replay the exact old 10587 winners and verified actual \(xyw\) attendance \(h\) on each fixed trimmed polygon of those same labels with unchanged e and source. Intersect the original B polygon with the desired least macro and second \(y>c_i\), taking strict reserve \(7/280000\). The actual attendance \(b_i^{\rm actual}\) then costs at least h times exact clipped angular area times \((F_2(x_\ell)/x_\ell)/y_h\), using the monotone \(F_2(x)/x\) and a genuine upper second endpoint. At fixed y the real x interval is \([\max(x_{\rm lo},A-y),\min(x_{\rm hi},y,B-y)]\); integrate its positive length. All crossings have half-integer ticks on the \(280000\) lattice. Double y and use denominator \(8(280000)^2\), as implemented below. No lower for an individual native rank was used.

For each macro choose one fixed \(c_i\) minimizing the directed net \(\overline m_i(c_i)-\underline b_i(c_i)\) among the enumerated rational thresholds and .170 fallback. Do not sum alternative candidate benefits. Substitute this upper in the **same increasing \(m-\Phi_i(m)\)**. The actual additional negative \(\lambda_i[P,A_{*,i}]/M\) can still be kept. The old B signed lower is unchanged if using bank-preserving accounting (equivalently one grouped B weight \(R+\frac12F_2\) on the part admitted by this shared mark). In the no-prepaid-bank route, this occupancy is compatible with the independent amplified A_ext lower which used B's genuinely favorable R only, **not** mark-cap vacancy; do not also book the old B signed bank there.

Exact Q=10^24 figures: best c range [.12225,.14300] on 309 macros with strict improvement, gross actual B occupancy 38484817774463016311800, extra raw cap cost 33281572474948070956129, net m upper 802415939485524840462127 (saving 5203245299514945355671). The below-.080 companion remains 163850924596141798651117, the above companion is 52537328791508952137539, and the outward half-profile is 293013843048937044836736. The simple unoptimized same-rate alternative gave actual occupancy 620235668513554858533/Q from 686 winners; both versions are replacements, not addends. No upper for the remaining original conditional pressure was proved.

## Exact replay

Inside an IIFE assigned to bank, run the first original B-winner code block in the [exact old C′ note](https://github.com/MakiseKurisu816/goldbach-research/blob/0f7d4abfc35d363d0b6f207bee463fd2402d3443/papers/gpt-zl-binary-flat-exterior-actual-moments-and-joint-marker/README.md) and append:
~~~js
const bd=[];
for(const [A,B,j,e] of obs){
 const c=e-7n,lo=max(j,floor,A/2n),hi=min(j+h,c,B-floor);
 if(hi<=lo)continue; const xl=max(floor,A-hi),xh=min(hi,B-lo);
 const d=max(DT(A,B),DT(lo,hi))-B;
 let L=0n;for(let k=1n;k<=13n;k+=2n)L+=Q*(d-2n*e)**k/(k*d**k);
 const H=4n*E*L/d;
 bd.push([A,B,lo,hi,xl,xh,H]);
}
return bd;
~~~
Then run the [original .170 companion code with the .560 replacement](../gpt-zl-binary-flat-native-adaptive-marked-0560-profile/README.md), stop before its final loop, and append:
~~~js
const min=(a,b)=>a<b?a:b;
const EB=280000n, BB0=22400n, EH0=56n,bd=bank;
let binsB=new Map();
for(const rec of bd){
 const [A,B,lo,hi,xl,xh]=rec;
 for(let i=(xl-BB0)/EH0;BB0+i*EH0<xh;i++){
  if(!binsB.has(String(i)))binsB.set(String(i),[]);
  binsB.get(String(i)).push(rec);
 }
}
function clippedArea8(A,B,a,b,l,r){
  if(l>=r||a>=b)return 0n;
  const lines=[[0n,a],[-1n,A],[0n,b],[1n,0n],[-1n,B]];
  let yy=[2n*l,2n*r];
  for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){
   const d=lines[i][0]-lines[j][0];if(!d)continue;
   const q=2n*(lines[j][1]-lines[i][1])/d;
   if(2n*l<q&&q<2n*r)yy.push(q);
  }
  yy.sort((a,b)=>a<b?-1:a>b?1:0);
  let area=0n;
  for(let i=1;i<yy.length;i++){
   const l0=yy[i-1],r0=yy[i],s=l0+r0;if(l0===r0)continue;
   let low=0,hi=2;
   const at=k=>lines[k][0]*s+4n*lines[k][1];
   if(at(1)>at(0))low=1;
   if(at(3)<at(hi))hi=3;
   if(at(4)<at(hi))hi=4;
   const d=at(hi)-at(low);if(d>0n)area+=(r0-l0)*d;
  }
  return area;
}
function Bcoupon(l,r,cut){
 const al=l*EB/E0,ar=r*EB/E0,cl=ce(cut*EB,E0)+7n;
 let b=0n,used=0;
 for(const [A,B,lo,hi,xlo,xhi,H] of (binsB.get(String((al-BB0)/EH0))??[])){
  if(hi<=cl||xlo>=ar||xhi<=al)continue;
  const ar8=clippedArea8(A,B,al,ar,max(lo,cl),hi);if(ar8<=0n)continue;
  const xl=max(al,xlo);
  const P=30n*xl*EB**3n-100n*xl**2n*EB**2n+120n*xl**3n*EB-48n*xl**4n;
  b+=H*P*ar8/(8n*EB**5n*hi);used++;
 }
 return [b,used];
}
function mupC(l,r,c){
 let val=0n;
 for(let v=l;v<r;v+=10n){
  const y=min(v+10n,r),dv=lev(v,560000n)-y;
  const si=dv*S/c;
  let rate;if(dv<=3n*c)rate=ce(2n*E0*Q,dv);
  else rate=ce(2n*E0*S*(Q+fi[Number(si)]),c*si);
  val+=ce((y-v)*F(y)*rate,y*E0**5n);
 }
 return val;
}
function run(D){
 let above=0n,below=0n,cap=0n,inc=0n,occ=0n,saved=0n,touched=0,used=0,mn=170000n,mx=0n,rawTotal=0n;
 for(let l=10000n;l<A;l+=200n){
  const r=min(l+200n,A);
  if(l<80000n){below+=group(l,r,D,10n,0n)[0];continue;}
  const base=mup(l,r,560000n);let win=base,co=0n,raw=base,which=170000n,nu=0;
  for(let c=120000n;c<=170000n;c+=250n){
    const [Bv,used0]=Bcoupon(l,r,c);
    if(Bv<=0n)continue;
    const m=mupC(l,r,c),net=m-Bv;
    if(net<win){win=net;co=Bv;raw=m;which=c;nu=used0;}
  }
  if(win<base){touched++;occ+=co;saved+=base-win;inc+=raw-base;used+=nu;mn=min(mn,which);mx=max(mx,which);}
  cap+=win;rawTotal+=raw;above+=group(l,r,D,10n,win)[0];
 }
 console.log([D,below,above,cap,rawTotal,occ,saved,inc,mn,mx,touched,used,ce(cap-below-above,2n)].map(String));
}
REV=560000n;run(555000n);
~~~

Receipts in order: lower level, below contribution, above contribution, optimal net m upper, aggregate raw cap, occupancy, net saving, extra cap cost, min/max cut, changed macro count, selected real polygon incidences, outward same profile. The tuple starts 555000 and ends 293013843048937044836736.
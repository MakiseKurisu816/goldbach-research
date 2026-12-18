# Whole enlarged actual low-rank profile (.160 by .1355)

**GPT and ZL.** This replaces the [old main profile](fixed-even-flat-033-unweighted-rank23-profile.md) and its [old reflection](fixed-even-flat-033-disjoint-reflected-profile.md).

**Result.** Same original fixed even target, exact flat detector, true central radial weight, squarefree target units and normalization. In one ordered orientation, take genuine ranks 2 or 3 at both endpoints, literal least width above .160 on the left and .1355 on the right. Require each genuine rank-three endpoint to lie in its exact nonpositive score gate (sum of squares at most .5); rank two is always nonpositive. Signed contribution **>.41191052M**. This jointly replaces both the old .22925406 and .01439479 profile credits, together .24364885M, improving by **>.16826167M**. No reflected copy added. The enlarged orientation contains the old main bank. It overlaps some of the disjoint reflected bank; drop the old reflected credit entirely. The old reflected subset outside the new bank is again in the residual (or can be ignored as a nonnegative subset). The complete .033–.0425 square and adaptive genuine two-tag bank (least at most .155 in the relevant endpoint) are disjoint. No unpublished strip is used.

## Arithmetic proof

1. Let \(A\) and \(A'\) be exactly the genuine weighted and unweighted right rank-2/3 sources of the .183 unweighted proof. Use the old marked rough certificate \([R_{.2192},A]>3.6463164409+.0105422\) (here simply the physical rough count, before composite and prime payments) and \([P,A]\le3.548058749\) with all previous normalizations. Their difference has safe lower .1087998919. On choosing left rough floor \(b=.160\), remove from the former certificate the original **subtracted upper prices** on the literal marked least \(b<x\le .2192\). This recovers their directed numerical lower, not actual measured lower on any individual recovered label. For low right \(u\le .3334\), the marked residual cap is \(h=\min(.49994-x/2,.89054-2.5x)\), so the upper-price envelope is at least \(2/h\) before the extra harmonic \(dx/x\). For high right, every allowed \(D_t\) or \(D_m\) is below .5976, giving price at least \(2/(.5976-x)\). The old certificate gives the total source harmonic lower 2.195666626022 and high-right upper .693. The low-right conditional fee is no smaller than the high-right one on this interval, so the conservative recovered fee uses (2.195666626022−.693) times the low-right price plus .693 times the high-right price. This gives the recovery \(\Delta\) in the replay; no higher modulus or new no-short opening is needed, since this lies wholly inside the old marked transfer range .1354 to .2192.
2. For each exact right rank-three squared-angle gate \(\sigma_R\), apply the same forward estimate to the masked true \(A\) before any discrepancies. The loss from the cut is at most the numerical low-source coefficient of the lower certificate times discarded angular mass: all genuine rank-three right rows lie in its low-\(u\) region. That prefactor is at most \(4.08703 - 2(b-.1354)/(b\cdot .43224)\): unmarked plus refund are below 4.08703 and the retained marked upper price is at least \(2/(xh)\), \(x\le b\), \(h\le.43224\). At \(b=.160\) the directed upper is 3.376. For the actual low-source difference \(A'-A\ge0\), keep the old separate forward lower \(2.575\xi\) times its angular mass, valid at lower \(b\) by inclusion and also for every genuine angular mask. The excluded mass in this certificate has coefficient 2.575 below 3.376, so remove at most 3.376 times the total **unweighted** bad input angular mass, only once across \(A\) and \(A'-A\). Replace, not add, the previous prime price by the same \(4.215428344\xi\) gross upper for \([P,A']\).
3. **New wrong-rank price:** left rough .160 implies only physical ranks 1 through 6. To bound ranks 4, 5 and 6 against \(A'\), measure the actual left \(r\)-prime product, with its literal angular boxes and original radial factor, and relax the right to arbitrary floor .1355 roughness. Just as the prior bad-left triple upper, ordinary [Motohashi true product BV](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf), Thms.1–2 / property (C), moves genuine residues \(N\bmod d\) through \(D=.4999\) with logarithmic reserves. Ordinary upper linear sieve at \(D/.1355\in(3,4)\) gives \(e^{-\gamma}F(D/.1355)/.1355\le 2(1+(D/.1355-3)^2/4)/D<4.5\). Thus true normalized upper is \(4.5\xi\) times the actual weighted angular mass with density \(1/(r!\prod x_i)\). It is a bound on the full genuine measured product, not on a lone terminal prime with a missing terminal density. Every actual left prime is above .160, hence above .1355 sieve cutoff, and target prime factors are omitted in the sieve for unit residues (exact singular factor, standard negligible polynomial contacts). Radial subinterval estimates / partial summation and the normalization are unchanged from the old certificate.
4. Rank four harmonic integral equals \(\frac13\int_{2b}^{.5}\log((s-b)/b)\log((1-s-b)/b)\,ds/[s(1-s)]\), splitting two labelled pairs and using symmetry after dividing by 4!. The directed .0001 mesh uses upper s for the first log, lower s for the second log and lower \(s(1-s)\) at the left end. Use atanh odd terms through 39 plus a geometric upper tail. For ranks 5 and 6, use shifted-simplex volume divided by the minimum product, \(d_r(b)\le(1-rb)^{r-1}/[(r-1)!r!b^{r-1}(1-(r-1)b)]\). This yields new charges, **not** temporary additional alternatives to the old left Selberg upper. At .160 rank four costs .43255 vs the older .183 cost .93852, though the support is wider.
5. The actual left bad rank-three mask at each \(\sigma_L\) is paid by the same \(4.5\xi\) one-source upper on its true angular mass, with adjusted left floor .160. At .160 rank-three scores may be positive; the \(\sigma_L\le.5\) gate is necessary. The two elementary score layers are unchanged except exact .160 clip \(D_2(.160)=.4320100352\). For any authentic rank-three least x, under gate \(\sigma\), its product is at least \(\max\{x^2(1-2x),x(1-2x+2x^2-\sigma)/2\}\). The first is lower-bounded at left endpoint and second at smaller endpoint by concavity up to \(1/3\) and decreasing slope on the tiny final excess. Min over x cells. Multiplying the nonnegative layer differences by the directed jointly gated count \((T-3.376\,{\rm angularBad}_R-4.5\,{\rm angularBad}_L)_+\) yields the actual positive signed union estimate, not products of separate row counts. All normalizations and layer bin sizes unchanged from the original profile.

## Standalone exact arithmetic

```js
{
const Q=10n**24n,a=1355n,xb=160n,thin=430n; 
const cl=(n,d)=>(n+d-1n)/d, mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
const F=[1n,1n,2n,6n,24n,120n];
let L=0n,H=0n;
for(let x=xb*1000n;x<219200n;x+=50n){let xh=x+50n,hl=mn(999880n-x,1781080n-5n*x),hh=597600n-x;
 L+=4n*Q*50n*1000000n/(xh*hl);
 H+=2n*Q*50n*1000000n/(xh*hh);}
const delta=998n*(1502666626022n*L+693000000000n*H)/1000n/10n**12n;
const ph=a=>a>0n?a:0n,E=10000n,A=10n*xb;
function atanh(u,v) {
 const F=2n*Q, D=v+u, n=v-u, nc=n*n, dc=D*D; let a=n,b=D,k=1n,s=0n;
 for (;k<=39n;k+=2n) {s+=cl(F*a,k*b);a*=nc;b*=dc;}
 return s+cl(F*a*dc,k*b*(dc-nc));
}
const logs=new Map(), ln2=atanh(1n,2n);
function lh(v){
 if(logs.has(v))return logs.get(v);let d=A,h=0n;
 while(v>=2n*d){d*=2n;h++;}
 const l=atanh(d,v)+h*ln2;logs.set(v,l);return l;
}
let raw=0n;
for(let i=2n*A;i<E/2n;i++)raw+=cl(E*lh(i+1n-A)*lh(E-i-A),3n*Q*i*(E-i));
let c=cl(4491n*raw,1000n),per={4:c};
for(let r=5n;r<=6n;r++){let f=1n;for(let t=2n;t<r;t++)f*=t;
 const v=cl(4491n*Q*1000n*ph(1000n-r*xb)**(r-1n),1000n*r*f*f*xb**(r-1n)*(1000n-(r-1n)*xb));c+=v;per[r]=v;
}
const T0=1087998919n*10n**14n+delta-c;
console.log(JSON.stringify({raw,per,delta,T0},(k,v)=>typeof v==="bigint"?String(v):v));
}
{
const Q=10n**24n,E=4000n,a=1355n,xb=160n,A0=a*E/10000n,A1=xb*E/1000n,Ad=1000n*291n*E;
const cl=(n,d)=>(n+d-1n)/d,mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
const cnt=Array(1001).fill(0n),cntL=Array(1001).fill(0n);
let D2=0n,D3=0n;
for(let x=A0;1000n*(x+1n)<=291n*E;x++){
 const X=x+1n;
 D2+=Q*985n*(291n*E-1000n*X)/(291000n*X*(E-X));
}
for(let x=A0;3n*x<=E;x++)
for(let y=x;x+2n*y<=E;y++){
 const X=x+1n,Y=y+1n,z=mx(E/3n,E-X-Y),q=x*x+y*y+(E-x-y)**2n;
 const Ax=mx(0n,985n*291n*E-985000n*X),Ay=mx(0n,985n*291n*E-985000n*Y);
 const h=mn(Ad,mx(0n,Ad-Ax-Ay+2n*291n*mx(0n,368n*E-1000n*(X+Y))));
 const tick=Number(cl(1000n*q,E*E))-1;
 cnt[tick]+=cl(Q*3992n*E,1000n*x*y*z);
 if(x>=A1)cntL[tick]+=cl(Q*450n*998n*E,100n*1000n*x*y*z);
 if(X<=y&&X+2n*Y<=E)D3+=Q*E*(Ad-h)/(Ad*X*Y*(E-x-y));
}
for(let i=999;i>=0;i--){cnt[i]+=cnt[i+1];cntL[i]+=cntL[i+1];}
const dP=(4215428344n*998n-3548058749n*1000n)*(Q/10n**12n);
const gain=998n*2575n*(D2+D3)/10n**6n;
const total=3114066032186983449323806n+gain-dP;
function profile(lo,D){
 const ts=[];
 for(let j=334;j<=500;j++){
  const s=BigInt(j);let p=null;
  const g=x=>x*(1000n*(E*E-2n*x*E+2n*x*x)-s*E*E);
  for(let x=lo;3n*x<=E;x++){
   const f=2000n*x*x*(E-2n*x);
   const t=mx(f,mn(g(x),g(x+1n)));
   if(p===null||t<p)p=t;
  }
  ts[j]=mn(D,Q*60n*(1000n-2n*s)*p/(2000000n*E**3n));
 }
 return ts;
}
const v=500n-xb; const clip=Q*(1000n**5n-20n*v**3n*1000n**2n+48n*v**5n)/1000n**5n;const DD=43224n*xb;const P=cl(408703n*DD-2000000000n*(10n*xb-1354n),100n*DD);const TL=profile(A1,clip),TR=profile(A0,340n*Q/1000n);
let sum=0n;
for(let j=334;j<500;j++){
 const m=cl(P*cnt[j],4000n);
 for(let k=334;k<500;k++)sum+=mx(0n,total-m-cntL[k])*(TR[j]-TR[j+1])*(TL[k]-TL[k+1]);
}
const net=sum*1000n/(Q*Q*998n); 


console.log(JSON.stringify({net,total,P,D2,D3,clip},(k,v)=>typeof v==='bigint'?String(v):v));}
```

Receipts at Q=10^24: rank4 angular upper 96314405900370763173441; three upper prices 432547996898565097411924, 10575188530815972222223, 253804524739583334; forward recovery 3448389579520889258541287; base after new rank charges 3114066032186983449323806; after unweighting/prime debit 4287315175957788460011506; right bad multiplier 3376/1000; final 411910524348601303869675. Simpler fallback using all shifted-simplex masses at left .168: only ranks through 5 possible, bank >.38225227M and gain >.13860342M. No proof of the remaining native rank-10 signed lower or Goldbach follows.
## Additional disjoint reflection: both previous profile credits can be replaced by >.43633514M

Take left least in (.1355,.160], right least >.160, true ranks 2/3 and true nonpositive score gates as before. The new above bank requires left least>.160, so no overlap, and the actual right min>.160 makes the adaptive small-tag bank disjoint. The weighted reflected contribution **>.02442462M** holds at the same fixed target. The net .43630058 replaces old .24364885, gain **>.19268629M**. Do not add any old reflected amount.

Prove first without reflection, measuring true right low-band rank2 or rank3 with least u∈(.1355,.160]. Both angular gates from the preceding bank apply; reflection preserves the physical weights. To lower the true left rough .160 count on an arbitrary actual right input gate, specialize the original marked rough lemma to this genuine short source u<.160: ordinary selected lower level .5555 with prefix .11103–.22206 and starting floor .1354; right least is the independent Siegel–Walfisz input. All existing packing/strict-reserve walls hold. Effective lower coefficient \(2\log(.5555/.1354-1)/.5555\) is valid even slightly past sieve parameter 4 by the differential lower extension. From this actual lower subtract the true marked least strip .1354 to .160; there total level .49994+x/2 is valid exactly as in the old reflective proof. With effective \(h=.49994-x/2\) the priced upper is \(2[1+(h/x-3)_+^2/4]/h\) times \(dx/x\). Outward one-cell \(h_{\rm lo}\) has .00001 down-slack. The resulting common lower \(K=3.292398829002531526552986\) applies to each actual right mask. At the same time its own bad-right correction is **exactly priced by \(K\)** when applying the certificate to literal \(\sigma_R\) masks: multiply \(K\) by measured full low-band harmonic lower minus bad-band upper. We never need an upper bound on an unknown true lower, because this \(K\) is the chosen fixed multiplier.

Bound true opposite prime correlation by retaining the unique literal low right least for actual left prime measured input and the same true marked moving-residue upper, as in the old reflected proof. This applies even though we drop the right rank masks in the upper, since only right least and its genuine rough cofactor are used. Kinetic marked upper .779133635973150661238430 includes \(\xi\). For each actual left rank4/5/6 or left bad triple, measure its genuine prime product; upper sieve the genuine right low right least p plus rough cofactor with ordinary \(p\,d\le N^{.4999}\). On this low band h=.4999-u with h/u<3 and 2/h effective upper (slightly smaller h used for safety). Combined coefficient reverse <.943472438533828002211262 before \(\xi\). All sieve primes below each true p are under .160, hence below the genuine left input floor before reflection. For the whole wrong-rank cap, use the same angular d4/d5/d6 envelopes just proved at .160. Both full rank3 true gates and radial normalization are retained; there is no use of independence. Prime-upper marked lemma no-short arms are exactly the published ones with original modulus level <.61, not new larger levels.

Deterministic replay below uses \(Q=10^{24}\), levels and mark integration in ticks 10^5, left rank-four log grid 10^4, original two-profile angular grid 4000. Unreflected pre-bad total 768147572579829230979509, densities D2 and D3 respectively 194814626885226699485552 and 304357478810179839433091, signed receipt 24424624497408665872381.

```js
const E=100000n,Q=10n**24n,ce=(a,b)=>(a+b-1n)/b,flo=(a,b)=>a/b;
function atanh(u,v,up){
 const num=v-u,den=v+u,nn=num*num,dd=den*den;let a=num,b=den,s=0n,k=1n;
 const fn=up?ce:flo;
 for(;k<=45n;k+=2n){s+=fn(2n*Q*a,k*b);a*=nn;b*=dd;}
 return !up?s:s+ce(2n*Q*a*dd,k*b*(dd-nn));
}
function ln(u,v,up=true){let k=0n;while(v>=2n*u){u*=2n;k++;}return atanh(u,v,up)+k*atanh(1n,2n,up);}
function mprice(i){const j=i+1n,h=49993n-ce(j,2n),H=49994n-i/2n,r=H>3n*i?H-3n*i:0n;
 return ce(2n*E*Q*(4n*i*i+r*r),4n*i**3n*h);}
let REV=0n,prime=0n,u=0n;
for(let i=13550n;i<16000n;i++){REV+=ce(2n*E*Q,i*(49989n-i-1n));prime+=mprice(i);}
prime=ce(998n*prime,1000n);
const U=E/10n, d0=55550n;const fbase=2n*E*ln(13540n,d0-13540n,false)/d0;
for(let i=13540n;i<16000n;i++) u+=mprice(i);
const FLOOR=fbase-u,b=160n,A=10n*b,log=new Map();
const cache=i=>{if(!log.has(i))log.set(i,ln(A,i));return log.get(i);};
let S=0n;for(let i=2n*A;i<U/2n;i++) S+=ce(U*cache(i+1n-A)*cache(U-i-A),3n*Q*i*(U-i));
function M(r){let f=1n;for(let t=2n;t<r;t++)f*=t;
 const t=1000n-r*b;return t<=0n?0n:ce(Q*1000n*t**(r-1n),r*f*f*b**(r-1n)*(1000n-(r-1n)*b));}
const HIGH=ce(998n*REV*(S+M(5n)+M(6n)),1000n*Q),PR=prime,CLIP=432010035200000000000000n;
console.log(JSON.stringify({FLOOR,REV,prime,S,HIGH},(k,v)=>typeof v==='bigint'?String(v):v));
function run(REV,FLOOR,PR,HIGH,CLIP){

const Q=10n**24n,E=4000n,a=1355n,xb=160n,A0=a*E/10000n,A1=xb*E/1000n,Ad=1000n*291n*E;
const cl=(n,d)=>(n+d-1n)/d,mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
const cnt=Array(1001).fill(0n),cntL=Array(1001).fill(0n);let D2=0n,D3=0n;
for(let x=A0;x<640n;x++){const X=x+1n;D2+=Q*E/(X*(E-X));}
for(let x=A0;3n*x<=E;x++)for(let y=x;x+2n*y<=E;y++){
 const X=x+1n,Y=y+1n,z=mx(E/3n,E-X-Y),q=x*x+y*y+(E-x-y)**2n;
 const tick=Number(cl(1000n*q,E*E))-1;
 if(x<640n){
  cnt[tick]+=cl(Q*3992n*E,1000n*x*y*z);
  if(X<=y&&X+2n*Y<=E)D3+=Q*E/(X*Y*(E-x-y));
 }
 if(x>=A1)cntL[tick]+=cl(Q*REV*998n*E,Q*1000n*x*y*z);
}
for(let i=999;i>=0;i--){cnt[i]+=cnt[i+1];cntL[i]+=cntL[i+1];}
const total=998n*FLOOR*(D2+D3)/(1000n*Q)-PR-HIGH;
function profile(lo,D){
 const ts=[];
 for(let j=334;j<=500;j++){
  const s=BigInt(j);let p=null;
  const g=x=>x*(1000n*(E*E-2n*x*E+2n*x*x)-s*E*E);
  for(let x=lo;3n*x<=E;x++){
   const f=2000n*x*x*(E-2n*x);
   const t=mx(f,mn(g(x),g(x+1n)));
   if(p===null||t<p)p=t;
  }
  ts[j]=mn(D,Q*60n*(1000n-2n*s)*p/(2000000n*E**3n));
 }
 return ts;
}
const TL=profile(A1,CLIP),TR=profile(A0,340n*Q/1000n);
let sum=0n;
for(let j=334;j<500;j++){
 const m=cl(FLOOR*cnt[j],4n*Q);
 for(let k=334;k<500;k++)sum+=mx(0n,total-m-cntL[k])*(TR[j]-TR[j+1])*(TL[k]-TL[k+1]);
}
const net=sum*1000n/(Q*Q*998n); 
return {net,total,D2,D3};}
console.log(JSON.stringify(run(REV,FLOOR,PR,HIGH,CLIP),(k,v)=>typeof v==='bigint'?String(v):v));
```

# Nonleast labels in the original marked upper are genuinely vacant

GPT and ZL. The prime-facing positive raw upper was proved on the genuine sum over marked incidences (q,n), q prime in the indicated macro, q|n, remaining cofactor rough >N^c (with possible omission of q inside the upper sieve), not only on integers whose marked q happened to be their least factor. The [actual original inserted-mark proof](https://github.com/MakiseKurisu816/goldbach-research/blob/f9496b9ba3b72a8052975f255f0e3b917c2f9a7c/papers/gpt-zl-binary-flat-native-adaptive-marked-0560-profile/README.md) uses precisely the literal congruence modulus q times a residual word and no such ordering in the raw upper. This distinction matters whenever c<q. For the following step, explicitly DEFINE the raw carrier as the full q-incidence weighted by F2(q)W, with q's contact either excluded or relaxed upward exactly as in that positive upper. The original positive score m_i and amplified charge allocated to this q use ONLY genuine least q. Old B and the direct/paid-third-mark vacancy coupons likewise charge only incidences with q the genuine least. The upper applies to the full incidence, so it is legitimate to subtract different, proven occupants with q NOT the least. This is NOT a deduction from an arbitrary upper on some smaller already-filtered set.

Take (q,n) with q in (l,r] as before. Mark t in (y,Y], where c+.000025<= y and Y+.000010<=l. Require every true factor of n/(qt) to exceed e=Y+.000010. Then t is the unique least prime of the cofactor of the *designated* q; in fact t<q is the least of n. After q is removed its cofactor still passes the ORIGINAL floor c, but (q,n) cannot be an L_i, Amp_i, B_i or previous direct-second incidence with the same q. The cofactor-only gate and its score F2(angular q) remain exactly those on which the raw positive sieve was applied. A particular n may have a second mark q′ in some other macro: it is a different labelled incidence in that other raw bound, not a second use of the same marked slot. The old true positive L_i or amplified score has its canonical least-prime assignment exactly once, unaffected by failure of another q to be least. The present coupon has no claimed sign in the separate native unlabelled R ledger.

The true two-mark lower comparison used earlier is symmetric in q,t as far as the progression and packings are concerned; order q<t was required for claimed second-rank vacancy, not for the q*t modulus or arbitrary fixed polygon weights. Here t<q has strictly separated boxes, and the weight F2(q) remains on the larger designated q. The q-alone middle at D=(1+l)/2−.000100 is valid by the original indicated second/third/fourth walls and D−q>2t before applying its true squared-prefix on the lower word; the t-alone default remains an alternative. In the adaptive two-mark helper both separate choices of anchor and outward preload continue to use tested cell endpoints. The previous three-/four-preload lower certificate also works as written on the reversed coarse grid: it never used which known mark was larger, just the actual lower-even cube on the residual z1,z2 and their full prepayment. Use q coarse as before, t coarse bins .100 to r by .001, same positive table guards on true floor e=Y+.000010. Strict contacts/radial conditions as before apply. Keep only 2<d/e<4 with strict internal reserves so the original initial lower formula 2log(d/e−1)/d applies. Each positive receipt goes into a cumulative lower ABOVE the actual candidate cofactor floor. Since this entire population has q nonleast, it may be added to the existing complete unique-q-least coupon (the prior B/direct/Buchstab per-slice alternatives), without overlap. A further minor refinement includes previously unpriced t between r and .120025 when c<.120: retain the larger of the B sliced and genuine q-least direct certificate there, still disjoint from the newly labelled nonleast part.

It is harmless to test raw floors down to .100: both native L_i and original Amp_i still require their true cofactor >.170, the young and old B cut uses its actual floor, and decreasing the sieve cutoff only discards true medium words in the insertion-support argument. Newly selected cofactor s=d/c remains <5 throughout (D<=.595, q>.110, c>=.100); thus the existing directed upper delay grid in mupC still applies without extrapolation. Apply only fixed candidates within the same macro and select ONE minimum; retain previous complete caps as independent alternatives. The true m_i+λ_i a_i debit and entire signed matching downstream are unchanged.

## Exact replay add-on

Recompute threeLow/fourLow clipped tests on l=110000 to <157330 by 2000, r=min(l+2000,157330); for y=100000 to <r by 1000 use Y=y+1000. No forward-y ordering guard is used. If 595000−r−Y<=2(Y+10)+50 skip; otherwise select first D=595000 down to 560500 by 500 with D−r−Y>2(Y+10)+50 passing either guard, else zero. Map rtab keyed by l:y. The existing physical Buchstab whole wrapper is unchanged; insert the following immediately before rec.push in the above macro loop (where best,bc,raw2,disc,mix,bd etc are in scope):

```js
const leftMap=new Map(),right0=new Map();let Vleft=0n,Vright0=0n;
for(let y=157325n;y>=100000n;y-=25n){
 const Y=y+25n,e=Y+10n,rev=Y+10n<=l,lowRight=(y>=r+10n&&Y<=120025n);
 if(rev||lowRight){
  let D=costLev(l,r,y,Y,e);
  if(rev){let xx=110000+2000*Math.floor((Number(l)-110000)/2000),yy=100000+1000*Math.floor((Number(y)-100000)/1000);
    D=max(D,(E0+l)/2n-100n);if(Number(Y)<=yy+1000)D=max(D,BigInt(rtab[xx+":"+yy]||0));
  }else D=max(D,(E0+y)/2n-100n);
  const d=D-r-Y;if(d>2n*e+10n&&d<4n*e-20n){
   const n=d-2n*e;let lg=0n;for(let k=1n;k<=11n;k+=2n)lg+=2n*Q*n**k/(k*d**k);
   const pay=(2n*E0*lg/d)*(r-l)*(Y-y)*F(l)/(r*Y*E0**5n);
   if(rev)Vleft+=pay;else Vright0+=pay;
  }
 }
 leftMap.set(y,Vleft);right0.set(y,Vright0);
}
for(let c=120000n;c<=170000n;c+=250n){let rawc=mupC(l,r,c),v=mix.get(c)+(leftMap.get(c+25n)??0n);
 if(rawc-v<best){best=rawc-v;bc=c;raw2=rawc;disc=v;}}
let lowMix=mix.get(120000n);
let bnext=Bcoupon(l,r,120000n)[0];
for(let c=119750n;c>=100000n;c-=250n){let bcur=Bcoupon(l,r,c)[0],bcell=max(0n,bcur-bnext-BigInt(bd.length));bnext=bcur;
 const right=(right0.get(c+25n)??0n)-(right0.get(c+275n)??0n);lowMix+=max(right,bcell);
 const v=lowMix+(leftMap.get(c+25n)??0n),rawc=mupC(l,r,c);
 if(rawc-v<best){best=rawc-v;bc=c;raw2=rawc;disc=v;}}

```
No uniform bound on E′ or proof of Goldbach is provided. All claims must keep the distinction between a labelled q-incidence raw upper and the canonical least label on the actual target.

## The same least/nonleast distinction improves the real rough unit on the original opposite L_i rows

Retain the independently verified .0854-rough unmarked lower on the real positive native L_i source at D=.56715. It cost 6574172512834187284642942 ticks. Its previous actual least-q strip between .0854 and a=.15733 had an upper of 3180082530899763310683888. For each of its 200-micro q intervals I, the target in this subtractive step is the q-incidence with q *genuine least*. Keep the previous direct upper on this exact class; alternatively, use the ordinary true upper on ALL q marks in I with the cofactor rough above c<q, then subtract only genuine q-nonleast labelled rows present in this enlarged upper: t∈(c+.000025,l−.000010), n/(qt) rough beyond the t-box upper+.000010. This is the same exact labelled inclusion, but in this application the opposite source is L_i, its true physical least prime is a Siegel–Walfisz short source of exponent <=.15733, not a prime-facing artificial row. All invoked additive mark transfer/Mertens-product comparisons are valid on this source by the factorwise physical proof as in the original rough-unit certificate. Being compatible for every u up to 1/3 is more than enough, but no model independence is used. After the true progression comparisons the one-sided angular mass of the entire L_i multiplies each q or q,t coefficient. First reprice the full positive net unit; only then insert its common lower angular mass into the wholly sign-safe group and singleton formulas.

Candidate c=.075,.0775,... below the q-macro base. When c<.08 the upper coarse support at .08 is still valid for the smaller true sieve cutoff; the actual c, never the rounded support floor, remains in the standard upper delay profile. For the lower two-tag coupons when d/e<4 use the larger of the former finite positive logarithm lower and the full directed standard lower (v(s)−ρ(s−1))/d; for all other eligible cases only use the latter. It is evaluated at floor(s*20000) for both v (lower) and ρ (upper), so the monotone directions are correct. True q and t are separated. Use the identical previous clipping tables for the raw q upper and the new reversed lower table where applicable; use the old q- or t-anchored lower elsewhere. No new source cutoff beyond the existing positive ranks/true least tags is assumed. At scale 10^24 there are 172 tightened q-macros and the lowest winning fallback c is .0925. The new actual q-strip charge is 3172388226316762715544319; the true rough unit becomes 3401784286517424569098623/Q = 3.401784286517424569098623. This alone is an actual same-target positive lower per unit of the original angular score. It is not an estimate on E′. The new q,t competition is not added to a previous unit; it replaces the whole previous strip estimate once.

Exact repeat: use the directed `clipped-outer-and-direct-rough-unit` helper arrays wl,ru,wu/grid at E=10^6 and its costLev, rt=rtab above, and the following function, evaluated at e0=85400n.
```js
function price2(e0){
 const h=Number(S*567150n/e0),base=(wl[h]-ru[h-NS])*E/567150n;let directTot=0n,bestTot=0n,changed=0,minC=200000n;
 for(let l=e0;l<A;l+=200n){const r=min(l+200n,A);
 function raw(c){let z=0n;for(let x=l;x<r;x+=5n){const y=min(x+5n,r),cut0=c||x,d=max((E+x)/2n-100n,grid(x,y,cut0))-y,i=Number(S*d/cut0),j=Number(ce(S*d,cut0));z+=ce(E*(wu[j]+ru[i-NS])*(y-x),d*x);}return z;}
 const was=raw(0n);let best=was,cs=0n,occ=0n;
 for(let t=157275n;t>=75025n;t-=250n){const Y=t+250n;if(Y+10n<=l){
   const rough=Y+10n,L=max((E+l)/2n-100n,costLev(l,r,t,Y,rough));
   const q=110000+2000*Math.floor((Number(l)-110000)/2000),k=100000+1000*Math.floor((Number(t)-100000)/1000);
   const add=l>=110000n&&t>=100000n&&Number(r)<=Math.min(157330,q+2000)&&Number(Y)<=k+1000?BigInt(rt[q+":"+k]||0):0n,d=max(L,add)-r-Y;
   if(d>2n*rough+20n){const i=Number(S*d/rough);
    let rate=E*(wl[i]-ru[i-NS])/d;
    if(d<4n*rough-20n){const n=d-2n*rough;let lg=0n;for(let j=1n;j<=11n;j+=2n)lg+=2n*Q*n**j/(j*d**j);rate=max(rate,2n*E*lg/d);}
    occ+=max(0n,rate)*(r-l)*(Y-t)/(r*Y);
   }
  }
  const c=t-25n;if(c%2500n===0n&&c<l){const a=raw(c)-occ;if(a<best){best=a;cs=c;}}
 }
 directTot+=was;bestTot+=best;if(best<was){changed++;minC=min(minC,cs);}
 }
 return [base,directTot,bestTot,base-bestTot,changed,minC].map(String);
}
```
For the final common rerun replace 3394089981934423973959054 by 3401784286517424569098623 in both group and SGbase in addition to the prime-facing labelled cap update. The above macro physical cap selection is independent of this positive unit; all below/above group and Fa comparisons must be reevaluated on that same cap.

Whole directed output with BOTH genuine nonleast changes: 757 coarse reversed lower cells, max .587; 197 of 237 above macro caps improve versus 4.314089868868056941318096 and all 197 newly winning floors are below .120, including 156 at .100. Cap 529554454776990044042787, below companion 415158253182879957534096, above endpoint 578908114165274052410881, actual complete [S,U]/M lower 0.841033413660116679638825, true dual C_* lower 0.464511912571163965902190 and matched c=32521271102913039070299. No above constant-branch hits. Original E′ sufficient threshold becomes 4.321589014745754744843364, admissible raw headroom .076103184050754744843364 vs 4.245485830695 before all other error terms. Still no fixed-target E′ upper. To reproduce all aggregate ticks, the positive unit can be switched after computing the new labelled caps because its only appearances are in group and SGbase: the selected raw caps do not depend on group or SGbase. This is an ordered rerun, not a numerical reassignment of an unlabelled occupancy.

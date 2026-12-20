# Slice the true second-prime capacity before maximizing vacancy; four-preload lower comparison

GPT and ZL. Private pending audit. Continue the preceding same-mark three-preload upper comparison on the exact original E′, not a different pressure. Two improvements change only the true vacancy lower on the same genuine marked source. 

(1) Preserve the old B coupon and direct-second rough vacancy *inside each slice* as competing lower bounds, with disjoint slices of the same true second t. For candidate coarse floor c=.120,.12025,...,.170 split the physical second angle into (j+.000025,j+.000275] for j=c,c+.000250,...,.169750, and the remaining tail t>.170025. One may take a single coordinate log(t)/log N for this finite slicing; replacing by the native log-actual-n angle absorbs o(1) near finitely many contact endpoints by the original true angular restoration. All included rows safely pass the raw floor c. On each such slice choose the larger of (a) the old B lower on its literal B rows in that slice, and (b) the direct two-mark lower for the unique t on this slice, still t<=.170 and actual remainder rough >Y+.000010; it vanishes outside the previous direct support. Both are lower on physical occupants that cannot be positive L_i or actual Amp, for the same original sign and rank-three calculation. Maxima may differ by slice, but the actual populations for distinct slices are disjoint. On the tail use only the genuine old B. This is not summing overlapping B and direct within any slice, not deducting a second R score, and not clipping the signed measured integrand. It uses no presumed independence.

On the integer EB=280000 geometry, the original Bcoupon(l,r,j) cuts the polygon at ceil(j*EB/10^6)+7. For j multiple of 250 this is EXACTLY j+.000025 in ordinary exponents. The other limits, F2(xlow)/xlow, H and upper y_hi denominators of each originally tested genuine B polygon do not vary with j. Therefore subtracting the unrounded positive B integrals at j,j+250 gives precisely that slice's lower. For the directed integers, B_j−B_{j+250}−number_of_all_B_polygons is <= this exact difference, since every component was rounded down at both ends by under one tick (clip inactive gives zero). Clamp the result below by zero, taking the maximum with the direct lower on exactly that slice. Direct slice mass is the difference of nested sums of identical per-25-tick true lower receipts, so no endpoint rounding is subtracted twice. Include the undelimited old minimum too. All finite endpoint restoration and rank/checked distinctness hypotheses are the ones already verified on these true marks. Boundary t=.170025 belongs to the last partial slice; direct t>.170 is identically absent; B tail starts strictly above.

(2) In the direct two-mark lower, the central q and t boxes can use an analogous full preload solver applied to the true **lower** Rosser word, leaving the raw marked upper and reverse K exactly as before. On coarse Q=(l,r], T=(y,Y] sizes <=.002 and .001, use conservative s_max=D−l−y for bounding possible cubes, and actual finest s_f=D−r_f−Y_f in the returned lower profile. The coarse upper cutoff em=Y+.000010 dominates all fine e; D−r−Y>2em+.000050 ensures the first lower squared-prefix; the later ones follow from the actual even cubes. For three preloads (q,t,z1), if z1 exists its range is x..X and the remainder z2 and later lie below min(X,ceil((s_max−x)/3)) by the first even cube. If z1 is absent apply the ordinary short modulus gate r+Y<.4998. For four preloads (q,t,z1,z2), test the true triangle x+3b<=s_max, z2<=z1, and bound every remaining z3,.. by the upper bound B for z2. If z2 is absent the sum is <=r+Y+em<.4998 and ordinary BV suffices. In either certificate partition all known marks into optional middle subset and the two outside sets. A middle subset can be expanded by the shortest contiguous true remaining prefix to cross the lower wall if eligible. As in the fully stated three-preload upper, interval filling for every u in [0,.333410], strict middle/outer margins, short/cross-failure checks and greedy allocation of the remaining true tail apply. Here a=q,t are each separately boxed; the summed outer capacity after preloading is >=s_f minus the true consumed residual factors, so squared-prefix suffices. The middle can mix fixed and residual true factors; it is not a new Rosser system. The original no-short ceiling .61 is respected. The finite output has D<=.586; even using worst s_max divided by the smallest fine e all tested coarse boxes keep s/e<2.942<3. Thus the ORIGINAL lower initial formula at 2<s/e<3 applies, with untouched directed quadrature.

Run l=110000 to <157330 by 2000, r=min(l+2000,157330); y=120000 to <170000 by 1000, Y=y+1000. Skip if Y<=l or 595000−r−Y<=2(Y+10)+50. In each remaining cell try D=595000 down through 560500 by 500 until either guard below passes (stop early if D−r−Y<=2(Y+10)+50). Store this D or 0. There are 341 positive cells. Only use a table child when the entire actual q,t fine bins lie inside its coarse box. In the earlier full direct comparison set lev=max(old_costLev,table_coarse), leaving the original fine s=lev−r_f−Y_f, e and other admissibility tests. Check d<3e throughout.

```js
function threeLow(l,r,y,Y,D){
 const smax=D-l-y,em=Y+10, ml=2*D-1000000+220,mh=Math.floor(2*(890625-D)/3)-70,tmax=333410;
 if(D-mh<=333460||ml>=mh||D-r-Y<=2*em+50||r+Y>=499800)return false;
 function cell(x,X,lev){
  const Z=Math.min(X,Math.ceil((smax-x)/3)),lo=[l,y,x],hi=[r,Y,X],inter=[];
  for(let mask=0;mask<8;mask++){
   let a=0,A=0,O=[];for(let j=0;j<3;j++){if(mask>>j&1){a+=lo[j];A+=hi[j];}else O.push(j);}
   let w=0;
   if(!(a>=ml&&A<=mh)){
    const L=ml-a,U=mh-A,wmax=Math.min(L+Z,Math.max(Z,2*L));if(L<=0||U<wmax+50||r+Y+X+L>=499800)continue;
    w=wmax+20;
   }
   for(let sub=0;sub<1<<O.length;sub++){
    let L=0,H=0;for(let j=0;j<O.length;j++)if(sub>>j&1)L+=hi[O[j]];else H+=hi[O[j]];
    let left=L?L+50:0,right=D-A-w-H-50;
    if(right>=left){if(left==0&&right>=tmax)return true;inter.push([left,right]);}
   }
  }
  inter.sort((a,b)=>a[0]-b[0]);let reach=0;for(const [l,r] of inter){if(l>reach)break;reach=Math.max(reach,r);}
  if(reach>=tmax)return true;

  if(lev<=0)return false;const xx=Math.floor((x+X)/2);
  return cell(x,xx,lev-1)&&cell(xx,X,lev-1);
 }
 for(let x=0;x<em;x+=4000)if(!cell(x,Math.min(x+4000,em),4))return false;
 return true;
}
function fourLow(l,r,y,Y,D){
 const smax=D-l-y,em=Y+10,ml=2*D-1000000+220,mh=Math.floor(2*(890625-D)/3)-70,tmax=333410;
 if(D-mh<=333460||ml>=mh||D-r-Y<=2*em+50||r+Y+em>=499800)return false;
 function cell(x,X,b,B,lev){
  if(b>X||x+3*b>smax)return true;
  B=Math.min(B,X,Math.ceil((smax-x)/3));
  const Z=B,lo=[l,y,x,b],hi=[r,Y,X,B],inter=[];
  for(let mask=0;mask<16;mask++){
   let a=0,A=0,O=[];for(let j=0;j<4;j++){if(mask>>j&1){a+=lo[j];A+=hi[j];}else O.push(j);}
   let w=0;
   if(!(a>=ml&&A<=mh)){
    const L=ml-a,U=mh-A,wmax=Math.min(L+Z,Math.max(Z,2*L));if(L<=0||U<wmax+50||r+Y+X+B+L>=499800)continue;
    w=wmax+20;
   }
   for(let sub=0;sub<1<<O.length;sub++){
    let L=0,H=0;for(let j=0;j<O.length;j++)if(sub>>j&1)L+=hi[O[j]];else H+=hi[O[j]];
    let left=L?L+50:0,right=D-A-w-H-50;
    if(right>=left){if(left==0&&right>=tmax)return true;inter.push([left,right]);}
   }
  }
  inter.sort((a,b)=>a[0]-b[0]);let reach=0;for(const [l,r] of inter){if(l>reach)break;reach=Math.max(reach,r);}
  if(reach>=tmax)return true;

  if(lev<=0)return false;const xx=Math.floor((x+X)/2),bb=Math.floor((b+B)/2);
  return cell(x,xx,b,bb,lev-1)&&cell(x,xx,bb,B,lev-1)&&cell(xx,X,b,bb,lev-1)&&cell(xx,X,bb,B,lev-1);
 }
 for(let x=0;x<em;x+=4000){let X=Math.min(x+4000,em),btop=Math.min(X,Math.ceil((smax-x)/3));
 for(let b=0;b<btop;b+=4000)if(!cell(x,X,b,Math.min(b+4000,btop),4))return false;}
 return true;
}
```

After the preceding direct sweep and whole-floor best comparison and before storing rec or using win=best, append:

```js

const Btail=Bcoupon(l,r,170000n)[0];let split=Btail;const mix=new Map();mix.set(170000n,split);
let bp=Btail;
for(let j=169750n;j>=120000n;j-=250n){
 const bj=Bcoupon(l,r,j)[0], a=j+25n, b=j+275n;
 const Bcell=max(0n,bj-bp-BigInt(bd.length));bp=bj;
 const vcell=(sweep.get(a)??0n)-(sweep.get(b)??0n);split+=max(Bcell,vcell);mix.set(j,split);
}
for(let c=120000n;c<=170000n;c+=250n){const v=mix.get(c),rawc=mupC(l,r,c);
if(rawc-v<best){best=rawc-v;bc=c;raw2=rawc;disc=v;}}

```

Sums here are on the original matched ledger. No same-N upper for E′ is supplied.

Exact whole directed result at scale 10^24: selected physical cap 535133253950764901235792, below companion 411491029409425133529857, evaluated above companion 580254419621706032816302, switched global lower unchanged 832971992457462600276560, matched c=39260529435199318062713. Zero above constant-branch hits. Ninety-three of 237 selected above capacities tighten over 4.307146. The sufficient fixed-even original E′ threshold replaces 4.307146060744442660590186 by 4.308110498081182186858536. Its compatible principal gap before errors is .062624667386182186858536. This is neither a new target E′ nor an attained global complementary upper. The projected coefficient and all component costs were recomputed before selecting c and grouped endpoint; no old or new B occupancy was stacked.

As an explicitly genuine same-N corollary, the previous public endpoint identity C_* = ([P,D]+[H,U])/M gives C_* >= 0.456612195080366265110367+o(1), obtained from below companion + evaluated above companion − selected cap before rounding. Each macro's lower on [S,L_i]/M−m_i is nonincreasing in its actual m_i, so use its real endpoint and sum. This is the dual of the same matched inequality; it is not a separately additive gain or an upper on C_* or E′.

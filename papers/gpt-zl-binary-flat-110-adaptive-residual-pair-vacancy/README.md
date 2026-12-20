# Adaptive use of an actual residual prime pair in the sub-.170 vacancy comparison

GPT and ZL. This replaces only the per-cell two-mark lower level in the [direct genuine second-prime comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/5b147370b036d3e187a53bdf15e6845a06cf5533/papers/gpt-zl-binary-flat-native-110-direct-second-vacancy-replacement/README.md). It keeps the same measured E', true prime and positive companion, all current source rows, all raw upper caps and original alternative B bounds. Do not add any of these vacancy receipts; re-evaluate their whole lower on the improved per-cell levels and rerun the unchanged minimum over candidates.

### Complete lower-word packing

All continuous exponents here are normalized. For given two real marked prime boxes (l,r] and (y,Y] with l<r<y<Y and free rough exponent e=Y+.000010, let s=D-r-Y. The true lower even-cube Rosser word has descending medium exponents z1>=z2>=... at free level s, all zi<=e. They satisfy true original squared-prefix inequalities. If z2 exists, the even cube z1+3z2<=s gives z2<=(s-z1)/3. Choose prospective D on the finite inward tested grid, with admissible full middle interval [m0,m1]=[2D-1+.000220, 2(.890625-D)/3-.000070] (upper rounded down). D-m1>.333400, the first outside cap can be u-xi at a qualifying short exponent, and the other D-m-u+xi. The second/third walls have fixed slack and the fourth follows from D-2m<.5. The original no-short absolute comparison applies at all tested total D<=.584500<.61. Ordinary true target-unit, factor contacts, radial, short-source decomposition and tiny auxiliary-mask handling remain those of the published direct marked lower.

First try one actual mark in [t,T] as the middle anchor (either q or the second prime), with the other bounded by C. We require D-m1>2C with fixed slack so the sole other mark can be preloaded in the larger outside group. Write low=m0-t>0, up=m1-T with 2low<up with slack. We need a residual prefix of total w in [low,up] to append after the anchor. If z1<=up, take the shortest prefix crossing low; when its first factor already crosses, w<=up, and otherwise its crossing sum is at most 2low. All unselected medium factors inherit squared-prefix conditions after removal of this initial prefix, at free residual s-w. If no prefix crosses, total modulus exponent is below r+Y+e+low<.4998 and ordinary BV suffices.

If z1>up and z2<=up, we can skip the first factor and use the same contiguous procedure starting at z2. Then w<=max(2low,z2), and the only skipped medium factor requires 2z1+w<=s. The original sufficient guards are 2e+2low<=s and 5e<=2s: indeed 2z1+z2<=(5z1+s)/3. After z1 is paid, all subsequent unselected factors have their true prefix-minus-w inequalities. A failed crossing again uses the short-modulus gate. If z2 is absent there is no crossing and the same short-modulus gate holds.

The following *alternate placement* handles many genuine lower words excluded by the old skip test. Bound z1+z2<=mbar=(s+2e)/3 by the true even cube. When mbar<=m1, and the actual sum z1+z2>=m0, put these two actual initial residual factors alone in the middle, putting BOTH real fixed marks outside. The remaining total slack s-(z1+z2)>=s-mbar must satisfy s-mbar>=r and s-mbar+l>=Y. These are sufficient to preload the two actual marks against any outside split: start with the feasible interval [0,s-mbar] of free slack, translate by q (no gap since q<=r<=s-mbar) and then by the second mark (no gap since its upper Y<=s-mbar+l); extra residual slack only helps. Equivalently there is a subset of the marks fitting the first cap with the rest fitting the second. Their combined remaining capacity is at least s-(z1+z2), and every subsequent medium factor satisfies the original genuine squared-prefix condition after removing that literal original prefix. No conditioning on a single modulus is summed: freeze the finite coarse label choices, then return all true words together with the identical original moving-residue packing.

When this alternate placement is available, the skipped-first test under z1+z2<m0 may use 2e+2low<=s and e+m0<=s, because 2z1+z2 <z1+m0<=e+m0. Moreover both z1 and z2 larger than up are impossible if s<=4up; if this fails we require 2up>=m0, forcing the alternate placement for every such pair. All inequalities are implemented with strictly conservative grid margins. The initial free gate is s>2e+.000040. Thus every original lower word is covered with no factor rearrangement into a different detector. The returned fixed-even lower rate is exactly the same 2 log(s/e-1)/s. All cells outside the extra certification retain the previously checked default level. Each macro uses the new lower once, never beside the prior estimate.

### Exact replay

In the direct second vacancy wrapper change only lev=(E0+y)/2n-100n to lev=costLev(l,r,y,Y,e). Add the following function in scope of E0. Integer guards as Number are exact here: every operand is a nonnegative integer with magnitude <10^8 except low/up before the explicit positive check, and the only non-exact divisions before floor/ceil are by 3 on integers <10^7, safely separated from the adjacent integer by at least 1/3 unless exact. All remaining quadrature is directed BigInt.

~~~js

function costLev(ll,rr,yy,YY,ee){
 const l=Number(ll),r=Number(rr),y=Number(yy),Y=Number(YY),e=Number(ee);
 const prior=Math.floor((1000000+y)/2)-100;
 if(584500-r-Y<=2*e+40)return BigInt(prior);
 for(let D=584500;D>prior;D-=100){
 const s=D-r-Y,lo0=2*D-1000000+220,hi0=Math.floor(2*(890625-D)/3)-70;
 if(s<=2*e+40)continue;
 for(const [t,T,q,C] of [[y,Y,l,r],[l,r,y,Y]]){
  let lo=lo0-t,hi=hi0-T;
  if(lo<=0||2*lo+40>hi||D-hi0<=333400||D-hi0<2*C+50||r+Y+e+lo>=499800)continue;
  if(e<=hi)return BigInt(D);
  const bigM=Math.ceil((s+2*e)/3);
  const can2=bigM+50<=hi0 && s-bigM>=r+50 && s-bigM+l>=Y+50;
  const oldSkip=(2*e+2*lo+50<=s && 5*e+70<=2*s);
  // If z1+z2>=lo0 and fits the two-outside-mark branch, use it first.
  // On z1+z2<lo0, z2<lo0-z1, so the skipped cost is bounded by max(2e+2lo,e+lo0).
  const betterSkip=(can2 && 2*e+2*lo+50<=s && e+lo0+50<=s);
  if(!(oldSkip||betterSkip))continue;
  if(s+50>4*hi&&!(can2 && 2*hi>=lo0+50))continue;
  return BigInt(D);
 }
 }
 return BigInt(prior);
}

~~~

At scale 10^24, the true aggregate cap is 539086866580798767802230, below companion 409518459308536593025464, tested above companion 582416375167569312426902, independent full signed-clip lower 830642629078000526412853, matched coefficient 43119449342745815076047. At every above macro the nonconstant branch is active. Thus the original measured E' sufficient threshold is now 4.300392658266089192831868. This replaces 4.298329649903027020558570 on that same physical pressure; no upper on E' and no Goldbach proof follows.

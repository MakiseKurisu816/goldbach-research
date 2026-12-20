# Simultaneous three-preload upper Rosser packing on the genuine marked comparison

GPT and ZL. Private draft, not a new E′ bound. This proposal strengthens the positive actual one-mark upper comparison used in the common cap and reverse K, without changing any signed target or vacancy. It leaves the previously verified lower two-mark vacancy unchanged. Only count the newly computed complete coupling, never its predecessor on top.

## Cell certificate

All angles here are integer ticks of 10^-6 for checking endpoints, and real angles otherwise. For a coarse q box [v,y] of width <=.002, test a total D<=.595. The actual mark is in (v_f,y_f] inside it. In the positive or reverse switched one-mark upper, use the real free upper level s_f=D−y_f, with true descending residual medium prime factors z1,z2,...≤the physical floor c. For checking ALL finer words simultaneously, bound their cube supports by s_max=D−v, NOT by D−y. Within this certificate e is the grid floor rounded UP from physical c, used only to test available factorizations. The analytic upper profile always uses the actual c and s_f. If either of the first two medium factors is absent the full modulus has exponent <=y+min(e,ceil(s_max/3))<.4998 and ordinary BV suffices. Otherwise the upper cube conditions give z1<=s_max/3 and, when a third factor exists, z3<=(s_max−z1−z2)/3. Bound (z1,z2) by a tested subcell [x,X]×[b,B] and the tail by Z=min(B,ceil((s_max−x−b)/3)). If there is no third factor use empty tail.

Let m0=2D−1+.000220 and m1=floor_6(2(.890625−D)/3)−.000070; require D−m1>.333460. These strict walls and all levels below .61 are the same as in the verified upper source check; D−2m0<.5. For any subset of the three literal factors (q,z1,z2) let its middle exponent range lie in [a,A]. If a>=m0 and A<=m1 it is eligible directly, with extra cost w=0. Otherwise L=m0−a must be >0. Extend the chosen subset by the shortest genuine contiguous prefix of z3,z4,... whose sum crosses L. When no such prefix exists the entire modulus lies below y+X+B+L<.4998 (this guard is REQUIRED whenever prefix extension is used), so ordinary BV pays it. A crossing has total <= min(L+Z,max(Z,2L)): either its very first factor crosses, or all factors are <=L by size order. Only allow this when A plus that maximum is <=m1−.000050; set w=maximum+.000020. Thus the actual middle lies in the permitted interval, with testable slack.

All the remaining members of (q,z1,z2) are **preloaded** fully into the left/right outer groups, with maximum group loads O1,O3. After choosing a short exponent u in the inherited HB region 0<=u<=1/3+o(1), a given choice is feasible on [O1+.000050 (or 0 when O1=0), D−A−w−O3−.000050]. Check the UNION of those U-intervals for all subset/partition choices covers [0,.333410]. Then for each fixed u and each genuine row, choose a valid factorization. If the prefix used for this choice fails to cross, short ordinary BV applies as above. After preloading the ENTIRE initial residual prefix z1,z2 and any contiguous additional prefix regardless of their destinations, the sum of the real remaining two capacities is D−q−sum(already allocated real residual factors) >= s_f−sum(already allocated real residual factors). At every remaining descending residual factor z the genuine upper-word squared-prefix condition implies at least one of the two capacities can accept it: if neither accepted it, their sum would be <2z, contradiction. The upper-word squared-prefix holds at odd j directly and at even j by the preceding odd cube and monotonicity. This argument uses the original finer free level s_f, even though cell-size upper bounds were checked with the larger s_max. The choice is structural and applies before invoking the inherited triply factorized distribution theorem; the two outer capacities are the actual u and D−m−u. Existing fine-box/tiny-prime splitting, contact treatment, native short/no-short HB decomposition, SW control and genuine fixed-even target are unchanged. Finite placement choices on fine coefficient boxes can be made consistently with slack; where the short-level walls are approached choose an interval with the displayed reserve. No new analytic distribution theorem is claimed.

## Exact positive box checker and table 

For each e=120000,...,170000 by 5000, v=10000,...,156000 by 2000, use y=min(v+2000,157330). Test D=595000 down to 560500 by 500 and retain the highest tested D accepted by the function, or 0. The answer is an upper bound on what we may CLAIM (no optimality of D claimed). All Number operations in this checker use exact small integers besides explicit ceil/floor of division by 2 or 3. In particular, input s_max uses the coarse LOW v. Use worst case e=5000*ceil(c/5000) and only cells containing the entire fine (v_f,y_f]; otherwise do not change the old level.

```js

function tryGuarded(v,y,c,D){
 const s=D-v,ml=2*D-1000000+220,mh=Math.floor(2*(890625-D)/3)-70,em=Math.min(c,Math.ceil(s/3)), tmax=333410;
 if(D-mh<=333460||ml>=mh||y+em>=499800)return false;
 function cell(x,X,b,B,lev){
  if(b>X)return true;
  const Z=Math.min(B,Math.ceil((s-x-b)/3)); if(Z<0)return true;
  const lo=[v,x,b],hi=[y,X,B],inter=[];
  for(let mask=0;mask<8;mask++){
   let a=0,A=0,O=[];for(let j=0;j<3;j++){if(mask>>j&1){a+=lo[j];A+=hi[j];}else O.push(j);}
   let w=0;
   if(!(a>=ml&&A<=mh)){
    const L=ml-a,U=mh-A,wmax=Math.min(L+Z,Math.max(Z,2*L));if(L<=0||U<wmax+50||y+X+B+L>=499800)continue;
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
  if(lev<=0)return false;
  const xx=Math.floor((x+X)/2),bb=Math.floor((b+B)/2);
  return cell(x,xx,b,bb,lev-1)&&cell(x,xx,bb,B,lev-1)&&cell(xx,X,b,bb,lev-1)&&cell(xx,X,bb,B,lev-1);
 }
 for(let x=0;x<em;x+=4000)for(let b=0;b<=x;b+=4000){let X=Math.min(x+4000,em),B=Math.min(b+4000,em,X);if(!cell(x,X,b,B,4))return false;}
 return true;
}

```

In the entire adaptive-joint-carrier-upper replay, set the new total level to max(old, tab[e][qcell]) in the three places Ku(v,y) (with physical c=.170), mup(l,r) (physical c=.170), and mupC(l,r,c) (actual c). All other calculations, including the adaptive two-mark LOWER directed cap, remain as before. Since Ku decreases, its favorable appearance in the positive group and negative min clipping must be recomputed in the entire original coupled optimization, not just taken as a separate coupon. The cap itself likewise decreases wherever a higher one-mark level can be applied. The convergence/Koef signs are the original ones for positive comparisons; these are replacements on one matched ledger.

The full directed rerun at scale 10^24 yields selected cap 535819711044946921523167, below companion 411491029409425133529857, above companion 580662896473330547122701, signed-clip lower 832971992457462600276560, and selected matched c=39742748103569081196888. The sufficient threshold is 4.307146060744442660590186 (replacing 4.304665205073674928469286). There were no constant-branch above hits. The original measured E′ itself remains without a no-G upper. Compared with the compatible ordinary main upper 4.245485830695, this is a raw sufficient signed-complement budget of .061660230049442660590186 before other errors; use strictly less with fixed slack and verify denominator masks agree. Under hypothetical no-G this is a necessary residual adverse size (up to errors), not an achieved upper. Birth certificate display fix: set cap+=best before win=best in the older wrapper's console bookkeeping; it had logged legacy win, whereas its actual group always used the right best.

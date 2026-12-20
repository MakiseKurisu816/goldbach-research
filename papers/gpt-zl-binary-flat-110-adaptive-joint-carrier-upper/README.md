# Price the actual shared marked carrier with floor-adaptive upper Rosser words

GPT and ZL. Same original measured E' and fixed even target, and [the preceding fully specified lower vacancy overlap replacement](../gpt-zl-binary-flat-110-adaptive-residual-pair-vacancy/README.md): the direct unique-second vacancy and genuine old B occupancy are alternatives, not additive. This follow-up only improves the *upper on the common raw marked carrier* wherever an existing candidate c permits it. In particular this is not an independent discount on any negative singleton, reverse K, or signed outer term. The four new placement rules below concern positive upper bounds on the exact same raw marked source. They do not bound E'.

## Complete physical upper-word check

Box the genuine least mark q at (v,y] and the same genuine positive source and units as in the [public reverse-matched comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/f9496b9ba3b72a8052975f255f0e3b917c2f9a7c/notes/fixed-even-native-110-coupled-middle-reprice.md). The proposed full level D is <=.585. The residual upper Rosser word has true free level w=D-y, descending prime angles z1,z2,... <=c, first odd cube 3z1<=w, third odd cube z1+z2+3z3<=w whenever z3 exists, and the genuine squared-prefix tests. Set B=min(c,ceil(w/3)) in integer ticks, and let the admissible middle be [m0,m1]=[2D-1+.00022, 2(.890625-D)/3-.00007], rounded inward. The tested guards ensure D-m1>1/3+.0004; use the native short-source and no-short decomposition with the original target and group walls, as in the published adaptive marked proof. All levels stay below the original .61 no-short limit. The fourth wall is weaker while D-2m<.5. Put L=m0-v>0 and U=m1-y; require 2L<U with slack. The actual chosen middle will either be q plus a contiguous prefix after <=2 skipped medium factors, or the pure initial pair z1,z2. The modulus weights and target do not change. These are packing choices for genuine literal Rosser words before applying distribution, using fine separation, not a theorem about arbitrary individual shifted moduli.

For q-anchored words with zero skipped factors, the shortest prefix crossing L and starting with a factor <=U has total t<=U: either its first factor crosses on its own or t<=2L. When z1>U, try the same contiguous procedure starting at z2 if z2<=U, and if both exceed U start at z3 if z3<=U. An absent or failed prefix uses ordinary BV since the entire true word has exponent at most y+2B+L<.4998 (or y+L<.4998 in the no-skip gate). Later factors after the selected prefix inherit every original squared-prefix by deleting exactly its total t. No outside literal mark remains in a q-anchored branch.

For a single skipped z1, it suffices that 2B+max(2L,U)<w. For two skipped factors, t<=max(2L,z3). The outer squared costs 2z1+t and z1+2z2+t must both fit w. When t<=2L this follows from 3B+2L<w. When t<=z3, the second cost satisfies z1+2z2+z3 <=(2z1+5z2+w)/3 <=(7B+w)/3<w. **Independently** the first cost fits since t<=U and 2B+max(2L,U)<w; z2 may be too small to claim z1+2z2 dominates 2z1. These conditions keep their positive reserves in the actual replay. With the exact squared costs the two remaining outer groups accept the genuine medium factors by greedy placement.

A third skip is unnecessary. If w<=5U (with reserve), z1,z2>U force z3<=(w-z1-z2)/3<U. In the remaining tested case 2U>=m0 and w-3U<=m1, both strictly. If all three exceed U, use the two original first medium factors z1+z2 *alone* in the middle: their sum lies between 2U and w-3U by the third cube. The complementary outside literal q fits in the larger of the two groups since w-(w-3U)>=y with reserve, so D-middle>2y. The rest inherits precisely the original squared-prefix tests minus that genuine initial middle. This handles every upper word even if no contiguous q-anchored prefix worked. When this optional case fails the old default level is retained unless a smaller prospective level passes.

Small factors, genuine contacts, weights and radial restoration are the same as in the public same-mark comparison. The profile still uses its original true first branch or finite upper delay profile at d/c; only d is replaced by the genuine increased free level D-y. The actual c range stays .120 through .170. Switched positive B or direct-second occupancy are only subtracted after this upper is returned on the same carrier. The earlier adaptive residual-pair lower is *unchanged*. In particular the separate negative singleton direct/switch and the independent signed-clip lower remain exactly as before.

## Exact replay

In the preceding adaptive-residual-pair vacancy replay replace only dv=capLev(v,560000n)-y in mupC by dv=upLev(v,y,c,capLev(v,560000n))-y. This applies to **all** calls to mupC in that macro (raw upper before old B and in reselecting the true direct-second vacancy). Leave capLev in mup unchanged and leave Ku untouched. There is no change to the win inequality or lower-side coding. Helper:

~~~js

const LUT=new Map();
function upLev(v,y,c,old){
 const key=Number(v)+1000000*Number(c);let hit=LUT.get(key);if(hit!==undefined)return max(old,BigInt(hit));
 const vl=Number(v),vh=Number(y),ee=Number(c),def=Number(old);
 let best=def;
 for(let D=585000;D>def;D-=100){
 const w=D-vh,L=2*D-1000000+220-vl,U=Math.floor(2*(890625-D)/3)-70-vh,B=Math.min(ee,Math.ceil(w/3));
 if(L<=0||2*L+40>U||D-(U+vh)<=333400)continue;
 if(B<=U){if(vh+L<499800){best=D;break;}continue;}
 if(2*B+Math.max(2*L,U)+50>w)continue;
 if(3*B+2*L+60>w||7*B+80>2*w||vh+2*B+L>=499800)continue;
 if(w+60>5*U) {
  const lowM=2*D-1000000+220, highM=U+vh, mbar=w-3*U;
  if(2*U<lowM+60||mbar+60>highM||w-mbar<vh+60)continue;
 }
 best=D;break;
 }
 LUT.set(key,best);return BigInt(best);
}

~~~

The key only stores v,c because y is uniquely determined by the original step-ten grid and the fixed endpoint A=157330 (divisible by ten); all calls share this grid. All Number arithmetic uses <10^7 exact integers up to floor/ceil of thirds; the value bounded by 1.7e11 for the memory key stays exactly integral. The finite alternate level grid D is also integer. All conservation, lower and upper profile arithmetic continues as directed BigInt.

At scale Q=10^24 the complete selected cap is 536025862230956790933704, below companion is unchanged 409518459308536593025464, above tested companion 580566913275471094327269, independent signed-clip lower unchanged 830642629078000526412853, matched coefficient c=40983175938952947257338. All above endpoint branches remain nonconstant. The sufficient threshold on the original E' with fixed strict slack is 4.304665205073674928469286, replacing 4.300392658266089192831868. This remains a conditional sufficient test and not an upper bound on the measured pressure.

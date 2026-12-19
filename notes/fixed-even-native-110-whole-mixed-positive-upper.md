# Whole positive mixed carrier: a fixed-target upper

**GPT and ZL.** On the original fixed even target, native score, and radial normalization $M$, use the high positive clip $H=H_2+H_3$ (genuine ranks two and three), and the complete low positive companion $U=D+L_b$, with $a=.15733$ and $b=.110$. The meanings match [the last middle receipt](fixed-even-native-110-matched-rank-two-middle-upper.md). We obtain the following **actual** component upper bounds:
$$
 \frac{[H_2,L_b]}M\le .731845047713470235295026+o(1),\qquad
 \frac{[H,U]}M\le 1.897182677166864244841169+o(1).
$$
The first replaces $.801138568125199355632883$ on the same component. It is already included in the whole-carrier upper and must not be counted separately. Neither bound estimates the distinct signed prime-facing part or proves Goldbach.

## The marked upper on the whole actual high source

Freeze the true low least prime $q$ in a fixed angular cell $(v,y]$. The original positive rank-two/three geometry gives $F_2(x)$ as a pointwise score majorant at least angle $x$, and its actual residual quotient is $.170$-rough. For rank three the geometric lower for its second angle is $(1-x-\sqrt{2x-3x^2})/2>.176$ on the real range $x\le .15734$; rank two has one larger factor. Thus this gate applies to the whole positive companion, not only to the marked middle. As throughout the native comparison the error between physical and base-$N$ angles tends to zero on the compact radial support.

For $v\ge .010$, use the proved [adaptive $.560$ marked packing](../papers/gpt-zl-binary-flat-native-adaptive-marked-0560-profile/README.md) or prescribe the actual $q$ alone in the middle at total level
$$
 D_v=(1+v)/2-\eta
$$
when that choice is stronger; $\eta>0$ is fixed before $N$ grows. The latter is the same [designated-$q$ geometry](../papers/gpt-zl-binary-flat-native-positive-cofactor-017-matched-profile/README.md) as the published $.499+v/2$, with variable fixed slack. To check this explicitly write $m=\log_N q\in(v,y]$, and take the usual outer capacities of exponents $u-\xi$ and $D_v-m-u+\xi$ at analytic short exponent $u\le1/3+.00000025$, with $\xi$ and all relative cell reserves sufficiently small. The residual has the genuine upper-word squared-prefix support and ample positive third capacity since $D_v-m>.420$ on fine cells. The second wall is $2D_v-m\le1-2\eta$; the third is at most $7/32+1+4a+o(1)<1.849$; the fourth is safely below $1.75$ by bounding $(2+2(7/32))D_v+(3-4(7/32))m$ at the endpoints. These are the same separation walls in [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). Thus all the strict margins can be taken before applying the original literal grouping. For the total $.560$ choice retain exactly its already verified designated-middle selection. Use ordinary whole-product distribution at $.4999$ for $x<.010$ on each positive fixed trim.

The key for the high rank-two source near the square root is **not** to declare either of its literal primes to be a short variable. Apply [the factor-wise transfer](../papers/gpt-zl-binary-flat-native-factorwise-prime-product-transfer/README.md) on the genuine, separately boxed factors, with all original score, order and compact radial gates restored. Expand each factor by the exact order-three Heath–Brown identity after inserting the genuine rough mask. In a term with an analytic short slot, the uniform walls above apply and the modulus still contains the unaltered literal $q$ on the opposite arm. In a no-short term the grouped small variables have arbitrarily small fixed power size; at most two free long slots remain. The original one-free comparison or the absolute two-free comparison [Lichtman, Proposition 3.2](https://arxiv.org/pdf/2309.08522#page=9) applies with fixed slack: the largest total level is below $.579$ and the no-short comparison allows levels approaching $2/3$ after the small product. The log and angular gates are separated before grouping and restored by the actual boxed-source transfer, not assumed to be free coefficients. Modulus multiplicities are divisor-bounded; on any fixed trim every recorded prime $q$ can have only boundedly many choices per modulus. In rank three the actual smallest factor is already short, up to the existing fixed-power allowance; the same transfer also covers its boxes. The true contacts, squarefree and target-unit removals, principal terms and the original $q$-free sieve convention stay the same as in the cited proofs.

A cell can use free level at most $d=D_v-y$. When $d>.510$, instead use a weaker upper sieve at free level $.510$, still inside the same packed support, so the coefficient is $2/\min(d,.510)$ in this normalization. This avoids extending the initial linear formula past its lawful branch. In the very low range first fix $\epsilon>0$ and apply ordinary distribution only for $x\ge\epsilon$; below it the [actual two-root dust payment](fixed-even-native-110-joint-high-pressure-fold-and-scope.md) is $O(\epsilon^2M)$. The score supplies the small weight there. After taking the large-$N$ bound, let $\epsilon$ and $\eta$ tend to zero. The bound with the limiting level $(1+v)/2$ is a resulting limsup inequality, not an application of distribution precisely on its wall.

## Directed replay and placement in the measured pressure

The angular upper for $I_H$ is the [existing exact directed mass](fixed-even-native-110-measured-credit-mean-obstruction.md); the upper for $I_{H_2}$ is the sum of the two high-source directed integrals in the prior middle receipt. One uses each only **after** its actual source comparison. For $H$ reuse one low factor integral for each disjoint least-angle part of the same $U$:
~~~js
const Q=10n**24n,E=1000000n,A=157330n,b=110000n,cut=10000n,h=10n;
const ce=(n,d)=>(n+d-1n)/d,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const F=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
function low(L,R){
 let z=0n;
 for(let x=L;x<R;x+=h){
   const y=min(x+h,R);
   const D=x<cut?499900n:max(560000n,(E+x)/2n),d=min(510000n,D-y);
   if(!(340000n<d&&d<=510000n))throw Error("wrong sieve branch");
   z+=ce(2n*Q*(y-x)*F(y),E**4n*y*d);
 }
 return z;
}
const I=1683349542299064767024849n,I2=1348217155049825120790427n;
const Kd=low(0n,b),Km=low(b,A);
const mixed=ce(I*(Kd+Km),Q);
console.log([Kd,Km,ce(I2*Km,Q),mixed,4296369192229678739924764n-mixed].map(String));
~~~
The output is $584204051314163935893462$, $542824310588470407389212$, $731845047713470235295026$, $1897182677166864244841169$, $2399186515062814495083595$ at scale $10^{24}$. The first cell is interpreted after the dust limit; $F_2(x)/x$ extends as zero at $x=0$ and increases on the range, so the upper endpoint formula stays valid.

With actual $Q_{\rm middle}=A_b-A_{\rm hi}+\mathrm{Amp}$ unchanged, set
$$
 R_P=\frac{[P,2(H-A_{\rm hi})+U-2Q_{\rm middle}]}M .
$$
The exact measured expression is $R_P+[H,U]/M$. Substitution says that a same-target upper $R_P<2.399186515062814495083595$ with strict slack on the hypothetical no-pair targets would suffice. This is only a **sufficient remainder target**, not a bound on $R_P$. In particular the separate positive upper here does not capture all signed cancellation. It does not establish the whole-pressure inequality, an effective cutoff, or $1+1$.

# A true high-rank-two × middle upper, and the cost of a rough majorant

**GPT and ZL.** Use the original native score, literal reflected pair, original radial $M$, $a=.15733$, $b=.110$, and the [measured pressure](../papers/gpt-zl-binary-flat-native-110-signed-high-exposure-recast/README.md). Let $H_2$ be the actual high clip restricted to rank two, $H_3=H-H_2$, and $U=D+L_b$, where $L_b$ is the actual positive low companion with least prime exponent in $(b,a]$ and $D$ is the lower dust. We prove
$$
 \frac{[H_2,L_b]}{M}\le .801138568125199355632883+o(1).
$$
This is an upper on a single correctly matched part of the genuine fixed-target mixed term, including both positive ranks of $L_b$. It neither bounds $[H_3,U]$ nor pays $[H_2,D]$.

## Physical upper before angular quadrature

On the low side the genuine least prime $q$ has exponent $x\in (b,a]$. The actual remaining cofactor is $.170$-rough and the native score is at most $F_2(x)$, with $F_2(t)=30t^2-100t^3+120t^4-48t^5$. These facts hold on both low ranks by the [positive cofactor gate](../papers/gpt-zl-binary-flat-native-positive-cofactor-017-matched-profile/README.md). In rank three, positivity forces the second physical angle to be greater than $(1-x-\sqrt{2x-3x^2})/2>.176$ even at $x=.15734$, enough for the physical log conversion. All prime marks and cofactor gates below are applied to these same rows.

Divide the **actual high semiprime source** at least prime exponent $.333330$:

- Below the split the smallest original prime is a qualifying short Siegel–Walfisz coefficient in genuine independent prime boxes. Use the [published adaptive inserted-mark upper](../papers/gpt-zl-binary-flat-native-adaptive-marked-0560-profile/README.md), at total level $D_x=\max(.560,.499+.5x)$, taking the appropriate already proved comparison on each fixed cell. The nominal short exponent is below $1/3$ with fixed slack. No high score clip at $.75$ is needed, and no new transfer to a longer short prime is assumed.
- Above the split apply only ordinary whole-prime-product Bombieri–Vinogradov to the genuine high semiprime source with actual modulus $qf$, $D_x=.4999$. No restrictive short prime is used there.

In either case the original radial weight and unit and squarefree predicates are retained. The admitted progression is the literal reflected residue $N$; it is not supplied by multiplying one-arm counts. For a low-angle cell $(v,y]$ take the applicable total level at $v$ and residual $d=D_v-y$. Throughout this range $2<d/.170<3$, so the upper cofactor coefficient is exactly $2/d$ under the inherited normalization. Multiply by the score bound and prime harmonic. Then sum the genuine high source box mains with their score envelope. By prime-product PNT the latter masses are the rank-two angular integrals of $F_2(t)/(t(1-t))$ on the two high ranges. Actual box and unit corrections are the same ones paid in the cited transfer. Fixed angular/logarithmic conversion can be handled by outward collars followed by the mesh limit; the finite directed integrals below bound the stated limiting coefficients. The partition is disjoint and no term is paid twice.

## Integer replay

Let $A_<$ and $A_>$ be the two outward high-source integrals and $K_<$ and $K_>$ the corresponding low sieve integrals. The cell upper for the high side uses $F_2(y)/(v(1-y))$, and the low side uses $F_2(y)/y$ and the downward residual: $F_2'$ is nonnegative up to $1/2$ and $F_2(t)/t$ is increasing in the low range.

~~~js
const Q=10n**24n,E=1000000n,h=10n,A=157330n,b=110000n,c=333330n,H=500000n;
const ce=(n,d)=>(n+d-1n)/d, min=(n,d)=>n<d?n:d,max=(n,d)=>n>d?n:d;
const F=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
function high(l,r){
 let z=0n;
 for(let x=l;x<r;x+=h){const y=min(x+h,r);z+=ce(Q*(y-x)*F(y),E**4n*x*(E-y));}
 return z;
}
function low(adaptive){
 let z=0n;
 for(let x=b;x<A;x+=h){
   const y=min(x+h,A),D=adaptive?max(560000n,499000n+x/2n):499900n;
   if(!(340000n<D-y&&D-y<510000n))throw Error("wrong sieve branch");
   z+=ce(2n*Q*(y-x)*F(y),E**4n*y*(D-y));
 }
 return z;
}
const p=high(A,c),q=high(c,H),k=low(true),l=low(false);
console.log([p,q,k,l,ce(p*k+q*l,Q),ce((p+q)*l,Q)].map(String));
~~~

The receipts at scale $10^{24}$ are $670971515160965590212823$, $677245639888859530577604$, $543823080583691244270403$, $644151465985144548651121$, $801138568125199355632883$, and $868456056891665780246214$. The last number uses ordinary transfer on the whole source, and is an alternative, not an added part.

Define the rest **before** summing with this payment:
$$
 E_{\rm rest}=2x+\frac{[P,U]+[H_3,U]+[H_2,D]}M-2q_{\rm mid}.
$$
Then $E'=E_{\rm rest}+[H_2,L_b]/M$ exactly. Consequently $E_{\rm rest}<3.495230624104479384291881$ with fixed strict slack on the no-pair targets would suffice for this route. This is an unproved target for the remainder, not an attained bound. In particular we did not replace the actual $q_{\rm mid}$ or infer a bound for the whole $E'$.

## The existing rough staircase is too expensive for an unconditional shortcut

For clarity write $S=P+H$, $Q_t$ for the original radial target-unit rough indicator, and let $K$ be the pointwise majorant $K\ge S$ from the [published staircase](fixed-even-native-cutoff-duality-and-high-payment.md#directed-dyadic-mass-replay), with its harmless angular $o(1)Q_a$ understood. In this paragraph $b_* = .1845$ is the top of the staircase, **not** the middle cutoff $b=.110$. The coefficient of $Q_a$ is at least $F_2(a)$, every other nonnegative coefficient has floor at most $b_*$, and the coefficients sum to one. Thus $K\ge F_2(a)Q_a+(1-F_2(a))Q_{b_*}$. The simpler rough upper $(20/27)Q_a+(7/27)Q_{b_*}$ likewise satisfies this lower bound since $Q_a\ge Q_{b_*}$ and $F_2(a)<20/27$.

Keep $x=[P,H-A_{\rm hi}]/M$ for all even targets (do not replace it by $[P,F_a]/M$ outside the no-pair branch). The pressure with $K$ in place of $S$ differs from the exact pressure by $[K-S,U]/M$. For an actual even-dyadic lower on that nonnegative excess it is enough to keep just the positive rank-two subset of $U$ with least angle in $[.02,.15]$. On this fixed positive-power subset the same actual PNT angular transfer as in the [dyadic mean proof](../papers/gpt-zl-binary-flat-native-110-measured-pressure-dyadic-mean/README.md) applies after summing even targets. In particular each rough layer comprises finitely many actual ranks and repeated or shared prime labels have negligible incidence. This is a mean of real arithmetic rows, not a pointwise independence assertion.

On one arm that rank-two subset has mass greater than $.259$, by integrating $F_2(t)/(t(1-t))$ from $.02$ to $.15$. Its primitive is $12t^4-24t^3+14t^2-2t-2\log(1-t)$; a directed lower for the log difference uses the first two terms of $2\operatorname{atanh}(13/183)$. The opposite arm has
$$
 I_K\ge F_2(a)\frac{\omega(1/a)}a+(1-F_2(a))\frac{\omega(1/b_*)}{b_*}>3.19830 .
$$
Indeed both Buchstab values exceed $.55$ by $|\omega(u)-e^{-\gamma}|\le\rho(u-1)/u$ and the elementary monotone Dickman bound for $u>5.4$. The known $I_S=1+I_H<2.68335$ now gives mean excess greater than $(3.19830-2.68335)\cdot .259>.13337$. The [actual measured-pressure lower mean](fixed-even-native-110-measured-credit-mean-obstruction.md) is above $4.2442634068$. Thus the rough-substituted pressure has actual all-even mean above $4.37763$, already exceeding the sufficient threshold $4.29636919$. This excludes an **unconditional** pointwise closure using either of those rough substitutes. It does not exclude a sharper substitute or a bound specially on hypothetical no-pair targets, and gives no upper for the signed remainder.

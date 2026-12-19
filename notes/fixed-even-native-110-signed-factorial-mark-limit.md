# Signed angular transport invisible to low-product factorial marks

**GPT and ZL.** This is a scope test for the [same fixed-even signed pressure](../papers/gpt-zl-binary-flat-native-110-signed-high-exposure-recast/README.md). It constructs a nonnegative angular model with no prime pairs, not a counterexample among integers. A mixed term remains undetermined even after imposing both angular marginals, the direct folded lower, the measured middle observable and the [published low-product factor marks](fixed-even-native-110-low-product-factorial-marks.md).

Let $\mu$ be the usual trimmed angular measure with unit prime atom $P$ and reciprocal simplex density on sorted ranks. Let $V$ be the rank-three sector with all angles in $[.225,.490]$. Form a positive rank-two measure $\lambda$ by sending **each** constituent angle $t$ of a row of $V$ to the sorted rank-two row $(t,1-t)$. The density of this pushforward with respect to the rank-two measure is
$$
 \frac{1-t}{2}\int_{\substack{y,\,1-t-y\in[.225,.490]}}
              \frac{dy}{y(1-t-y)}.
$$
The factor $1/2$ comes from choosing a marked constituent in the symmetrized rank-three simplex ($3/3!$). The interval of integration is symmetric about $(1-t)/2$, so the ratio is the log of the ratio of its endpoints, at most $\log(22/9)<1$. Also $\mu(V)\le ((.325)^2/12)/(.225^2\cdot .55)<.317$: the numerator is the unrestricted sorted area with three angles at least $.225$, and the denominator is the minimum product on that larger simplex. In particular $3\mu(V)<1$.

Let $Z$ be a disjoint rank-four reserve, with least angle in $(\epsilon,.01)$, two ordered other angles in $(.02,.03)$ and the largest determined by the sum. Its mass grows without bound as the fixed trim $\epsilon$ decreases. Define
$$
 \nu=\lambda-\mu|_V+(1-2\mu(V))\,\mu|_Z/\mu(Z)
$$
with $\mu(Z)>1$. Then $\nu(1)=1$, $\nu$ is supported off the prime atom, and $|d\nu/d\mu|\le1$. The symmetric measure
$$
 \Pi=\mu\otimes\mu-(\delta_P-\nu)^{\otimes 2}
$$
has the same two marginals and zero mass at $(P,P)$. It is nonnegative: the two prime-facing densities become $1+f$ where $f=d\nu/d\mu$ off the prime; the nonprime rectangle has density $1-f(u)f(v)$. No assumption that $\nu$ itself is positive is made.

## What the marked tests see

Take a bounded function of specified distinct literal factor angles, all at least $.110$, with total at most $.510$, multiplied by a least-angle gate at any fixed floor at most $.225$. Every individual deleted angle is restored with the same incidence and the gate true on both sides. Any new complementary angle is at least $.510$ (equality is null); every pair of deleted angles also has sum at least $.510$. The reserve has no eligible marks. Thus every such factorial moment of positive order annihilates $\nu$; its prime-facing value under $\Pi$ is exactly the product value. This includes the published arithmetic tests with their actual $.004$ gate, and all moments of this form below the ordinary total level $1/2$. Preservation through $.510$ is a **model** statement only; it does not supply arithmetic calibration beyond $1/2$. Rank gates, genuine arithmetic phase information and observables on unmarked small factors are not included in the claim.

## The same folded calibration and measured pressure

On $V$ the score $F_a=F_b$ is $60xyz(1-2(x^2+y^2+z^2))$, since all singles are below $1/2$ and all pairs are above it. On the pushed rank-two rows it is
$F_2(t)=30t^2-100t^3+120t^4-48t^5$ for their least angle $t$. The reserve has zero score. In total $\nu(F_b)=\nu(F_a)>.452600921605490020023379$. For the directed replay use $F_2'(t)=60t(1-t)(1-2t)^2\ge0$, the product of upper angle endpoints in each denominator and lower endpoints in the removed polynomial. Dropping omitted cells is valid since their combined integrand is nonnegative: $3F_2(.225)>20/27$ and the removed pointwise score is at most $20/27$. Inward rectangles are in the sorted sector. The bound is strict since the omitted open cells include positive integrand.

~~~js
const Q=10n**24n,E=1000000n,h=200n,A=225000n,C=490000n;
const ce=(n,d)=>(n+d-1n)/d;
const F=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
let count=0, push=0n, rm=0n;
for(let x=A;x<C;x+=h){
  const X=x+h;
  for(let y=X;y<C;y+=h){
    const Y=y+h,z=E-X-Y,Z=E-x-y;
    if(x+y<E-C||X+2n*Y>E||z<A||Z>C)continue;
    push+=(F(x)+F(y)+F(z))*h*h*Q/(E**4n*X*Y*Z);
    rm+=ce(60n*(E*E-2n*(x*x+y*y+z*z))*h*h*Q,E**4n);
    count++;
  }
}
console.log(count,String(push),String(rm),String(push-rm));
~~~

The output is 197011, 597036288690290020023379, 144435367084800000000000, 452600921605490020023379. Using the [directed baseline lower](fixed-even-native-110-joint-high-pressure-fold-and-scope.md) $I_{F_b}>2.742321163592656323367466$, the folded pairing $I_{F_b}-1+\nu(F_b)$ exceeds the existing lower $\beta$ by more than $.00160609$. The functions $U$ and $Q_{\rm middle}$ vanish on all three transport supports and on the prime atom, so $C_{23}$ and $q_{\rm mid}$ retain their product values. The signed high pressure $x=\langle P,F_a\rangle-\langle P,P\rangle$ increases by $\nu(F_a)$; the measured expression thus exceeds $3.731+2(.45260092160549)>4.6362$, above the proposed sufficient threshold. This does not claim that the model satisfies arithmetic constraints not checked here.

Finally the [nonprime four-box exchange](fixed-even-native-110-mixed-carrier-identification-limit.md) is available **inside this explicit model**. Pick its neutral boxes disjoint from $Z$ and its positive $U$ box in the middle rank-two range. On all these boxes $f=0$, so every rectangle to be modified has the unaltered positive product density regardless of the high box. Both signs of a sufficiently small exchange are allowed. They change the mixed $\langle H,U\rangle$ while keeping every prime-facing observable, the zero prime-pair atom, and both one-arm marginals. To close the arithmetic argument one still needs more than this collection of factor marks and marginal data: for instance an actual rank-resolved or directly coupled estimate controlling the mixed contribution on the same even target.

## A separate genuine rough-row count excludes this particular model

Do not overlook the unmarked **zeroth** count, which is not one of the factorial moments above. Let $B_\kappa$ be the squarefree target-unit indicator with all actual prime factors above $N^\kappa$, including the prime row, and take $\kappa=.010$. The original actual prime progression side, with no imposed large tag and free level $N^{.4999}$, gives by the [same linear sieve calibration](fixed-even-native-110-broad-prime-tag-transport-exclusion.md)
$$
 \left|\frac{[P,B_\kappa]}{M}-I_{B_\kappa}\right|<10^{-6}+o(1),
 \qquad I_{B_\kappa}=\frac{\omega(1/\kappa)}{\kappa}.
$$
Indeed the sieve main center is $e^{-\gamma}/\kappa$ with error at most $2\rho(48.99)/.4999+o(1)$; the angular correction is at most $\rho(99)$. Monotonicity and $u\rho(u)\le\rho(u-1)$ bound each Dickman value by $1/12!$. The genuine free moduli sit below the ordinary prime BV level with fixed slack; squareful and target contacts cost $o(M)$, as in the marked proof, now without any multiplicity.

The model change for this observable is **not** just the nonprime change. Its prime atom drops by one. The three pushed rank-two shadows and the removed rank-three rows all satisfy the gate, whereas $Z$ never does. Thus the total change is $-1+2\mu(V)<-.366$. The four-box adjustment also preserves this prime-facing count and cannot rescue the discrepancy. This excludes the explicit model once the true zeroth rough count is added. It neither excludes other signed transports that pass the zeroth count nor supplies the required pointwise upper bound on the genuine pressure. A replacement model or proof attempt should impose this constraint as well as the marked moments from the outset.

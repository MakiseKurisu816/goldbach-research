# A two-mark comparison for the genuine cubic triple-square debit

**GPT and ZL. December 31, 2026.** Use the fixed central nonnegative smooth weight, actual squarefree target units, genuine ordered fixed-even bracket, and scale M of the [earlier two-orientation cubic triple comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/56f088d6468a9ec884077177be665c180f341ddf/papers/gpt-zl-two-orientation-physical-cubic-rank3-debit-4838481-20261231/README.md). This note improves just the auxiliary [T,T] debit, not the fundamental fixed sharp even square. On three distinct prime factors with true angles x≤y≤1−x−y, set T=12xy(1−x−y); elsewhere T=0. The ordinary one-row intensity on this triangle is 12 dx dy, with total one. On a fixed actual subset B of the triangle denote its restricted score by T_B and its ordinary intensity by I_B.

## 1. Price the third prime after both smaller primes are fixed

We use the same genuine numerical-stride and true tails as in the previous rank-three comparison. Against a fixed nonnegative finite-rank product source, normalized by its ordinary intensity, the upper if we distinguish the two actual smaller primes is
\[
             24 \frac{1-x-y}{1/2-x-y}\,dx\,dy
\]
on our region x≤y≤u=(1/2−x)/3, 0<x<1/8. Indeed take a fixed positive floor and fixed boxes strictly inside this region. Extract the two true prime labels p,q, and majorize the event that the remaining cofactor is prime by sifting it with floor just under \(N^{(1/2-x-y)/2}\). The remaining angle \(1-x-y\) exceeds that floor exponent. For each sieve divisor d evaluate the actual source modulo pqd at the genuine complementary residue N with coprimality to N; the supports fit a level strictly below 1/2, taking the standard ordered endpoint slack. The multiplicities of assignment to each numerical modulus are divisor-bounded. At fixed mark floors divide out p,q before sifting; equivalently delete the two primes from the sieve, changing its Euler factor by 1+o(1). Their order is uniquely prescribed. With polynomially flexible BV log savings and the divisor-weight removal by Cauchy as in the cited one-mark proof, the dimension-one linear upper at s=2 costs \(e^{-\gamma} F(2)=1\). The two distinct mark factors have standard harmonic densities dx/x,dy/y; the T weight leaves \(12(1-x-y)\), divided by the adopted sieve floor \((1/2-x-y)/2\). This is an upper for physical rows, not an assumed simplex distribution of two correlated integers. After N tends to infinity, remove box and level slack. Lower floors on all real labels of both T factors are then exhausted via the previously proved genuine absolute two-arm weighted triple tail. Bounds are valid for either W orientation, in particular with another independent angularly restricted T as source.

On the complementary branch y≥max(u,x), use the previous one-mark comparison after extracting x. For x<1/8 let a=1−x, b=(1−2x)/4 and \(g(t)=t(a-t)\). Use exactly
\[
 g(y)1_{y\ge u}=g(u)1_{y\ge u}+\int_u^{a/2}(a-2t)1_{y\ge t}\,dt .
\]
Each indicated event uses the genuine rough quotient after extracting x, at floor min(t,b). The prefactor contact g(u)/u must not be dropped. Optimizing the split using the two genuine bounds gives the displayed u (derivative of the total is \((a-u)(2/(1/2-x-u)-1/u)\)). The two branches are disjoint. Their respective upper intensity densities are \(12 C_l(x)\) and \(12 C_h(x)\), where
\[
 C_l=2(u-x)+\log\!\frac{1/2-2x}{1/2-x-u},\qquad
 C_h=a+u-2b+a\log(b/u)+1/(16b).
\]
For \(x\ge1/8\) take only the old one-mark upper \(12C(x)\) where \(C=1-2b+(1-x)\log(b/x)+1/(16b)\) for \(x≤1/6\), and \(C=(1-x)^2/(1-2x)\) thereafter.

## 2. Pair the two physically oriented cell upper bounds

An actual source cell A and receiver cell B have \([T_A,T_B]/M≤\min(I_A K_B,K_A I_B)+o(1)\) on either genuine orientation, with K the upper measures just given. Sum over 4096 equal bins of x on [0,1/3] and the indicated low/high subdivisions. The ordinary density below the switch is \(2-16x\), total \(6(1-3x)\). For x≤1/8 the primitives of \(C_l\) and \(C_l+C_h\) from zero are respectively
\[
 x/3-4x^2/3+x\log(3/2)-(1-4x)\log(1-4x)/4+(1-2x)\log(1-2x)/2,
\]
\[
 x-3x^2/2+(2x-x^2/2)\log(3/2)-(1-4x)\log(1-4x)/4+(3/8-x)\log(1-2x).
\]
Above 1/8 extend the full primitive by the prior one-mark integral with continuity at the switch. The [companion director](verify.js) computes interval enclosures using a positive atanh log series stopped after power 79, rigorous positive tail, and directed fixed-scale 10^32 arithmetic, sorts the ratios of upper K masses to exact ordinary I masses, and sums the rectangular minima. It returns
\[
                [T,T]\le (4.225631964914710+o(1))M ,
\]
with one-sided comparison 5.447957867091708, versus the previous symmetrized 4.838481576673387. This is only a smaller positive upper debit in the cubic comparison, not a lower bound on G or on the signed sharp even square.
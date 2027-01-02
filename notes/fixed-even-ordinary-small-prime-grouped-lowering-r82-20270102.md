# R82 — Grouped own-step lowering at small primes via numerator content and sparse stationary roots

January 2, 2027. Ordinary auxiliary real-colour Gram route. This gives a rigorous direct treatment of arbitrarily small primes with growing conductor exponents, without requiring them to be chosen for Postnikov. It replaces the small-prime distinct-mod-p good-tuple obstruction by a polynomially sparse bad set. The new local completion does not claim square-root size at small prime powers. It expands the R79 blanket chart for a prescribed Postnikov selection by dropping the polynomial-size hypothesis on exceptional powered primes; it is not claimed to strictly enlarge the union over *all* previous Postnikov selections, because very small primes could often be selected cheaply. The unconditional reserve .082685214963466057 M is unchanged.

## 1. Grouped difference at any prime

Use R79's exact formal rational ratio identity for fixed positive integer r and integer s>=1, with rs<a<=(r+1)s. Put b=a-rs. Its proof is integral and does not require p>r: for units x, the r-fold signed ratio is

  1+(-1)^(r-1)(r-1)! p^(rs) (prod h_i) x^(-r) mod p^a.

The factorial need not be a unit. Since 2rs>=a, the subgroup 1+p^(rs)z modulo p^a is additively parametrized mod p^b. Primitivity of the character makes the additive coefficient c_p a unit, also for p=2 with a>=2. The local character contributes exactly

  e(c_p (-1)^(r-1)(r-1)! (prod h_i) x^(-r)/p^b)

on units, zero otherwise. Thus there is a rational phase of pole order r with possibly nonunit overall coefficient. Choose s=ceil(a/(r+1)); for a sufficiently large, b=a-rs is positive and

  a/(r+1)-r <= b <= a/(r+1),       s <= a/(r+1)+1.

This differs from R79's a-1 differences at step p: the number r now remains fixed even if a grows.

Apply r own steps p^s per small exceptional prime in the same actual Cauchy cube as R79. Every off-own step is a p-unit, because cancelled prime-power groups, lowering steps at different primes and dummy steps are all coprime to p. For each off-own subset I let b_I denote its actual sum of shifts. On the local domain with all denominators units the phase is

  F(t)=sum_{I} c_I/(A+R(t+b_I))^r,

where R is a p-unit and each c_I equals up to sign a common coefficient c_p*(-1)^(r-1)*(r-1)!*R^r*prod_own h_i. Its valuation is at most v_p((r-1)!)+r(ell-1) whenever all own h_i have valuation <ell. The original zero flags are exact: own steps are divisible by p, and all off-own subset denominator nonunits delete the corresponding residue. If the flags delete the entire domain, that cube is zero, which is harmless.

## 2. Relaxed good shifts, with power saving even at fixed p

For an integer ell>=1 impose that every own h_i has v_p(h_i)<ell and all off-own subset sums b_I are distinct modulo p^ell. Any violation fixes a congruence modulo p^ell in one h-variable with unit coefficient (the difference of distinct off-own subsets has a coefficient equal to plus or minus one of the off-own actual steps). For h_i in an interval of M consecutive choices, counting that congruence exactly gives bad fraction O_k(p^(-ell)+1/M). This is a union bound over boundedly many subsets and own variables; no probabilistic assumption or independence among primes is used. In particular the good condition is not that shifts are distinct modulo p.

Let L0 be the number of off-own subset sums and D=(r+1)L0, bounded since cube length k is fixed. For uniformity across local factors take a common fixed upper bound D_*>=D. Choose

  ell=max(1,floor(b/(32 D_*))).

Then ell>=b/(64 D_*), so when p^b>=N^eta for fixed eta>0 the bad fraction is polynomially small, even for p=2. The choice will ensure the numerator content of the derivative is small relative to b.

## 3. Uniform local coefficient bound from the actual rational numerator

For any additive twist j mod p^b, write G(t)=F(t)+jt, and clear the derivative denominator:

  P_j(t)=(F'(t)+j) prod_I (A+R(t+b_I))^(r+1).

This is an integral p-adic polynomial of degree at most D. The linear denominator factors have p-unit leading coefficients. Evaluating at a pole t=-A/R-b_I is legitimate in Z_p for this *polynomial*, even though the rational F is not defined there. All terms except the I derivative term vanish; the j-term vanishes as well. The surviving term is -rR c_I times all the other linear factors to exponent r+1. By the relaxed good condition the difference of any two pole positions has valuation <=ell-1. Hence the minimum valuation among the coefficients of P_j satisfies

  content_v(P_j) <= (D-1)(ell-1)+v_p(r!) =: W.

The bound is uniform in j and applies even if p divides r!, some poles coincide mod p, or G' vanishes identically mod p. In particular P_j is not the zero polynomial. Since ell-1<=b/(32 D_*), choose b>=max(32,16 log_2(r!)); then W<=3b/32 and m=floor(b/2) satisfies m-W>=b/4.

Here is a simple exact root-count lemma. If a polynomial of degree <=D over Z_p has at least D+1 roots modulo p^m in distinct classes mod p^z, choose representatives x_0,...,x_D. Each product of D pairwise difference denominators in Lagrange interpolation has valuation <=D(z-1); each numerator polynomial has integral coefficients. Therefore every coefficient of P has valuation >=m-D(z-1). For

  z=ceil((m-W)/D)

this exceeds W, a contradiction. Thus all roots mod p^m occupy at most D residue classes mod p^z; at most D p^(m-z) roots. This lemma does not assume regular Hensel lifting or distinguish singular root multiplicity.

Exact stationary split works uniformly also for p=2: write t=u+p^ceil(b/2) v with u mod p^ceil(b/2), v mod p^m. On unit denominators the reciprocal geometric expansion gives

  G(t)=G(u)+p^ceil(b/2) v G'(u) mod p^b,

since twice the split exponent is >=b. The flags depend only on u mod p. The v-sum vanishes unless G'(u)=0 mod p^m, in which case its magnitude is p^m. On units this critical equation is precisely P_j(u)=0 mod p^m. Each such residue modulo p^m has p^(ceil(b/2)-m) lifts. Consequently for every j the complete coefficient is bounded by

  |C_{p^b}(j)| <= D p^(b-z) <= D p^(b*(1-1/(4D_*))).

This is a genuine uniform power saving on every complete Fourier twist, not a square-root estimate. Importantly it survives fixed p and growing a. Exceptional small-prime groups are handled by shortening their residual exponent so the larger complete coefficient cost is still affordable.

## 4. CRT, flags and full actual interval completion

Let Q_L be the product of polynomial-sized retained and lowered prime factors from R79 and Q_S=prod_small p^b the small-prime residual prime powers above. Both products involve distinct primes and are coprime. At Q_L every complete coefficient has square-root cost by the R79 actual good tuples and genuine Weil pole orders. At Q_S the bound of section 3 applies. CRT therefore bounds each complete coefficient by O_k(sqrt(Q_L) Q_S^(1-zeta)) with zeta=1/(4D_*). Affine progressions with unit stride just permute frequencies and multiply by phases, preserving this bound.

Set Q=Q_L Q_S. The normalized absolute Fourier weight for U consecutive integers is O(U/Q+log(2Q)), or more loosely O((U/Q+1)log(2Q)). Completion cost is at most

  O_k((U/Q+1)log(2Q) sqrt(Q_L) Q_S^(1-zeta)).

Sufficient conditions are fixed margins

  sqrt(Q_L) Q_S <= H' N^-tau,     max(Q_L,Q_S)>=N^tau'

where tau,tau'>0, and U<=H'. The first term divided by H' is bounded by a constant times Q_L^-1/2 Q_S^-zeta log Q; the second term also saves. The bad-tuple bound saves polynomially because every residual p^b in Q_S is polynomial-sized, every p factor in Q_L is polynomial-sized, and M is polynomial-sized. Canceled-block unit flags expand by exact inclusion-exclusion into only N^o(1) affine unit progressions modulo Q, as in R79. The actual interval intersection in the cube, nonunit flags and all fixed polynomial phases (eliminated by enough dummy 1 steps) remain unchanged. The normalized repeated Cauchy cube has bounded length so its final root still leaves a fixed power saving. If Q is empty, keep one true cancelable bin and use the prior R67 composite residual theorem as in R79.

## 5. Target-selective chart, now no size restriction on underlying exceptional primes

Keep the R79 target setup: q|BN, the prior small-q treatment through N^.824, prescribed selected Postnikov primes N_P with rho_N=log_N rad(N_P), u=.275-rho_N>eps for fixed eps>0. Assume selected primes satisfy 2 log_N p<=u-eps. Define nonselected target full prime power exceptional if log_N(p^a)>u-eps. For each powered exceptional p^a (a>=2) assume only

  log_N p <= u-eps,

and assume

  (1/2) sum_exceptional log_N p <= u-eps.

These are R79's radical costs, but here no condition p>=N^delta is required on the powered primes. For each actual conductor, grant the same fixed B margin, group all local full powers <=N^(u-eps/2) into bounded canceling bins, and treat the larger actual powers as exceptional. These come from the stated target exceptional primes. The existing chosen Postnikov truncation produces H'>=N^(u-eps/8-o(1)). 

Choose fixed integer r with 1/(r+1)<eps/8. Then choose delta>0 sufficiently small in terms of eps,r so that any exceptional actual p^a>N^(u-eps/2) with p<N^delta has a large enough that b=a-r ceil(a/(r+1))>=max(32,16log_2(r!)), and

  log_N(p^b) >= (u-eps/2)/(r+1)-r delta >= eps/(4(r+1)).

This is possible because u>eps. Also impose delta<eps/8. For exceptional p>=N^delta use R79's exact radical steps (a-1 steps p on p^a; prime retained for a=1). Actual exponents at these primes are bounded by O(1/delta). For exceptional p<N^delta use the present r steps p^s, with s=ceil(a/(r+1)). Their step cost is at most (1+o(1))/(r+1)+delta<eps/4; retained prime factors of actual exponent 1 cannot fall into this small-p exceptional case. The number of actual exceptional powers is bounded and their product divides BN. Hence

  log_N Q_S = sum_small b log_N p <= (1+o(1))/(r+1) < eps/8+o(1).

The actual large prime radical cost is at most u-eps+o(1) by the target budget. Thus log_N(sqrt(Q_L) Q_S) <= u-7eps/8+o(1), supplying the interval margin to H'. Every nonempty residual is polynomial-sized by construction. Cube length depends on fixed margins, r, delta, Postnikov degree and fixed B, not N. D_* may be huge but fixed; the local choice ell and bound z depend on D_* and do not require a new condition on delta after cube length is fixed.

This proves the same genuine auxiliary real-colour Gram under the radical-only sufficient chart for a prescribed Postnikov selection, including zero selection and exceptional fixed primes with growing exponent. The ordinary R59 measured profile transfer applies on this chart with no uniform nonzero profile lower. For illustration a no-Postnikov target N=2^a q r built with normalized factor exponents approximately (.4,.4,.2), q,r odd distinct primes, passes this new chart: small fixed 2 is grouped, q retained, r cancelable, cost .2 plus arbitrarily small residual exponent. R79 with empty selected set fails its polynomial-size assumption for p=2, although choosing 2 for the old Postnikov set could often recover this example; no strict comparison with that union is asserted. The local theorem is independent of a Postnikov selection, avoids growing a in cube length, and treats small primes directly. It does not prove the remaining sign, improve the reserve, or establish 1+1.

## 6. Exact finite sanity check

Deterministic integer checks for p=2,3,5 and fixed r=2,3,4,5 verified the exact signed rational ratio formula (4,000 unit cases, 2,000 nonunit flags). Separately, rational numerator polynomials with possibly coinciding poles modulo p but distinct modulo p^ell were built by exact polynomial products, at p=2,3,5, r=2,3,4, ell=1,2,3, and fifteen additive twists per fixture. All 405 content bounds passed. For 403 fixtures where content<m, exhaustive 2,216,302 residue evaluations modulo p^m (m=6) checked the stated interpolation root-class and count bounds, including nonunit and multiple-root cases. The proof uses the general integral argument, not the finite tests or an extrapolation.

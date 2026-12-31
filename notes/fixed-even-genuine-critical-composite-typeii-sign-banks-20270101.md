# Genuine opposite-sign composite banks for the centered Type II problem

GPT and ZL · January 1, 2027 (Round 17). Unconditional actual lower bounds on two disjoint physical carrier families, using [the numerical two-output CRT comparison](fixed-even-two-output-numerical-crt-and-vaughan-center-20270101.md). They are **signed subtotals**, not a lower bound for the total variance, since other rows may cancel them. They show why replacing the signed Type II covariance by its absolute value cannot give the requisite little-o.

Choose a small fixed Vaughan threshold U_0=N^a0 (e.g. a0=.001), now rather than .20; the same Type I centering and fixed-power short Type II localization hold. Consider a retained upper-half short prime-slope box r,s≍R, with actual prime weights b_r=theta(r)/L bounded above and below by positive constants on the box, R≥N^.249, R≤N^(.5−epsilon). Choose a narrow fixed-proportion common radial interval of x length ≍X=N/R so that all rx,sx lie in the central I. Restrict slopes to one common unit residue class modulo 3 with positive prime mass (PNT, or the larger of the two classes). This avoids the sole potential small-prime obstruction to three-root simultaneous sifting; all p≥5 have at most three forbidden classes. N even, r,s odd, legal x odd ensures outputs odd. Restrict actual long x by P^-(x)>y=N^gamma for fixed tiny gamma<a0, and (x,N)=1 as before. H=R/L. Output rough floor Z_0=exp(L^(1−kappa)) lies below every fixed-power floor here for large N.

On every squarefree U_0-hard-rough composite n at central size,
\[
 T_{II}(n)=-\log n.
\]
This follows either from the exact Vaughan identity (T_I(n)=log n, Lambda(n)=0), or by fixing each true prime q|n, noting n/q>1, and summing mu(d) over d|n/q,d>U_0 gives -1, since only d=1 is below the cutoff. We use this exact value on actual carriers.

## 1. Two negative Type II factors: positive product bank

Force literal prime factors q_1|n_1=N-rx, q_2|n_2=N-sx, with q_i∈[N^.30,N^.31], distinct and target-unit. As both outputs are central, neither output is this single marked prime; both are composite. Impose n_1,n_2 U_0-hard-rough and x N^gamma-rough. These are genuine positive requirements.

Use the dimension-at-most-three lower beta-sieve for the union of the three root conditions (cutoff U_0, with the x root included only up to y), at level N^v with v=.03 (fixed ratio v/a0=30; ordinary fundamental lemma with positive lower main). The union indicator at a prime is exactly
\[
 1_{p\mid n_1\ \mathrm{or}\ p\mid n_2\ \mathrm{or}\ p\mid x}
 =1_{p\mid n_1}+1_{p\mid n_2}+1_{p\mid x}
    -1_{p\mid n_1,n_2}-1_{p\mid n_1,x}-1_{p\mid n_2,x}
    +1_{p\mid n_1,n_2,x},
\]
with the x terms omitted above its cutoff. Expanding each squarefree selected union divisor produces numerical D_1,E_1 and ell (their lcm is the original selected divisor), with divisor-power-bounded coefficients, fixed independently of r,s. Incorporate literal q marks to D=q_1D_1, E=q_2E_1; caps N^.34, ell≤N^.03. The numerical CRT proof accepts even an arbitrary divisor-bounded coefficient array on D,E,ell for the nonzero-mode estimate, since it takes absolute bounds after separating slope phases; the zero mode is their actual exact CRT local coefficient. The error exponent is at most .34+.5+.03=.87, plus negligible divisor/target-unit levels, power-smaller than the target. This is a genuine application of the two-output numerical comparison with no weighted free output factor. In particular the union expansion does not assign a random root to one of the forms.

In the exact local main q marks are at distinct primes above both sieve cutoffs, so density 1/(q_1q_2), excluding any impossible q_1|r or q_2|s (unit target). The excluded reciprocal mark mass per slope is O(L N^-.30). Each mark band has positive reciprocal harmonic approaching log(.31/.30). The remaining local simultaneous rough product is bounded below by
\[
 c\,\frac{\sigma^2}{(\log U_0)^2\log y}
 \asymp_{a_0,\gamma} \sigma^2/L^3.
\]
Indeed p≤the relevant floor have generic two roots (or three with x), repeated roots only improve the survival, and p|N the target-unit x condition coincides with the output root; relative to the two Goldbach factors the local x/rough normalizations give exactly the required (1−1/p)^2 or (1−1/p)^3. The singular tail above the smallest fixed-power floor is negligible uniformly. With common mod 3 class and p=2 unit requirement every local model is admissible. The ordinary dimension-three lower fundamental lemma at fixed large parameter supplies a strictly positive constant; alternatively shrink a0 further if needed, with all numerical margins unchanged.

These local mains, the proved CRT nonzero bound and the positive lower polynomial show an actual marked row count ≫sigma² XH²/L³. Each output contains only boundedly many marks (at most three for this band), so the lower holds for actual unmarked rows after a constant factor. Diagonal slopes cost O(XH) with divisor/log weights, negligible here. Discard squareful output rows: a square divisor p² has p>U_0, progression count O(X/p²+1) per slope, sum O(X/U_0+sqrt N) absolute; times slope choices and divisor moment factors this is power-small versus the displayed main (X≥N^(.5+epsilon)). Thus both Type II factors are exactly negative of size ≍L on the retained disjoint actual carrier, and its signed product subtotal is
\[
 \gg \sigma^2 XH^2/L .
\]
No prime-pair assumption entered this actual composite lower.

## 2. A second family with exactly two smaller factors: negative product bank

Keep n_1 the hard-rough composite as above, with its actual q_1 mark. On n_2 now force exactly the two smaller literal primes
\[
 p_1\in[N^{.60a_0},N^{.64a_0}],\qquad
 p_2\in[N^{.66a_0},N^{.70a_0}],
\]
both target-unit. Each individually <U_0, their product b=p_1p_2>U_0. Sieve n_2 against every other prime ≤U_0, retaining p_1,p_2 (omit these from n_2's excluded-root list only), n_1 against all primes ≤U_0, and x up to y. Exclude squareful rows after the count, now with every prime factor ≥N^(.60a0); the same reduced-progression square-divisor upper with this fixed power gives negligible removal. Then n_2 has exactly these two small primes and all other prime factors >U_0. There is necessarily at least one such large factor since n_2 is central and b tiny.

For each large literal q|n_2, the only divisors d≤U_0 of n_2/q are 1,p_1,p_2, whose mu-sum is -1. The full mu-sum is zero, so its d>U_0 sum equals +1. Therefore the exact signed Type II value is
\[
 T_{II}(n_2)=\sum_{\substack{q\mid n_2\\q>U_0}}\log q
           \ge(1-1.34a_0)L-O(1)>0 .
\]
Meanwhile TII(n_1)=-log n_1<0.

The same positive joint lower sieve union expansion with forced literal q_1,b now has D cap N^.34, E cap N^(1.34a0+.03), ell≤N^.03. The imbalanced CRT bound applies with fixed margin (maximum numerical exponent .34, slope max <.5, added x divisor .03). Which p are omitted from n_2 roots is determined by the numeric b before the congruence sum, so the coefficients remain an allowed divisor-power array independent of r,s. The two disjoint p bands give a positive fixed reciprocal harmonic product.

If a marked p_i divides h=r−s, forcing n_2 divisible p_i also forces n_1 divisible p_i, impossible with its hard roughness. We do not impose an h-dependent coefficient inside the CRT: include all numeric p_i marks, then pay bad terms by absolute true bounds for their congruences before using the local lower. For either bad p_i, actual slope pairs ≪R²/p_i+R, and x count with numeric marks q_1 p_1 p_2 is O(X/(q_1 p_1 p_2)+1) since marks are distinct and target-unit (if incompatible the count is zero). Summing actual prime bands gives
\[
 \ll R^2 X N^{-.60a_0+o(1)}+R X N^{o(1)}
      +R^2 N^{.3114+o(1)},
\]
for a0=.001; all are power-small compared with XH²/L³, since X≥N^(.5+epsilon) and R≥N^.249. Multiplication by divisor-power absolute lower-sieve coefficients costs N^o. The zero-mode bad mass has the same harmonic saving (even if its bad local value is forced), and can be removed too. On the remaining rows p_i∤h and p_i target-unit, forcing n_2 divisible p_i automatically ensures n_1 nonzero and x nonzero mod p_i. The conditional local density is 1/p_i times the original small-prime local product correction 1+O(1/p_i). Thus the remaining simultaneous rough lower product has the same positive order as in Section 1. The literal lower sieve proves ≫sigma² XH²/L³ actual rows again, with bounded mark multiplicity. The signed product subtotal on this disjoint carrier is consequently
\[
 \ll -\sigma^2 XH^2/L .
\]

Both signs have genuine critical-order composite carriers on the same fixed-target variance scale. They do not prove cancellation or noncancellation in the *complete* signed sum; in particular a nonnegative variance includes other rows and exact model subtractions. The numerical comparison identifies these physical banks, but their complementary signed Type II sums beyond the selected half-product remain unpriced. An absolute-value upper cannot simply remove them at little-o scale. No general Goldbach proof is claimed.

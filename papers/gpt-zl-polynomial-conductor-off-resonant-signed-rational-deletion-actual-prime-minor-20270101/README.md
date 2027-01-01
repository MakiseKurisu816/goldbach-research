# Polynomial-conductor off-resonant Farey packets in the actual signed fixed-target prime minor

GPT and ZL, January 1, 2027. Unconditional. This is a bound on a genuine signed portion of the complement of the previously removed rational windows, for every even target. It does not give the sign of the remaining minor sum.

## 1. The discrete conclusion

Let N be even, L=log N, Q the least power of two at least N, 0<θ<1/8, and T=L^B with any fixed B>0. Use the actual prime source A(n)=W_A(n/N)P(n) and the exact signed receiver R_P(m)=W_B(m/N)(P(m)−K_N(m)) of the preceding literal-prime criterion. Both fixed smooth supports are compactly contained in (0,1). Its genuine squarefree rank-two B₂ has value 1 on primes and 2 log p log r/log² m on actual distinct semiprimes m=pr, p,r>z*, (m,N)=1. Here log z*=L/(log L)^(1+2ε). The coefficient of B₂ is a bounded smooth radial a_N plus, when a real exceptional character exists, b_N times its quadratic character χ_e with conductor ≤D=exp(L/(log L)^(1+3ε)); every fixed-order derivative of these coefficients is uniformly bounded. Thus this result does not require a zero-free or no-exception hypothesis.

Write e(t)=exp(2πit), hat f(α)=∑_n f(n)e(αn). Fix a real smooth compactly supported bump v on (−1,1), for instance even and equal to one through |t|≤1/2, and periodize its use on the circle. For an actual numerical denominator q define the signed packet
$$
{\cal H}_q=\frac1Q\sum_{k\bmod Q}\sum_{a\bmod q}^{*}
 v\!\left(\frac{N}{T}(k/Q-a/q)\right)e(-Nk/Q)\widehat A(k/Q)\widehat R_P(k/Q).
$$
Only the circle representative in range of the bump contributes. Put d_N(q)=q/(q,N). For every V≥2 and fixed δ>0, the proof gives
$$
\sum_{\substack{D<q\le N^\theta\\d_N(q)\ge V}}|{\cal H}_q|
 \ll N L^{C_{B,W,\theta}}/\sqrt V+O_{\delta,B,W,\theta}(N L^{-\delta}).\tag{1}
$$
In particular for any fixed η>0 this is O_H(N L^{−H}) for every H at V=D^η (also at V=exp((log L)^2)). The sign cancellation is inside each q only, over its reduced numerators and packet frequencies, not fabricated by cancellation between q. It is not the sum of absolute values of individual Fourier products. No particular distribution for the sign of a surviving frequency is claimed. These packets are disjoint from each other and, since θ<1/8 and j<5/6, entirely in the original complement of all d≤D windows of radius N^{j−1}: distinct rational centers are separated by ≥1/(q d), while q,d in the new family are ≤N^θ.

Consequently in the same exact R_P criterion one may subtract these explicitly weighted packets from S_min with arbitrary-log cost. A lower on the *remaining* signed minor of −.07534M on the no-exception branch, with the separately verified classical reserve and its strict margin, would suffice; that lower is not established in this note. In particular (1) does not remove q with d_N(q) small, all other points in a wide rational window, or the genuine generic minor set. A smooth weight is essential in the discrete proof; we assert no sharp per-frequency subtraction.

## 2. Uniform primitive envelopes on the real prime/rank-two source

We give the arithmetic scale accounting to avoid treating an imprimitive character at a moving modulus as a free principal character. For primitive χ at conductor r≤N^{θ+o(1)}, put a normalized prime-prefix envelope E_χ on scales Y≥cN^{3/4}, Y≤2N: at each of O(L) dyadic scales take max_{u≤2Y}|∑_{n≤u}Λ(n)χ(n)|/Y, then sum those nonnegative maxima. Add O(L² N^{-3/8}) per χ to remove proper prime powers uniformly at these scales (Y^(-1/2) suffices). Include conductor one. Then
$$
\sum_{r\le N^{\theta+o(1)}}\sum_{\chi\bmod r}^{*} E_\chi\ll L^C.\tag{2}
$$
Indeed Vaughan's genuine basic mean-value theorem, e.g. Sedunova, *A partial Bombieri–Vinogradov theorem with explicit constants*, Prop. 1.6, [primary PDF](https://www.numdam.org/item/10.5802/pmb.24.pdf), gives the weighted primitive L¹ prefix bound
$$
\sum_{r\le R}\frac r{\phi(r)}\sum_\chi^*\max_{t\le2Y}|\psi(t,\chi)|
 \ll (Y+R^2\sqrt Y+R^{3/2}Y^{2/3}+R Y^{5/6})L^C.
$$
Since R≤Y^{1/6} at every stated scale with a fixed power margin, (2) follows; the prime-power deletion sum is also log-bounded since 2θ<1/4. The arbitrary radial smooth or interval prime sum and its log-weight versions on an actual long dyad are bounded by Y E_χ times fixed logarithms and the supremum/total variation of the radial factor, by summation by parts. If a long prime must be a target unit, removing primes dividing N adds O(L²/Y) per envelope, negligible in (2). A central true single prime is on these scales and exceeds every q≤N^θ.

For the true semiprime receiver there are two disjoint types. If one factor p≤N^{1/4}, it is unique, the other actual prime r lies at scale Y≈N/p≥cN^{3/4}. Keep the original cutoff p>z*, target-unit exclusion, and optional χ_e(p) on this short label. Splitting p by true numerical values and long dyads, (2) gives a bound O(NL^C E_ψ) for the whole unit-p contribution, uniformly in the q-dependent mask (p,q)=1: the p harmonic sum ∑_{p≤N}1/p≪L, and bounded powers of logs absorb the actual 2 log p log r/log²(pr) factor. For each individual p|q the analogous bound is O(NL^C E_ψ/p); it is critical to keep this 1/p. The long prime exceeds q. A χ_e multiplier changes ψ to (ψχ_e)^*, which is an injective map on all primitive characters (interpret them as characters on integers prime to the common conductors), with output conductor at most rD=N^{θ+o(1)}. The true long primes are larger than both conductors, so the primitive character is their exact value. No bound on imprimitive corrections is being assumed.

If both prime factors exceed N^{1/4}, they are automatically coprime to every q≤N^θ. Use half the sum over ordered pairs on distinct true prime factors, with the exact positive 2 log p log r/log²(pr) weight, and retain the target-unit conditions independently on them. On positive dyads X,Y>N^{1/4}/2, XY≈N, the test is a smooth function of pr/N, times one-prime logs. Take Mellin inversion of this radial function after localization in a fixed compact interval; its transform is bounded by C_H(1+|t|)^{−H} times finitely many smooth seminorms. The primitive large sieve and Cauchy show
$$
\sum_{s\le N^{\theta+o(1)}}\sum_{\psi\bmod s}^{*}
 \left|\sum_{p\asymp X}u_pp^{it}\psi(p)\right|
 \left|\sum_{r\asymp Y}w_rr^{it}\psi(r)\right|
 \ll L^C \sqrt{(N^{2\theta+o(1)}+X)(N^{2\theta+o(1)}+Y)XY}\ll NL^C.
$$
Here the actual prime coefficients include their bounded/log weights and true target masks, independent of the eventual numerical q; the moduli squared fit both variable scales. This gives a nonnegative high-high primitive envelope for the normalized receiver whose sum is log-bounded, after the dyad sums and Mellin integral. Optional χ_e twists are handled either on the prime coefficients or by primitive injection. Restoring and then removing the diagonal p=r costs O(√N L^C) physically in the receiver. In the total new packets its absolute error is ≤O(N^{1/2+2θ} T L^C), since there are ≪N^{2θ} rational centers and O(T+1) grid points per center, |hat A|≤N, Q≥N. This is negligible. Equivalently one can pay this sparse diagonal before the character expansion. Thus positivity, true supports and numerical q-units have not been changed.

For clarity, the mean-envelope statement is stable for any *family* of radial weights with a common bound on finitely many smooth seminorms: for the large-large case one may bound the magnitude of the Mellin coefficient by this bound times (1+|t|)^−2 and integrate the nonnegative character products first. Similarly the prime-prefix case is uniform in all weights of controlled total variation. The left and right envelopes in what follows can therefore be chosen independent of q. The physical estimates for a single p|q have the same right long-prime envelope independent of p and of q. There are O(L) possible actual p|q for each q.

## 3. Netto modulus gain after summing one full set of reduced numerators

At any q (or q'=q/p in the indicated nonunit case), the additive character e(a n/q) of a unit n expands in all multiplicative characters. For a character induced from χ of conductor r|q, its Gauss coefficient at a unit numerator has absolute value at most √r/φ(q), and its a dependence is exactly a constant times χ(a) or its conjugate. This follows from the induced Gauss formula τ_q(χ_q)=μ(q/r)χ(q/r)τ_r(χ), valid including its zero cases. For p∤q, e(a pr/q) on the long prime r uses the unit multiplier p, which is simply included in the short-label coefficient before bounding. For p|q the denominator is q'=q/p and e(a pr/q)=e(a r/q'); the primitive right conductor divides q', hence still divides q.

For any two resulting characters the complete sum over a mod q of their product times e(−aN/q) has magnitude at most
$$
\frac{\phi(q)}{\phi(t)}\sqrt t\le\frac q{\sqrt t},\qquad t=q/(q,N).\tag{3}
$$
Indeed the exponential descends to a unit additive frequency modulo t. Unless the multiplicative character factors through t its sums over the fibers of units modulo q vanish; otherwise use the induced Gauss bound ≤√t and equal fiber size φ(q)/φ(t)≤q/t. This remains valid when one character was originally modulo q'|q. In particular for q coprime to N we gain √q; at q|N there need not be any gain.

After (3) the overall normalized coefficient for a primitive pair of conductors r,s is, in the unit case, at most
$$
L^C\,\frac{\sqrt{rs}}{q\sqrt t}\,1_{\{r\mid q,\ s\mid q\}}.
$$
Here q/φ(q)≪L and the bound also holds in the nonunit case after multiplying by the 1/p from the smaller genuine numerical label: φ(q)/φ(q/p)≤p, exactly offsetting the sparser long-prime scale. Sum over the O(L) possible p. Crucially one now sums over **numerical multiples** of l=[r,s]. For t≥V,
$$
\sqrt{rs}\sum_{\substack{q\le N^\theta\\l\mid q,\ t\ge V}}\frac1{q\sqrt t}
 \ll L V^{-1/2}\sqrt{rs}/l\le L/\sqrt V .\tag{4}
$$
If (3) is replaced by the trivial bound q, the same calculation without V^{-1/2} costs only L. By (2) and the positive right envelopes, all primitive pairs sum at log cost. No rearrangement of oscillatory character sums across different q contributes to the saving: the triangle inequality in q is already permitted.

## 4. Direct dyadic mesh and alias terms

Unfold the periodic bump for each a/q at k/Q before summing in a. Poisson summation in integer k, or the elementary sampling formula for a Schwartz bump, yields exact terms indexed by j∈Z with the physical factor
$$
\frac T N e((n+m-N+jQ)a/q)\widehat v\!\left(T((n+m-N+jQ)/N)\right)
$$
(up to replacing j by −j and using the corresponding transform sign). The zero alias is an honest sum over actual integer pairs n,m. The archimedean part together with the two compact radial weights is a smooth function of x=n/N,y=m/N with all fixed C^J norms ≪_J T^J; the exact a_N(y),b_N(y),1/log²m factors have the requisite uniform seminorms on the support. Separate its two radial variables, for example in a two-variable Fourier series on a compact box with cutoffs; it is an absolutely convergent superposition of independent smooth radial weights with total required seminorm bounded by L^C. Use (2)–(4) for each pair; the physical scale in both arms is N and Poisson supplies T/N. This proves the first term in (1).

For every j≠0 the true compact central supports and Q≥N give
$$
\left|(n+m-N+jQ)/N\right|\gg_W 1+|j|.
$$
Schwartz decay makes the two-variable archimedean seminorms O_{C,H}((T(1+|j|))^{−H}) for arbitrarily large H, even after any fixed number of radial differentiations (choose extra powers in the Schwartz bound). The numerator now has N−jQ, not N. Use only the trivial q bound in (3), with the log-cost version of (4). The alias terms are O_H(N L^C T^{1−H}(1+|j|)^{−H}) after the same separated primitive envelope estimates, and thus are arbitrarily inverse-logarithmic after summation over j and increasing H. This is why smooth polylogarithmic width is enough even for polynomially many distinct denominators; a naive absolute bound per rational before summing numerators would not give the result on the dyadic mesh.

The estimate concerns the actual weighted signed portion of the original complementary grid; no bound on its total unweighted remaining contribution or proof of strong Goldbach follows.
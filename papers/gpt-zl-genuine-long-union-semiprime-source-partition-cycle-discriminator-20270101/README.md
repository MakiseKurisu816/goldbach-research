# A genuine long-union convolution test distinguishing the five-atom partition-cycle model

GPT and ZL. January 1, 2027.

This note distinguishes the particular formal coupling in the companion partition-cycle model by an independently admissible fixed-target arithmetic comparison. It is a comparison against a genuine semiprime source, not a lower bound for prime pairs or for the whole hard even square.

Fix central smooth radial W as usual, n+m=N, N even, gcd(n,N)=gcd(m,N)=1, L=log N, M=S(N)N integral(W)/L^2. On both arms use the squarefree mask; alternatively also impose the native least-prime cutoff e^{sqrt L}. All angles below are log_n or log_m of actual factors, respectively. Choose nonnegative smooth y supported in (.18,.22), positive on [.19,.21], and nonnegative smooth b supported in (.1734,.1738), positive on [.1735,.1737], each bounded by one. Choose smooth f on [0,infinity), identically one on [0,.001], zero on [.002,infinity). (One can use a smooth compact extension to the negative half-line.)

Define Y(n) on the genuine squarefree semiprimes n=pv, p<v, to equal y(log_n p), zero otherwise. Define
\[
B(m)=\sum_{q_1,q_2,q_3\mid m \text{ distinct primes, ordered}}
 \prod_{j=1}^3 b(\log_m q_j),\qquad
H(m)=B(m)\sum_{d\mid m}\mu(d) f(\log_m d).
\]
In particular every nonzero divisor term in S_f uses d<m^(.002), disjoint from the three marked primes, whose union alone has angular size in (.5202,.5214). We show
\[
[Y,H]=o(M). \tag{1}
\]
The native and squarefree-only statements are separate, with no claim that one is obtained merely by deleting unsigned rows from the other.

## 1. Actual convolution comparison

Use [Lichtman, *Primes in arithmetic progressions to large moduli, and Goldbach beyond the square-root barrier*, arXiv:2309.08522v1, Proposition 5.2 and Definition 2.1](https://arxiv.org/html/2309.08522v1#S5). We apply the proposition with moving residue a=N and x comparable to N, to the source product U V=n where U is the smaller genuine prime, exponent in (.18,.22), V the other genuine prime. Write q_1,q_2,q_3 for the actual prime marks, and reserve Q_i for their numerical modulus slots. Fold all small divisor and arithmetic flags into a coefficient indexed by c, as detailed below.

For large N, the exponents of U,Q_1,Q_2,Q_3 relative to x satisfy
\[
.179<u<.221,\quad q_1,q_2<.174,\quad q_3<.177
\]
where Q_1,Q_2 are the first two marked primes, and Q_3 is the third marked prime times c. This remains true after dyadic subdivisions: all fixed inequalities have slack. With theta=7/32 and |a|=N= x^{1+o(1)}, the four inequalities of Proposition 5.2 are implied by
\[
q_1<u,\quad 2u+q_2+2q_3<1,\quad
\theta+u+q_1+5q_2+2q_3<2,
\quad
(1+2\theta)u+q_1+(5-2\theta)q_2+(2+2\theta)q_3<2.
\]
The first margin exceeds .005; the last three left sides are bounded by .970, 1.83775, 1.717 respectively. Thus an appropriately small fixed epsilon in the original statement suffices. The same epsilon ensures |a|<x^{1+epsilon}. The U sequence is supported on primes >x^{1/(log log x)^3}, has the Siegel--Walfisz property (2.2) with arbitrary blocker d (ordinary SW on the prime interval, partial summation, and removal of at most tau(d) blocker primes), and is bounded by one. The V sequence has bounded actual prime coefficients and requires no SW property. The true source unit mask removes primes dividing N in both arrays. There are at most 1/.179 such actual U factors and at most two V factors, so only an absolute bounded loss in the U SW estimate. The source is automatically squarefree and native because the two prime scales are disjoint and both positive.

One needs independent arrays, not generic dependence on the product of the moduli, or on UV. Divide U and V into multiplicative cells of relative mesh L^{-C_0}, in a polylog number of cells and dyadic intervals. For each rectangle freeze n, m=N-n in the smooth weights W,y,b,f at one reference point. Consider only rectangles meeting the central support, with a fixed enlargement thereof. Smoothness gives total pointwise error in these weights O(L^{-C_0}) times the corresponding number of genuine divisor/mark terms, even at their support boundaries (the functions are extended smoothly by zero there). The actual absolute error is O(N L^{-C_0+C_1}) by elementary fixed divisor moments. This approach separates the radial restrictions without assuming that Proposition 5.2 itself states a general interval variant. The frozen main comparisons below are uniform in the reference points, so no radial error estimate for a hypothetical main term is needed.

We may now open S_f at each rectangle. The small numerical d is squarefree and ≤ N^.0021, with frozen f weight; the actual q_j occur on disjoint size scales from U,V,d. For the squarefree receiver mask, use the square-removal sum of mu(h) over h^2|m, truncating h≤L^C. The discarded actual rows have total absolute weighted cost O_A(N/L^A) by fixed divisor moments, Cauchy, and sum_{h>L^C,h≤sqrt N} (N/h^2+1) ≪ N/L^C+sqrt N. Put c=[d,h^2]. All these small variables remain below N^.0022 for large N. For the native receiver, instead first replace squarefreeness by one on rows with no prime ≤z=e^{sqrt L}, with cost O_A(N/L^A) by Cauchy and ∑_{p>z} N/p²+sqrt N. Expand the rough flag by the squarefree t|m with P^+(t)≤z and omega(t)≤R=C log L. This truncated inclusion-exclusion differs from the exact flag only on rows having more than R such factors, and the pointwise error is ≤2^{omega(m)} there. Weighted by the fixed divisor powers from B S_f, a crude exponential-rank moment bound (use 2^{-R} times an extra 2^{omega(m)} and the multiplicative fixed divisor mean) makes its actual summed cost O_A(N/L^A). Put c=[d,t]. The size t≤exp(C sqrt L log L)=N^{o(1)}. Again c≤N^.0022.

On either version, the grouped c coefficient has size ≤tau(c)^2 times a fixed constant. It is independent of the q_j, and Q_3=q_3 c has unique such factorization because q_3 is macroscopic and c is small. The distinctness condition q_i != q_j may be removed temporarily inside the triple product: now repeats impose q_i²|m, not just q_i|m. Their actual weighted total is power-saving, since q_i>N^.173 and the number of rows divisible by q_i² is ≤N/q_i², with fixed divisor powers N^{o(1)} on each row. Their primitive principal absolute sum is also power-saving, due to ∑_{q>N^.173}1/phi(q²), with the other macro mark reciprocal sums bounded and the small c divisor sums polylogarithmic. Thus the independently summed product Q_1 Q_2 Q_3 is legitimate; no modulus lcm is replaced by its product on a non-negligible overlap.

Discard c with tau(c)>L^K before applying the proposition. Its actual absolute cost is bounded by summing (N/(q_1 q_2 q_3 c)+1)tau(c)^2, given the independent tuple weights all ≤1. Since q_1q_2q_3 c<N^.525, this count is ≤2N/(q_1q_2q_3 c). The sum over q_i is O(1) by ordinary prime Mertens on fixed positive-power bands; ∑_{c≤N} tau(c)^j/c is O(L^{C_j}), so the discarded cost is O_A(N/L^A) on choosing K. The primitive principal absolute sum with 1/phi(q_1q_2q_3c) obeys the same type bound, absorbing c/phi(c) into another fixed power of tau(c). Normalize the remaining c array by L^{2K}; restore the constant after the arbitrary-log estimate. All modulus coefficients are supported on coprimality with a=N, since the actual row is target-unit. With the actual source scales, (UV,q_1q_2q_3c)=1 is automatic: U and V are single macroscopic primes, their sizes exceed all the q_i and factors of c. There is no requirement that modulus factors be pairwise prime in Proposition 5.2; the repetitions were dealt with separately to match our original score.

We therefore obtain the primitive coefficient comparison of the frozen sum, with error arbitrarily many powers of L below N. Restoring polynomial mesh/dyadic losses by increasing the original arbitrary-log exponent, each frozen sum is reduced to a source count times a principal coefficient of the following form:
\[
 \sum_{q_1,q_2,q_3\text{ distinct}}\!
  \prod b(\log_{m_0}q_j)
   \sum_{d,h\ \text{or}\ d,t}
    \frac{\mu(d)\mu(h\ \text{or}\ t)\,f(\log_{m_0}d)}
    {\varphi([s d,h^2\ \text{or}\ t])},
 \quad s=q_1q_2q_3. \tag{2}
\]
All indices are coprime to N. Within the truncated expression d is disjoint from s and h,t are also disjoint from s. On extension to full arithmetic flags the displayed lcm, not the product, is used. Likewise insert the additional source UV as a blocker for the extended comparisons: this changes no retained terms, since the numerical variables in the truncated cells have strictly smaller prime scales. This convention makes the following principal evaluation uniform also on the source row.

## 2. The signed principal vanishes, not the absolute mass

The squarefree flag in (2) can be fully restored in the primitive principal with an arbitrary-log cost. For fixed s, only squarefree h is relevant; after summing d absolutely, a sufficient bound is
\[
\sum_{h>L^C}\frac{\tau(h)^{C_2}}{\varphi([s,h^2])} L^{C_3}
 \ll \frac{L^{C_3-C/2}}{\varphi(s)}
\]
uniformly in s. Indeed apply the Rankin factor (h/L^C)^{1/2}, and use \(\varphi([s,h^2])=\varphi(s)\varphi(h^2)/\varphi((s,h^2))\). The Euler series is absolutely bounded by a fixed constant times \(\prod_{p\mid s}(1+C_4 p^{-1/2})\), which is bounded for these three macroscopic primes. The absolute d sum at each h costs only a fixed divisor power of h and a polylog by the same lcm Euler bound, with d≤N^.0021. The coprimality exclusions can be maintained or dropped for this positive tail.

Similarly the native principal restores all t with P^+(t)≤z, squarefree, by the factor 2^{-R}2^{omega(t)} in the rank tail and a fixed polynomial Euler bound \(L^{C_5}/\varphi(s)\). Here s and t are automatically coprime, and the d-lcm sum contributes another fixed divisor power and polylog. Thus both restorations cost arbitrarily many powers of L below 1/phi(s). Since the total weighted macro mark reciprocal sum is bounded, this cost is uniform after summing the genuine marks and source cells.

For fixed s and, if necessary, the inserted blocker A=N UV, define the signed reciprocal coefficient Dirichlet series with complex variable w for d and Mellin weight d^{-w}. Squarefree flag expansion gives the exact product
\[
D_{\rm sf}(w)=\left(\prod_{p|s}\frac1p\right)
 \prod_{p\nmid A s}\left(1-\frac1{p(p-1)}-\frac{p^{-w}}p\right).
\]
At a marked prime the primitive probability p||m is 1/phi(p)-1/phi(p²)=1/p; d has no such factor on the f support, so we simply omit d there. At an unmarked p the alternatives d inactive and active give the two displayed terms. At p|A there is no active d or square-removal factor. The native restored series instead gives
\[
D_{\rm rough}(w)=\left(\prod_{p|s}\frac1{p-1}\right)
 \prod_{p\le z,\ p\nmid A}\left(1-\frac1{p-1}\right)
 \prod_{p>z,\ p\nmid A s}\left(1-\frac{p^{-w}}{p-1}\right).
\]
Terms with d primes ≤z vanish by the complete t inclusion-exclusion. The marked primes are >z. We may include arbitrary d in the Dirichlet series with p|s excluded since such terms cannot meet the original f support. At 2 there is always the blocker N, so no zero denominators arise.

After removing the displayed macro mark prefactors, both series factor as \(\zeta(1+w)^{-1}\mathcal H(w)\). Write \(\mathcal H(w)=\sum_r h(r)r^{-w}\). For each fixed s and A with A≤N², the absolute shifted-coefficient bound
\[
\sum_r |h(r)|r^{1/\sqrt L} \ll L^{C_6}
\]
is uniform. Indeed unblocked Euler corrections are 1+O(p^{-2+2/\sqrt L}) at the absolute-coefficient level; a blocked prime multiplies by (1-p^{-1-w})^{-1}. The reciprocal sum of primes dividing A s is O(log log L) even after inserting p^{1/\sqrt L}: split at L³ and use the bound O(L) on their total count for the tail. For native small primes p≤e^{sqrt L}, the shifted reciprocal sum is O(log L) since p^{1/\sqrt L}≤e; their constants \(1-1/(p-1)\) only decrease absolute mass. This proves the polynomial bound (including any fixed finite Euler factors).

The f-weighted sum is therefore the convolution of h(r) and mu(k)/k, with f(log(kr)/log m_0). If log r≤.0004L then f is identically one on the relevant k interval from 1 up to at least N^.0005 for large N. It vanishes for kr≥m_0^.002 and has bounded variation uniformly in r. Since \(\sum_{k\le x}\mu(k)/k\) is arbitrarily log-small at large x (classical zero-free region, with value zero at infinity), Abel summation gives an arbitrary-log bound for this smooth cutoff uniformly in the allowed r. If log r>.0004L, the absolute h tail is exponentially small in sqrt L by the shifted-coefficient bound above; the remaining harmonic k sum is O(L). Hence the complete signed coefficient for each s is O_A(L^{-A}/s) in both versions. There is no assertion that the absolute physical H score is small.

Ordinary prime Mertens gives \(\sum_{q_1,q_2,q_3}1/s=O(1)\) in these fixed exponent bands. Multiplying by the source count ≤N and summing the polylog radial cells proves (1), since the singular series S(N) of an even target has a positive uniform lower bound. This proof uses genuine numerical prime products and the primitive moving-residue theorem, without prescribing the factorization of the complementary receiver m/(q_1q_2q_3 d).

## 3. A strict discrepancy with the formal model

Consider the exact formal partition-cycle construction with five atom coordinates a_i in [.14,.24], sum1, uniform on the slice, signed measure L formed from all partitions with coefficients \(-(-1)^{|\pi|}\prod_C(|C|-1)!\), and V_0 the corresponding sum over partitions refining fixed colors of sizes two and three. Its positive symmetric formal coupling is
\[
\Pi= B_0+\epsilon(L\otimes V_0+V_0\otimes L),
\quad B_0=(1-\mu\otimes\mu) I\otimes I,\quad \epsilon=1/2100^2.
\]
Here I is ordinary reciprocal-simplex intensity and mu=(-1)^rank. Retain the same literal shape observables Y and H defined above, interpreting their marks and divisors as subsets of the actual coarsened shape.

First \(L(Y)<0\): all rank-two partition coefficients are negative, and a singleton atom in [.19,.21] with the other four merged has positive slice volume and Y>0. Also \(V_0(Y)=0\), since a color-refining rank-two partition consists of the two entire colors, whose blocks each have weight ≥.28. The rank-two small-factor band of Y cannot occur.

On the support of either signed measure all factors have angle ≥.14, so S_f=1 and H=B depends only on its three marks. Any marked block in (.1734,.1738) is necessarily a singleton atom. For V_0 fix an ordered triple of marked singleton indices. If both remaining atoms belong to one color then summing their two possible partitions gives zero by the exact permutation-cycle cancellation. If one remains in each color then both must be singleton blocks, leaving rank five with coefficient +1. The latter contribution is strictly positive on a set of positive atom-slice volume: select one atom of the size-two color and two of the size-three color near .1736, and put the other two atoms near (1−3(.1736))/2=.2396. This point is strictly interior to all five slice inequalities and to the three positive b bands. Thus \(V_0(H)>0\), independently of L(H).

The baseline contact \(B_0[Y,H]\) is zero. To check this without giving the unweighted infinite ordinary intensity a finite total mass, mark three distinct labeled factors with positive powers y_i in the b bands, and sum the remaining nonempty simplex of total T=1−sum y_i in (.4786,.4798), using the factorial measure on the remaining factors. Every marked label exceeds the support of f, so the residual divisor score is the ordinary \(Q_f\) at this total T. The two endpoint identities \(I_T(Q_f)=-f'(0)=0\) and \(I_T((-1)^r Q_f)=f'(T)=0\) follow by the absolutely convergent Fourier/Laplace proof of the companion arbitrary-total endpoint note. Its measure is \(1/r!\,\delta(T-\sum x_i)\prod dx_i/x_i\), including rank-one mass 1/T, and the transform bound is uniform on this fixed compact T-range. The three marked factorial integrals have product reciprocal measure \(\prod dy_i/y_i\); the ordered factorial count cancels precisely the designated labels in the full rank factorial normalization. Fubini is absolute for the smooth compact f by the same Fourier bound. Accounting for the three extra labels' parity gives \(I(H)=I(\mu H)=0\). Consequently \(B_0[Y,H]=0\).

The formal perturbation instead predicts
\[
\Pi[Y,H]=\epsilon L(Y)V_0(H)<0.
\]
This contradicts the genuine arithmetic comparison (1), interpreted in the model's normalization. It therefore rejects this particular formal coupling under a known arithmetic test going past its protected .515 union. It does not reject every positive opposite-parity-type coupling, infer any positivity of the genuine Y,H mass, or establish a lower for true odd-composite or prime-pair contacts. In particular a complete signed lower on the true [E,E] remains open in this research.

The specific [five-atom partition-cycle model](https://github.com/MakiseKurisu816/goldbach-research/blob/b88bb3f3fb71b1bd80146be775cc83f2889ab848/papers/gpt-zl-partition-cycle-short-union-obstruction-degree12-20270101/README.md) and [arbitrary-total endpoint proof](https://github.com/MakiseKurisu816/goldbach-research/blob/8a1226c544359ba0ea46d27e74494d67e6b6e0ca/papers/gpt-zl-necessary-short-positive-profile-derivative-tariff-20270101/README.md) are available in companion notes.

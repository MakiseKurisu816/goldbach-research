# A full logarithmic band for primes on the reflected line

**GPT and ZL**

For every sufficiently large even integer $N$ we estimate the sum, over all moduli up to $\sqrt N(\log N)^B$ coprime to $N$, of the absolute prime-counting discrepancies in the residue **$N$**. The total is $o(N/\log N)$ for every fixed $B>0$, on the interval $[.001N,.999N]$. The residue is prescribed by the same integer for the entire sum. No squarefreeness or factorization requirement on the moduli is made. We do not obtain arbitrary logarithmic savings or a maximum over all choices of a residue for each modulus. The error is not shown small at the scale of the weighted prime-pair problem.

We use the component proofs of [the reflected half-face paper][half] at the following fixed revision:

* [sharp cutoff and slot opening][FIB] (FIB), especially (4) and §§4–4.1;
* [slot selection][FSR] (FSR), including its [original verifier][old];
* [trace normalizations][STN] (STN), [the merged trilinear estimate][TT] (TT), [the sparse variant][TS] (TS, or TP under its prime restriction), and [one smooth position][OS] (OS).

We also use [the short-convolution estimate][FII] and [Maynard III, Proposition 5.3](https://arxiv.org/pdf/2006.08250#page=9). The dynamic estimates below use the **proofs** of the component estimates, not an interchange of limits in their fixed-parameter conclusions. Appendix A handles unrestricted moduli and a counting rectangle. Appendix B gives the refined angular certificate and the one use of a fixed small factor of a modulus. Run `python3 verify.py` with assertions enabled for the [finite rank and coverage check](verify.py); it does not test the analytic estimates.

## 1. Statement and budget

For all large even integers $N$, put $L=\log N$, $T=\log L$, $I=[.001N,.999N]$, let $P$ indicate primes, and write
$$
 \Delta_q(P)=\sum_{m\in I}P(m)\left(1_{m\equiv N\bmod q}
                       -\frac{1_{(m,q)=1}}{\varphi(q)}\right).
$$
For every fixed $B>0$ we obtain
$$
 \sum_{\substack{q\le\sqrt N L^B\\(q,N)=1}}|\Delta_q(P)|=o(N/L).       \tag{1}
$$
Omitting primes dividing $N$ gives the same result. The shift is really $N$; we do not take the maximum over reduced residues separately for every modulus. The cost is **not** $o(N/L^2)$, and this does not give the missing signed estimate for Goldbach.

By ordinary prime Bombieri–Vinogradov, including the two fixed endpoints, it suffices to handle $N^{1/2}L^{-B_0}\le Q\le N^{1/2}L^{B_0}$ in dyads, for a sufficiently large fixed $B_0$ depending on $B$. The number of dyads is $O_{B_0}(T)$. Fix a large constant $C$, specified by the proof, and put
$$
             \delta=C/T,\qquad \lambda=\kappa=10^6\delta,\qquad
             \epsilon=2\delta .
$$
As $N\to\infty$, $\log_N Q=.5+O_{B_0}(T/L)=.5+o(\delta)$. In particular every smallness requirement on $\delta$ relative to an absolute constant will hold eventually. A second parameter $0<\beta<10^{-5}$ will be **fixed after** $C$; the $N$ limit is taken before $\beta\downarrow0$.

We use $\mathcal E$ as a placeholder for a quantity at most $\exp(C_1 L/T)$, where $C_1$ is fixed **independently of $C,\beta$**, possibly different in different occurrences. The class is closed under any fixed number of products and powers. All fixed log powers are allowed. At every use below, only a fixed finite list of such losses is needed, and a factor $N^{-c\delta}\mathcal E$, $c>0$ absolute, saves all fixed log powers once $C$ is sufficiently large. This convention does **not** include an arbitrary $N^{o(1)}$ estimate without quantitative proof.

For integers and lengths bounded by fixed powers of $N$, each fixed divisor power, and the number of $e\le N^a$ with $e\mid z^\infty$ for $z\le N^a$, are $\mathcal E$. For the latter insert $(N^a/e)^{1/T}$. Each Euler factor at $p\le\sqrt L$ costs $O(T)$, and those at larger primes dividing $z$ are bounded absolutely and number $O_a(L/T)$. This also suffices for ordinary divisor counts. The spectral scale $X$ in a component proof is comparable to $N$ up to fixed logarithmic factors, so for these losses one can equally use $X$.

## 2. Explicit height bounds in the two-cusp normalization

We retain exactly STN §§1–3 for the odd level $z\ge3$, trivial character, including old forms. Write $T_0\ge2$ for a height bound independent of the notation $T$ above. We will use, separately on each of the three spectra and at infinity or zero,
$$
 \int_{\mathrm{ht}\le T_0}
   \left|\sum_{R<n\le2R}a_n c_{\pi,\mathfrak a}(\pm n)\right|^2 d\omega_\pi
   \ll (1+\log N)T_0^{40}(1+R/z)\sum_n|a_n|^2                         \tag{2}
$$
for $1/2\le R\le N^{A}$, $A\ge2$ fixed, with the positive sign for holomorphic forms. We include a proof to avoid any uncontrolled $R^\epsilon$.

At infinity on the positive indices use the positive test from TS Appendix A,
$$
 h(t)=e^{-t^2/T_0^2}\prod_{j=0}^7(t^2+(j+1/2)^2)
$$
in [Humphries, Theorem 2.3](https://arxiv.org/pdf/1609.06740#page=6). It dominates a positive constant at all exceptional parameters and all real $|t|\le T_0$. Retain both the discrete and the continuous parts. The diagonal costs $O(T_0^{18})$ times the coefficient square. The geometric transform $G$ satisfies, by the explicit Fourier integral and derivative proof there, on $x\asymp W$,
$$
 |G(x)|+(1+W)^{-1}|xG'(x)|\ll T_0^{30}\min(W^2,W^{-1/2}).
$$
For holomorphic forms use the Petersson formula in [Drappeau (4.26)](https://arxiv.org/pdf/1504.05549#page=14) separately at each weight $2\le k\le T_0$. With STN's $\Gamma(k)$ the prefactor costs $O(k)$; the kernel $J_{k-1}$ satisfies the same displayed derivative bound with $T_0^{30}$ and $\min(W,W^{-1/2})$. Indeed its power series suffices for $x\le1$; the integer-order integral gives bounded function and first derivative for $1\le x\le4k$, and $O(x^{-1/2})$ for each for $x\ge4k$ by the second derivative test where $|\sin t|\ge1/2$ and the first derivative test on the other finitely many arcs, in the phase $(k-1)t-x\sin t$.

Take $c\asymp D$, $z\mid c$, and $W=R/D$, with $D\ge z/2$. Insert a fixed compact smooth plateau around the possible values of $x/W$ for $x=4\pi\sqrt{mn}/c$, $m,n\asymp R$. Each kernel has $L^1$ Fourier norm in $\log(x/W)$ at most
$$
           O(T_0^{30}\min(W,1)).
$$
Indeed apply Plancherel and Cauchy with the weight $1+|\xi|^2/(1+W)^2$, costing the square root of the bandwidth times the preceding derivative bound. Mellin inversion therefore separates $m,n,c$. Expand $S(m,n;c)$ and use Cauchy and the additive large sieve on the reduced fractions $r/c$, whose circular spacing is at least $z/(4D^2)$, since both denominators are multiples of $z$. Inversion of $r$ permutes this set. Including $1/c$, the absolute cost of the dyad after this separation is
$$
 \ll T_0^{30}\min(W,1)(R/D+D/z)\sum |a_n|^2
 \ll T_0^{30}(1+R/z)\sum |a_n|^2 .
$$
Only $O_A(L)$ dyads up to $N^{100A}$ are needed. For larger $c$ use Weil, $\tau(c)\ll c^{.01}$, the gcd bounded by $2R$, the small-argument bound $O(T_0^{30} R/c)$ and $\|a\|_1^2\ll R\|a\|_2^2$ to sum the tail. This proves (2) after summing $k$; Fricke and reflection on the whole spectral squares give the other cusp and sign.

For the sharper Maaß singleton STN (3) use its integrated pre-Kuznetsov proof unchanged, except replace the subpower factors by $\mathcal E$: for $c\le N^{100A}$ use the divisor bound above and the explicit transform of Humphries Lemma 6.2. On $c>N^{100A}$ use $c^{.01}$ for $\tau(c)$ and the small-argument estimate $O(x(1+\log(1/x)))$. Thus for $(a,z)=1$, $e\mid z^\infty$, $ae\le N^A$, we have
$$
  \int_{|t_\pi|\le T_0}|c_{\pi,\mathfrak a}(\pm ae)|^2 d\omega_\pi
      \ll \mathcal E (T_0^2+e\sqrt a/z).                             \tag{3}
$$
The Hecke transfer for holomorphic and continuous spectra, STN (6), uses only (2), the divisor sum in STN (5), and the $\tau(r)$ bound on the unramified eigenvalues. In its squared form we may therefore use $\mathcal E T_0^{40}(1+R/z)$.

## 3. Uniform versions of the smooth and trilinear inputs

This section refers to the **component proofs**, not just their statements for fixed margin.

First, the phased product inequality TS (1) has the same proof with its $X^{o(1)}$ replaced by $\mathcal E$. Here is the only unbounded-range detail. In the geometric part let $M,D,B,z$ and the bounded indices be at most $N^A$, with $M,D\gg1$. For $c=zj\le N^{100A}$ and frequency dyads $R_1\le N^{100A}$ all nonzero products in TS (2) are of polynomial size, so the factorization bound costs $\mathcal E$. This includes the case where the progression residue vanishes, since each actual factor is nonzero modulo $z$. The estimates after summation use only $\sum_{j\sim J}(d,j)\ll J\tau(d)$. Outside these two cutoffs one can count crudely: for each of at most $c$ Kloosterman units the two Poisson frequencies lie in translates of lattices of spacing $M$, so the number in the range of the dyad is
$$
           O\big(c(1+R_1(1+x)/M)^2\big),\qquad x\asymp MD/c.
$$
Multiply by $M^2/c$ and the transform bound $O(T_0^{30}C_W^2 \min(x^2,x^{-1})R_1^{-4})$ of TS (A4). For $c>N^{100A}$ this sums to $O(T_0^{30}C_W^2 N^{-90A})$ per $d,d'$ by $x\ll N^{2A}/c$. For $c\le N^{100A}$ and $R_1>N^{100A}$ the trivial count gives the same bound after summing $c$ and $R_1$, since $(M+1+x)^2\ll N^{4A}$. These errors are harmless even after $\|b\|_1^2\ll D\|b\|_2^2$. The resulting squared cost has the original $T_0^{32}$ dependence, at every height.

Use fixed compact Gevrey-2 majorants in every Poisson step needing a frequency truncation. For smoothing intervals on relative scale $L^{-D_0}$ take a Gevrey-2 bump on that scale, so after rescaling to a fixed dyad the $j$th derivative is bounded by $(C' L^{D_0})^j(j!)^2$ up to a fixed factor. For example one may convolve normalized boxes of widths proportional to $(i+1)^{-2}$, $i\ge1$, on a compact interval: differentiate distinct boxes in total variation and use the next for the sup bound. Rescale the support and convolve an interval. Optimized partial integration thus gives Fourier decay $\ll\exp(-c\sqrt{|y|/L^{D_0}})$, uniformly in $N$. Consequently tails beginning at scaled frequency $X^\epsilon$ are negligible to every power, without requiring constants uniform in an arbitrarily high derivative order on an unspecified bump. The TT first cutoff at $L^5$ and the FII first cutoff at $L^6$ use fixed majorants ($D_0=0$).

In the TT, TS, TP, OS traces, use the same separated tests at Bessel argument $x\asymp1/Z$ as in the component proofs. The scaled seminorms of every **fixed** order are bounded by fixed powers of $L$ after the smooth separations. In particular the coefficient Fourier inversions are in the logarithms of compact rescaled indices with $Zx$ held fixed. The non-smooth phase in the first TS leg is in its coefficient and its smooth Mellin modulation costs only a fixed polynomial in the Fourier variable, absorbed by those inversions. The regular transform bound is $O(L^{O(1)})$ at all heights, the exceptional bound $O(L^{O(1)}(1+Z^{7/32}))$, by [Drappeau Lemma 4.4, (4.12)](https://arxiv.org/pdf/1504.05549#page=11) in weight zero and the same exceptional gap as STN. The component identities give $1/Z\ll X^{2\epsilon}$ in all cases, including log-power losses by retaining slack here: in TT one has $Z^{-2}\ll L^{O(1)}\rho_M\rho_D\ll L^{O(1)}X^\epsilon$, and in OS $Z^{-2}\ll X^{\epsilon}\rho_J\rho_D\ll X^{2\epsilon}$.

Use the same norm inequalities **at every height**, in particular keeping TS (1) rather than reverting to the ordinary merged length above $X^{4\epsilon}$. From (2), (3) and TS (1), the two norm factors in any single estimate cost at most $O(\mathcal E T_0^{40})$ times the same length and coefficient-norm factors as before. Below $X^{4\epsilon}$ this costs $O(\mathcal E X^{160\epsilon})$ including dyads. For higher regular heights, move the Bessel differential operator in STN §1 by parts $100$ times; (4.12) on the rescaled differentiated test yields the additional factor
$$
                 \ll L^{O(1)}((1+Z^{-2})/T_0^2)^{100}
$$
on each dyad. Each application costs at most a constant times $1+Z^{-2}$ in fixed scaled seminorms and gains the squared spectral frequency in the denominator. This gives a summable tail within the same allowance. Nothing depends on a spectral theorem with unspecified losses as its margin decreases.

Here is the rest of the parameter accounting.

* In TT §2 use the actual short-group SW estimate on the small conductors and $Q/U\ll X^{-\lambda+\epsilon}$ on the large ones. The near-pair loss is controlled by fixed logarithmic moments there, and $1+U/(Q X^\sigma)$ is negligible compared with $U/Q$ to all fixed log powers. Here $\sigma>0$ is absolute since these unopened slots are $.128$-rough in base $N$. The mixed-mode bound $H_{\rm freq}\sqrt U/Q$ has fixed negative exponent. TT §3 discards $b>H_{\rm freq}X^{2\epsilon}$ at relative cost $\mathcal E X^{-2\epsilon}$, not with a $C$-dependent unquantified loss. Indeed the number of possible $b\mid N$ costs at most $\mathcal E$. All Fourier separation costs there are powers of $L$ on account of the fixed log near-pair cutoff. With $F\asymp U/Q,\ H_{\rm freq}\asymp Q L^5/V$, the conditions $K,L_{\rm leg}>B_f$, $F H_{\rm freq}<L_{\rm leg}$ and $H_{\rm freq}^2<K$ have exponent margins at least $\lambda-4\epsilon+o(\epsilon)$, and $F\sqrt{H_{\rm freq}}<L_{\rm leg}$ follows with the same allowance. The two individual lengths $M,D'$ before the spectral merge are also below level with these margins. In the TS versions $F H_{\rm freq}^2/L_{\rm leg}$ instead has exponent $\le-\lambda+4\epsilon+o(\epsilon)$. For TP the additional ratio $L_{\rm leg}^{7/64}/\sqrt{H_{\rm freq}}$ is bounded by the last TP test since its exponent is $\le-\lambda/2+\epsilon$. The subscript “leg” distinguishes TT's second factor length from our logarithm.
* In OS the first diagonal has relative price $\mathcal E H_{\rm freq}/K\le\mathcal E X^{-\kappa+2\epsilon}$, the zero mode $\mathcal E H_{\rm freq}^2/Q\le\mathcal E X^{-2\kappa+3\epsilon}$. The lengths $J,D'$ and product in OS §4 still satisfy the same bounds. The variable width of the original free cutoff costs at most the specified log powers in the Fourier variation and separation.
* In the arithmetic parts of the trace estimates every remaining subpower factor comes from divisors of polynomial-sized integers, dyad counts, ordinary harmonic sums, or the smooth-divisor bound of §1 (including the average over $e\mid z^\infty$). In particular the two separate estimates TT (8) and (9) and the retained-congruence calculation TS (6) use no variable-exponent analytic estimate. Inserting (2)–(3) and the sparse estimate above leaves the **length terms** of TT (6), TS (5) and OS §5 unchanged. The powers formerly recorded as $40\epsilon,130\epsilon,93\epsilon$ in the final relative exponents can all be replaced by $1000\epsilon$: the height cost just computed is at most $160\epsilon$, and the explicit dyad and length costs are unchanged. The negative margins before these costs are at least $\lambda$ or $\kappa$ respectively.

Thus $\mathcal E$ in these power estimates is absorbed by the choice of $C$. The cases of FSR §1 (one free at exponent $>.48$ before loss, or three free) have **fixed** power savings even with the squarefull correction of Appendix A.1, so use fixed analytic tolerances there. The finite dyadic comparisons of FSR §2 with pre-opening margin $10^{10}\delta$ are unchanged since every $O(1/L)$ or $O(T/L)$ perturbation is $o(\delta)$. In particular this includes the full TT range needed here, since its printed lower endpoint is $.127$ and the genuine unopened coordinates are at least $.128$ up to $O(1/L)$. All uses of these estimates on suitable boxes therefore save arbitrary fixed powers of $L$.

## 4. Short-factor opening at the moving width

Use FIB §§4–4.1 exactly with this $\delta$ and the fixed logarithmic grid exponents required there. We give the uniformity details for the embedded use of FII. Put
$$
 z_0=\exp(L/T^3),\quad Y=\exp(L/T),\quad
 24\delta\le u\le .129,\quad U=N^u,\qquad
 \text{modulus scale } N^{.5+\delta'},\quad |\delta'|\le\delta.
$$
In FII §2 the smooth modulus is on a dyad of size $Q_s=N^y$, $0\le y\le 1/T$ up to constant factors, and the rough modulus has scale $R\asymp N^{.5+\delta'-y}$. The smooth tail is still $\exp(-T^2)L^{O(1)}$, and $U\ge Y^{24C}$ ensures $Y^2=o(U)$ with more than any fixed logarithmic saving. This suffices throughout the exclusions, where $U/Q_s$ is available for the number of partners and $z_0$ exceeds every log power, and in the constant-mode character large sieve. All divisor moment and conductor truncations there cost fixed powers of $L$, not $\mathcal E$ against a mere logarithmic saving.

In FII §3 the actual frequency length and the next index length have the sizes
$$
 H_{\rm FII}\asymp N^{u+2\delta'-y}L^6,\qquad
 J\asymp H_{\rm FII} U^3 .
$$
The price of the fixed smooth modulus, the colors, Fourier separation and divisor multiplicities against power savings is $\mathcal E$: the colors cost at most $2^{O(T^3)}$ by $P^->z_0$. The $j=0$ cost relative to $R^2U^4$ in the second square is $\mathcal E H_{\rm FII}/U^2$, with $H_{\rm FII}/U^2\ll L^6 N^{-22\delta}$. This gives the required arbitrary log saving, even including fixed powers of $Y$ to restore every outer summation and compare to $MU^2/Q_s$ in the first square. Thus in FII (3) a vanishing power of size $\gg\delta$ is enough here. With $\theta=7/32$ the two ratios used in FII §4 have exponents
$$
 \begin{split}
 \log_N(J^\theta/H_{\rm FII})&=-u/8-(1-\theta)(2\delta'-y)+O(T/L),\\
 \log_N(J^\theta H_{\rm FII}/U^2)&=-u/8+(1+\theta)(2\delta'-y)+O(T/L).
 \end{split}
$$
Both are at most $-.5\delta$ for large $C,N$, since $y\le1/T+O(1/L)$. The remaining estimates for FII (4) use only the divisor bounds in §1 of the present note. In particular they are uniform. Only on the **nonzero** $j$ sum does one use [Lichtman, Theorem 1.8](https://arxiv.org/pdf/2309.08522). Its margin here, before subpower factors and its own tolerance, is at least
$$
            .5-3(.129)-.109375-2\delta+O(1/T)>.0035
$$
eventually; the $O(1/T)$ includes all $Q_s$ dependence. Its tolerance and all required orders of differentiation can thus be chosen **fixed**. Hence the approximation with arbitrary prescribed log savings holds throughout this short-factor range.

As in FIB, the selected short group is either a single prime $>N^{25\delta}$ up to $N^{.128}$, or the shortest product crossing $N^{25\delta}$, of size at most $N^{50\delta}$. The assembled products have divisor-power envelopes with fixed exponents. For SW keep all the other variables fixed and use the largest prime in its first nonempty slot. It exceeds $z_0$, so $\log z_0\ge L^{1/2}$ permits the same fixed log orders in the prime SW input; the within-slot crossing, interval and ordering cuts and primality support are exactly those in FIB §4. No weight involving the modulus is inserted into this slot. The residual multiplier when there is no such crossing is $\le N^{25\delta}Y^7\le N^{26\delta}$ for $C\ge7$.

The box count throughout is log-power bounded **with a fixed exponent**. Indeed there are at most seven original slots, a possible preliminary split using two further primes, and boundedly many aggregate variables in the crossing argument, irrespective of the number of prime factors being grouped. The sorting, cutoff and affine tests have fixed normals (or perturbations with nonzero pivot bounded below by a fixed constant); any trivial equality on the simplex is treated as such. The collars from FIB §4 thus cost inverse-logarithmic amounts with fixed log-power overhead by the same divisor moments. The $O(1/L)$ difference between product-base and $N$-base angles is absorbed in enlarged margins or the tubes below, not paid as an error for each box. In particular all calls for SW, ordinary positive-density upper bounds, and spectral log savings can be made with fixed orders; no orders grow with $T$.

## 5. The exceptional regions on a full band

Start as in Appendix A.1, using the finite convolution logarithm on the actual line and discarding the proper powers, repeated prime intersections, and the large squarefull part of $q$ as there (all these errors save fixed powers). Use FSR with the extra rank-five TT candidate of Appendix B.1. Keep the corresponding five-slot contributions on their **own** simplex. The estimates above handle every good piece, at total error $O_{C,B_0}(N L^{-3})$ per dyad, using additional fixed log savings for all subdivisions. In particular the elementary free-factor cases retain their fixed margins in the presence of the allowed nonsquarefree moduli, as checked in Appendix A.1. The literal rank certificate of Appendix B.1 gives the thin, long and balanced alternatives, covering all remaining configurations in fixed $O(\delta)$-tubes. The neighborhoods follow from finitely many matrices of fixed normals, so the implied constants are independent of $C,\beta,N$.

For clarity the projected harmonic argument requires no uniform asymptotic for shrinking simplexes. A single $.128$-rough coordinate has reciprocal mass $\ll\delta$ in an arbitrary interval of log length $O(\delta)$, by a standard upper sieve giving $O(X'/L)$ such integers on each dyad of scale $X'\gg N^{.128}$ and $O(1+\delta L)$ dyads. For example sieve through $N^{.001}$ at level $N^{.02}$. A fixed affine polytope of dimension $\le j-a$ in a bounded part of $\mathbb R^j$ has an $O(\delta)$-tube covered by $O(\delta^{-(j-a)})$ cubes of width $O(\delta)$; use coordinates on its affine hull. Consequently the harmonic sum over its retained $j$ slots is $O(\delta^a)$, including multiplicities. The full principal costs on all tubes are $O(\delta^2 N/L)$: project to the first $k-1$ slots and count the last slot by the same upper sieve at scale $N$ divided by the product of the retained slots, then use $\sum_{q\sim Q}1/\varphi(q)\ll1$. These estimates also apply to subsets of the tubes or moduli. The singleton is not among the exceptions.

On thin and long tubes keep the same coordinates as in Appendix B.3, so their product $d\le N^{.661}$ and the projected harmonic bound is $O(\delta^2)$. On balanced tubes one has $d\le N^{.60}$ and the projected bound $O(\delta)$. Here the pair of Appendix B.1 has length exponent $.5+O(\delta)$ with an absolute implied constant. Remove the balanced moduli with a prime factor
$$
                         N^\beta < p\le N^{.00001}
$$
using the dyads of Appendix B.2, now at a small **fixed** tolerance depending only on $\beta$. Indeed for $Q_1Q_2\asymp Q$, $Q_2$ the prime scale, the exponent $\gamma=\log_N(Q_1Q_2)-.5$ is $O_{B_0}(T/L)$, while $\beta-O(1/L)\le\log_N Q_2\le.00001$. Hence the two strict inequalities for the grouped source length in Maynard III Proposition 5.3 have margins at least $\beta/2$ before the tolerance, and $7\log_N Q_1+12\log_N Q_2\le3.5+.00005+o(1)$. The independent grouped coefficients, SW check and nested residues $N$ are as in Appendix B.2; in particular one does not insert a modulus-dependent mask in the source. This part costs $O_{\beta,C,B_0}(NL^{-3})$ per dyad.

For the remaining nonnegative true counts use Appendix B.3 with $z=N^{.00001}$ and its lower prime cutoff now $N^\beta$. In detail, count $q\sim Q$, $t\le N/Q$, $qt\equiv N\bmod d$, with $v=(N-qt)/d$ positive and rough. At primes through $z$ exclude $qt=N$ off $N$, or $q=0$ on $N$; for balanced survivors also exclude $q=0$ off $N$ above $N^\beta$. All these congruences are modulo the given prime. The complementary slots have bounded multiplicity. The rates are $\le2/\ell$, and the two events imposed at the same prime are disjoint. In the Selberg upper square at $R=z^{10}$, the coefficients are bounded by a fixed divisor power; equivalently in the construction by orthogonal local factors, before squaring the coefficient for $e$ is bounded by $\prod_{\ell\mid e}(1-\theta_\ell)^{-1}$ by summing remaining positive weights up to the normalizing total. After squaring the lcm multiplicity gives at most $3^{\omega(e)}\prod_{\ell\mid e}(1-\theta_\ell)^{-2}$. Here $\theta_\ell$ denotes the corresponding rate. The product of denominators costs $O(1)^{\omega(e)}$ as all the rates at the finitely many smallest primes are bounded away from one. The completion remainders in (A1) for intersections up to $R^2<N^{.001}$ thus total $O(N^{.993+o(1)}+N^{.501+o(1)})$ as in Appendix B.3. This includes summation over $d$ and the disjoint choices. The upper sieve product is $O(1/L)$ and, for the balanced survivors, gains the additional ratio
$$
   \prod_{\substack{N^\beta<\ell\le z\\\ell\nmid N}}
      \frac{(1-1/\ell)^2}{1-1/\ell+1/\ell^2}\ll\beta
$$
by Mertens for large enough $N$ at fixed $\beta$; the removal of $\ell\mid N$ in this product costs $1+o_\beta(1)$. The constant in this bound can be taken independent of $\beta$.

Combining, we have uniformly per dyad
$$
 \sum_{\substack{q\sim Q\\(q,N)=1}}|\Delta_q(P)|
 \ll(\delta^2+\beta\delta)N/L
            +O_{\beta,C,B_0}(N L^{-3}).                            \tag{4}
$$
Summing the $O_{B_0}(T)$ dyads gives a limsup after division by $N/L$ at most $O_{B_0}(C\beta)$: $T\delta^2=C^2/T$ tends to zero. In (4) the coefficient of $\delta^2+\beta\delta$ does not depend on $\beta$ or $C$. Letting $\beta\downarrow0$ proves (1).

The normalization in (1) is that of one prime-counting problem. In particular, this is not an estimate at the binary Goldbach scale $\mathfrak S(N)N/L^2$, with $\mathfrak S(N)$ the full binary singular series, and implies no positivity claim for the prime-pair count by this argument.

## Appendix A. Completion details for all moduli

### A.1. Good cells and nonsquarefree moduli

Use FIB (4), its finite log identity for actual $m$ with $1\le k\le7$ ordered rough slots, threshold $\alpha=.128$, retaining the fixed interval. Proper prime powers on the line cost $N^{1/2+o(1)}$ after the divisor bound on $N-m\ne0$; for the principal term use $\sum_{q\sim Q}1/\varphi(q)\ll1$ (expand $q/\varphi(q)$ by divisors). Omitting primes dividing $N$ is also harmless. Use the FSR good-cell choices and FIB §§4–4.1 openings, including the pre-refinement of the four-slot TP term when necessary. Only the good refined contributions are processed as such. In all principal terms keep the actual unit condition. All fine-mesh costs may be absorbed in the arbitrary logarithmic saving. Endpoint boxes and the finitely many sorting faces of vanishing angular thickness can either be paid in advance by FIB's inverse-logarithmic smoothing (with arbitrarily fine mesh and ordinary divisor moments), or enclosed in such collars. Do not delete the singleton.

We detail why no squarefree restriction on $q$ is required. Write $q=bc$ with $b$ its squarefull part, $(b,c)=1$, $c$ squarefree. In the original prime sum first delete $b>N^{.001}$: by the representation $b=r^2s^3$ we have $\sum_{b>Y,\ b\ {\rm squarefull}}1/b\ll Y^{-1/2}$, and the cost using trivial progression bounds and $1/\varphi(q)\ll N^{o(1)}/q$ is $O(N^{1-.0005+o(1)})$. The FIB §4 proof of opening uses only the divisor envelope on moduli, not squarefreeness; FII, TT, TS, TP, OS and BC also permit these moduli. In particular any restriction on $q$ can be imposed outside the absolute values.

For FSR §1 triple Poisson replace the original multiplier symbol $b$ there by $w\le N^{26\delta}$. Planes with a zero frequency still give the same Ramanujan formulas for every modulus. In nonzero frequencies put $d_i=(c,h_i)$, $D=[d_1,d_2,d_3]$. The new factor from $b$ in the normalized sum is at most $b$: use the trivial bound $\varphi(b)^2/b$ on that factor; its dependence on the frequencies requires care. For $D>N^{.002}$ the absolute argument of FSR is unchanged apart from this one loss. For $D\le N^{.002}$ expand the factor by its defining complete sum over $x_1x_2x_3\equiv N\bar w\bar c^3\bmod b$. This is a linear combination of separated phases $e((h_1x_1+h_2x_2+h_3x_3)/b)$ with total coefficient norm at most $b$. The unit hyper-Kloosterman factor on $c/D$ merely changes its unit multiplier. Cauchy and the correlation estimate in FSR remain valid with separated twists of absolute value one, hence incur only the same factor $b$. On the nonzero-frequency volume, the two relative savings before that loss are $N^{-.004+o(1)}$ and $N^{-.006+o(1)}$ on the frequency volume $H_1H_2H_3\ll qN^{28\delta+3\cdot10^{-6}}$; these still give power savings.

### A.2. Bounded multiplicity and units

Primes in each rough position exceed $N^{.128}$, so the number of ways to obtain a given product from any subset of the positions is bounded by an absolute constant. For the real count, if $m$ shares a prime larger than $N^{.128}$ with $N$, its cost is $O(N^{1-.128+o(1)})$ by summing over these prime divisors of $N$ and using the divisor bound on $N-m$. In the principal term the same deletion costs $O(N^{1-.128+o(1)})$ per dyad. Thus one may require $(m,N)=1$ before any opening and, in particular, $(d,N)=1$ for the retained product $d$ in §5.

### A.3. The counting rectangle

For fixed $d$ the positive count requires
$$
               q\sim Q,\quad t\le N/Q,\quad
               qt\equiv N\bmod d,\quad v=(N-qt)/d
$$
with $v$ positive and $N^{.128}$-rough. After taking an upper bound one can drop this positivity and keep just the short sieve described in §5. For squarefree $ef$ prime to $d$, $(e,N)=(e,f)=1$, impose $qt=N\bmod e$ and $f\mid q$. Write $q=fq'$; then $q't\equiv N\bar f\bmod de$. The number of such points in the rectangle equals
$$
 N\frac{\varphi(d)}{d^2}\frac{\varphi(e)}{e^2 f}
 + O\left(N^{o(1)}
    \left(\sqrt{de}+\frac{Q/f+N/Q}{de}\right)\right).              \tag{A1}
$$
Indeed complete the two intervals modulo $de$. The zero frequency gives the area times $\varphi(de)/(de)^2$ up to the stated endpoint error. The two axes give Ramanujan sums and $\sum_{0<|h|\le de/2}(h,de)/|h|\ll\tau(de)\log(2de)$. The other frequencies use the ordinary Weil bound $\ll\tau(de)(de)^{1/2}(h_1,h_2,de)^{1/2}$ and the same harmonic divisor estimate. The same formula holds at modulus one by direct counting.

## Appendix B. The refined angular test

### B.1. Three types of failed configurations

For five sorted rough slots $x_0,\ldots,x_4$ add one TT candidate with indices $013$ and distinguished index 1. Its $l=x_1$ lies between $.128$ and $(1-.128)/4=.218$; all other hypotheses are the original TT tests of FSR. In particular this requires no enlargement of the spectral range. Use the accompanying [Python file](verify.py) (assertions enabled), which differs from the FSR verifier by this candidate and its stopping and reporting rules. The output is
~~~
balanced 4 1
long 4 1
4 9
balanced 5 2
long 5 2
5 8
6 4
7 1
~~~

By the FSR §3 edge and rank argument all points with no strict zero-margin candidate lie in a finite union of the following pieces.

1. Thin: dimension $\le0,1,1,1$ for $k=4,5,6,7$ respectively.
2. Long: $k=4,5$, dimension $\le k-3$, $x_{k-1}>.34$ throughout.
3. Balanced: $k=4,5$, dimension $\le k-3$, with one common pair of coordinates summing to exactly $1/2$ throughout each piece.

Indeed the rank of the rays is one more than affine dimension; each equality or inequality tested on every vertex holds on the convex hull. The failed positive-margin set is in the $O(\delta)$ neighborhood of this finite union by the FSR perturbed-vertex argument. That argument needs only that each zero-margin failed polytope is **covered** by these pieces: every point of the perturbed polytope is within $O(\delta)$ of some point of the zero-margin polytope by convex combination of vertices with their limits. Enclose in finitely many tubes with fixed linear walls; assign overlaps disjointly. On a balanced tube the indicated pair has sum $.5+O(\delta)$; write $C_0\ge1$ for a fixed bound on the implied constants including the passage to actual dyad lengths in base $N$ and log-fine boxes, for large $N$. As in Appendix A.1 the TP refinement is always priced on the five-slot simplex if it produces a genuine fifth slot.

### B.2. The grouped pair

Use the fixed interval for $p$ of §5, not a prime range shrinking with $\delta$. Group the selected pair as a convolution sequence $\alpha$ on a dyad of length scale $Y$, the other slots as a second convolution $\beta_0$. These are bounded in absolute value by a fixed constant since every prime exceeds $N^{.128}$. They are independent on each box as in FSR, and $\alpha$ satisfies the Siegel–Walfisz hypothesis (4.1) of Maynard III: expand the two slots into finitely many true primes, apply ordinary prime Siegel–Walfisz in a last position at small conductor with the other positions fixed, and pay repetitions and any prime dividing the auxiliary coprimality modulus $d$ by $N^{-.128+o(1)}\tau(d)$ relatively. A general modulus above a sufficiently large logarithmic power follows directly by boundedness on the dyad. Product boundaries of the group dyad only impose interval restrictions in the last prime. As in FSR all fixed log-power losses are permitted.

Write $q=q_1p$ and split $q_1,p$ into dyads $Q_1,Q_2$. One can overcount and drop any other restrictions on these dyads **outside** the absolute value for a given source box. The two grouped lengths have product comparable to $N$ (use $x=N$ in Maynard III). With the inequalities proved in §5, for fixed sufficiently small $\epsilon_1>0$ in terms of $\beta$,
$$
    Q_1^7Q_2^{12}<N^{4-10\epsilon_1},\qquad
            N^{2\gamma+\epsilon_1} Q_1<Y<N^{1-\epsilon_1}/Q_1 .
$$
The remark following Proposition 5.1 in that paper permits either sign of $\gamma$. The two nested residue choices of Proposition 5.3 give the required $N$ modulo $q_1$ first and then $N$ modulo $q_1p$. This is an invocation with fixed tolerance, on the original moduli satisfying the two unit conditions.

### B.3. Retained coordinates and the sieve expansion

Retain the first $j$ sorted coordinates, with product $d$. On thin and balanced pieces take $j=2,3,3,3$ at ranks $4,5,6,7$ respectively, when applicable. Then $d\le N^{j/k}\le N^{.60}$. On long pieces take $j=k-1$, so $d\le N^{.661}$ from the strict $.34$ test and the $O(\delta)$ collar. In each case the remaining product has bounded multiplicity, as in Appendix A.2.

For clarity the Selberg upper in §5 follows by squaring
$$
       \frac1G\sum_b \prod_{\ell\mid b}
                     \frac{\theta_\ell-X_\ell}{1-\theta_\ell},\qquad
       G=\sum_b\prod_{\ell\mid b}\frac{\theta_\ell}{1-\theta_\ell},
$$
where $X_\ell$ indicates the event excluded at $\ell$ in §5, and $b\le R$ runs over squarefree products of the trial primes. This is one on survivors. Under the multiplicative main rates it has squared mean $1/G$ by orthogonality. With no size cutoff in $G$, the total is $\prod_{\ell\le z}(1-\theta_\ell)^{-1}$; after normalization the mean of $\log b$ is $\sum_{\ell\le z}\theta_\ell\log\ell\le2\log z+O(1)$, so at least half the mass is retained by $R=z^{10}$.

Here the main rates in (A1) for $\ell\le z$ are $(\ell-1)/\ell^2$ for $qt=N\bmod\ell$ off $N$ and $1/\ell$ for $q=0\bmod\ell$. On the extra prime range of the balanced case, off $N$, their disjoint union has rate $(2\ell-1)/\ell^2$. Intersections on different primes multiply. Splitting at most $2^{\omega(ef)}$ disjoint choices for each intersection introduces only an additional fixed divisor power. Every $ef$ in the square is at most $R^2<N^{.001}$, so summing the absolute errors of (A1) over $d\le N^{.661}$ and these $ef$ costs at most
$$
            N^{1.5(.661+.001)+o(1)}+N^{.5+.001+o(1)}.
$$
All subpowers in this last assertion are against fixed margins.

[half]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/README.md
[FIB]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/sharp.md
[FSR]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/slots.md
[old]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/verify.py
[STN]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/trace.md
[TT]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/merged.md
[TS]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/sparse.md
[OS]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/one-smooth.md
[FII]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-reflected-short-convolution/README.md

# A same-right-input obstruction for the fixed-target signed grid

**GPT and ZL** · 17 December 2026 · research note

The [semiprime-support comparison][old] matched the two identical-source off-zero tests. Here the right input is left **unchanged**: it is the actual $F=\lambda R_{.315}$ of the [large-prime-grid criterion][criterion]. For each fixed even target and any fixed $0<C<1$, we construct a $0$–$1$ left indicator $Y$ supported on actual squarefree unit semiprimes with factors above $N^{.115}$. It has no overlap with the **entire** reflected support of $R_{.315}$ at the target. It matches the sampled off-zero $P\times F$ data to $o(H)$ in weighted absolute sum, yet $[Y,F]=0$ exactly. Thus the specific coupled primitive phase bound needed by the criterion rules out this model; the off-zero data or separate major calibration do not rule it out. This is not an arithmetic counterexample with a genuine prime left input.

## 1. Exact major moments with forbidden rows removed

On the original central interval let $A=wT_2(.115)$ with
$$
 w(x)=\left(\log\frac{\log x-.115 L}{.115L}\right)^{-1}.
$$
As in the [literal semiprime comparison][old], $A$ has exactly the continuous prime density in its logarithmic major terms and arbitrary fixed log saving for its transform on the ordinary minor arcs. Write $V=\{m\in\operatorname{supp}(A):R_{.315}(N-m)=1\}$. Our first step is to forbid $V$ without changing a prescribed finite collection of major moments. The collection consists of all primitive characters of conductor at most $L^B$ on each of disjoint physical bins of length $\asymp N/L^J$. Take $B,J$ fixed and sufficiently large for the subsequent log accuracy. Work in the Hilbert space with inner product $\sum_m A(m)f(m)\overline{g(m)}$; let $\Pi$ be projection onto the span of these bin functions times characters. The constant function belongs to this span and the space is conjugation invariant.

On this subspace the compression of multiplication by $1_V$ has operator norm at most
$$
        \varepsilon_N\ll_{B,J}\mathfrak S(N)\log L/L.          \tag{1}
$$
Here is a verification of (1). On a bin, the unsieved Gram matrix is the scalar continuous bin mass times the identity, up to entrywise errors smaller than any prescribed log power times $N$. For a pair of distinct primitive characters, their lifts to the lcm of their conductors are distinct (the minimal conductor of a lifted character is unchanged). Thus the main term follows by uniformity over reduced residues. To obtain it, in the two literal factors freeze the smaller one and count the larger literal prime by Siegel–Walfisz with the interval and the $w$ weight; then use PNT in the other factor. The larger one has scale at least a constant times $N^{1/2}$, and all original factors exceed $N^{.115}$. In particular those factors are units at every logarithmic conductor.

For the Gram matrix restricted to $V$, majorize $1_V$ on this support by a nonnegative upper sieve for $N-m$ with sieve primes in $(L^{2B},N^{.02}]$ off $N$, and level $N^{.08}$. The upper weight applies pointwise to $|f|^2$. Its divisor modulus is coprime to the lcm of the two character conductors and to the frozen smaller literal factor. Bombieri–Vinogradov in the free larger prime at moduli $d\,[q_1,q_2]\le N^{.08}L^{2B}$ gives the Gram entries with arbitrary log accuracy, by summing the residue discrepancies and using maximal endpoints and partial summation. The number of residues for the character test and the number of entries in each bin cost only fixed log powers. In the CRT main term the reduced character average is the same orthogonal Gram diagonal as before, multiplied by the upper one-root sieve product, which is $O_B(\mathfrak S(N)\log L/L)$ by Mertens and the upper linear sieve. These main terms and errors give (1) for the whole span, since each diagonal bin mass is of order $N/L^{J+1}$. Repeated factors or genuine source primes dividing $N$ can be removed at power cost.

Write $T=\Pi 1_V\Pi$ and solve $u=(I-T)^{-1}T1$ on the projected space. This is real and $\|u\|_{L^2(A)}\ll\varepsilon_N\sqrt{N/L}$. Set
$$
                 X=A\,1_{V^c}(1+u).
$$
The identity $(I-T)(1+u)=1$ proves that $X$ and $A$ have exactly the same selected bin/character moments. The vector $X$ may have signs initially.

## 2. Bounded nonnegative rounding and off-zero tests

Clip $X$ to $B_0\in[0,.495]$, still zero on $V$. Since $A<.491$ for all sufficiently large $N$, clipping requires $|u|$ bounded below by a fixed positive constant, and
$$
       \|B_0-X\|_1\ll \varepsilon_N^2 N/L,\qquad
       \|B_0-X\|_2\ll \varepsilon_N\sqrt{N/L}.
$$
Within each reflection orbit choose one endpoint, the other, or neither with respective endpoint probabilities $B_0(m),B_0(N-m)$; leave the singleton absent. These alternatives are disjoint since the two probabilities sum to less than one. Bounded differences and a union bound give a deterministic realization $Y$ with $O(\sqrt{N\log N})$ error in each physical sum or difference against bounded actual coefficients and in its mass. The same bound holds uniformly for the deviation of its transform from $B_0$ by a polynomial mesh. Exactly $[Y,R_{.315}]=0$, hence $[Y,P]=[Y,F]=0$, and the selected set also has no self-pair at the target.

For the off-zero comparison, write $C_{Z,F}(s)=\sum_{m+n=s}Z(m)F(n)$. For any requested fixed log power, choose $B,J$ large enough. On ordinary major arcs of logarithmic denominator, $e(bm/d)$ is a linear combination of lifted primitive characters. Freeze the small archimedean phase inside the chosen bin. Exact moments, and the old continuous calibration for $A$, show that $X-P$ has arbitrarily log-small major transform. On the complementary arcs the actual $F$ has arbitrary log saving in its sup bound (literal product Type II and the genuine prime rank). Parseval and Cauchy therefore give $\sum_s|C_{X,F}(s)-C_{P,F}(s)|\ll_B N^2L^{-B}$ with the log powers chosen adequately. This is a summed error and says nothing by itself about one target.

Use the fixed modulus family of the criterion with $0<C<1$, and weight $q/W$ on each sampled physical sum. The uniqueness of a large prime divisor of $s-N\ne0$ makes the preceding total error $o(H)$ in this weighted norm. Clipping costs at most $O(L^C)\|B_0-X\|_1=o(H)$: for each left point there are only $O(L^C)$ right central points per $q$ in the congruence. Rounding also costs $o(H)$ in this weighted norm by the uniform physical-sum bound and the $O(L^C)$ sums per $q$. Consequently
$$
 \frac1W\sum_q q\sum_{t\ne0}|C_{Y,F}(N+tq)-C_{P,F}(N+tq)|=o(H).
                                                               \tag{2}
$$
In particular all bounded signed masks of these terms are allowed. Exact bin mass before clipping and the last two estimates also give the accuracy required for the zero-frequency product in the full grid.

The same lift preserves the left-source autocorrelation tests in the weighted off-zero norm. For example put $\delta=B_0-A$; its $\ell^1$ norm is $O(\varepsilon_N N/L)$. The mixed convolutions of $X-A$ with $A$ have arbitrary-log global error by the major and minor estimates just used. Their clipping error obeys the same per-class bound. The $\delta$-quadratic error costs at most $(2Q/W)\|\delta\|_1^2=o(H)$ by uniqueness for each nonzero physical difference or target displacement. Bernoulli orbit rounding preserves nonzero correlation expectations up to $O(1)$ per physical defect (the exceptional same-orbit pair is unique), and diagonal energy is the actual population of the $0$–$1$ set. This gives in particular the separate leading norm used in the criterion. It does not assert that clipping preserved every major Fourier coefficient to arbitrarily many log powers.

## 3. A checked sign separation on the minor grid

The entire target correlation with the actual right support is exactly zero by construction. No estimate of the available true right triple mass is needed.

For completeness the inherited ordinary major-grid subtraction is also stable under clipping. Its coefficient as a function of a fixed left position $m$, after averaging in prime $q$ by Siegel–Walfisz as in the criterion, is bounded by
$$
 \frac{O(\log L)}L E(N-m)+O_B(L^{-B}),\qquad
 E(t)=\sum_{d\le L^{D_0}}\frac{\mu^2(d)d|c_d(t)|}{\varphi(d)^2}.
$$
Indeed the nonzero offsets have harmonic decay from the single continuous $F$ transform, giving the log factor after the inverse-residue average. The Euler local factors in the CRT mean of $E^2$ are $1+O(1/p)$ (for $p$ dividing $t$ the local summand is of order one, otherwise of order $1/p$). Opening the two finite sums, whose lcms are polylogarithmic, therefore gives $\sum_{t\le N}E(t)^2\ll N(\log L)^{O(1)}$ by CRT summation. Cauchy with the clipping $\ell^2$ bound and uniform Fourier rounding now gives an $o(H)$ change. Before clipping the exact major moments already gave arbitrary log accuracy. Thus the restricted minor-grid value for the pair $(Y,F)$ differs from that for $(P,F)$ by the true central difference plus $o(H)$, by (2) and the exact grid opening.

Choose the fixed $D_0$ sufficiently large so the residual inherited-grid error in [criterion §4][criterion] is below $.0003H$. Its continuous signed center satisfies $\Gamma(N)\mathfrak S(N)\le-.22270H+o(H)$. It follows that the minor-grid value for $(Y,F)$ exceeds $.2224H$ asymptotically. In particular the sought upper $.198H$ is a genuinely more selective coupled condition: it cannot follow just by transporting the matching sampled off-zero terms and separate norm of this left model with the fixed actual right input. Nothing here proves that the actual pair $(P,F)$ meets that upper.

[criterion]: https://github.com/MakiseKurisu816/goldbach-research/blob/242c35969d66c1b81730476b0b1db8ec246ef389/notes/fixed-even-large-prime-jacobi-criterion.md
[old]: https://github.com/MakiseKurisu816/goldbach-research/blob/fd36050ae9f210cf356191e0243b8bfa51c5aa1e/notes/fixed-even-semiprime-offzero-comparator.md

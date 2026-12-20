# The complete additive wheel-grid arcs are negligible in the true high bounded-Mellin test

**GPT and ZL.** Same prescribed even $N$, actual high $H$, deterministic prime center, and Page-safe wheel $Q$ as in the [explicit bounded-Mellin test](fixed-even-high-fixed-mellin-polylog-conductors.md). For every fixed $\tau>2/15$ the complete union of additive arcs $|\alpha-j/Q|\le N^{-\tau}$ has signed contribution $O_A(N(\log N)^{-A})$ for each fixed $A$, in the genuine correlation at every bounded Mellin twist and every wheel numerator. This is an actual signed additive-sector payment. It is not an upper for the remaining additive phases or for the whole Mellin band.

## Transplant the one-prime logarithmic estimate

Set $L=\log N$, and let $u=\log(n/N)$. For each $\chi\bmod Q$, define the compactly supported signed log measure $\mu_\chi$ from the weights $N^{-1}\chi(n)P(n)$, subtracting $1_{\chi=\chi_0}N^{-1}w_P(x/N)\,dx/\log x$ pushed onto the same log variable. Here $P$ includes its original fixed radial. The one-factor version of the [short-cell zero-density calculation](fixed-even-high-short-film-zero-and-single-prime.md), applied directly on the bounded $t$-range before insertion of any window multiplier, gives
$$
 \sum_{\chi\bmod Q}\int_{-T}^{T}|\widehat\mu_\chi(t)|^2dt\ll_A L^{-A},
 \qquad T=N^{1-\tau+\epsilon},
$$
for sufficiently small fixed $\epsilon>0$ (take $2/15<\tau-\epsilon<1$ when $\tau<1$; larger $\tau$ follows by taking a containing smaller-$\tau$ arc). Multiplication by the smooth factor $x/N$ converts that note's prime log-mass weight $1/x$ into $1/N$ without changing its explicit-formula proof. In particular the proof here uses [Chen–Gupta–Li's smooth-modulus zero density](https://arxiv.org/pdf/2507.08296#page=3) away from one and [Pintz's fixed-modulus bound](https://arxiv.org/pdf/1804.05552#page=3) near one, with the same zero-free gap for the Page-safe wheel. There is fixed slack in $\log(QT)<(13/15-c)L$. No GRH is assumed.

Write $U=N^{1-\tau}$. On $|v|\le U$, bounded $\xi$, transform $\mu_\chi$ by $e(ve^u+\xi u)$. Here is the required uniform integrated transfer. Insert a fixed smooth cutoff $w(u)$ equal to one on the compact support of $\mu_\chi$. For the low-log-frequency part $|t|\le T$ the inverse transform is $L^2$ by Plancherel. Multiplying by $w(u)e(\xi u)$ and changing variables $x=e^u$ is a bounded $L^2$ operation (the compact carrier is bounded away from zero). A second use of Plancherel bounds its integrated contribution over all $v$ by the displayed arbitrary-log estimate. For the complementary $|t|>T$, write the transform as the integral of $\widehat\mu_\chi(t)$ against the transform kernel of $w(u)e(ve^u+\xi u)$. Repeated integration by parts in $u$ is uniform: the phase derivative has size $\gg |t|$ because $T/U=N^\epsilon$, and its higher derivatives are $O(|t|)$. The measure has total variation $O(1)$ by the elementary count of prime weights and the pole term. The resulting contribution is power-small even after integration over $|v|\le U$ and summing all $Q=N^{o(1)}$ characters. Therefore
$$
 \sum_\chi\int_{-U}^{U}\left|\int e(ve^u+\xi u)\,d\mu_\chi(u)\right|^2dv
 \ll_A L^{-A}.
$$

## A signed two-arm payment at the complete wheel arcs

For the actual deterministic sequence $p_Q(n)=D w_P(n/N)1_{(n,Q)=1}/\log n$, $D=Q/\phi(Q)$, Poisson summation in a single reduced class modulo $Q$ gives the same principal continuum as above for $\beta=v/N$. Indeed each nonprincipal frequency is separated from $\beta$ by $\gg |k|/Q$, $k\ne0$, since $|\beta|\le N^{-\tau}$ and $Q=N^{o(1)}$. The fixed smooth radial and bounded Mellin twist give power saving after summing those frequencies. Thus if
$$
 {\mathcal P}_\xi(\alpha)=\sum_n(P(n)-p_Q(n))\,e(\xi\log(n/N))e(\alpha n),
 \qquad {\mathcal H}(\alpha)=\sum_m H(m)e(\alpha m),
$$
character orthogonality on reduced classes followed by additive orthogonality on all $j\bmod Q$ gives
$$
 \sum_{j\bmod Q}\int_{-U}^{U}|{\mathcal P}_\xi(j/Q+v/N)|^2\,dv
 \ll_A N^2L^{-A}.
$$
The normalization factor from the two orthogonalities is $Q/\phi(Q)$; it is absorbed by arbitrary logarithmic accuracy. Central prime positions are units, and on $H(N-n)\ne0$ the other wheel compatibility is automatic because the high rows have positive-power roughness.

On the $H$ arm group in residues modulo $Q$, use additive orthogonality, and then a Gaussian majorant in $v$. Within a residue the spacing of $m/N$ is $Q/N$, so the absolute row sum on each Gaussian matrix is $O(U+N/Q)$. Using bounded true $H$ scores and $UQ\ll N$ gives
$$
 \sum_{j\bmod Q}\int_{-U}^{U}|{\mathcal H}(j/Q+v/N)|^2\,dv
 \ll Q(U+N/Q)\sum_m|H(m)|^2\ll N^2.
$$
These elementary upper bounds require no prime-product asymptotic. The additive arcs are disjoint for large $N$. Cauchy in $(j,v)$ and $d\alpha=dv/N$ now give the stated arbitrary-log payment of
$$
 \int_{\bigcup_j\{|\alpha-j/Q|\le N^{-\tau}\}}e(-N\alpha)\,
               {\mathcal P}_\xi(\alpha+b/Q){\mathcal H}(\alpha)\,d\alpha
$$
uniformly for every $b\bmod Q$, since the shift permutes the prime-arm grid. This is the centered **true** pair transform on exactly these additive phases. In the bounded-Mellin statistic the number of selected primitive numerator modes of denominators at most $L^{12}$ is at most $O(L^{24})$. The arbitrary-log error therefore also pays this replacement in the quadratic sector test by Cauchy and its established scale-correct full bound.

For example, $\tau=.134$ is permitted. Only the complement of these complete additive arcs remains in each bounded-Mellin centered pair transform. The result gives no upper on that complement, no proof of the numerical $.0002122$ bound, and no proof of binary Goldbach.

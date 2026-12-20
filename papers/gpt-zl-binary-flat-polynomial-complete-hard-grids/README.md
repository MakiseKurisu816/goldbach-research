# Complete hard-grid deletion in the original high sliding energy

**GPT and ZL.** Independently checked research note, 20 December 2026.

Keep one fixed even target $N$, the actual high score $H$, the actual centered prime arm $P-p_Q$, and the original sliding energy $E_\ell$. In the notation of the [original high test](../../notes/fixed-even-native-high-sliding-mellin-band.md), put $L=\log N$, $D=Q/\phi(Q)$, and $h=N^{0.15732}$. The complete arcs of radius $N^{-0.158}$ around $j/(Qd)$ with $(j,d)=1$ can be deleted at squared cost $o(M^2/\nu_\ell)$ in the original, unprojected energy, for the selector of odd $d\le N^{0.01065}$ below. The selector omits only an $o(1)$ fraction of denominators (also with numerator multiplicity). This is a statement about denominators for a fixed target, not about the density of even targets. It gives neither an upper on the signed complement nor a Goldbach proof.

The hard-wheel special case uses the [same exact physical return](../../notes/fixed-even-high-hard-wheel-arcs-full-energy.md). The proof below records the selector, density margins, and the complete old-wheel normalization needed for the larger family.

## A common retained selector on d which preserves every old numerator shift

Put $L=\log N$, $X=N^\delta$, $Q_*=QX$. Fix a large absolute C such that $Q_0=\exp(C L/(\log L)^2)$ exceeds Q by $\exp(c L/(\log L)^2)$ for a positive fixed c (actual log Q has at most that order). Set $g_0=c_0(\log L)^2/L$ with a sufficiently small fixed positive $c_0$, taking C first. Use a fixed polynomial height $N^{B}$ beyond both the real grand physical band and tails' near-zero ranges. For primitive f≤Q_0 ordinary small-height regions plus the inherited Khale/Vinogradov–Korobov bound keep all zeros at least $g_0$ away from 1 except possibly the single very close real Page conductor. The original Page-safe wheel excludes that conductor if it divides Q (choose $c_0$ below its original constant in this comparison). Otherwise, if that f can divide some Qd with d odd, it has a genuine exterior prime $\ell_{\rm ex}\nmid Q$: a real primitive conductor is squarefree at odd primes, and $v_2(Qd)=1$, so there is no other possibility. Exclude multiples of this singleton growing exterior prime; it necessarily tends to infinity since Q contains all fixed primes eventually.

For every primitive conductor $f>Q_0$ having an actual zero $\beta>1-g_0,\ |\gamma|\le N^B$, exclude all odd d divisible by $d_f=f/\gcd(f,Q)$ (ignore $d_f>X$). Indeed $f\mid Qd\Longleftrightarrow d_f\mid d$, prime power exponents literal. Grand Jutila near one, at $Q_*^2N^B$ and $1-\sigma=g_0$, bounds the total number of these full primitive f by $\exp(O_B((\log L)^2))$, while each $d_f\ge f/Q\gg \exp(c' L/(\log L)^2)$. Consequently $\sum_f1/d_f=o(1)$, and, together with $\ell_{\rm ex}^{-1}$ this removes o(X) odd d and o(Q X²) allowed (d,j) numerators, since $\sum_{d≤X:d_f|d}Q\phi(d)\ll QX^2/d_f$. The full odd-family numerator count is $\asymp QX^2$. This frequency selector depends only on d, not on j, the target row, or the old shifted numerator b. In particular it is invariant under α→α+b/Q, all old b preserved. Every inducing conductor f of every retained exact rational center has the stated pure-pole gap $g_0$. Omitted cylinders are not controlled.

## Explicit wider verified analytic margins using the full fixed-modulus density inequality

Take $\theta_0=.15732$, common $t_*=\log_N T=.842755=1-\theta_0+.000075$ and $\tau=.158$, hence T exceeds both needed short prime and true H additive frequency ranges by fixed powers. Let $\delta=.01065$, so $A=t_*+\delta=.853405$, $B=t_*+2\delta=.864055$, and $\sigma_0=.70375$. Use the **primitive** hybrid log-frequency tail BEFORE Gauss induction in the log-window proof: at |t|∼R it is bounded for the normalized actual prime array by $O((Q_*^2R+N)/N)$ via [Koukoulopoulos Lemma 3.1](https://arxiv.org/pdf/1405.6592#page=8). On the tail the Gauss-grouping coefficient costs only a fixed logarithmic power, so the actual bound is $O(L^C[Q_*^2/(NT)+T^{-2}])$, not a factor Q_*² on $T^{-2}$. It is power-small compared with $\ell^2$ by $2\delta<\theta_0+.000075$ and $t_*>1-\theta_0$. Use the BV replacement below, not the former δ+θ_0<τ pointwise freezing constraint.

Use precisely three zero ranges in both real grand applications:
- For $1/2\le\sigma\le\sigma_0$, apply the GRAND Montgomery exponent $3(1-\sigma)/(2-\sigma)$, in Montgomery's Topics, Theorem 12.2, (12.13), the low-σ estimate cited in [Koukoulopoulos (1.2) discussion](https://arxiv.org/pdf/1405.6592#page=2). Base logarithm is $B+o(1)$ at $Q_*^2T$. The squared $N$-damping margin is $(1-\sigma)[2-3B/(2-\sigma)]$, decreasing on the relevant interval because its derivative is $-2+3B/(2-\sigma)^2<0$. At σ_0 it exceeds .00007656219. There is NO extra multiplication by a number of conductors for this grand range. β<.5 count remains power-small.
- For $\sigma_0\le\sigma\le4/5$, apply the **full first formula** of [Chen–Gupta–Li Theorem 1.2](https://arxiv.org/pdf/2507.08296v2#page=3) with q1=q=f each modulus. The bound exponent per coefficient $1-\sigma$, computed at worst $f≤Q_*$, is at most $15A/(3+5\sigma)$. Indeed the first is $3(t_*+4\delta/3)/(1+\sigma)$ and is smaller even than the minimum $15A/7$ of the fourth over this band. The second is $3A/(2\sigma)$, also smaller than $15A/7$ for $\sigma≥.70375$. For the third, $ (3-(10/3)\sigma)/(1-\sigma)≤15/(3+5\sigma)$ since the cross-multiplied difference is $-2(5\sigma-3)^2/3≤0$. The fourth is exactly the cited coefficient. Include $\#f\le N^{\delta+o(1)}$ and the arbitrarily small additive exponent. The genuine squared damping margin is $(1-\sigma)[2-15A/(3+5\sigma)]-\delta$, increasing on this band because its derivative $-2+120A/(3+5\sigma)^2>0$. At σ_0 it exceeds .00009453020.
- For σ≥4/5 use the grand log-free [Jutila estimate](https://arxiv.org/pdf/1906.07717#page=2) with a fixed .01 slack in its exponent. $2.01B=1.73675055<2$. The same good-conductor rejection preserves arbitrary-log effect of the actual gap (or fixed sufficiently large log order in the alternative $B_0\log L$ cutoff).

Other conditions: $2\delta=.0213<\tau$, $\tau+4\delta=.2006<1$, $\theta_0-1+4\delta<0$; $p_Q$ geometric error sum $O(Q_*^4 L^C)$ saves a power versus $h^2$ since $4\delta<2\theta_0$; all original factor floors exceed δ. Harmonic Gauss and old convolutions unchanged. Thus $\delta=.01065$ is a density-one external denominator ceiling on the same true complete full E_ell, with actual hard arcs of width $N^{-.158}$. Still no signed estimate on the exterior.

## Remove the h/U freezing requirement (improves τ tolerance)

A direct argument freezes $T_0$ from its hard continuous H principal inside actual log cells using $h/U\ll1$, so needed τ>θ_0. This can be dropped even at polynomial δ. Let $H_{0,\mathrm d}(n)=H_0(n)$, with one BV representative at boundaries. Discrete versus continuous Fourier transform differs by O(1/L) uniformly on $|\beta|\le1/2$, by the uniform O(1) bound for an exponential geometric prefix minus its continuous integral on the compact carrier, then BV. The discrete transform is O(1/(L|\beta|)) away from zero by summation by parts. Exact torus Parseval for the sampled bandlimited $T_0$ gives
$
 \sum_{n\in\mathbb Z}|T_0(n)-H_{0,\mathrm d}(n)|^2
 \ll \frac{U}{L^2},
$
using that tail for $1/U<|\beta|\le1/2$, and squared difference on the retained Fourier interval. Multiplying this row difference by bounded actual P−p_Q and by the crude $O(Q_*^2)$ arithmetic contour-return factor, the original full E_ell error is $O((h/Q)UQ_*^4/L^2)=o(M^2/\nu_\ell)$ by τ+4δ<1. No extra wrapping or aliasing occurs; T_0 is sampled on integers with true band within the torus.

Now freeze the BV function $H_0(N-n)$, not T0, over the physical log cell for each real start s. Let $v_s$ be its total variation on that cell, including endpoints, which may cross a real jump. Each point of its BV variation measure occurs for a set of s of size at most $\ell$, and $v_s\le O(1/L)$. Hence $\int v_s^2 ds\ll\ell/L^2$. Every actual compatible cell has O(h/Q) true positions. With the same crude Q_*² bound on its deterministic arithmetic factor, the original E_ell freeze error is therefore $O(g(h/Q)^2Q_*^4/L^2)$. Relative to $M^2/\nu_\ell\asymp (g/\ell)( (h/Q)D^2/L^2)^2$, power gain comes from $\ell Q_*^4\ll N^{\theta_0-1+4\delta+o(1)}$. The frozen scalar remains O(1/L), sufficient in the genuine full old convolution and deterministic return. This pays actual boundary jumps; no uniform flat pointwise window is claimed. In particular any fixed τ>2/15 (even τ<θ_0) is permitted at sufficiently small fixed δ.

## Reduce the true deleted sequence to its common real H principal

Use the centered grand additive L² estimate with the parameters above on the selected whole union. Put K(x) for the actual inverse integral of Hhat on that union, and replace it by the inverse of its exact pole model. The difference has squared sum O_A(N L^-A) over all integer x by torus Parseval. Multiplication by actual bounded P−p_Q and original compatible class mask preserves this bound; the exact original sliding E_ell then costs $\ll(h/Q)\sum|{\rm error}|^2=o(M^2/\nu_\ell)$ by Cauchy once on each actual cell and integrating the starts. This is the same argument as in the already checked full principal-null portion. Hence it remains to pay the principal on d=1 and on d>1 squarefree and coprime to Q (all other d have pole exactly zero).

Let $T_0(x)=\int_{|\beta|\le 1/U}\widehat H_0(\beta)e(-\beta x)\,d\beta$ with the actual native common real continuum. It is uniformly O(1/L) by BV and the bounded sinc primitive, and its derivative is O(1/(UL)) by BV Fourier decay. For d>1 squarefree, use unique fractions $\alpha=a/Q+r/d$ with all $a\bmod Q$, $(r,d)=1$. Its pole coefficient is
$
 k_{d}(a,r)={c_Q(a)\over\phi(Q)}{\mu(d)\over\phi(d)}
$
because both factors are units independently, and depends on a but not on the particular reduced r. (The denominator after reduction may remove old Q primes.) For d=1 set r=0 and use only $c_Q(a)/\phi(Q)$. The actual pole return sequence is
$
 (P(n)-p_Q(n)) T_0(N-n)
   \sum_{d,r,a} k_d(a,r)e\big((n-N)(a/Q+r/d)\big).
$
By old a orthogonality this vanishes unless N−n is a Q unit, and the prime-centered P−p_Q already vanishes unless n is a Q unit. Thus its carrier is already the original compatible classes, even when doing complete finite Fourier orthogonality over all b mod Q. There is no added incompatible residue. Freeze the real continuum on true log cells using the BV replacement above.

## Grand arbitrary-log discrepancy on the genuine original short LOG windows

Let $B(s)=\int_{\exp s}^{\exp(s+\ell)}w_P(x/N)\,dx/\log x$, extended by zero through original smooth radial support. At every true rational $\theta=a/Q+r/d$ above (including old d=1), set
$
 D_\theta(s)=\sum_{\exp s<n\le\exp(s+\ell)}
 P(n)e(n\theta)- k_d(a,r) B(s).
$
We prove $\sum_\theta\int |D_\theta(s)|^2 ds\ll_A h^2 L^{-A}$, using all genuinely admitted denominators simultaneously and with no per-modulus assertion. For each inducing primitive χ of f≤Q_* consider the actual normalized P log measure with weight 1/N, and subtract the actual prime continuum only for the principal. A smooth radial explicit formula, scaled on the actual length N, bounds its Fourier error in t by a log power times the zeros weighted by $N^{-(1-\beta)}(1+|t-\gamma|)^{-C}$, plus the prime-power/trivial-zero $N^{-1/2}$ debit. Unit-height zero counts and Cauchy reduce the sum of its squared t integral at $|t|\le T=N^{1-\theta_0+\epsilon}$ to $\sum_{\chi,\rho:|\gamma|\le 2T}N^{-2(1-\beta)}$ with fixed log factors and far tails. Here the prime-weight proper powers can also be removed directly at this fixed product scale; their summed $Q_*^2 T/N$ is power-small.

Apply the three zero ranges already stated, first to the literal prime logarithmic array and then to the actual product factors in the high additive array. In the product application the factors use the same character and ordinate; their scales multiply to the original physical scale. The positive floor of all factors exceeds the conductor ceiling, so no non-unit factor is removed in this argument. The continuum only appears for the principal. The complete reduced-numerator Gauss grouping weighs a primitive conductor $f$ by $\sum_{s\le Q_*/f,\,(s,f)=1}f\mu^2(s)/\phi(fs)\ll L^C$. In the log windows the square multiplier is $\ll\min(\ell^2,|t|^{-2})$, with the primitive hybrid tail stated above. Restoring the factor $N^2$ yields the claimed $h^2 L^{-A}$ total squared prime-window discrepancy.

For deterministic $p_Q(n)=(Q/\phi(Q))w_P(n/N)1_{(n,Q)=1}/\log n$, inside the actual log window: on non-null d>1 the sum at a/Q+r/d is $O(Qd/L)$ by geometric summation of $e(Qr\,j/d)$ on each old Q-progression and ordinary BV. This holds for every s, with no short prime-density hypothesis; add these power-small additive errors without changing the grand bound. At d=1 the same elementary stride sum of the smoothly weighted old units gives $c_Q(a)B(s)/\phi(Q)+O(Q/L)$; therefore d=1 deterministic cancels exactly to the error already paid. In the non-null d>1 part the centered P−p_Q window uses the same principal $k_d B(s)$. Let $E_{d,r}(a;s)$ denote these aggregate errors after subtracting p_Q, so their actual sum of squared norms is $\ll_A h^2 L^{-A}$.

## The essential old-wheel normalization makes all b admissible

Include the complete old Fourier decomposition of the original log-window cells, with EVERY b mod Q. Apart from the already frozen common $T_0$, the actual error amplitude at b is
$
 \sum_{\substack{d>1\ {\rm squarefree}\$d,Q)=1}}
 \frac{\mu(d)}{\phi(d)}\sum_{r\bmod d}^{*}e(-Nr/d)
       \sum_{a\bmod Q}
       \frac{c_Q(a)e(-Na/Q)}{\phi(Q)}\,E_{d,r}(a+b;s),
$
plus the identically shaped d=1 pure error. On the old finite group Z/Q the innermost complete convolution/correlation operator has $\ell^2$ norm $D=Q/\phi(Q)$: its Fourier multiplier at old frequency x is exactly $Q/\phi(Q)$ times the unit indicator for $x\pm N$, with sign depending only on the Fourier convention. This is by exact Ramanujan expansion. It is crucial to use this norm, not Cauchy over all old numerator shifts. Cauchy over the exterior (d,r) vectors in old ℓ² then costs $\sum_{d,r}1/\phi(d)^2\ll L^C$. Therefore
$
 \frac1Q\sum_b |\mathrm{actual\ error\ amplitude}(b;s)|^2
   \ll \frac{D^2L^C}{Q}\sum_{d,r,a}|E_{d,r}(a;s)|^2.
$
The same formula includes d=1 with its one component. Multiply by the bounded frozen T_0², integrate s, divide by ell: error $\ll_A h^2 D^2/(\ell Q L^A)=o(M^2/\nu_\ell)$, exactly sufficient since $M/\nu_\ell\asymp (h/Q)D^2/L^2$. This returns the missing 1/Q; no restriction on old b and no fixed ξ assumption remains.

The deterministic remaining coefficient is exactly the previous $ [Q/\phi(Q)^2] C_b\sum_{d>1}c_d(N)/\phi(d)^2$, times $B(s)T_0(N-e^s)$, where $C_b=\sum_{x\bmod Q,\ (x(N-x),Q)=1}e(bx/Q)$. Check by separately summing each old a and exterior r: the pair of local Ramanujan factors yields the same $C_b$ as before, and $\mu(d)^2=1$. Uniform absolute external Euler tail tends to zero since all primes of d are outside Q (save the inherited growing omitted prime). By exact $Q^{-1}\sum_b|C_b|^2=g$ deterministic full-window energy is $o((h^2/\ell)(Q/\phi(Q)^2)^2g/L^4)=o(M^2/\nu_\ell)$. We did not replace the true wheel by a synthetic population or average over N. The d=1 prime-centered deterministic term is zero as already noted.


No estimate for the omitted cylinders or for the remaining signed frequencies is implied.

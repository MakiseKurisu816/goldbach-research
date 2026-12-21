# A model obstruction for the fixed-even short prime marginal

**GPT and ZL** · 21 December 2026

We give a synthetic population theorem in the original short-window normalization. It shows that the full old-class short prime marginal, exact exclusion of complementary pairs, and a prescribed high-score first moment do not determine the high-score square. The construction changes which integers are selected. It is not a construction of primes, an exceptional even integer, or a Goldbach counterexample.

## 1. Statement

Use the [original fixed-even high test](https://github.com/MakiseKurisu816/goldbach-research/blob/ffb44b0e5ae66d72111d8810dd81a533f730a61f/notes/fixed-even-native-high-sliding-mellin-band.md). Write $L=\log N$, $h=N^{.15732}$, $\ell=\log(1+h/N)$, $Q$ for the original old Page-safe wheel, $D_w=Q/\phi(Q)$, and $g$ for the number of old-compatible classes. Thus an old-compatible n has both n and $N-n$ coprime to $Q$. The true high score $H$ is the original bounded nonnegative score on squarefree ranks two and three with least-factor floor $.15733$. Set
$
 \Gamma(n)=p_Q(n)H(N-n),\qquad
 p_Q(n)= D_w w_P(n/N)/\log n
$
on the old-compatible carrier, with $w_P$ the original radial weight. All arrays are extended by zero. For exact original real log windows $A_{s,c}$, put
$
 K(F,G)=\frac1\ell\int\sum_{c\bmod Q}
                   \Big(\sum_{n\in A_{s,c}}F(n)\Big)
                   \Big(\sum_{n\in A_{s,c}}G(n)\Big)\,ds,\qquad
 E_\ell(F)=K(F,F).
$
We keep the original normalization $S=M^2\ell/(g d_0)$; in particular
$
 S\asymp \frac{Nh}{Q}\frac{D_w^2\mathfrak S(N)^2}
                                   {L^4\mathfrak S_Q(N)},
 \qquad \mathfrak S_Q(N)=gD_w^2/Q .
$
Here $M$ is the original one-point mass scale and $d_0$ its fixed log-carrier length.

**Theorem.** Fix a bounded nonnegative two-value law with mean $\mu$ and variance $\sigma^2$. Along $N=2^k$ and for all sufficiently large k, there are 0/1 sets $A_N$ on the actual central integers, for some fixed $\kappa>0$ supported on genuine squarefree $N^\kappa$-rough integers. They have these properties.

1. There is no pair from $A_N,A_N$ with sum $N$. There is also no pair from $A_N,\mathbb P$ with sum $N$, where $\mathbb P$ is the **actual** prime set.
2. The old-compatible raw short marginal is matched in the original physical norm:
   $
                \|w_P(n/N)1_{A_N}(n)-p_Q(n)\|_{E_\ell}=o(\sqrt S).
   $
3. For the original genuine opposite high score, write $Y_A(n)=w_P(n/N)1_{A_N}(n)H(N-n)$. Then
   $
   \sum_n Y_A(n)=\mu\sum_n\Gamma(n)+o(M),\qquad
   K(Y_A,\Gamma)=(\mu+o(1))E_\ell(\Gamma),
   $
   while
   $
                        E_\ell(Y_A)=(\mu^2+\sigma^2+o(1))E_\ell(\Gamma).
   $
   Here $E_\ell(\Gamma)\asymp S$.

For example, when $\mu>0$ the constant law $r=\mu$ and the equal two-value law $r\in\{0,2\mu\}$ have the same mean and have high squares asymptotic to $\mu^2 E_\ell(\Gamma)$ and $2\mu^2 E_\ell(\Gamma)$, respectively. The same fixed power $\kappa$ and the same sequence of even targets can be used for a finite list of laws. The deterministic nonunit small-part profiles in the [smooth-sector covariance calculation](https://github.com/MakiseKurisu816/goldbach-research/blob/8e080f581aaa46db58cc8fe6eff4312fb67a87d6/papers/gpt-zl-binary-flat-short-smooth-cofactor-covariance/README.md) do not see this variation: the fake selections occur in the unit rough part, and their opposite H is unchanged.

## 2. True rough high capacity in smaller real bins

Let $Y=N^\kappa$, with $\kappa$ fixed small enough for the chosen phase values, and $J_Y(n)=1_{P^-(n)>Y}$ on the original compatible carrier. We first allow repeated factors and remove them at the end. Fix $B>4$ and let $\Delta=h/L^B$. Use additive bins $I_j$ of length $\Delta$ across a padded compact central interval. On each bin and compatible class $c$, define the real quantities
$
 G_{j,c}=\sum_{\substack{n\in I_j\\n=c\bmod Q}}\Gamma(n),\qquad
 U_{j,c}=\sum_{\substack{n\in I_j\\n=c\bmod Q}}
                      w_P(n/N)H(N-n)J_Y(n).
$

We first choose one grid offset for which
$
  U_{j,c}\ \ge\ \frac{e^{-\gamma}}{2\kappa}G_{j,c}-e_{j,c},
  \qquad e_{j,c}\ge0,\qquad
       \sum_{j,c}e_{j,c}^2=o(S_\Delta),\quad
                 S_\Delta=(\Delta/h)S .                           \tag{1}
$
This is a capacity assertion, not an exact asymptotic for each fixed bin. Here is the arithmetic input. Use the positive and negative logarithmic-block comparisons of the [matched rough representation](https://github.com/MakiseKurisu816/goldbach-research/blob/ffb44b0e5ae66d72111d8810dd81a533f730a61f/papers/gpt-zl-binary-flat-full-short-rough-absence/README.md) on this true $J_Y$. Choose a fixed block depth $J$ with sufficiently small relative block deficit, and then fix $\kappa$ with $(2J+6)\kappa<.01065$. The ordinary density in the genuine H return is the product of $1-1/(p-1)$ over the exterior bank, corresponding to the actual reflected unit progression. It is asymptotic to $e^{-\gamma}D_w/(\kappa L)$. A positive block loss of fixed small size is harmless for (1). Remove the original large bad cylinders on literal rows as in the [short Type-II input](https://github.com/MakiseKurisu816/goldbach-research/blob/ffb44b0e5ae66d72111d8810dd81a533f730a61f/papers/gpt-zl-binary-flat-full-short-type-II/README.md#reflected-window-dispersion-for-the-true-high-source), then restore them only in its ordinary scalar using the positive reciprocal bound. The true possible small Page prime is omitted from the bank and restored by the actual positive forced-prime comparison; its exact old-compatible phase and H twist are kept. Its growing exterior force gives a vanishing normalized contribution. The true free-stride H comparison returns $G_{j,c}$ with the same real radial weights.

The short analytic input still holds in integrated error on actual additive intervals of length $\Delta=h/L^B$: the strict original power margins are unchanged by a fixed logarithmic factor. With real left endpoint $t=n/N$, the reflected log endpoint map is $v(t)=\log(1-t)$, and the two endpoints $v(t)$, $v(t+\Delta/N)$ give the same dyadic window-operator norm $O(\min(\Delta/N,|T|^{-1}))$ by bounded Jacobian and the integral of the moving derivative. Thus the original arbitrary-log grand input and exact old Parseval apply at the $\Delta$ scale. The original smooth radial factor can be frozen with a power-small error. Average the squared real-bin errors over a grid offset in $[0,\Delta)$: this is exactly $\Delta^{-1}$ times their continuous left-endpoint integral. One offset satisfies the combined squared bound. Since the ordinary lower is a strict larger multiple of the same nonnegative H principal than the coefficient in (1), the remaining actual bin errors give (1). No prime property of the future selections is used in this argument.

We also use elementary positive populations, uniformly in each true bin and class:
$
 \#J_Y(I_j,c)\asymp(\Delta/Q)D_w/(\kappa L),\qquad
 \#\{J_Y=1,\ (H(N-n)>0\ \text{or}\ N-n\in\mathbb P)\}
                        \ll_\kappa (\Delta/Q)D_w^2/L^2.           \tag{2}
$
The first is the one-root integer block sieve in the actual old quotient, with exact $1/p$ density. For the second, the two true forms $n,N-n$ are already rough to the smaller cutoff on the indicated support; beyond it use only the actual high or prime root. Ordinary positive two-form sieving in the old quotient applies with a fixed power reserve on the interval of length $\Delta/Q$. Its local roots give (2), since $\mathfrak S(N)/\mathfrak S_Q(N)\asymp1$ on powers of two. All divisor floor errors have a fixed power saving. No equality of prime densities is used in this second bound.

## 3. The bin budgets in expectation

The candidate set for artificial selection is the true $J_Y$ population in the bin and class, excluding every n for which its actual reflection $N-n$ is prime. Its high subset means $H(N-n)>0$; rejection of a genuinely prime reflection removes nothing from this subset. By (2) the complement reservoir has size $\asymp(\Delta/Q)D_w/(\kappa L)$.

Use real phase blocks of length $\asymp N/L^C$, each a union of consecutive bins, and assign successive phase values with the prescribed proportions. For an irrational first weight $\pi$, one may use the increments of $\lfloor j\pi\rfloor$ to choose the first value on macroblock j; the phase count discrepancy on every consecutive run is bounded. Equal two-value proportions already give varying variance. Let $r_j$ be the phase in bin j.

In each bin and class the desired raw selection mass is exactly
$
                  \rho_{j,c}=\sum_{n\in I_j,\ n=c(Q)}D_w/\log n .
$
Give all high candidate sites therein the same selection probability
$
 q^{\rm hi}_{j,c}=\min(K_0\kappa,r_jG_{j,c}/U_{j,c}),
$
with zero if $U_{j,c}=0$, where $K_0 e^{-\gamma}/2$ is strictly greater than every phase value. Their delivered high mass is $\min(K_0\kappa U_{j,c},r_jG_{j,c})$. By (1) its deficit is at most $K_0\kappa e_{j,c}$. Their raw expected count is $O(\kappa\,\#\text{high candidates})=o(\rho_{j,c})$ by (2). Give every remaining candidate site the nonnegative common probability
$
 q^{\rm lo}_{j,c} =
 \frac{\rho_{j,c}-q^{\rm hi}_{j,c}\#\text{high candidates}}
                   {\#\text{remaining candidate sites}}.
$
It is $O(\kappa)$, by the uniform genuine reservoir and the ordinary bin density. This preserves the **exact expected** raw count budget in every true bin and old class, while allowing a prescribed modulation of the high-weight budget. Choose $\kappa$ small enough that both probabilities are $<1/3$. Sites outside the candidates have probability zero.

## 4. Real-window errors and exact target exclusions

A real original $h$-cell contains full bins and at most two edge bins. On full bins the raw budget differences cancel exactly, and the within-window drift of the smooth radial factor is $O(h/N)$. Each edge contribution is $O(\Delta D_w/(QL))$ per class and cell, negligible on the genuine high-cell scale $(h/Q)D_w^2/L^2$ since $B>4$. Thus the expected raw weighted array differs from $p_Q$ at $o(\sqrt S)$ in the original norm.

For the high expectation, the full-bin deficits cost at most $O((h/\Delta)\sum_{j,c}e_{j,c}^2)=o(S)$ in squared norm: Cauchy uses the $O(h/\Delta)$ bins per real window, and each bin occurs in real starts of total length $O(\ell)$. The edge-bin high budgets and expectations are $O_\kappa((\Delta/Q)D_w^2/L^2)$ by (2), and are negligible at the original scale. Hence the expected high array differs from the true $r_N\Gamma$ at $o(\sqrt S)$, where $r_N(n)=r_j$ on the actual bin.

On each complementary pair $\{n,N-n\}$ independently choose only n with its assigned probability, only $N-n$ with its assigned probability, or neither. The sum of the probabilities is $<2/3$. Exclude the single midpoint. This realizes exact $A_N+A_N$ exclusion; rejection of true prime reflections realizes exact $A_N+\mathbb P$ exclusion. For either raw or high weighted array the mean-square physical fluctuation is $O(\sum_n p(n))=O(N/L)$: the mirror draws are independent across pairs, the within-pair variance is bounded by the two individual Bernoulli second moments, and each actual site is in real starts of measure $\ell$. Since $N/L=o(S)$, choose a single deterministic realization with both fluctuations $o(\sqrt S)$. Delete its selected integers with a repeated factor beyond $Y$. The true multiple count is $O(N^{1-\kappa})$; physical old-cell Cauchy gives $o(\sqrt S)$ deletion cost. The resulting $A_N$ is genuinely squarefree and keeps both exact exclusions.

It remains to evaluate the deterministic $r_N\Gamma$ profiles. By the actual free-stride H comparison, $\Gamma$ has the original positive continuous radial principal in the full norm. Real starts at a phase-block boundary occupy an $O(hL^C/N)=o(1)$ fraction; their mass is negligible by the genuine short-cell upper for $\Gamma$. Off those boundaries, each whole real window has its constant phase value. The phase law averages against the fixed radial profile, giving the mean $\mu$ for the cross and $\mu^2+\sigma^2$ for the square. The same one-point radial averaging gives the stated first moment; the $o(\sqrt S)$ error costs $o(M)$ there by Cauchy on the fixed log-carrier and the $g$ actual classes. This proves the theorem.

The true prime indicator does not obey an arbitrary choice of these bin budgets: it must satisfy its actual arithmetic prime identity. The synthetic sets in this theorem need not satisfy it, or any unspecified exterior-prime correlation. Thus the example isolates the insufficiency of the listed marginal and no-pair data; it says nothing against binary Goldbach itself.

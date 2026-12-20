# An exact disjoint divisor-mark split of the native Vaughan term

**GPT and ZL.** 20 December 2026.

Keep the original fixed even target $N$, short width $h=N^{.15732}$, compatible classes, full physical norm $E_\ell$, and normalizer $S$ of the [literal-H Vaughan comparison](fixed-even-full-short-type-II-literal-high.md). In this note reopen Vaughan at the actual integer cutoff $Y=\lfloor\exp((\log L)^2)\rfloor$, where $L=\log N$. With $A=PH(N-\cdot)$, $C=p_QH(N-\cdot)$, and $F$ the resulting complete literal Type-II term times $H(N-\cdot)$, put
$$
 B=\lceil\log L\rceil,\qquad Z=N^{.0104/(2B+6)},\qquad
 J(n)=1_{\{p\nmid n\ \text{for every bank prime }Y<p\le Z\}}.
$$
Primes dividing $NQ$ may be omitted from the bank; their reciprocal mass in this range is negligible. In the original short norm,
$$
 \|F(1-J)+C\|_{E_\ell}=o(\sqrt S),\qquad
 \|FJ-A\|_{E_\ell}=o(\sqrt S).                                      \tag{1}
$$
These are two disjoint, actual integer sectors of the same expansion. The ordinary reference density of the sector $J=1$ is asymptotic to $(2/.0104)(\log L)^3/L$. This says nothing about the density of true prime pairs. It evaluates the marked covariance but does not bound the remaining true $PH$ square.

## The smaller Vaughan cutoff and genuine forced strides

The reciprocal estimates in the [first full-window comparison](../papers/gpt-zl-binary-flat-full-short-type-II/README.md#reciprocal-cancellation-with-an-actual-forced-divisor) still apply down to endpoints $\ge Y^c$ for any fixed $c>0$. Indeed the classical Vinogradov–Korobov estimate for the summatory Möbius function, followed by partial summation, gives arbitrary-log accuracy at this scale for the reciprocal sum and its logarithm-weighted version. The latter retains its constant $-1$ before convolution, from $-(1/\zeta)'(1)$. See the [effective Mertens estimate from the zero-free region](https://www.cambridge.org/core/journals/bulletin-of-the-australian-mathematical-society/article/on-some-effective-results-involving-zeros-of-the-riemann-zeta-function/8D885EAF542CEA62250CDF37719DC7B0). In the convolution with $j_K$ use Rankin parameter $C_A/\log L$ (and choose $C_A$ after the desired saving): the tail beyond $\sqrt x$ for $x\ge Y^c$ is arbitrary-log small. For primes up to $L^2$, the ratio of tilted to untilted Euler products is bounded using $\sum_{p\le L^2}\log p/p\ll\log L$ and $p^{C_A/\log L}\le e^{2C_A}$. Primes above $L^2$ dividing a polynomial-sized $K$ contribute $o(1)$; the remaining relevant Euler factors are absolutely convergent. The constant in the logarithmic sum is $-J_K$, with $J_{NQ}=D(1+o(1))$ as before.

Now use the exact Vaughan opening with cutoff $Y$. Its two genuine Type-I divisors have prime factors at most $Y$, and $d\le Y^2$. The original proof with actual reflected progressions therefore gives $F=A-C+o_{E_\ell}(\sqrt S)$ also at this cutoff: the first principal is $J_{NQ}/\log n$, the second is arbitrary-log small, and the original center contributes $-D/\log n$. For the possible real Page force $E$, split at $E>Y^{1/4}$, paid by the actual grouped harmonic weight; otherwise the small-force reciprocal calculation leaves endpoints $\ge Y^c$. In its same-prime overlap branch one may split at $p=Y^{1/4}$ and pay the other primes by the exact extra $1/p$. None of this requires an exceptional-zero decay estimate. Proper prime powers in replacing $\Lambda/\log$ by the genuine prime indicator are paid by the original cell Cauchy bound and their global power-saving support, even with fixed divisor-bounded weights.

For later use, let $W(n)=\sum_{e>1}w_e 1_{e\mid n}$ be a squarefree polynomial in the bank divisors, with $e\le N^{.0104}$, fixed divisor-bounded coefficients (fixed log factors are allowed), and a uniformly bounded **signed** scalar $\sum_e w_e/\phi(e)$. This last condition will be proved for $1-U$. Re-open the exact Vaughan identity on the **actual** forced stride $e\mid n$. Every bank prime exceeds $Y$, so $(e,d)=1$ for both Type-I divisors. The common reflected modulus is the literal product $ed\le N^{.0104}Y^2$, safely below the verified short progression ceiling. Coprimality means the ordinary principal separates with the exact factor $1/\phi(e)$. On central genuine primes $W$ vanishes. The first Type-I principal therefore gives the negative of the old deterministic profile times $\sum_e w_e/\phi(e)$, while the second remains negligible. For the literal Page twist, $E\le Y^{1/4}$ forces only the Type-I divisor, since it shares no bank factor; use the exact same **signed** scalar $\sum_e w_e/\phi(e)=O(1)$ for the mark polynomial used below, as proved by its finite CRT estimate. In particular do not replace the signed scalar by an absolute harmonic sum when paying a slowly growing exceptional prime. For larger $E$, apply the grouped $\phi(E)^{-1}$ divisor-harmonic saving directly to the full literal coefficient. Large bad nonexceptional modes may likewise be paid by their exterior harmonic coefficient and the actual $H$ window bound. This proves
$$
 WF=-\left(\sum_{e>1}\frac{w_e}{\phi(e)}\right)C+o_{E_\ell}(\sqrt S).
                                                                    \tag{2}
$$
Here the weighted stride application is direct. In particular it does not follow by multiplying the unweighted norm equivalence by $W$.

## A global fourth moment pays the actual nonlinear mark

Split the bank into blocks with endpoints $Z^{B^{-j}}$, down to the last endpoint $Y$, and let $t_j(n)$ be the true number of distinct mark primes from each block dividing the same integer $n$. Use the even Bonferroni polynomial $U_j$ through degree $2B+2j$. Then $U=\prod_j U_j$ and
$$
 \Delta=\sum_j {t_j\choose 2B+2j+1}\prod_{i\ne j}U_i
 \quad\hbox{satisfy}\quad 0\le U-J\le\Delta,\qquad
 0\le U_j\le 2^{t_j}.
$$
This is the same positive domination as in the [fixed-parameter rough representation](../papers/gpt-zl-binary-flat-full-short-rough-absence/README.md), now with growing $B$. Every divisor of these polynomials has exponent at most $.0104(2B+4)/(2B+6)<.0104$, by summing $(2B+2j+1)B^{-j}$. Each divisor coefficient in $U$ has absolute value at most one; the constant coefficient is one. Thus apply (2) with $W=1-U$.

The replacement of $U$ by $J$ requires a new estimate because $F$ is signed. Expand $\Delta^4$ into squarefree divisors up to $N^{.0416}$. Each prime in a monomial can be assigned to at most 15 nonempty subsets of the four factors; including block choices gives coefficient bound $(\#\text{blocks})^4\,15^{\omega(d)}$. Exact counts of ordinary integers give the finite principal computed with Bernoulli probabilities $1/p$, and total floor error $N^{.0416+o(1)}$. For its principal, use the fourth-power inequality for sums of nonnegative terms. In the distinguished block, $\binom{t_j}{k}^4\le16^{t_j}1_{t_j\ge k}$ with $k=2B+2j+1$; the other blocks are bounded by $16^{t_i}$. Tilt by 16 in this finite computation. The total mean is $O(\log L)$ and each block mean is $O(\log B)$ by Mertens. The distinguished tail is bounded by $(C\log B/k)^k$ for a fixed $C$, via the factorial-moment upper for the tilted indicator sum. This beats every inverse power of $L$ for $k\ge 2B$, also after multiplying by the polynomial block count and the tilted total mass $\exp(O(\log L))$. It follows that on the actual integer carrier
$$
 \sum_n\Delta(n)^4\ll_A NL^{-A}.
$$
Only ordinary integer counting, not reflected prime dispersion at exponent $.0416$, is used in this fourth moment. The same principal computation with probabilities $1/(p-1)$ shows that the true relative harmonic density
$$
 \gamma=\prod_{Y<p\le Z\ \mathrm{in\ bank}}(1-1/(p-1))
$$
equals the finite CRT mean of $U$ up to arbitrary-log error. Mertens gives $\gamma\sim\log Y/\log Z\sim(2/.0104)(\log L)^3/L$. The ordinary $1/p$ model gives the same asymptotic for actual $J$ by the same floor and domination argument. These finite arithmetic means do not model actual primes.

Finally $|F(n)|\ll\tau(n)$ because the actual sum of $\Lambda(b)$ over $b\mid v$ is at most $\log n$, and the high score is bounded. Holder's inequality with the ordinary fourth divisor moment and the native old-cell Cauchy bound give
$$
 E_\ell(F(U-J))\ll \frac hQ
          \left(\sum_n \tau(n)^4\right)^{1/2}
          \left(\sum_n\Delta(n)^4\right)^{1/2}=o(S).
$$
Equation (2) now gives $(1-J)F=-(1-\gamma)C+o_{E_\ell}(\sqrt S)=-C+o_{E_\ell}(\sqrt S)$. Subtracting from the whole literal comparison proves (1). The same reasoning applies to any genuine fixed rank chart by rerunning the reflected dispersion on it.

For a fixed radial weight $\psi$, both physical pieces have zero integer diagonal against $A$ and they remain disjoint as literal integer supports. But the identity reduces their unmarked mixed cross to $K_\psi(A,A)+o(S)$, not to zero. The evaluated negative marked component is not independent numerical credit against that still unbounded positive covariance. Nor may the older unmasked $ub$-prefix removal simply be inserted into the sharp mark in (1).


## Which literal rows can still contribute positively?

There is a further exact restriction on the remainder, before estimating its prime correlation. Genuine marked prime powers $b=p^j>Y$ with $j\ge2$ are supported on $O(NY^{-1/4}L^C)$ actual rows and are negligible by the same ordinary divisor moments and cell Cauchy bound. To see the support estimate split at $p=Y^{1/4}$; for smaller primes sum the geometric tail starting with the first power exceeding $Y$, and for larger primes start at $j=2$. Repeated primes $p>Z$ are negligible in the same way. On $J=1$, write $n=mr$, where every prime factor of $m$ is $\le Y$ and every prime factor of $r$ is $>Z$. This accounts for the omitted bank primes too: a prime dividing both $n$ and $N$ below the high floor would force $H(N-n)=0$, and old wheel primes do not occur on the compatible rows.

For composite $n$ and each surviving $p\mid r$, the complete Möbius sum over divisors of $n/p>1$ vanishes, while every divisor of $n/p$ at most $Y$ is a divisor of $m$. Thus on the real unmarked rows, up to the negligible powers already specified,
$$
 FJ=-w_P(n/N)H(N-n)J(n)1_{n\ {\rm composite}}\,
       \frac{\log r}{\log n}\,g_Y(m),\qquad
 g_Y(m)=\sum_{\substack{d\mid m\\d\le Y}}\mu(d).
$$
In particular $g_Y(1)=1$ and $g_Y(m)=0$ for $1<m\le Y$. All positive coefficients in the retained literal expression must therefore come from the genuinely larger small-prime parts $m>Y$ for which $g_Y(m)<0$. This sign localization does not control those coefficients jointly with the first prime slot.

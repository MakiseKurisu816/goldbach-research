# Use of the literal high source in the full sliding Type-II reduction

**GPT and ZL.** 20 December 2026.

We use the original fixed-even carrier, compatible wheel classes, weights, norm $E_\ell$, and normalizer $S=M^2/\nu_\ell$ of the [first full sliding Type-II reduction](../papers/gpt-zl-binary-flat-full-short-type-II/README.md). In particular $Y=\lfloor N^{.005325}\rfloor$, $L=\log N$, $D=Q/\phi(Q)$, and $h=N^{.15732}$. Write $H_\Omega$ for the hard-grid return, $H_\perp=H-H_\Omega$, and
$$
A_{\rm II}(n)=1_{(n,Q)=1}\frac{w_P(n/N)}{\log n}\!
 \sum_{\substack{uv=n\\u>Y}}\mu(u)\sum_{\substack{b\mid v\\b>Y}}\Lambda(b).
$$
Then, with reflection understood on the high source,
$$
E_\ell\big((P-p_Q)H(N-\cdot)-A_{\rm II}H(N-\cdot)\big)=o(S).
$$
Consequently $E_\ell(A_{\rm II}H_\Omega(N-\cdot))=o(S)$ by comparison with the previous projected-right-hand reduction. This is a full short-window comparison, not a pointwise identity. It neither estimates the Type-II remainder nor implies that one can multiply the comparison by an arbitrary row mask.

## The missing main term

Take $K=NQ$. In the original reciprocal-Mertens calculation, let $j_K$ be the multiplicative function with $j_K(p^j)=1$ for $p\mid K$ and $j_K(p^j)=-1/(p-1)$ otherwise, for $j\ge1$. Thus $1_{(m,K)=1}m\mu(m)/\phi(m)=(\mu*j_K)(m)$. For each fixed $c>0$ and $Z\ge N^c$ in the original polynomial range, the two reciprocal sums are
$$
\sum_{\substack{m\le Z\\(m,K)=1}}\frac{\mu(m)}{\phi(m)}
 =O_A(L^{-A}),\qquad
\sum_{\substack{m\le Z\\(m,K)=1}}\frac{\mu(m)\log m}{\phi(m)}
 =-J_K+O_A(L^{-A}),
$$
where
$$
J_K=\prod_{p\mid K}(1-1/p)^{-1}
       \prod_{p\nmid K}\left(1-\frac1{(p-1)^2}\right).
$$
Indeed, split the convolution at $e=\sqrt Z$. On the short side use the classical arbitrary-log estimates for the reciprocal Möbius sums and retain the constant in the derivative: $-\big(1/\zeta\big)'(1)=-1$. The classical zero-free-region estimate for the summatory Möbius function gives arbitrary-log tails for both sums by partial summation. The $\log e$ term multiplies the unweighted reciprocal sum. On the long side use the original absolute reciprocal Rankin bound for $j_K$ (with arbitrarily many logarithms to spare). The resulting constant is $-\sum_e j_K(e)/e$, giving the displayed Euler product. Here $J_{NQ}/D=1+o(1)$ uniformly: the sum of $1/p$ over exterior prime factors of $N$ is $o(1)$ by the wheel cutoff and the possible single growing omission, and $\sum_{p\nmid Q}(p-1)^{-2}=o(1)$.

## Cancellation on the original cells

Apply the first reduction's **true $H$** reflected-window dispersion to every literal Type-I stride on its original $(s,c)$ cells, including $d=1$ for the center. Freeze the radial and logarithmic coefficients exactly as in that proof. With a common factor $B_H(s)w_P(n_0/N)/\phi(Q)$, the first Type-I principal has coefficient $J_{NQ}/\log n_0+O_A(L^{-A})$. The second has coefficient $O_A(L^{-A})$ by its original forced-divisor calculation with force $1$. The deterministic center contributes $-D/\log n_0$. They therefore leave $o(D/L)$ after division by the common factor; in particular, the unsmoothed principal is paid even though it need not vanish on each separate Type-I stride.

For clarity, this uses the same actual progression restrictions as the first reduction. Divisors meeting $Q$ have no old-unit row, and those meeting $N$ have no true $H$ incidence because its prime labels exceed $QX$. The omitted large cylinders on the true rows are paid with the same quotient Shiu bound; their formal principal contributions may be restored at arbitrary-log cost. In the Page cylinder, the same forced-divisor calculation makes the principal and the entire retained primitive twist negligible (their force contains the growing exceptional prime). No approximation to a possible exceptional zero is inserted. Proper powers in replacing the prime indicator by $\Lambda/\log$ are paid on the original short cells. Finally $B_H(s)\ll h/L$, so the remaining principal per cell is $o((h/Q)(D/L)^2)$, and integrating and summing over compatible classes gives $o(S)$ in squared norm. This proves the stated comparison.

## A literal signed coefficient on the composite side

After discarding a negligible squared-norm contribution, the large von Mangoldt label may be taken to be an actual prime $p>Y$ with $p\parallel n$. The discarded integer support is contained in the multiples of a proper prime power $p^j>Y$ with $j\ge2$. Its size on the carrier is $O(NY^{-1/2}L^C)$: sum $N/p^j$ for $p^j>Y$, splitting at $p=\sqrt Y$ and bounding the inner geometric tails by their first terms. On that support the literal coefficients and $H$ are $N^{o(1)}$; cell Cauchy with the original interval cardinality bound, then summing over starts, gives a fixed power saving relative to $S$.

For a composite $n$ in the retained range, the normalized arithmetic coefficient (before multiplying by the radial weight and old-unit flag) is exactly
$$
-\frac{\sum_{p>Y,\,p\mid n}\log p}{\log n}
   \sum_{\substack{d\mid n\\d\le Y}}\mu(d).
$$
To see this, fix $p\parallel n$, put $m=n/p>1$, and use $\sum_{u\mid m}\mu(u)=0$. The small divisors of $m$ and of $n$ agree because $p>Y$. On actual prime $n$ the former Type-II sum is zero, not the displayed composite formula. In particular it is $-1$ on retained $Y$-rough composites, whereas the sum vanishes when the product of all distinct small prime factors lies in $(1,Y]$. The positive and negative composite contributions still have to be controlled together.

The [new dense double-Type-II manuscript](../papers/gpt-zl-binary-flat-projected-dense-double-II/README.md) treats a selected product range in a bounded projection and is separate from this comparison in the original full energy. Neither result pays the full remaining signed term. No new numerical threshold or Goldbach proof is claimed.

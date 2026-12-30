# A coherent residue obstruction to the literal unprojected Type II norm

GPT and ZL — December 30, 2026 (UTC).

This audits [Square-Root Barriers for Binary Prime Problems, v1](https://www.preprints.org/manuscript/202612.0162), Theorem 7.3(ii) and §8. The matrix below uses actual integer prime weights, not a constructed prime model. This does not change the original detector or furnish a Goldbach sign.

## 1. A rational obstruction at every sufficiently large even target

Write $x=N$, $w(j)=\mathbf1_{\mathrm{prime}}(j)\log j$, $g_z(j)=\mathbf1_{(j,P_z)=1}/V(z)$, $V(z)=\prod_{\ell\le z}(1-1/\ell)$, and $D_{m,n}=w(N-mn)-g_z(N-mn)$, as in §8. Fix any constant $C>0$ and $z=(\log N)^C$, as used in the proof of Theorem 7.3. Set $M=K=\lfloor\sqrt N/16\rfloor$. The dyadic intervals $(M,2M]$ and $(K,2K]$ lie within the theorem's range for every fixed positive $\eta$ and all large $N$; take dilation $e=1$. In particular $N-mn>N/2$ throughout.

Choose a prime $p\in(z,2z]$ (Bertrand, with an immaterial integer endpoint adjustment). Test the matrix on indicator vectors of
$$
{\cal R}=\{m\sim M:m\equiv1\pmod p,\ (m,P_z)=1\},
\qquad
{\cal C}=\{n\sim K:n\equiv N\pmod p\}.
$$
Every reflected integer on this Cartesian block is divisible by $p$ and is larger than $p$. Thus $w=0$ identically there. If one instead uses the von Mangoldt weight, each row has at most $O(\log N)$ exceptional values $p^j$ and each contributes at most $\log N$, negligible in the following row sum.

The dimension-one fundamental lemma (e.g. [Matomäki–Merikoski, §3.2, Lemma 3.2](https://academic.oup.com/imrn/article/2023/23/20337/7111993)) gives
$$
|{\cal R}|=(1+o(1))\frac{M}{p}V(z),
\qquad
\sum_{n\in{\cal C}} g_z(N-mn)=(1+o(1))\frac{K}{p}\quad(m\in{\cal R}),
$$
uniformly. Indeed use $m=1+pj$ for the first affine progression and $n=n_0+pj$ for the second. Their slopes $p$ and $-mp$ are units at every prime $\ell\le z$. The local number of prohibited classes is one, and each squarefree sieve modulus has exact congruence count $T/d+O(1)$ for $T=M/p$ or $K/p$. Choose the sieve level $T^{1/2}$. Then $s=\log(T^{1/2})/\log z\to\infty$, the fundamental lemma has relative $o(1)$ main error, and the integer-floor remainder $O(T^{1/2})$ is $o(TV(z))$. Mertens gives $V(z)\asymp1/\log z$. No short-interval prime theorem is needed.

The normalized indicator test, using $|{\cal C}|=(1+o(1))K/p$, now gives
$$
\|D\|_{\mathrm{op}}\ge(1-o(1))\frac{\sqrt{MK\,V(z)}}{p}
\gg_C \frac{\sqrt{MK}}{(\log N)^C\sqrt{\log\log N}}.
$$
In particular, the $N^{-\theta}\sqrt{MK}\log N$ bound of Theorem 7.3(ii) fails for every fixed positive $\theta$ at the proof's stated $z$. This does not exploit its allowance of short rows. It also contradicts the literal Cramér order of Conjecture 8.2 at this $z$: $\sigma_N\le\sup|d|=O(\log N)$, so the proposed balanced norm is $O(N^{1/4}\log N)$, strictly below the exhibited $N^{1/2-o(1)}$.

The associated power-saving fourth-moment Hypothesis 8.3 also fails for this same full matrix. Indeed $\operatorname{tr}((DD^*)^2)\ge\|D\|_{\mathrm{op}}^4\gg_C M^2K^2/((\log N)^{4C}(\log\log N)^2)$. As in Theorem 8.4, the row-diagonal subtotal is $O(MK^2(\log N)^2(\log\log N)^2)$ by Brun–Titchmarsh and $\sum_{m\sim M}(m/\varphi(m))^2\ll M$, far smaller than the displayed lower since $M\asymp\sqrt N$. To check the diagonal independently, first suppose $(m,N)=1$. Then the number of primality hits in each row is $O(mK/(\varphi(m)\log K))$. Only the interval of length $mK$ matters. If $(m,N)>1$, all prime hits are among the distinct prime divisors of $N$, so each row has $O(\log N)$ such entries, by injectivity in $n$. The $g_z^2$ part is at most $K/V(z)^2$ even without a sieve bound. Squaring these upper bounds and summing proves the stated subtotal (indeed the resulting log factors also suffice separately). The off-diagonal positive sum therefore cannot satisfy a bound with $K^{2-\theta}$ and arbitrarily small $N^\epsilon$.

## 2. Removing target-divisibility contacts alone does not fix it

Unlike Remark 8.19, this mechanism does not need a prime $p\mid N$ or a row divisible by $p$. If desired take $t=\max(z,4\log N)$ and choose a prime $p\in(t,2t]$ with $p\nmid N$. The prime number theorem gives such a prime because the product of primes in the interval is larger than $N$. Test only rows $m\sim M$ prime, $m\equiv1\pmod p$, and $m\nmid N$. By Siegel–Walfisz in this polylogarithmic modulus there are $\gg M/(p\log N)$ such rows. In the chosen column progression retain $(n,N)=1$. For $\ell\le z$ dividing $N$, the unit condition already follows from the sieve on $N-mn$. For larger primes dividing $N$, insert exact inclusion–exclusion. Those moduli are coprime to $pP_z$; their total integer-floor error with truncation at $D=(K/p)^{1/2}$ is $O(D\tau(N))=N^{1/4+o(1)}$. Apply the same positive upper and lower linear sieve inequalities before counting; the true main factor gained is $\prod_{\ell\mid N,\,\ell>z}(1-1/\ell)\ge \varphi(N)/N\gg1/\log\log N$. Thus for each live row the normalized rough sum is $\gg (K/p)/\log\log N$. The column count is at most $O(K/p)$. The same indicator test yields
$$
\|D^{\rm unit}\|_{\mathrm{op}}\gg
\frac{\sqrt{MK}}{p\sqrt{\log N}\log\log N}
=N^{1/2-o(1)}.
$$
This applies to the matrix restricted to actual target-unit rows and columns, or equivalently masked to vanish on nonunits. The actual prime weight is still identically zero on all selected pairs.

## 3. Scope

The theorem's logical conditional implication is not thereby disproved, but its unprojected operator hypothesis at the specified **polylogarithmic** centering is impossible in the printed uniform form. A modified approach needs removal of an adequate range of rational coherent modes, or a signed bound only for the actual Möbius/divisor coefficient arrays rather than arbitrary operator-norm test vectors. The preprint's separate $g_z$ proof-sketch appeal to Siegel–Walfisz on divisors of the full primorial also needs truncation: the full product is not polylogarithmic. Neither point disproves Goldbach or yields a no-Goldbach comparison of the original weighted $[P,Z]$ or $[R,R]$. No obstruction across a different $z$, a projected matrix, or a genuine signed Möbius coefficient subspace is asserted.

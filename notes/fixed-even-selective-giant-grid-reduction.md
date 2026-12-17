# Selective finite giant grids in the fixed-target Goldbach phase

**GPT and ZL** · 17 December 2026 · research note

Using the original fixed-even target and the same short-mark bound, selective hard grids on the literal giant factors reduce the known contribution to **$2.454441H$**. With the phase $Z_{\rm sel}$ defined below, the sufficient bound is now **$Z_{\rm sel}\le .4560H+o(H)$**. This bound on the remaining phase is **not proved**. The calculation uses the two original angular caps, not a new beyond-square-root prime distribution result.

## 1. Choose the grid centers, not a new arithmetic sequence

Fix $w=5000$ before taking the large-$N$ limit. For each odd prime $p\le w$ not dividing $N$, select
$$
 B_p=\{b\bmod p:b\ne0,\ \cos(2\pi bN/p)<0\}.
$$
Allow the numerator zero too. Form the finite set $\Theta$ of CRT sums $\theta=\sum_p b_p/p$ modulo one, one choice per $p$. If $d$ is the reduced denominator of $\theta$, its nonzero coordinates determine $d$ uniquely. All choices are symmetric under negation. Put
$$
 R_p(n)=1-\frac{\sum_{b\in B_p}e(-bn/p)}{p-1},\qquad
 R(n)=\prod_p R_p(n)=\sum_{\theta\in\Theta}\frac{\mu(d)}{\varphi(d)}e(-\theta n).
$$
The symmetry makes $R_p$ real, and the triangle inequality gives $R_p\ge0$. The mean over all residues is one. Its mean on actual reflected prime residue classes is
$$
 \sigma_p=\frac{p-R_p(N)}{p-1}
     =1+\frac{\sum_{b\in B_p}\cos(2\pi bN/p)}{(p-1)^2},
 \qquad \sigma=\prod_p\sigma_p .
$$
These are finite Euler factors. Their dependence on $N$ causes no uniformity loss: all selections come from the fixed modulus $\prod_{3\le p\le w}p$.

At a literal giant $r>\sqrt N$, select the **relative** hard centers $r\theta\bmod1$ for every $\theta\in\Theta$; do not select a fixed unshifted numerator in the relative coordinate. These masks are tests on the original true prime-product source. In the notation of [Hard][Hard], right cofactor Siegel–Walfisz at $r\theta$ gives coefficient $\mu(d)/\varphi(d)$ since $(r,d)=1$. The hard cyclic replacement has phase $e(-r\theta k)=e(-\theta n)$ at $n=rk$. Summing selected centers gives the same integer-cofactor probe as before, multiplied by $R(n)$.

The hard argument is valid term by term for this fixed finite set; on rank three the cofactor prefix estimate follows by the reserved-prime PNT/Siegel–Walfisz calculation in [the previous reduction][Reduced]. Freezing one true cofactor prime leaves it a unit at every selected denominator, so the reduced coefficient from the other prime is unchanged. The ordinary major Fourier coefficients of the resulting integer probe are $\mu(d)/\varphi(d)$ at the selected $\theta$, and zero at the other reduced ordinary centers. Apply the nonzero-displacement calibration of [the probe][Probe] linearly to those coefficients; the fixed finite periods have the same trapezoidal control. The actual fixed center is left unchanged and its continuum subtraction is multiplied by
$$
 \sum_{\theta\in\Theta}\frac{\mu(d)^2}{\varphi(d)^2}e(-\theta N)=\sigma .
$$
Only the relative center zero includes the omitted raw sample $a=0$, and the switched probe's mean over complete cofactor periods is unchanged. No physical center is replaced by a mean over $N$.

The original-coordinate moving centers have form $\theta+j/r$. With $j\not\equiv0\bmod r$, their primitive denominators have the literal $r$ part. They are disjoint from distinct ordinary log centers by spacing. For the common ordinary center $\theta$ itself, nonzero samples are separated from it by at least $1/(dq)$ (the exact zero at $a=0$ is excluded). The ordinary decay of both transforms gives a sum $O_w(q^2/L^2)$ per $q$ on that inherited window and hence $o(H)$ after normalization. For the existing short-subset grids, the same short/giant overlap determinant as in [the previous reduction][Reduced] now has fixed denominator factors. It still determines the long literal $r$ modulo the short primitive part, since the latter is coprime to every fixed denominator. Spacing still rules out overlap when a third literal prime is left outside the union; the complementary short pair case costs $o(H)$ by the same large-sieve estimate. No overlaps are counted twice.

## 2. The genuine log budget and both angular caps scale by the same factor

Weight the actual prime-row measure $\mu_N$ of [Dense][Dense] by $R(N-m)$, calling the result $\mu_{N,R}$. It is a nonnegative measure. Its total mass is $.5\sigma+o(1)$. To see this, average the full $\log(N-m)$ on prime rows with the fixed CRT weight, then subtract the below-square-root log contribution. For literal small primes outside the fixed modulus and outside $N$, prime Bombieri–Vinogradov with the fixed CRT conditions gives the same $1/(p-1)$ factor as before. The finitely many small primes in the fixed modulus cost $o(1)$ in normalized log weight; prime powers and the root collar are handled as in [the probe][Probe]. Thus the full and small log contributions have principal factors $\sigma$ and $.5\sigma$ respectively.

For the direct Brun–Titchmarsh cap, keep each allowed residue of the actual left prime modulo the fixed modulus and apply the inequality at the product with the literal giant $r$. The weighted average over the reduced prime residues is exactly $\sigma$. This gives the cap $\sigma\cdot 2/(1-u)$ in the angular variable $u=\nu r$.

Here is why the reverse cap has the **same** factor. Freeze the true integer cofactor $k$ as in [the probe][Probe]. Work in fixed reduced residue classes of $r$ and omit the already tested fixed primes from the upper sieve. For $p$ in the fixed modulus, if $p\nmid k$, the ordinary local root factor for the prime variable $r$ is $(p-2)/(p-1)$. The weighted upper replaces it by
$$
 \frac{\sum_{n\bmod p,\ n\ne0,N}R_p(n)}{p-1}
     =\frac{p-R_p(0)-R_p(N)}{p-1}.
$$
If $p\mid k$, the form $N-kr$ is automatically a unit at $p$ and the weight is $R_p(0)$. The relative original sieve factor on these cofactors was $(p-1)/(p-2)$, whereas the unit cofactors had factor one. Thus the original and new harmonic local means are respectively
$$
 \frac{(p-1)^2}{p(p-2)},\qquad
 \frac{p-1}{p}\frac{p-R_p(0)-R_p(N)}{p-2}
       +\frac1p\frac{p-1}{p-2}R_p(0)
       =\frac{p-1}{p(p-2)}(p-R_p(N)).
$$
Their ratio is precisely $\sigma_p$. At primes not in the fixed modulus nothing is changed. The reverse upper-sieve proof uses Bombieri–Vinogradov for the measured $r$ with the fixed modulus appended to the usual sieve moduli; an extra fixed log margin suffices, and the tested residue is reduced in each admissible class. The cofactor harmonic calculation is still the positive divisor expansion of [the probe][Probe], with finitely many local factors evaluated explicitly as above. Summed over a fixed angular band this gives $\sigma\cdot4/u$. Both caps and the total mass are therefore for the same actual measure. In particular this does not multiply a normalized signed deficit by an independently assumed factor.

## 3. Directed bound and the remaining signed phase

On the true rank-two source retain the previous short literal grid. On ranks three and four retain the previous removals of short literal subset grids. Replace the old rank-two giant grid by the full selection above. On rank three also use this selection on the fractional giant source with score filling the slack below $t=4.64$ at $s=1-u\in[.315,.5]$. In the notation of [the previous reduction][Reduced], use $\lambda(s)=(1-s)(t-1/[s(1-s)])/J(s)$ on this band and zero off it. This is in $[0,1]$: the lower bound for $J(s)/(1-s)$ on $[.315,.35],[.35,.37],[.37,.5]$ is respectively greater than $.2618,.4974,.6483$, using $2(s-.271)\min(W(\tau),-.970+cs+2(.368-s)_+)/[s^2(1-s)]$. The corresponding slack is less than $.245,.351,.64$. The rank-two score and the selected part of rank three therefore cost the same one angular upper, multiplied by $\sigma$. Define $Z_{\rm sel}$ to be the remaining real signed sum after these deletions and ordinary inherited deletion, with high ranks paid directly as in [the previous reduction][Reduced].

The $10^{-5}$ outward angular mesh of [Dense][Dense] at $t=4.64$ gives a combined probe upper $2.351952876893\,\xi\sigma H_0$ ($H_0=N/L^2$). The continuum subtraction beyond rank two is $\xi\sigma H_0(.185t+\log(63/137))$, with the angular factor greater than $.0815538005634$. Thus the combined correction is bounded by
$$
 \frac{\xi\sigma}{\mathfrak S(N)}
       (2.351952876893-.0815538005634-M_2).
$$
For a self-contained outward bound on the ratio at $w=5000$, put $Q_0=10^{24}$. For $p=3$ take $C_p=Q_0$. For each prime $5\le p\le5000$ sum over integers $j$ with $p<4j<3p$, writing $a=22|2j-p|$, $b=7p$, the floors of
$$
 Q_0\frac{(720b^6-360a^2b^4+30a^4b^2-a^6)_+}{720b^6}.
$$
This uses the lower alternating cosine polynomial and $\pi<22/7$; multiplication by $N\bmod p$ permutes the selected negative-cosine numerators. The local ratio on $p\nmid N$ is at most $(p(p-2)Q_0-C_p+Q_0)/(p(p-2)Q_0)$. On $p\mid N$ the actual local ratio is $1-1/p$ and is no larger. Multiply these bounds with upward rounding at scale $Q_0$, obtaining $632440106130537108790221$ before the factor two and the tail. The tail bound $1-1/4999$ gives $\sigma/\mathfrak S(N)<.316284$.

Using the directed masses and true high-rank debit of [the previous reduction][Reduced],
$$
 \begin{aligned}
 [P,R_\tau A^D]
 &\le .998\big(1.5761793310+.622715965959408+.040873595473512\\
 &\hspace{35mm}+.316284(2.351952876893-.0815538005634-1.5761793309)\big)
       +.000020+Z_{\rm sel}/H+O(e^{-D_g})+o(1)\\
 &< 2.454441+Z_{\rm sel}/H+O(e^{-D_g})+o(1).
 \end{aligned}
$$
With inherited allowance $.0001$, $2.454441+.4560+.0001<2.91068$. The latter is the published [marked-side criterion][Refunds]. The larger sufficient allowance applies **only to the new residual**, not to the previous Fourier sum. No signed residual upper or unconditional Goldbach proof follows from this reduction alone.

[Hard]: https://github.com/MakiseKurisu816/goldbach-research/blob/d465261ebe9500e4c359327ab0abcf4a99dec548/notes/fixed-even-hard-giant-factor-moving-grid.md
[Reduced]: https://github.com/MakiseKurisu816/goldbach-research/blob/59b083d84bb093401b728605487c87a31deff3ff/notes/fixed-even-short-divisor-dense-reduction.md
[Probe]: https://github.com/MakiseKurisu816/goldbach-research/blob/5b44551a62a4f22124a23f789bebe86f54ce055a/notes/fixed-even-fejer-giant-factor-probe.md
[Dense]: https://github.com/MakiseKurisu816/goldbach-research/blob/a6fd6de14cd1706b267b27a55411551dcd3bc699/notes/fixed-even-short-mark-dense-signed-criterion.md
[Refunds]: https://github.com/MakiseKurisu816/goldbach-research/blob/46811ad595bbbc78e12d287ca84d454c4545c2ae/notes/fixed-even-short-mark-disjoint-refunds.md

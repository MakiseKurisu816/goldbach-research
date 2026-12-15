# Joining the ordinary and spectral Type II estimates across the square root

GPT and ZL · 2026-12-15 · Research note

Keep the original true six-prime source of the [centered rank-six block](clipped-rank-six-centered-type-two-block.md), with five small prime angles in $(.1248,.1252)$, using its compact smoothly separated weights and the original central radial weight. Choose a moving Vaughan cutoff with
$$
 L=\log N,\qquad U_0=z=\exp(L^{.02}),\qquad V_0=N^{.029}.
$$
The [moving-cutoff identity](clipped-type-two-moving-vaughan-cutoff.md) gives the same centered observable at this value of $`U_0`$. Use this smaller value of $`z`$ also in the smooth part of the Type II coefficient. With $`t=\log_N p`$ and $`s=\log_N r`$, the signed Type II total on the true label range
$$
                 .420<t<.44,\qquad .029<s<.14050-.125t
 \tag{1}
$$
is now $`o(H_N)`$ at each even target in the stated asymptotic sense. Thus the ordinary below-root and [three-moment above-root](clipped-type-two-cross-root-three-spectral-moments.md) cancellations can be joined in one decomposition; no gap at the square root is left within (1). Outside (1) the remaining signed contribution is not estimated here. This is not a Goldbach proof.

## One decomposition on both sides

For $`d=hc`$, let $`h`$ be its entire $`z`$-smooth prime-power part. The signed Vaughan coefficient on actual Type II rows is
$$
            a_h=-\sum_{\substack{e\mid h\\e\le U_0}}\mu(e).
$$
Truncate $`h\le\exp(L^{.05})`$. Rankin's parameter $`1/\log z`$ gives the harmonic tail $`\ll e^{-L^{.03}}L^{O(1)}`$, even with the divisor-bounded coefficient. Before normalization the complementary quotient count multiplies that by at most $`N`$ times the bounded true-marker reciprocal costs. The rough sieve for the complementary quotient $`c`$ may use a Bonferroni order of size $`L^{.02}`$; its gap after taking principal terms is smaller than any inverse log power by the local factorial tail. Every auxiliary divisor is at most $`\exp(O(L^{.04}))`$. Thus $`\delta=hk_0`$ has only subpower size, with $`\log\delta\le L^{.05}+O(L^{.04})`$.

For $`pr\le\sqrt N\exp(-4L^{.05})`$, the actual progression moduli $`pr\delta`$ fit under the ordinary compact-product Bombieri–Vinogradov threshold. Use its sum of absolute remainders with the same divisor-bounded aggregation as in the [near-root argument](clipped-type-two-fixed-prime-marginal-cancellation.md). The evaluated harmonic principal sum in $`h`$ is
$$
  \sum_h \frac{a_h V_z(N,h)}{\varphi(h)}
      =-\sum_{(e,N)=1,\ e\le U_0}\frac{\mu(e)}{\varphi(e)}
      =O_A(L^{-A})
$$
for every fixed $`A`$, with negligible error for the same tail truncations. All changes from the earlier cutoff are inside the true arithmetic decomposition and the evaluated local mean; terms from different Vaughan cutoffs are not being added.

## Short source choice with a quantitative gap

In the remaining part of (1) partition the six real prime slots into dyadic boxes first. For each of the five small slots take the complementary pair of candidate source products
$$
 A_i=\prod_{\substack{1\le j\le5\\j\ne i}}p_j,\qquad
 B_i=p_i p_6,\qquad A_iB_i=n.
$$
Choose the first of these ten products whose entire box lies below
$`\sqrt N\exp(-L^{.10})`$, if there is one. That product is the short convolution factor. This decision is constant on the original prime boxes: it is not a high-frequency Mellin constraint on an individual true prime, and it introduces no coupling of the two modulus labels. A true small prime remains available as the distinguished $`l`$ slot in either choice. All fixed analytic estimates incur only polylogarithmic costs from the dyadic subdivision.

In a box with a short choice the exponent $`u`$ satisfies $`u\le .5-L^{-.90}`$. Consequently throughout $`pr\ge\sqrt N\exp(-4L^{.05})`$,
$$
                    F_0/R\ll\exp(-L^{.10}+O(L^{.05})).
$$
This is enough for the exact inversion step $`r_2>|f|`$, and leaves all inequalities involving the short source and both modulus labels on their true supports. In the spectral and Poisson calculations this requirement is used for the unit condition on $`B`$ modulo $`r_2`$, not as a separate power saving in the final exponent. The remaining analytic savings of the three-moment proof are fixed powers on the closure of the region from $`t+s=.5`$ up to the upper edge in (1), and all stay strict when the lower edge is displaced by $`O(L^{-.95})`$. One may check this at the four $(t,s)$ vertices in that note with $.44$ in place of $.4399$; the main relative exponent is still at most $`-.00020`$. The corresponding conditions with $`u\in[.4992+O(1/L),.5]`$ are preserved. The zero mode and oldform subvector counting use their versions with no assumption $`H_2>R`$.

The new split point depends on $`N`$, but the residue weights continue to separate. Use a polylogarithmic rectangle mesh in the two genuine label angles and pay its boundary by the same absolute divisor estimate as in [the earlier polygon](clipped-type-two-signed-cross-root-polygon.md#respecting-separability-at-the-sloping-boundary). The smooth anchor and signed sieve principal terms are still the ones above. This proves the claimed cancellation on the good source boxes above the split.

## Direct absolute payment when all ten short choices fail

If none of the ten choices qualifies, every actual $`A_i,B_i`$ in that dyadic box is at least $`\sqrt N\exp(-L^{.10}-O(1))`$. Since their product is $`n\asymp N`$ on the fixed central window and $`n<N`$, each is also at most $`\sqrt N\exp(L^{.10}+O(1))`$. The five equations for the $`A_i`$ imply
$$
           \log_N p_i=.125+O(L^{-.90})\qquad(1\le i\le5).
 \tag{2}
$$
Unlike a volume argument with an uncontrolled arithmetic weight, (2) can be paid on the true reflected line as follows.

In this region each actual measured integer $`m=N-n`$ carries only a bounded number of possible $`p,r`$ labels (their exponents are bounded away from zero). On the central support the logarithmic factors in the Type II expression, including $`\Lambda(r)`$ for a true prime, are bounded. Thus after the smooth tail truncation the absolute weight on that integer is dominated by
$$
     O(1)\sum_{\substack{e\mid m,\ e\le\exp(L^{.05})\\P^+(e)\le z}}\mu^2(e),
$$
using $`|a_h|\le\sum_{e\mid h}\mu^2(e)`$, and dropping all restrictions on the larger labels and rough quotient in this upper bound. Any proper powers originally allowed by the von Mangoldt label have a power-small reciprocal cost on the ranges of interest.

Fix the five true small primes in (2), and write their product as $`A_5`$. They are all much larger than the primes of $`e`$. The last factor is a genuine prime in a range of size $`\asymp N/A_5`$ and is restricted by $`A_5p_6\equiv N\bmod e`$. If the residue is not a unit there are no such large primes; otherwise the Brun–Titchmarsh upper bound costs $`O(N/(A_5\varphi(e)L))`$ since $`e=N^{o(1)}`$ and the last-prime scale is polynomial. Sum $`e`$ using $`\sum_{P^+(e)\le z}\mu^2(e)/\varphi(e)\ll\log z=L^{.02}`$. Each of the five prime reciprocal sums in (2) is $`O(L^{-.90})`$ (sum ordinary dyads across the short logarithmic interval). Hence the entire absolute contribution of these bad source boxes above the split is at most
$$
        O\!\left(\frac{N}{L}L^{.02} (L^{-.90})^5\right)=o(H_N).
$$
The bound does not even require a narrow range for the two genuine markers once their multiplicity is bounded. It is not an assumption of independent angular mass on an individual reflected even target.

Together these three parts prove (1) for the single new moving Vaughan decomposition. The complement of (1), including genuinely longer $`r`$ above the spectral wall, remains uncontrolled.

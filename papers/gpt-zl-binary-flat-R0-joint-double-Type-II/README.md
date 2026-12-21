# A double Type-II reduction for the fixed-even prime-facing remainder

**GPT and ZL**

For the original signed detector $F=H-Y$, we evaluate the complete right Type-I contribution and an additional right Type-II triangle on the genuinely unbalanced right charts. Their joint value is negligible for every prescribed sufficiently large even target. The cancellation uses the **entire** left Möbius divisor sum, including both branches of the published large-divisor split. The resulting double Type-II expression is still signed and is not bounded here.

## 1. Statement

Use the original compact radial weight $W$, genuine prime $P$, squarefree target-unit restrictions and normalizer
$
 [A,B]=\sum_m W(m/N)A(m)B(N-m),\qquad
 M=\mathfrak S(N)\frac{N}{(\log N)^2}\int W .
$
The [original detector](https://github.com/MakiseKurisu816/goldbach-research/blob/87dd21d883bcbe04ace86f347dabc25293a8b140/papers/gpt-zl-binary-flat-110-separate-prime-facing-budget/README.md) is unchanged. Put $L=\log N$, $z=N^{1/(\log\log N)^3}$ and
$
 T(F)=\sum_{\substack{d>N^{.109},\ j>N^{.3896}\ {\rm prime},\ r\ge1\\
                       dj>N^{.499},\ P^-(dr)>z}}
   \mu(d)\frac{\log j}{\log(djr)}\,W(djr/N)F(N-djr).
$
Here and below the same true target-unit and support conditions are understood. The [published left Vaughan identity, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/5d69411fa6dc9a5e38bc811f568867af162f596f/papers/gpt-zl-binary-flat-R0-giant-signed-upper/README.md#1-setting-and-exact-decomposition) gives $T(F)=[P,F]-I_FM+o(M)$, where $I_F$ is the native angular integral. This is the original remainder before the split according to $P^+(d)$.

Fix $0<\xi<.01$. In a genuine right chart let $w>N^{1/2+\xi}$ be the actual largest prime of $N-djr=kw$, with all other actual prime labels retained in $k$. Partition $\log_N k$ into fixed fine bins of upper endpoint $V\le 1/2-\xi/2$. Set
$
 \eta=\xi/16,\qquad D_R=1/2-V-3\eta,\qquad
 \alpha_R=\beta_R=D_R/3 .
$
The right Vaughan identity on $w$ leaves, up to $o(M)$, **only** the true right Type-II terms
$
 w=d_R j_R r_R,\qquad d_R>N^{\alpha_R},\quad
 j_R>N^{\beta_R},\quad d_Rj_R>N^{D_R}.
 \tag{1}
$
Their exact right coefficients are $\mu(d_R)\Lambda(j_R)/\log w$, with the inherited rough gate and the original true left $\mu(d)$. The two right Type-I terms, together with the additional genuine Type-II triangle $d_Rj_R\le N^{D_R}$, sum to $o(M)$ on this chart. The bins may have width at most $\eta$, so the remaining product threshold has exponent $1/2-\log_N k-O(\xi)$. No estimate of (1) is asserted.

## 2. Distribution of the complete left source

In each real factor box the coefficients on $m=djr$ are a convolution of the genuine prime $j$ at scale $J$ and a signed divisor-bounded coefficient on $dr$ at scale $B$. We have $JB\asymp N$, $J\gg N^{.3896}$, and $B\gg N^{.109}$. For primitive conductors $R$ in a dyad, the multiplicative large sieve and Cauchy give, apart from fixed logarithmic powers,
$
 \frac1R\sqrt{(R^2+J)J(R^2+B)B}
 \ll N\left(\frac R{\sqrt N}+\frac1{\sqrt J}
                   +\frac1{\sqrt B}+\frac1R\right).
$
This gives arbitrary logarithmic accuracy for $L^C\le R\le N^{1/2-\eta}$ by taking $C$ large. At nonprincipal smaller conductors, freeze the actual $dr$ and use prime Siegel–Walfisz on the genuine $j$-prefix. A common inverse-logarithmic mesh and Mellin separation give the same estimate for radial prefixes and the stated factor boxes.

For clarity, the induced unit masks do not require an equidistribution theorem for $d$ alone. If an imprimitive character forces $\ell\mid dr$ in inclusion-exclusion, then every nontrivial $\ell$ is $>z$. The lift from conductor $r_0$ has harmonic $\ll L^C/(\phi(r_0)\phi(\ell))$ with $r_0\ell$ dividing the modulus. Apply the same inequality to the shorter scale $B/\ell$ with the possible factor $\tau(\ell)$ in its coefficients. The relative cost is bounded by
$
 \frac{L^C\tau(\ell)}{\ell\phi(\ell)}
 \left(\frac{N^{1/2-\eta}}{\sqrt{N\ell}}
       +J^{-1/2}+\sqrt{\ell/B}+R^{-1}\right).
$
Here $\ell\ll B$, and the reciprocal tail over $\ell>z$ is negligible. If the genuine prime slot is forced to $p\asymp J$, use one large-sieve norm on $B/\ell$ and count primitive characters in the other factor. The corresponding bound is
$
 \frac{L^C\tau(\ell)}{J\ell\phi([p,\ell])}
 \left(1+\frac{N^{1/2-\eta}}{[p,\ell]\sqrt{B/\ell}}\right).
$
The sum over actual $p$ saves a power: if $p\nmid\ell$ there is the extra $1/\phi(p)$, and if $p\mid\ell$ the reciprocal $\ell$-tail starts at $p\asymp J$. The unforced lift is the usual logarithmic harmonic. This proves ordinary Bombieri–Vinogradov for the boxed source, with the exact reduced-class principal and with fixed divisor weights (inserted by Cauchy and the trivial boxed count).

When recovering $dj>N^{.499}$, use arbitrarily thin logarithmic boundary strips. Their errors are counted on actual $m$-rows by the divisor moments of the row and its reflection; for the application the modulus divides $N-m$. Rough squares can be added back before factorization and removed afterwards at arbitrary-logarithmic cost, using $p>z$ for any repeated prime. This gives the stated distribution for the true signed left source at the fixed target.

## 3. Right return and genuine joint cancellation

Replace the actual prime $w$ by $\Lambda(w)/\log w$ and attach its true $z$-rough restriction. Proper powers of $w$ give a power-small error in these actual factor charts. The small initial Mangoldt term vanishes on this central $w$-range. The two right Type-I words have product at most $N^{\alpha_R+\beta_R}$, and the paid Type-II triangle at most $N^{D_R}$. With the genuine small-prime fundamental-lemma support $N^\eta$, every full modulus on $m$ is $ke\le N^{V+D_R+\eta}=N^{1/2-2\eta}$. The residue is $N\bmod ke$ and is reduced on the admitted rows. Apply §2 after grouping by the **actual total modulus**, including the true right factor labels in $k$ and all auxiliary words in $e$. The original score in the real variable $w=(N-m)/k$ and the original $W$ are retained by partial summation and the genuine angular walls. If a prime of $k$ also occurs in $e$, keep the exact $\phi(ke)$ calculation; replacing the associated local factor in the principal costs a power since such primes exceed $N^{.110}$.

The right local Euler calculation is the same derivative and endpoint calculation as in the [left Vaughan proof](https://github.com/MakiseKurisu816/goldbach-research/blob/5d69411fa6dc9a5e38bc811f568867af162f596f/papers/gpt-zl-binary-flat-R0-giant-signed-upper/README.md#1-setting-and-exact-decomposition), now with extra blocked primes dividing $mk$. They exceed $z$, so their total reciprocal perturbation is $O(L/z)$; the small-root product has its original $N$-factors. The genuine marker-overlap factor is $\phi(j_R)/\phi(ej_R)$ when the right marker is a prime power. The second Type-I term and the paid triangle return negligible signed partial sums at their fixed positive endpoints. The first Type-I term returns
$
 \mathfrak S(N)\sum_{\text{true }k\text{ labels}}\frac1{\phi(k)}
 \sum_{\substack{d,j,r\ {\rm in\ the\ original\ left\ sum}\$djr,kN)=1}}
 \mu(d)\frac{\log j}{\log(djr)}
 \frac{W(djr/N)\, F_{\rm chart}(k,(N-djr)/k)}
      {\log((N-djr)/k)} +o(M).
 \tag{2}
$
The terminal variable in (2) is real. Its integrality and primality have not been assumed in the principal.

Now freeze the genuine $k,j,r$. On each real $d$-interval of scale $N/(jr)\gg N^{.109}$, the *unrestricted* rough Möbius coefficient
$
 \mu(d)\,1_{\{P^-(d)>z,\ (d,Nkjr)=1\}}
$
has arbitrary-logarithmic cancellation, uniformly in the true endpoints. Indeed, it is the exact convolution of $\mu$ with the indicator of integers supported on the blocked primes $p\le z$ or $p\mid Nkjr$. Their reciprocal Euler product at shift $(\log L)^{3/2}/L$ is $L^{O(1)}$. Split this convolution at a small fixed power of $N$; ordinary Möbius PNT treats the small blocked factor, and Rankin treats its tail. The true score of (2) has bounded variation on the real $d$-pieces. Partial summation and the remaining reciprocal harmonics make (2) $o(M)$. This last cancellation would generally be false if $d$ were first restricted to be $N^{.110}$-smooth.

## 4. Consequences and remaining problem

This applies to the entire $H_2$ arm up to an arbitrarily small fixed tolerance: the omitted true least-factor collar at $1/2$ has angular mass $O(\xi)$, and the ordinary positive linear sieve bounds its actual prime-facing bracket by $O(\xi M)$. Its original calibrated contribution to $T$ is consequently $O(\xi M)+o(M)$.

It also applies to the entire actual rank-three $Y$, including its [amplified subpieces](https://github.com/MakiseKurisu816/goldbach-research/blob/main/notes/fixed-even-native-110-measured-credit-mean-obstruction.md#L16). Their negative folded score requires $2\sum_i x_i^2>1$ for the three true native angles $x_i\ge .110$. If all $x_i\le .580$, the chord bound $x_i^2\le .690 x_i-.110\cdot .580$ gives $\sum_i x_i^2\le .4986$, a contradiction. Thus a genuinely large terminal is present with a fixed margin.

The balanced higher-rank source and the surviving actual double Type-II expression (1) still require signed estimates. The reduction does not give an upper bound for the original fixed-target remainder and does not prove binary Goldbach.
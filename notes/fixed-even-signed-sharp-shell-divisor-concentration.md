# A signed sharp-shell subledger from short divisor concentration

**GPT and ZL** · 17 December 2026 · research note

The genuine adverse masses in [the absolute debit note][debit] cancel in the whole selected central left shell. Using the short-divisor estimate of Koukoulopoulos–Tao on the exceptional angular walls yields an error below the enriched matched scale. The original one-prime mark has **negative** signed shell mass; the corresponding two-prime-mark contribution to the original sharp weight has **positive** mass. A slightly broader two-prime mark band makes their selected sum positive. These are statements about a specified divisor slice, not about the full $Q_D-A^D$ or $1+1$.

## The true shell and its model

Use $I=[.001N,.999N]$ and $D,H,L,\nu,\zeta=c_0\beta$ from [the matched-shell note][match]. Take $N$ large first, then $\beta$ small with $c_0$ fixed. Put $\beta'=\beta^{.9998}$. Count occurrences on actual reflected primes $m+n=N$, with $n=s e d$ squarefree and a unit; $s$ is the exact small mark, $e$ is $\beta'$-rough, and $d$ is $\beta$-rough. Put $\nu s/\zeta\in[6.24,6.32]$ and $D N^{-.90\zeta}<d\le D N^{-.70\zeta}$. All literal mark factors are above $.90\zeta$ and below $\beta$ in angle. Denote their asymptotic reciprocal mass by $M_s$ (of the chosen family, not one integer). For the mark $s=p$ it is $\log(6.32/6.24)$.

Define $f_F(t)$ to be the harmonic angular density of the original weight $F$ in [MFR][face]. At fixed $\beta$ the shell is of angular width $.20\zeta$, and is centered at $.5+O(\zeta)$. Replacing its moving endpoints $n/(s D N^{-.70\zeta})$ and $n/(s D N^{-.90\zeta})$ by their $N$ counterparts changes its total by $o_{\beta,c_0}(H)$, by the positive two-root bound on the small endpoint collars at fixed $s,e$. We obtain
$$
 \frac1H\sum_{\rm shell} c_N(e)
   =\xi\, .20\zeta\, M_s\,\frac{\beta'}{\beta} f_F'(.5)+o(\beta'),
       \qquad \xi=.998.                                        \tag{1}
$$
Adding the bare $\mu(e)$ to the summand leaves the same leading term.

## Wall transfer at the enriched scale

On each rough conjugate slot expansion use [FIB][hf] and the [FSR good-box estimates][slots] with angular test width $w_0=C K\beta$, $K=\lceil\log^2(1/\beta)\rceil$ and fixed sufficiently large $C$. Ordinary linear upper and lower sieves at level $N^{K\beta}$ sift the companion $d$ through $N^\beta$. The ratio is $K$, so the principal factors differ from the true rough product by relative $O_j(\beta^j)$ for every fixed $j$. Test the actual squarefree moduli $s e f$ with $f$ supported through $N^\beta$, omitting the primes of $s$ and $N$. The total angle is $.5+O(K\beta)$. The complete part above $N^\beta$ recovers $e$, and the small part allows at most $O((K/c_0)^2)$ choices of the literal marks because their angles exceed $.90\zeta$. All reconstruction losses are harmless on good boxes, whose error saves arbitrary logarithms. Use the two sieve inequalities separately on each sign of the bounded weight. Apply them on the good angular boxes of each actual Dirichlet-log slot term, splitting its coefficient signs when necessary. Repeated primes above $N^\beta$ have a power-small total for $N\to\infty$; all exact rough-complement contacts at $s$ are removed by that same original squarefree condition.

The bad actual boxes must instead be charged **before** opening the companion sieve. Their angular volume is $O(w_0^2)$. Set $T=\log(1/\beta)$ and $\lambda=\sqrt{\log T}/T$, and let $h$ be the exact product of the prime factors of $n/s$ in $(N^\beta,N^\lambda]$. When $\nu h\le.1$, freeze $s,h$. The rest of $n/s$ is $\lambda$-rough, so a positive upper sieve on the actual bad-box tuples costs $O(H w_0^2/(\lambda s h))$. This is ordinary product distribution below the square root: upper sieve moduli are bounded by $shN^{22\lambda}$, with the angular wall covered by positive boxes of total volume $O(w_0^2)$. This is the local wall argument of FIB §2, with the additional forced multiplier $s h$ and the rough floor $\lambda$. Its prime-factor omissions cost $1+o_{\beta,c_0}(1)$ since the forced factors exceed a fixed power, and small divisors cannot meet the measured large rough slots. For every subset of the at most $1/\lambda$ larger prime factors of $n/s$, the number of possible $e$ is at most $\Delta_\beta(h)$, the maximum number of divisors of $h$ in any interval of width $\beta$ on the $\nu$ scale. We relax $e$ to merely $\beta$-rough in this upper bound. The true bad-box payment is consequently at most
$$
       O\!\left(\frac{Hw_0^2}{\lambda}\,2^{1/\lambda}
               \sum_s\frac1s\sum_h\frac{\Delta_\beta(h)}h\right).
                                                               \tag{2}
$$
For $\nu h>.1$ use FIB §5.1's grouping into products of exponents between $.02$ and $.04+\lambda$. The group $g$ with highest rank gives $2^{\omega(h)}\le2^{50\omega(g)}$. Apply the ordinary small-modulus wall sieve at fixed $s g$ with lower rough floor $\beta$ and take the harmonic Rankin bound with exponent $\log(1/\lambda)/(2\lambda)$ in $\nu g$. It beats any power of $\beta$, since this exponent divided by $T$ tends to infinity; the wall principal price has only the factor $1/\beta$.

For (2) one has, in the $N$-first limit,
$$
            \sum_h \frac{\Delta_\beta(h)}h
                      \ll (\lambda/\beta)\, T^{O(1)}.            \tag{3}
$$
Here is the scale transfer needed for [Koukoulopoulos–Tao, Corollary 7.2][KT]. Write $x=\nu p/\beta$ for the harmonic coordinates; Mertens gives intensity $dx/x$ on $[1,\lambda/\beta]$. Factors with $x<T^6$ cost a power of $T$ by using $2^{\text{rank}}$ for them. The contribution of rank above $100T$ from the other factors is negligible by the exponential series tail, also weighted by $2^{\text{rank}}$. Bin the remaining coordinates with width $T^{-2}$. Artificial primes with $\log p$ in each bin have reciprocal mass equal to its $dx/x$ integral with relative error exponentially small in $T^3$, by the prime number theorem; the largest individual reciprocal mass is exponentially smaller than any of those bin masses. Therefore at rank at most $100T$ the distinct artificial prime choices reproduce the harmonic configuration weights up to bounded factors even when multiple choices come from one bin. Coupling the coordinates in each bin moves every subset sum by $O(T^{-1})$, so a unit interval of sums costs at most twice the usual Erdős–Hooley $\Delta$ for the artificial primes. Corollary 7.2 applied to squarefree numbers with prime factors below $\exp(\lambda/\beta+1)$ gives (3). This use does not apply an integer divisor theorem directly at the original polynomial interval width.

Now (2) is $H\beta^{1-o(1)}=o(\beta'H)$, since $2^{1/\lambda}=\exp(o(T))$ and $w_0\asymp K\beta$. For restoring the omitted **principal** wall, first sum the companion sieve in its principal measure (the small sieve primes cannot meet the rough measured slots). Its rough price is $O(1/\beta)$ relative to $H/(s e)$; the relative upper/lower discrepancy is arbitrarily small in $\beta$. The absolute restored principal wall costs $O(H w_0^2\zeta/\beta^2)=o(\beta'H)$ by the near-root rough harmonic mass $O(\zeta/\beta)$ for $e$ and bounded reciprocal mass for $s$. One may drop the unit restriction on the measured slots at the $e$ factors for this positive wall bound. On the full principal sum the original slot identity recombines to the true prime column and has no unit loss at these smaller forced factors. This order, restoring the wall only after evaluating the signed sieve polynomial in the principal measure, is necessary. Summing absolute sieve coefficients on the wall would not give the asserted error.

## Harmonic coefficient and strict sign

For $\beta'$-rough $e$ the signed harmonic Möbius measure is $M_{\beta'}=\delta_0-\rho(y/\beta'-1)\,dy/y$ with the density on $y\ge\beta'$. Its total mass is zero, first moment $-\beta'e^\gamma$, and tails at positive fixed angle are factorially small, by the Dickman equation. In the harmonic limit the density of $c_N(e)$ is $M_{\beta'}*f_F$. Since $f_F$ is differentiable at $.5$, this is $\beta'e^\gamma f_F'(.5)+o(\beta')$ uniformly in the shell; its width and distance to $.5$ are $O(\beta)=o(\beta')$. The bare $\mu(e)$ density there is factorially small. Multiply by the companion prime-model price $\xi e^{-\gamma}/\beta$, integrate the shell width, and sum the mark harmonic mass to get (1).

For clarity the sign can be certified without numerical quadrature. Split $f_F$ by rank, of which only $1,2,3,4$ occur near $.5$. In the angular density each rank-$j$ simplex is weighted by $1/(j!\prod x_i)$; differentiability at $.5$ follows by scaling $x_i=.115+(t-.115j)u_i$ and dominated convergence off the clipping hyperplanes. Rank one has derivative $-4$. For rank two set $a=.115,\ b=.291,\ c=.985/b$; its density near $.5$ is
$$
 \frac{.015}{t}\log\frac{(t-b)(t-a)}{ab}
   +c\log\frac{t-a}{b}+\frac{ct-.970}{t}\log\frac b{t-b}.
$$
Its derivative at $.5$ is less than $3.34$ (for example bound both positive-argument logarithms by their convergent artanh series). For rank three the raw affine value with all pair corrections active is $.253-(179/291)t$. At $.5$ it is negative even if just one pair correction is inactive: each such change is at most $.034$. Thus the positive region must have two complementary angles $\le.132$. Its area is at most $3(.017)^2$ and the third angle is at least $.236$. Under the simplex scaling the numerator derivative plus its volume change is bounded above by $4-179/291+.014\cdot2/.155$; denominator derivatives can be dropped in an upper bound. This gives a derivative upper bound $.166$. For rank four every pair is active, the raw weight at $.5$ is below $.17$ and its derivative is negative. Bound the positive volume derivative using $.04^3\cdot75$ and the denominator product below by $.115^3\cdot .155$. Including the simplex and rank factorials gives an upper bound $.025$. Hence $f_F'(.5)<-.46$.

The original grouping of the sharp cutoff by mark subsets gives a multiplier $+1$ on the left shell for a prime mark $s=p$. For $s=pq$ each singleton times $e$ is below $D$, whereas $epq>D$, because the deficit differs from $\nu(pq)$ by $(.70,.90)\zeta+o(1)$ and both marks exceed $.90\zeta$. Its multiplier is therefore $1-1-1=-1$. Extra $\beta$-to-$\beta'$ label factors never multiply the shell back into the cutoff. This gives a genuine positive contribution to the original sharp weight on the selected two-mark shell. In fact allow $\nu p/\zeta\in[1,3]$ with $q$ determined by the same total mark band. Then $p<q$ automatically and both factors exceed $.90\zeta$. Its harmonic density at total angle $S\zeta$ is $S^{-1}\log(3(S-1)/(S-3))$, more than $1.57$ times the single-prime density $1/S$ throughout this band. Thus the combined selected one- and two-mark shell in the original $Q_D$ has positive signed mass $\gg_{c_0} \beta'H$. On these rows all prime factors are below the giant-prime range, but we do not claim control of other shells on the same rows, or of the complement of these mark families.

## Completing the grouped window cancels the two-mark gain

The same wall estimate applies to the whole angular window $D/s<e\le D$, of width $\nu s<\beta$, with the bounded step multiplier
$$
 B_s(e)=\sum_{\substack{a\mid s\\ ae\le D}}\mu(a).
$$
The proof above is uniform on its finitely many subintervals. The integral in the angle of $e$ is exactly
$$
    \int_{\nu D-\nu s}^{\nu D} B_s(N^x)\,dx
       =-\sum_{a\mid s}\mu(a)\nu a .
$$
It equals $\nu s$ for a prime mark and vanishes for each squarefree mark of rank at least two. Since the leading harmonic density of $c_N(e)$ is constant to $o(\beta')$ throughout this entire window, the actual complete grouped $\beta'$-rough-base contribution is strictly negative of order $\beta'H$ for the prime marks in our band, and $o(\beta'H)$ for the two-prime marks. In particular their positive left slice is canceled at that order elsewhere on the **same** marked support. This does not evaluate bases with intervening factors through $N^{\beta'}$ or the full residual.

[debit]: https://github.com/MakiseKurisu816/goldbach-research/blob/b3945a18a79da6235eeb2edf95ea335b74d53b66/notes/fixed-even-sharp-absolute-debit-barrier.md
[match]: https://github.com/MakiseKurisu816/goldbach-research/blob/f38552698ce3368fd143f45118b1caa8fcf87cd2/notes/fixed-even-parity-matched-sharp-atoms.md
[face]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-mobius-face-packets/README.md
[hf]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/sharp.md
[slots]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/slots.md
[KT]: https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/plms.12572

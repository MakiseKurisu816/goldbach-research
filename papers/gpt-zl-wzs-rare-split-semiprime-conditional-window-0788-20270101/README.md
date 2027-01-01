# Actual rare-split semiprime product pricing and a conditional adverse window through b=.788

GPT and ZL — January 1, 2027.

This is a separate **conditional, preprint-dependent** strengthening of the previously checked classical two-dilation window through (b=.69). The additional numerical input is Wang–Zhu–Song, arXiv:2612.04863v1, Proposition 4.1, with its underlying Lichtman Proposition 5.2. We explicitly verify the rare-color modifications of its product-box proof below; simply inserting a sparse character-restricted family into the stated ordinary-prime theorem would be unjustified.

Retain the same true fixed even target, central smooth nonzero (W\ge0), (L=\log N), negative fundamental discriminant (-r), primitive odd real (χ), (r\le\exp(L^{1/5})), real zero (β), (b=(1-\beta)L>0), perfect adverse alignment (χ(n)\chi(N-n)=-1) on all conductor-admissible unit classes. This includes the aligned (r\mid N) case and the jointly flipped missing-3 / partial-2-adic case of the local companion. Write (M=\mathfrak S(N)N\int W/L^2), (G_W) for the actual weighted prime-pair count, (z=\exp(L^{3/5})). Denote by (K_2,K_3) the actual nonnegative two-dilation returns proved in the previous note, and by (F) the earlier two-asymmetric-mark expression. Define
$$
 K_0=3.391366285,\quad J_b=\int_{1/3}^{1/2}
 \frac{(1-e^{-bx})(1-e^{-b(1-x)})}{x(1-x)}\,dx ,
$$
$$
 H(b)=F(b)+K_2(b)+K_3(b)
 +3\int_{1/3}^{1/2}\frac{1-e^{-bx}}{x(1-x)}\,dx
 -\frac{K_0}{b}J_b.                                               \tag{1}
$$
For sequences in this branch with (b\in[.5,.788]), the additional result is
$$
 \liminf\left\{\frac{G_W}{bM}-H(b)\right\}\ge0.                  \tag{2}
$$
It is enough to use the ordinary absolute (o(M)) errors on this compact window away from zero. For (0<b<.5) the existing classical .69 theorem already applies, including its uniform relative (b\to0) treatment. In particular the combined conditional result extends the positive window through (788/1000), with directed lower for (2) at least (1666498458247497/10^{18}) in units (bM) throughout ([.5,.788]). At (b=.78) the analogous certified lower is (21236437976036383/10^{18}); at (b=.785), (9004665296401492/10^{18}). These are not unconditional lower bounds for ordinary Goldbach.

## 1. Rare-color product-box input, including the SW and long-slot modifications

Only actual squarefree products of **two** distinct split primes with least factor exponent at least (1/3) are needed. The original Cartesian boxes have each prime scale (\ge N^{\kappa}) for a fixed (\kappa>0) and product scale (x\asymp N) on the central support. They may be clipped to fixed positive radial subintervals as in WZS §3.12. The desired statement is their Proposition 4.1 with the SAME (6.78273257 C(N)X/\log N) coefficient (hence (K_0\mathfrak S(N)X/L) in our normalization), now with (X) the actual count of tuples with both prime factors split. The complement is still a true prime, not a proxy. Here is the verification of the distribution changes.

First, for every fixed (A>0), (r/(\log N)^A\to\infty) uniformly along the stipulated bounded-(b) exceptional sequences. Indeed the ordinary ineffective Siegel lower (1-\beta\gg_\varepsilon r^{-\varepsilon}) and (1-\beta\le B/L) give (r\gg_\varepsilon L^{1/\varepsilon}), and we may choose (ε<1/(2A+2)). Thus for every fixed polylogarithmic modulus (q), (χ) is not induced modulo (q). For every **nonprincipal** character (ψ\pmod q), the primitive part of (χ\psi) is neither principal nor (χ) itself: the former would imply that (q) contains the primitive conductor (r), and the latter that (ψ) is principal on units. Their conductors are at most (r q\le\exp(2L^{1/5})) eventually. The Landau–Page uniqueness theorem at this scale identifies the given exceptionally close real zero as the only possible excluded zero in the usual zero-free region, since (b/L\ll L^{-1/5}). Consequently the ordinary zero-free-region estimates apply to the nonprincipal (ψ) and (χ\psi) uniformly on every fixed positive-power interval scale (Y\asymp N^c) or (Y\ge N^c) ((c>0) fixed). In particular
$$
 \sum_{n\le Y}\mu(n)\chi(n)\psi(n),\quad
 \sum_{n\le Y}\mu(n)\psi(n)
       \ll_{A,c,B_0}Y L^{-A}                                     \tag{3}
$$
for nonprincipal (ψ\pmod q), (q\le L^{B_0}), with arbitrary fixed (A,B_0). The corresponding (Λ)-twisted estimates hold as well. To see the usual Möbius implication explicitly, use the Dirichlet series (1/L(s,\psi\chi)) or (1/L(s,\psi)), with the imprimitive Euler factors. At height (T=\exp(c_1\sqrt L)), conductors have logarithm (O(L^{1/5})); the classical nonexceptional zero-free region supplies a strip to (1-c_2/\sqrt L). On a narrower strip ordinary reciprocal-(L) bounds are logarithmic powers. The imprimitive reciprocal Euler factors are also logarithmic powers: the omitted primes divide a number (≤ exp(2L^{1/5})) and (p^{O(1/\sqrt L)}=1+o(1)) uniformly there. Truncated Perron at a half-integer endpoint with bounded coefficients, followed by shifting to this line, gives (Y\exp(-c_3\sqrt L)) times log powers; short initial pieces or endpoint differences of positive-power sizes remain covered. This proves (3). The exact principal character means are retained, not replaced by zero; the original exceptional twist is allowed in those means. No ineffective rare-scale error is divided by (b\to0) in this note.

For rank two write every rare prime indicator on its own original interval as ((1+\chi(n))1_P(n)/2) and follow WZS Lemma 3.8 (Heath–Brown order-three identity, actual original rough gate (z_0=x^{1/(\log\log x)^3})). Actual primes here exceed (z_0>r); prime-power and boundary errors are unchanged by the bounded color multiplier. On opening each of the at most four color terms, complete multiplicativity distributes (χ) among the integer slots of the corresponding original prime factor. There are still at most twelve independent slots, with coefficients (1,\mu,\log) or these multiplied by (χ), and the same rough restrictions and support scales.

We verify WZS equation (3.2), the full auxiliary Siegel–Walfisz condition on a medium slot (not merely on moduli coprime to (r)). For (q>L^{B_0}) the same trivial progression, coprime mean and 1-boundedness estimates as Lemma 3.9 apply, taking (B_0) sufficiently large. For (q\le L^{B_0}) open the same upper Brun roughness polynomial with degree (2\lfloor(\log\log x)^2\rfloor). Its absolute factorial remainder remains arbitrary-log-small. For a (1) slot twisted by (χ), every progression with modulus (q≤ L^{B_0}), after extracting an auxiliary divisor and imposing the extra coprimality by inclusion-exclusion, has zero complete-period (χ) mean: (χ) is primitive and not induced modulo (q), so its sum on any prescribed residue class modulo (\gcd(q,r)) is zero. The residue restrictions cost at most (r q=N^{o(1)}) in the elementary periodic error, times the actual auxiliary divisor bound. Twisted log slots follow by partial summation. The untwisted (1,\log) cases need no change.

For a (μχ) slot the blocked identity used in Lemma 3.9 becomes exactly
$$
 \mu(v)\chi(v)1_{(v,D')=1}
 =\sum_{ab=v}\mu(a)\chi(a)\chi(b)1_{p\mid b\Rightarrow p\mid D'} .
$$
The large (b)-divisor tail in that identity is bounded in absolute value exactly as (3.29) of WZS (here (b) is the numerical divisor, not the scaled zero distance). In the remaining terms, the progression-minus-own-coprime-mean is expanded in the **nonprincipal** (ψ\pmod q) only; apply (3) at the same interval scale (≫ U^{1/2}). Fixed divisor powers and small Euler factors cost fixed powers of logs as in their (3.30). This proves the needed (3.2) for every medium slot, with the same dependence on the arbitrary auxiliary divisor. The SW proof for untwisted (μ) is the ordinary one. Thus the exact Proposition 5.2 and support factorization of WZS apply without any change of exponents whenever a medium slot exists. The source color restriction was not assumed to be uniformly distributed in every large progression.

It remains to verify the absence-of-medium-slot proof (WZS Lemmas 3.10–3.11), rather than silently using the untwisted long completion. After fixing all short slots and the roughness-opening divisors, the one or two long slots are intervals weighted by (1,\log,χ,χ\log), with a unit target congruence (uv\equiv a\pmod d) or (u\equiv a\pmod d). We may restrict to squarefree (d), as in the repeated-coarse-prime removal of §3.6; any nonunit fixed product contributes zero to both terms. For ((d,r)=1), split each twisted long variable into residue classes modulo (r). On each progression the step (r) is invertible modulo (d). In the two-interval Fourier/Weil proof (3.32)–(3.35), its nonzero Fourier indices are simply permuted by multiplication by (r), plus an irrelevant affine shift. The divisibility-index sums in (3.33), and the vanishing axes of the coprime-mean correction, are unchanged. Summing the complete class pairs costs at most (r^2=x^{o(1)}) and retains the actual signed mean. One weighted interval is even easier by counting arithmetic-progression points and partial summation. Thus we have the same estimates up to (x^{o(1)}).

For the full perfect adverse case (r\nmid N), all moduli are coprime to (N); the only possible common prime of (d,r) is (3), and its exponent in squarefree (d) is one. If (3\mid d), write (d'=d/3), coprime to (r), and first split both long variables into their two actual unit classes modulo 3. Their compatible pair is determined by (uv\equiv a\pmod3). On each compatible pair apply the previous completed-interval proof modulo (d'), with the residue-step fixed coprime to (d'). Let (A_i,B_i), (i=1,2), denote the individual weighted interval sums in those unit classes with ((u,d')=1,(v,d')=1), respectively. The sum of their compatible zero modes minus the full desired zero mode is
$$
 \frac{\pm(A_1-A_2)(B_1-B_2)}{2\varphi(d')}.
$$
Each difference is (O(r\tau(d')\log^C x)) (for an untwisted slot just (O(\tau(d')\log^C x))). In the twisted case the character component of conductor (r/3) is nonprincipal since (r\gg L^A) for all fixed (A); it is coprime to (3d'), so interval sums on fixed unit classes after coprimality inclusion-exclusion have complete-period cancellation and residual (O(r)). This proves the displayed difference bound, also with a fixed log weight. In the one-long-variable case the same argument applies directly in the prescribed class modulo (3d') and to the coprime mean. The extra zero-mode error is bounded by the same (x^{o(1)}\sqrt d\tau(d)^C) two-slot error (or (x^{o(1)}\tau(d)^C) one-slot error), not by a new main term. Hence we keep the ordinary sieve at the missing prime 3 — no unsupported assumption of a half-density or alteration of the singular factor is required.

The powers in WZS Lemma 3.11 remain (3/5+36\delta+o(1)) and (9/10+36\delta+o(1)), both below 1. Every subsequent step of §§3.11–4 uses the same signed progression estimate, ordinary mean of the **actual restricted** tuple set, 1-bounded prime-box coefficients, and the same physical sieve moduli and Rosser inequalities. The coprime-mean replacement (3.38) is a pointwise estimate on actual tuple labels and remains valid on the subset. Thus Proposition 4.1 with its same directed coefficient is valid for the specified rare split rank-two products. For this restricted application no rank-three-or-higher source claim is needed. Ordinary WZS absolute errors (o(M)) remain harmless at (b\in[.5,.788]); no assertion of the stretched-exponential relative errors required to extend it to arbitrarily small (b) is made.

## 2. Replace only the previously unpriced true rank-two part of the positive-composite debit

In the .69 proof the original positive-composite / genuine negative-prime category selected the true least split prime (ℓ) of (n=ℓ s). Its region (x=\log_N\ell\ge1/3) consists of true semiprimes, up to endpoint collars (if rank is at least three and every factor exceeds (N^{1/3}), their product exceeds the central size). On a true squarefree split semiprime (n=ℓ s), (Z(n=2). On a true opposite prime the negative score is one, and perfect adverse alignment ensures it is inert. Therefore this category can be priced using exactly §1, with no proxy or dropped sign hypothesis on the receiver. Keep all other categories, including both original two-dilation returns, unchanged. In particular (K_3) was returned only from the *small* split-mark upper (x<1/3), and is not subtracted again from the present semiprime estimate.

The independent exceptional prime number theorem on a fixed macro angular interval gives the exact split-prime reciprocal measure ((1-e^{-bx})dx/(2x)). On fixed radial intervals in the central window, integrating the true other split prime at exponent (1-x), then summing the true least prime label, gives the ordinary restricted source intensity
$$
 \frac{1}{4}\int_{1/3}^{1/2}\frac{(1-e^{-bx})(1-e^{-b(1-x)})}{x(1-x)}\,dx .
$$
This follows by PNT for (χ(p)=+1) on the numerical (s\asymp N/\ell) interval and reciprocal PNT for (ℓ), not a prime-pair independence statement. The prime-color asymptotic is uniform for (b) in the fixed compact interval; original target prime divisors, repeated primes, and angular endpoint collars are removed with the usual negligible or fixed-collar (O(\delta M)) cost. For radial (W) use fixed ordinary radial subdivisions and positive upper weights, with (\int W) recovered as mesh tends to zero, as in WZS product boundary. Multiplying the restricted intensity by (K_0), by the exact score (Z=2), and by both orientations (distinct true cases), the price after normalization by (bM) is at most (K_0 J_b/b+o(1)).

The old cost of this exact original category was (3\int_{1/3}^{1/2}(1-e^{-bx})/[x(1-x)]\,dx). Replace it, not stack an overlapping saving, retaining the full previous small-mark terms and returns. This proves (1)–(2).

## 3. Directed window arithmetic

Cancel the old large-mark integral in (F). The remaining negative terms in (1) are
$$
 (\tfrac12+\tfrac23\log2)b+5b^2/18+(1-e^{-b/2})
 +(2+b)\int_0^{1/3}(1-e^{-bx})dx/x+K_0J_b/b .
$$
All are nondecreasing for (0<b\le .788). In particular, for the last integrand the logarithmic derivative with respect to (b) equals
$$
 \frac{bx}{e^{bx}-1}+\frac{b(1-x)}{e^{b(1-x)}-1}-1\ge1-b>0,
$$
using (u/(e^u-1)\ge1-u). The previously proved returns obey (K_2'+K_3'\le8b/9). Since this is (<1/2+(2/3)\log2) on the window, (H) decreases. Thus endpoint lower certificates suffice.

Use the same odd Taylor degree-nine upper for each (1-e^{-v}); the upper polynomials are nonnegative throughout the relevant range, so their product majorizes the positive product in (J_b). Divide by (x(1-x)) and integrate exactly by expanding ((1-x)^{j-1}) for the term (x^{i-1}(1-x)^{j-1}). Use Main's previous directed lower polynomial
$$
 K_2+K_3\ge b^2\int_0^{1/3}(2-bx/2)
 [2(1/2-x)-(b/2)(1/2-x)^2]\,dx .
$$
The attached pure rational program uses 40 atanh terms and an outward geometric remainder for (log 2), the exact coefficient (K_0=678273257/200000000), and exact rational polynomial integrals. The listed integers are positive exact floors at scale (10^{18}), not approximate real evaluations. The larger conditional window depends on the additional WZS preprint theorem and its verified adaptation; the previous .69 branch does not.

No argument is supplied that the stipulated exceptional zero exists or that these bounds cover arbitrary even targets. The ordinary fixed-even prime-pair problem remains open.

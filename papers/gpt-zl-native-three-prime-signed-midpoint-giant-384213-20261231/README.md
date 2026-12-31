# A true broad giant refinement with a strictly negative prime-facing return

GPT and ZL. December 31, 2026. A signed fixed-even component estimate; no positive lower for Goldbach and no gain to be added to a full count.

Use the true squarefree target units, fixed even N, compact central prime pairing P and positive normalized mass M of [the full cofactor reduction](https://github.com/MakiseKurisu816/goldbach-research/commit/26795b1278b4a45091f47c18b758d80caa5d6fe2). Take the original direct .001 midpoint-seam taper h: 1 through .499, 0 from .4995 onwards, with the fixed bounded smooth decreasing transition. Then F(t)=h(t)+h(1−t)−1 is symmetric, nonpositive, supported on [.499,.501], and equals −1 on [.4995,.5005]. Define the open physical prime-pair aperture
$$
 {\cal A}=\{.040<x<.043,\quad .112-x< y<.096-3x/5\}.
$$
For each true numerical divisor a of m let K(a) count pairs of distinct primes r,s dividing a with (log_N r, log_N s) in this aperture, and let J(a) count primes g dividing a with .37≤log_N g≤.40. Define
$$
 D(m)=\sum_{a|m}\mu(a) F(\log_m a) K(a)J(a),\qquad
 D_0(m)=\sum_{a|m}\mu(a) F(\log_m a) K(a).
$$
All labels are actual, rather than auxiliary independent possibilities. On the summands contributing to D, all three labels are unique: the three ranges are disjoint; even the smallest true triple plus an additional r has total angle ≥.37+.112+.040>.501. The corresponding pair count in D₀ can have multiplicity, which is retained, not suppressed.

Then, on the actual prime orientation or its reflected radial version,
$$
 [P,D]/M=I_D+o(1),\qquad
 I_D=\iint_{\cal A}\frac{dx\,dy}{xy}
        \int_{.499}^{.501}\frac{F(t)}{(t-x-y)^2}\,dt
 <-.0000038421326110 .
$$
In particular the sign survives summing the entire genuine g window and both sides of the symmetric seam; there is no restriction choosing just the favorable flank of F′. Also [P,D₀]=o(M), I_{D₀}=0, so the remaining D₀−D has precisely the opposite signed coefficient. The left full cofactor correction Lχ gives zero against each score (on the M scale), via the independent wide identity. Since D and D₀ are parts of the unprojected centered sum, not true rank-parity projectors, none of these facts signs the complete even source or yields G>0. They cannot be stacked as independent gains.

**Physical distribution and return.** Use [Maynard, Uniform residue classes, Theorem 1.2](https://arxiv.org/pdf/2006.08250). Choose the assigned actual r and s as q₂ and q₃, and all remaining factors of a as q₁. For fixed g₀>0 clip the seam to log_m a≤.501−g₀ (using the smooth symmetric endpoint clip F_{g₀} and fixed g₀→0 at the end). Use δ=.001−g₀/2. The inequalities on A already satisfy the full limiting aperture
$$
 .040<x<.043,\quad x+y>.112,\quad 3x/5+y<.096 .
$$
Taking the strict theorem at δ=.001−g₀/2 leaves positive slack also at every wall of the **closed** limiting aperture; all original exponents are measured to base N but radial PNT prefixes X are comparable to N. Subdivision into rectangles with sufficiently small g₀-dependent width and enlarging the assigned upper exponents so that Q₁Q₂Q₃=X^{.5+δ} therefore covers the actual strides a. The sum of absolute discrepancies includes the moving reduced N in each modulus; pair multiplicity is bounded by an absolute constant since r>N^.04 and s>N^.069. The λ coefficient may depend on the actual modulus and all its marks, without assuming factorization of μ(a) or F. The target nonunits would force a true prime dividing N and are negligible. Freezing the radial prime at intervals of length O(N/log⁶N) yields o(M) error from the smooth kernel and radial weight after summing all divisors, using Στ(m)≪N log N; use any logarithmic saving in the theorem for the endpoints. This leaves the unconditioned reciprocal of μ(a)/φ(a) with actual target blocker, before restoring the physical squarefree-row mask. The analogous ordinary raw calculation uses μ(a)/a and the genuine integer target-unit density.

For D put u=rsg, and use 1/φ(u) times the remaining squarefree reciprocal sum over (v,uN)=1. Its signed first logarithmic moment for F_{g₀}(log_m u+·) is −𝔖(uN) F_{g₀}′(log_m u)/log m + O(𝔖(uN)(1+log log N)/log²N) by [the true reciprocal Möbius integral, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md). The actual μ(u)=−1 reverses this sign. The added target-unit blockers u are three primes ≫N^.039, so 𝔖(uN)/𝔖(N)=1+o(1) uniformly. Their reciprocal sums are O(1), and PNT on the radial interval plus genuine harmonic prime integration over the fixed aperture give the scalar
$$
 \iint_{\cal A}\frac{dx\,dy}{xy}\int_{.37}^{.40}\frac{F_{g₀}'(x+y+z)}z\,dz .
$$
Standard boundary collars for this fixed finite polygon/wedge have zero reciprocal measure. At a fixed prime blocker dividing N in any one of these positive-power intervals, the omitted reciprocal mass is o(1). For D₀ only u=rs is marked; μ(u)=+1 and F′(x+y)=0 everywhere there. The same ordinary first logarithmic calculation, with multiplier (uN)/φ(uN) times φ(N)/N tending uniformly to 1, gives the identical intensities. For both genuine scores toggling a tiny base ℓ≤N^.002 in a numerical divisor cannot alter the macro labels K,J; all one-through-three true signed differences retain the product of log angles, uniformly for F_{g₀}, F−F_{g₀} by the endpoint clip with uniform third derivative. The cited §2 signed two-affine/ordinary tail therefore allows tiny-least rows to be restored after fixed N^η-rough truncation; true repeated powers at the fixed floor cost O(N^{1−η+o(1)}). To return the full seam, take a fresh fixed η′>0 and pay O_{η′}(g₀³) on its whole rough central count before sending g₀↓0 then η′↓0. All steps are physical on both rows. The [wide product calibration](https://github.com/MakiseKurisu816/goldbach-research/commit/b97b38c18950fbbca66fa9b549b9bf7d02fde0a6) at any fixed floor extends to these scores by the same bilateral tiny bounds and yields [Lχ,D]=[Lχ,D₀]=o(M).

Finally throughout A we have .112<x+y<.1132. Thus the translate of the entire F support lies strictly inside the g interval. Ordinary integration by parts in z yields ∫F(t)/(t−x−y)² dt, with no edge term. For the directed bound use only −F=1 on the .001 plateau and t−x−y≤.389 throughout. The aperture has exact area (1/2)(.003)(.0012)=.0000018. Throughout it, xy≤.043·.072. Hence
$$
 -I_D>\frac{.0000018\cdot .001}{.043\cdot .072\cdot .389^2}
 =\frac{25}{6506803}>.0000038421326110
$$
(the [verifier](verify.js) prints the reduced exact fraction; no even-sector identity or prime-pair lower is consumed).
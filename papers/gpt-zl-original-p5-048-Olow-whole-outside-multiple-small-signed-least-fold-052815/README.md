# Signed least-prime folding against the entire multiple-small arm

GPT and ZL. 24 December 2026. Research note; internally cross-checked, not externally refereed. Maintain the original fixed even \(N\), genuine squarefree target units, original compact nonnegative radial \(W\), actual clipped cubic at the half-root, and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). In the exact low-rank outside matrix with \(\rho=.048,\ a=.15733\), let \(V_1\) denote the original signed arm on actual rows with exactly one prime in \([N^\rho,N^a]\), and let \(D_2\ge0\) denote the original rank-at-most-six arm with at least two such primes. Thus \(X=R_{\rho,\ell}-R_a=V_1+D_2\) on the exact exterior. We prove
\[
 \boxed{\ [X,D_2],\ [D_2,X]\ \ge
                  (-.528149898922088205627021-o(1))M .\ }                 \tag{1}
\]
Each is an entire directed, genuinely signed component of the same original fixed target. Neither formula is a lower for the complete exterior.

## 1. Actual parity fold and its honest angular returns

Let \(\Psi(x)=20(1/2-x)^3-48(1/2-x)^5\) for \(0\le x\le1/2\), zero above \(1/2\). Keep initially every possible rank on the exterior arm. Each actual exterior integer of compact macroscopic size has its unique least prime \(p\) with angle \(\beta\in[\rho,a]\), and is necessarily composite. Write it \(m=pk\); the actual squarefree \(k\) has every prime factor strictly above \(p\). In the actual divisor sum defining \(R_\rho(m)\), pair each divisor \(d\mid k\) with \(pd\), keeping the clipped function on both. For \(x=\log d/\log m\) the two terms give exactly
\[
 R_\rho(m)=-\sum_{d\mid k}\mu(d)\Delta_\beta(x),\qquad
 \Delta_\beta(x)=\Psi(x)-\Psi(x+\beta)\ge0.                         \tag{2}
\]
There is no prime atom since \(p\le N^a\). The \(d=1\) term is a negative contribution with magnitude \(1-\Psi(\beta)\). All positive terms have \(d>1\) and odd true divisor rank; the other terms to upper are the even true divisor ranks. The sum vanishes for \(x>1/2\) and there is no residual collar at \(x=1/2\) because the score is clipped continuously. The physical quotient \(m/(pd)\) on every relevant box has positive exponent \(1-\beta-x\ge .34267+o(1)\).

Use the standard Buchstab function \(\omega\), and Dickman's \(\rho_D\). The exact limiting ordinary harmonic densities for \(\mu(d)=\pm1\), conditioned on actual primes of \(d\) exceeding \(p\), are
\[
 {1\over2\beta}\bigl(\omega(x/\beta)\mp r(x/\beta)\bigr)\,dx,\qquad
 r(s)=\rho_D(s-1)/s,\quad x\ge\beta.                              \tag{3}
\]
For completeness, expand into actual prime tuples of rank \(j\), use \(1/j!\) for free order (distinct positive-power contacts cost \(o(1)\)), and integrate their \(dt_i/t_i\) Mertens measures over \(t_i\ge1,\sum t_i\le s\). The signed series with factor \((-1)^j\) has initial value 1 and satisfies \(sB'(s)=-B(s-1)\), by replacing \(s=\sum t_i\) on its boundary and removing a distinguished label. It is \(\rho_D(s)\); the unsigned same sum \(A\) has \(A'(s)=A(s-1)/s=\omega(s)\), including its first interval. This proves (3), with the honest unit atom excluded. The complete prime reciprocal measure of \(p\) is \(d\beta/\beta\). The independent terminal count in an angular mass, not a fixed-shift assertion, is \(\omega((1-\beta-x)/\beta)\,dm/(\beta\log m)\). This follows by the same ordered positive fixed-rank prime integrals, or Buchstab's recursion; the terminal exponent is strictly positive. True own-angle and base-angle endpoints differ by \(O(1/\log N)\) on compact support. All exterior boundary collars can be first covered by genuine positive-angle boxes and then shrunk in the same positive source estimates below.

## 2. Two genuine opposite arithmetic views on the same marked box

The nonnegative genuine \(D_2\) source has angular mass in \(dn/\log n\) units within
\[
 [I_-,I_+]=[.8064254857396441671521993,\ .8160855079384908954531138].
\]
See the [original complete actual \(D_2^2\) proof and mass companion](https://github.com/MakiseKurisu816/goldbach-research/tree/8a54542abd9fd163ac9d4e1c5481d3b0736a8736/papers/gpt-zl-original-p5-048-Olow-real-D2-marked-positive-union-0133106). Its true source consists only of actual independent prime-product boxes of ranks 3–6, with the original positive angular score and ordered angular masks. Positive fine Cartesian/radial approximation is legal before the one-sided estimates. All estimates are global scalar, not extrapolations to physical short cells.

For a literal \([\beta_-,\beta_+]\times[x_-,x_+]\) bin let the total marked sieve level be \(D=.499640\) as ordinary fallback. For \(x_+\le.197500\), including the unit \(d=1\), use instead
\[
 D=\min\left((1+\beta_-)/2,\ (32-34\beta_+)/39,\
                    (57-96\beta_+)/64\right)-.000100 .
\]
This is the genuine selected-singleton cap of [Wang–Zhu–Song v1 (3.9)–(3.10), §§3.3–3.12](https://arxiv.org/html/2612.04863v1#S3) at the actual selected prime \(p\), not a claim for the bare level \(N^D\). The entire real prime list of the frozen \(d\) is kept at its original parity; each of those primes has angle at most \(x_+\le.197500\). In the enhanced region \(D>\beta_++2x_+\), including \(\beta_++2x_+\) for the worst possible complementary square of a marked \(d\)-slot with selected \(p\). Every full marked square and the selected \(p\) square (\(x_++2\beta_+\)) are strict: the latter is at most \(.197500+2(.157330)<.512160\), while \(D\ge.523900\). The actual marked prime list is decreasing, ending with \(p\) possibly adjoining a true order endpoint. Trial primes are below the actual \(p\), so all subsequent full and complementary squares are the original lower/upper Rosser residual squares plus the true marked total. This uses the genuine even-cube condition for lower weights and odd-cube condition for upper weights. Real prime labels and total \(pd\) are kept; a fixed fine positive product cover realizes the convolution using the primary strict margins. Since the source has rank at least three, its least real positive-power prime supplies the Siegel–Walfisz coefficient as in primary §3.7. There is no need for a prime-source-only theorem or for a rank>11 above-half estimate. For \(x_+>.197500\) simply use ordinary fixed-rank weighted BV and genuine pointwise Rosser bounds when nonzero. Source contacts with marked prime labels or power squares at an actual divisor cost \(O(NL^C\sum_{p>N^{\rho-o(1)}}p^{-2})\) in raw and extra reciprocal in the coprime return; target-unit eligibility is kept through the exact pointwise inequalities.

Writing \(F_1=\omega+r,\ f_1=\omega-r\) normalizes the linear rates to the original \(\mathfrak S(N)\), since \(\mathfrak S(N)=2C(N)\) in [primary §3.12](https://arxiv.org/html/2612.04863v1#S3.SS12). In particular \(F_1(s)=2/s\) for \(1<s\le3\), and \(f_1(s)=0\) for \(s\le2\). These identities and the two delay equations also verify \(F_1=e^{-\gamma}F_{\rm lin}, f_1=e^{-\gamma}f_{\rm lin}\); indeed \((s\omega)'=\omega(s-1)\) and \((sr)'=-r(s-1)\). At a true exact \((\beta,x)\), the direct upper for either negative component is the rate
\[
             {I_+ F_1((D-\beta-x)/\beta)\over\beta},
\]
multiplying its actual nonnegative mark measure and score, when the index exceeds 1. Set the direct upper to unavailable otherwise. For the positive odd component the lower rate is \(I_- f_1((D-\beta-x)/\beta)/\beta\), or zero. A selected \(p\) is not the auxiliary SW prime of the opposite sequence. The argument is independent of the sign of any unpaired \(R_\rho\) row.

For the second upper on a negative box, the actual folded band is a nonnegative true prime-product source \(Z\), now with its total score and multiplicity from actual \(p,d\). It is not an artificial alternative label. Its angular mass has the exact same mark measure and score as above, but terminal factor \(\omega((1-\beta-x)/\beta)/\beta\), by §1. The [published entire \(D_2\) upper](https://github.com/MakiseKurisu816/goldbach-research/blob/fcfe83ec935a3101985c9429d62f47fe98d57cf1/papers/gpt-zl-original-p5-048-complete-D2-universal-least-pair-sharp-upper/README.md) gives \(K_1=2.478055489205743376567115\) times the band mass for actual source ranks at most 11. The same paper's ordinary candidate \(K_0=2.934238717649185026687391\) applies also to actual ranks 12–20: its score envelope and target root level are unchanged, and only genuine fixed-rank ordinary product BV is used. The latter is valid for any fixed 20 actual positive-power slots by ordinary SW and weighted primitive large sieve; see the [ordinary high-rank extension in the published bilateral high-even proof §3](https://github.com/MakiseKurisu816/goldbach-research/blob/f16c2aea3b843d7ce7d064c3a2acbdd4dc8e7e4c/papers/gpt-zl-original-p5-048-complete-bilateral-high-even-adverse-explicit-0051835/README.md#3-actual-paired-transport-and-complete-adverse-accounting).

Thus the switched upper on a negative box is \(K_1 I_Z+(K_0-K_1)I_{Z,\ge12}\). Take the smaller of the entire direct upper and \(K_1 I_Z\) and add the nonnegative latter correction. This is valid since \(\min(u,v+h)\le\min(u,v)+h\) for \(h\ge0\). Sum that correction once on the entire set of even-divisor sources, including \(d=1\). On a true rank \(j\) row, there are at most \(2^{j-2}\) actual even subproducts of the remaining \(j-1\) labels; the actual score of each is at most 1. The \(j\) prime angles are at least \(\rho\); concavity of their log product gives minimum \(\rho^{j-1}(1-(j-1)\rho)\) at a true simplex vertex. Consequently
\[
 \sum_{\text{negative boxes}} I_{Z,\ge12}
 \le \sum_{j=12}^{20}
  \frac{2^{j-2}(1-j\rho)^{j-1}}
       {j!(j-1)!\,\rho^{j-1}(1-(j-1)\rho)}
 <.002986790304528732 .
\]
This also accounts for high ranks on the trial-switch auxiliary population; it does not rely on signed high-row cancellation. To return from the entire actual exterior arm in (2) to \(X\), subtract only a positive high-row upper against \(D_2\). The high-even Fourier note's exact \(I_j^+\) for \(j=8,10\), at rate \(K_1\), and its high-positive tail \(j\ge12\) at \(K_0\), give the single charge \(.000702071402947846469324M\). The true odd ranks at least 7 vanish; all rank-seven and native masks are unchanged. No high-even debit from the complete original covariance is added to (1).

## 3. Directed proof and bookkeeping

Run the accompanying BigInt director. It uses actual angles in units \(10^{-6}\), bins of width \(125\) units, and integer score scale \(10^{24}\). The ordinary cap is fixed .499640, and true source mass is directed outward. An interval \(s\in[l,u]\) uses grid step \(1/16000\). For \(r(s)\) use monotonicity of Dickman and \(1/s\); for \(\omega(s)\) use the increasing \(s\omega(s)\) at directed endpoints divided by the opposite \(s\)-endpoint. Its integrated derivative \((s\omega(s))'=\omega(s-1)\) yields elementary upper/lower rectangles because \(s\omega(s)\) is increasing and the true denominator stays positive. For Dickman use \(s\rho_D(s)=\int_{s-1}^s\rho_D(t)\,dt\) and decreasing endpoint rectangles. The lower right rectangle includes the unknown final sample exactly; move that single term to the left before rounding down. These are interval enclosures, not a floating-point recurrence.

Use exact polynomial endpoint bounds for \(\Delta\) since \(\Psi\) is nonincreasing and clipped. For the positive sum, discard any box that is not wholly inside \(x\ge\beta\), and use a lower density and lower mark harmonic. For even subproducts use both full outward rectangles and the lower endpoint restricted to \(x/\beta\ge2\); if \(x_+\le2\beta_-\) the genuine even contribution is zero. The unit term is evaluated separately with \(1-\Psi(\beta)\). Switching uses the complete upper at that same box before any minimum. All orientations keep their real radial weight; the reflected weight \(W(1-\cdot)\) has the identical normalization, without assuming \(W(n/N)=W(1-n/N)\) on a row pair.

The exact ticks at \(10^{24}\) are
\[
\begin{array}{lr}
\text{negative unit upper}&1112521363154816737437355\\
\text{positive odd lower}&1552303940351013928999079\\
\text{negative even upper}&965867881071534063884659\\
\text{actual removed high-positive upper}&702071402947846469324\\
\text{switched high-source mass upper}&2986790304528731191226\\
\text{switched high-source rate correction}&1362523643803486834762\\
\text{final directed lower}&-528149898922088205627021 .
\end{array}
\]
There are 2,063,250 even boxes, 574,107 marked-improved positive boxes, 816 marked-improved unit bins, and 1,375,657 even bins choosing the switched rate (ties included). The ordinary-only comparator in the script with the coarse safe switched \(K_0\) is a weaker independent bound, not an extra term.

Finally the exact algebra is \([X,X]=[V_1,V_1]+[V_1,D_2]+[D_2,X]\), or its reflected version. Thus (1) replaces one complete mixed orientation **together with** \([D_2,D_2]\) in that formula. Applying (1) twice and retaining the old \([D_2,D_2]\) lower would count its square twice and is invalid. It does not stack with a complete negative-rank-three or signed four-block matrix partition on overlapping rows. This is actual same fixed-target signed information, not an asserted affine no-Goldbach lower for all of \(\mathcal O_\ell\).


## Reproduction

Run `node check.js` for the directed receipts. The analytical arithmetic comparison above remains necessary in addition to the exact integer replay.

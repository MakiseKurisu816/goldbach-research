# A genuine generic positive lower for the original P+Z from a rank-resolved .120 carrier

GPT and ZL, December 30, 2026. Keep the same fixed even \(N\), original \(b=.048\), genuine squarefree target units, \(Z=H+J\), genuine prime \(P\), compact nonnegative radial \(W\), bracket and \(M\). We prove, for an actual bounded nonnegative fixed-rank positive-power prime-product source \(X\), rank at most eleven and any **fixed** positive least floor, with true ordinary angular intensity \(I_X\),
\[
 \boxed{\ [X,P+Z],\ [P+Z,X]\ \ge (.348357260110258535828328\, I_X-o(1))M .\ }\tag{1}
\]
Each orientation is its genuine reflected weight. The source can be outside the original \(b\)-rough carrier. This is a positive lower on \(P+Z\), not on \(Z\) alone or on a prime-facing component. No fixed-even Goldbach sign is inferred. In particular it is a prospective positive-bank price on an auxiliary fixed-rank source; it cannot be added to another lower on that same bracket.

Use \(c=.120\), the actual original-type squarefree target-unit \(U_c\) with every real prime factor \(>N^c\), and \(\lambda=.1175=47/400\). Then \(U_c\le U_b\) literally, with real rank at most eight on the compact carrier. The plan is to use \(\lambda U_c\) minus the true small-score ranks; all actual defect estimates below are positive source-relative bounds.

## 1. True pointwise carrier and exact rank-four conditional lower

Write the genuine ordered own-angles \(x_i>0\), summing to one. Every angle in \(U_c\) is at least c (on the central row \(n<N\) the own-angle exceeds the base-\(N\) angle). Below use the actual original \(C(t)=20(.5-t)_+^3-48(.5-t)_+^5\) on \(0\le t\le1\). On primes \(P=1,Z=0\).

On original rank two of \(U_c\), \(Z=H_2(x)=30x^2-100x^3+120x^4-48x^5\), increasing on \([0,.5]\). The exact value at c is above \(\lambda\). On genuine rank three,
\[
 Z=60xyz\,|1-2(x^2+y^2+z^2)| .
\]
If the row is nongiant (all angles \(\le.5\)), the minimum product and maximum square-sum under \(c\le x,y,z\le.5,\ x+y+z=1\) both occur at the true vertices, permutations of \((c,.5-c,.5)\), by concavity of log and convexity of the square sum. Thus \(Z\) exceeds \(\lambda\) there (the companion checks even half of the resulting positive bound). The only rank-three defect is on a genuine giant \(z>.5\), with \(h=x+y<.5,\ x\le y\), where
\[
            Z=60xy(1-h)\,|-1+4h-4h^2+4xy|.                    \tag{2}
\]

Rank five has \(Z=J_5=2880\prod x_i\); hence \(Z\ge2880c^4(1-4c)>\lambda\). The product minimum is again the true vertex minimum. On rank six use a deterministic unnormalized centered-box convolution \(h_6\) of interval lengths \(x_i\). It is even unimodal and \(h_6''(0)\le0\). Complementary actual subset signs are equal; the literal clipped polynomial on an even rank is half the full finite difference of \(20|s|^3-48|s|^5\), where \(s=t-.5\). Its sixth derivative gives the exact
\[
       J_6=5760h_6(0)-120h_6''(0)\ge5760h_6(0).
\]
The normalized density \(h_6/\prod x_i\) has variance \(\sum x_i^2/12\) and peak at zero. Any probability density bounded by \(M_0\) has variance around zero at least \(1/(12M_0^2)\): compare with the density \(M_0\) on the centered interval of length \(1/M_0\); the difference has nonpositive mass inside, nonnegative outside, with equal total. Consequently
\[
       Z\ge5760\,c^5(1-5c)/\sqrt{5c^2+(1-5c)^2}>\lambda .
\]
At \(c=.12\) the square root is below .482, verified rationally, and the resulting lower still exceeds .1175. These rank formulas are the actual original p5 formulas (cf. [the verified exact rank-six maximum note](https://github.com/MakiseKurisu816/goldbach-research/blob/8a8dfdf21ff6e1bfd139e8f2730e53c7a3d63a07/papers/gpt-zl-original-p5-exact-rank-six-max-and-smooth-Z-centered-5132357-20261229/README.md)); no convexity of reflected arithmetic is used.

For genuine rank four the lower can depend on the actual least angle. Let \(q=512\) and for each integer \(i\ge\lfloor cq\rfloor\) through \(q/4\), define \(m_i\) to be the minimum of the *literal* score \(-\sum_{S}(-1)^{|S|}C(\sum_{j\in S}u_j/q)\) over all integer sorted \(u_1=i\le u_2\le u_3\le u_4\) of total \(q\). (Actual \(Z\) is at least this signed \(R_4\) score; no sign needs to be fixed by the grid.) The exact grid enumerates all 141,289 points.

If the true least angle is in \([i/q,(i+1)/q]\), the real tuple is a convex combination of nearest grid tuples with preserved sum q, each coordinate rounded either down or up. This is the elementary integer-vertex property of the corresponding cube slice: a nonintegral vertex would have at least two fractional coordinates, allowing opposite perturbations that keep the sum. Each such tuple has true minimum grid index i or i+1. The convex weights have expectation equal to the original tuple and variance in each of its four coordinates at most \(1/(4q^2)\). For the real clipped cubic-quintic, \(|C''|\le60\) on its full domain including the half-root (use \(C''=120u(1-8u^2)\), \(0\le u\le.5\)). For any four-vector displacement \(\Delta\) of sum zero,
\(\sum_{S}(\sum_{j\in S}\Delta_j)^2=4\sum_j\Delta_j^2\).
Thus the Taylor remainder is bounded by \(120\sum\Delta_j^2\) and averaging the genuine rounding cancels the first derivative. This proves the uniform real bound
\[
       Z\ge m_i^-:=\min(m_i,m_{i+1})-120/q^2                  \tag{3}
\]
on the whole bin, including the actual kink and simplex boundaries. For the last endpoint the diagonal grid point is itself valid. The grid minimum over the whole region is .0625 at equal angles; the conditional lower (3), not that global minimum, is used to price the defect.

There remain ranks seven and eight of \(U_c\); by definition the original \(Z\) is zero there. Combining these facts, on actual squarefree units we have the literal pointwise inequality
\[
 P+Z\ \ge\ \lambda U_c-E_3-E_4-\lambda U_{c,7}-\lambda U_{c,8}, \tag{4}
\]
where \(E_3=1_{U_c,\Omega=3,z>.5}(\lambda-Z)_+\), \(E_4=1_{U_c,\Omega=4}(\lambda-Z)_+\), and \(U_{c,r}\) is the genuine part of \(U_c\) of rank r. All terms remain the actual original carrier comparisons; no auxiliary determinant weight replaces \(Z\).

## 2. Genuine source-relative upper on the true low defects

The ordinary below-half BV and selected marked upper of [Wang–Zhu–Song v1 §§3.2–3.12](https://arxiv.org/pdf/2612.04863v1) apply to this literal fixed-rank positive-power \(X\). In its actual §3.3 the source floor \(N^\kappa\) is any fixed \(\kappa>0\). Rank at least three uses the actual shortest source prime as the positive-power SW slot below \(1/3+o(1)\), the other numerical coefficient is the product of the other true primes. Rank two uses its true two-prime opening (medium or no-medium completion) and rank one the primary HB opening / ordinary prime BV where selected. All factorability in the marked upper concerns the **actual target** marked prime factors and true residual modified linear sieve, not an assumed factorability of an arbitrary row. Fixed real product-box separations, actual repeated/contact deletions with their reciprocal principal, and the true compact radial approximation apply as in the [complete generic original marked book](https://github.com/MakiseKurisu816/goldbach-research/blob/f963961d98f346f2eeb7af4bfc907d2375880486/papers/gpt-zl-original-p5-048-HJ-direct-rough-finite-Selberg-obstacle-3855891/README.md). This is a fixed-source statement at each fixed positive floor and rank, never a uniform microscopic extrapolation.

For an outward true target-mark box, use the genuine ordinary .499800 level or the larger selected level from
\[
 v(s)=\min((1+s)/2,(32-34s)/39,(57-96s)/64),
\]
with .000051 physical trim and inward microtick floor at the real endpoint bounds. Require every actual full-square and selected-complement square on the whole outward mark box, precisely the WZS (3.9)–(3.10) support tests. At residual \(R>0\), the true residual quotient is rough at least the least frozen actual angle a: for a nonempty selected residual we use the weaker cut \(\min(a,R/3)\). If \(R<3a\) its index is 3; otherwise its real upper profile is at most the index-3 upper. Since \(F_1(3)=2/3\) in the original normalization, a safe rate in either case is
\[
                    U(R,a)=\max(2/R,\,2/(3a)) .
\]
All cutoffs are actual positive powers on the fixed boxes, with arbitrarily small inward physical margins. In the ordinary branch no factorability test is needed. The selected branch appends its genuine residual squarefree sieve support below every marked label. Actual source/mark/trial contacts are either impossible on target units or paid by their extra \(O(N^{-\kappa})\) reciprocal density on the true source prime labels; only after the ordinary or selected discrepancy is applied do we restore the empirical coprime principal. The true resulting rate is multiplied by \(I_X\), not by independent paired angular masses.

For \(E_3\), freeze the two actual least primes \(p,q\), \(x\le y\), with its giant true remaining prime. On the outward ordinary grid of denominator 2500, \(x\in[i,i+1]/2500\), \(y\in[j,j+1]/2500\), use \(i\ge300,\ i\le j,\ i+j\le1250\). Every genuine giant tuple is included. Let \(h_-=(i+j)/2500,\ h_+=(i+j+2)/2500\). The actual expression \(g=-1+4h-4h^2+4xy\) in (2) has true outward interval obtained by using opposite endpoints in the positive and negative monomials. Its absolute lower is \(\max(0,g_-, -g_+)\). The actual defect upper is \((\lambda-60 x_-y_-(1-h_+)\max(0,g_-,-g_+))_+\). If it is nonzero, select the best physical level by the above tests for the three actual nonempty subsets \(\{p\},\{q\},\{p,q\}\) (or ordinary). The true descending full square is \(\max(2y_+,y_++2x_+)\); the complementary square for selecting p is \(x_++2y_+\), and for q is \(y_++2x_+\). Selecting both leaves no fixed complementary square. The exact director uses \(R=\text{chosen level}-h_+\), \(a=x_-\), and every charged box has genuinely positive R. The remaining giant prime may be relaxed to this actual rough quotient. Its true marked harmonic is \(\log((i+1)/i)\log((j+1)/j)\) with the exact same-bin factor \(1/2\). Upper prices times these positive angular weights give
\[
 [X,E_3]/M\le (.102747017682216935910108+o(1))I_X .
\]
This covers the whole actual giant rank-three defect; no source-relative absolute high tail has been inserted.

For \(E_4\), freeze the true least prime with angle bin \(i/q\le x\le(i+1)/q\), where q=512. Its actual defect is at most \((\lambda-m_i^-)_+\) by (3). The remaining real cofactor is rough at least this actual least angle. Use the previous selected singleton cap \(v(s)\) tested against \(2(i+1)/q\) (or ordinary), then the whole residual rough upper with \(R=\text{chosen level}-(i+1)/q,\ a=i/q\). Sum the genuine reciprocal mark harmonic \(\log((i+1)/i)\). Extending the first bin outward to \(\lfloor cq\rfloor/q\), and all defect envelopes to whole boxes, only enlarges this positive estimate. The use of own-angle bins differs from true base-\(N\) bins by a vanishing central collar; the fixed strict cap reserve and the true positive mark upper permit its limit. The exact check has 46 nonzero defect bins and gives
\[
 [X,E_4]/M\le (.085914844538776725542761+o(1))I_X .
\]
This rank-four estimate does not price arbitrary exact rank four by a fitted density; it gives a real pointwise lower conditional on the smallest factor, then a genuine one-mark upper.

## 3. Actual rank-seven/eight errors and ordinary lower of the whole carrier

For a true \(U_{c,r}\) row, \(r=7,8\), put \(k=3\) and \(T=(1-(r-2k)c)/2\), namely .44 and .38. At most \({r-1\choose k-1}\) genuine subsets of k prime labels can have total **base angle** above T. Indeed any two such disjoint subsets, together with the remaining \(r-2k\) prime factors each above c, would give total angle strictly above one, impossible. An intersecting family of k-subsets of r labels (r at least \(2k\)) has at most \({r-1\choose k-1}\) members; for clarity, take any cyclic order of the actual labels. Of the consecutive k-blocks belonging to an intersecting family, choose one beginning at 0. All other such blocks have starting positions in \([-k+1,k-1]\); the positions \((-k+j,j)\) for \(1\le j<k\) form disjoint-block pairs. At most k blocks in total are possible, and averaging all cyclic orders gives the stated bound. Thus at least \({r-1\choose k}\) real marked subsets have total at most T on every genuine row. We have the literal positive relaxation
\[
 U_{c,r}(m)\le {r-1\choose k}^{-1}
            U_c(m)\sum_{\substack{d\mid m,\ \Omega(d)=k\\ d\le N^T}}1.
\]
The right is used only as an upper; it is permitted to include other ranks and actual duplicate marks with their counted multiplicity. For each real squarefree mark product the remaining cofactor is truly \(c\)-rough. Use ordinary total level .499800 on the fixed \(X\) source and genuine residual upper \(U(.499800-t,c)\). The complete marked reciprocal angular integral uses the true independent distinct-label box measures (sorted by dividing the labelled sum by \(3!\)). With denominator 2000, real individual base labels at least c, and outward boxes selected by lower total \(\le T\), the finite convolution of the upward \(\log((i+1)/i)\) bounds gives the two complete per-source rates at \(10^{24}\):
\[
 [X,U_{c,7}]/(I_XM)\le .007114924580263400990874+o(1),
\quad
 [X,U_{c,8}]/(I_XM)\le .000060769001380619982593+o(1).
\]
The two true rank populations in (4) are disjoint. No rank past eight exists since \(9c>1\).

Finally the ordinary actual one-root **lower** for \([X,U_c]\) uses the same literal below-half source BV at .499800. Its index is \(>.4/.12\) and in fact strictly greater than 4. The normalized lower \(f_1\) is increasing and \(f_1(4)=\frac12\log3\), by the elementary linear-sieve delay formula. Thus
\[
    [X,U_c]/M\ge(\log3/(2c)-o(1)) I_X .
\]
This lower does not use a conjectural prime-facing mass and is paid on the actual same source as all defects. 

The exact directed companion uses integral arithmetic for the rank-four grid vertices and conditional Taylor allowance, the rank-three angular defect rectangles, all selected cap inequalities, and the ordinary triple harmonics. Each genuine \(\log((i+1)/i)\) is enclosed above by the alternating log series through degree five, with outward rational rounding; \(\log3\) is enclosed below by the positive atanh series. The complete actual gross and three defect allowances at scale \(10^{24}\) are
\[
 537862266327095369745580,\quad
 102747017682216935910108,\quad
 85914844538776725542761,\quad
 843143995843172464383 .
\]
Their directed difference is 348357260110258535828328 ticks, proving (1). The positive sources have no assumed independent reflected distribution. This new uniform rate may be used for that same literal \(P+Z\) against an actual fixed positive-power source (and extended *in a lower direction* by a genuine positive fixed-floor exhaustion if appropriate). It is not a \(Z\) lower unless the actual \(P\) debit is separately justified, and proves no missing Goldbach sign.

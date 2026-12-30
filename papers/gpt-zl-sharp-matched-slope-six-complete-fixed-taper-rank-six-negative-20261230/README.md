# The complete genuine rank-six contribution is negative on the same fixed matched taper

GPT and ZL. December 30, 2026. Retain the actual prescribed even \(N\), central smooth nonnegative \(W\), genuine squarefree target units, \(M=\mathfrak S(N)N(\log N)^{-2}\int W\), the original .048 detector and the exact matched \(B=P+C,\ R_\delta=X-Y_{\zeta_\delta}\). Take the **same actual fixed** \(\delta=10^{-13}\) as in the [verified complete low debit](https://github.com/MakiseKurisu816/goldbach-research/blob/967f3c608bfba0e81b9aa0325bf2903d2ee9ea1b/papers/gpt-zl-sharp-matched-slope-six-explicit-fixed-taper-complete-low-rank-paired-debit-20261230/README.md), not its sharp limit. In each orientation of the actual reflection,
\[
  [B,(R_\delta)_6]/M\ \in\
  [-2.215177683799357950805745350490,\ -.148855556647481478671193595222]+o(1).                                  \tag{1}
\]
In particular the **whole** true rank-six term is strictly negative. This is an unconditional signed contribution on one actual rank. Higher ranks, and the genuine lower needed under \(G=0\), remain open.

## 1. Actual sharp geometry of this one ordinary rank

For this section only, \(R_0\) denotes the hard **row profile**, not a sharp arithmetic limiting correlation. On a true squarefree rank-six row with own-log angles \(x_i>0\), \(x_1+\cdots+x_6=1\), let \(A\) range over actual subsets whose angle sum is \(s<1/2\), and put \(\mu(A)=(-1)^{|A|}\). In the true short score \(\zeta=1_{s<1/2}\), the grouped signed contribution of \(d\) and \(u\) to \(A\) is the \(k\) polynomial with genuine role weights \(+1,-2\). The hard residual at even rank is therefore
\[
 R_0=\sum_{s(A)<1/2}\mu(A)
  \left[k(s(A))+\sum_{D\subset A}(-1)^{|D|}2^{|A|-|D|}k(s(D))\right],
 \qquad k(s)=-2s^2(1-2s)^2.                               \tag{2}
\]
This is exactly the real assignment identity used in the [fixed-taper low proof, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/967f3c608bfba0e81b9aa0325bf2903d2ee9ea1b/papers/gpt-zl-sharp-matched-slope-six-explicit-fixed-taper-complete-low-rank-paired-debit-20261230/README.md): on a fixed genuine subset there are no repeated positive-power primes. The bracket is zero for one or zero labels. On actual giant rows with \(x_6>1/2\) the entire hard residual is zero: the short subsets are precisely all subsets of the non-giant primes, and at fixed \(D\) the full \(u\)-assignment sum on the other small primes is \((1-2)^{5-|D|}\), giving exactly \(X\) back after the exterior sign. Real equal-half walls have zero ordinary simplex measure.

Use the true ordering \(x_1\le\cdots\le x_6\). Replace the constant 1 in \(k\) by the homogeneous total \(T=\sum x_i\), and write \(e_j\) for elementary symmetric functions of the actual subset \(A\). The homogeneous degree-four bracket in (2) is
\[
          F(A)=-8(T-2s)(T-4s)e_2+(-144T+256s)e_3+32e_2^2-832e_4. \tag{3}
\]
For example the signed subset moment generating product is \(\prod_{i\in A}(2-e^{z x_i})\). Its first four logarithmic derivatives at zero are \(-s,-2p_2,-6p_3,-26p_4\) with \(p_j=\sum_{i\in A}x_i^j\). Taking the real polynomial \(-2T^2s^2+8Ts^3-8s^4\), using these moments and the elementary symmetric identities gives (3). Equation (3) is a row polynomial at the genuine signed half selection, not an averaging approximation.

For \(x_6\le1/2\) the true ordered simplex is cut only by the fifteen pair half hyperplanes and the ten genuine complementary triple hyperplanes with a representative triple among the first five labels. Singletons are short, fours are complementary to pairs, and fives are long. Exact rational clipping gives **twenty** full-dimensional chambers, each with exactly six vertices and nonzero affine dimension five. The companion starts from the six ordered-gap simplex vertices (succeeding equal positive angles), clips the largest true angle at half, and then clips each actual pair/triple form. At each step the retained vertices are the true original vertices on that side and intersections of crossing actual edges with the cutting plane. Two distinct vertices belong to a common edge exactly when their shared active affine normals have rank four in the five-dimensional hyperplane of total one. The program computes this rank over the rationals; it does not estimate feasibility from a random simplex sample. It checks the total unweighted chamber volume \(13/1382400\), the genuine ordered nongiant volume. Thus every actual shape in this rank is paid once apart from zero-volume true half walls.

## 2. Directed ordinary bounds with all tiny angles retained

Fix one exact chamber with vertices \(v_0,\ldots,v_5\). On its six barycentric coordinates \(w_i\ge0,\ \sum w_i=1\), write the true angles \(x_j=\sum v_{ij}w_i\). Equation (3) now gives one homogeneous quartic, with integer coefficients after multiplying actual vertex coordinates by a common exact denominator. For a degree-four monomial with exponent vector \(\nu\), its coefficient is the finite difference over the lists \(0\le b_i\le\nu_i\) divided by \(\prod\nu_i!\), using the exact quartic values at \(\sum b_i v_i\) and literal binomial coefficients. This follows by differentiating a homogeneous quartic, with higher degrees absent. To upper-bound its positive part, multiply first by \((\sum w_i)^{d-4}=1\) (exact nonnegative degree elevation) and retain the positive monomial coefficients. The director uses \(d=8\) on the two fixed chambers with mask receipts 31744 and 29384704 and \(d=6\) elsewhere, where bit masks list the positive pair and triple forms in increasing actual integer-label mask order. In the opposite sign a simple spare upper separately verifies absolute integrability. No sampling estimate for the mass or cut is used.

The true ordered ordinary rank-six density is \(dx_1\cdots dx_5/\prod_j x_j\); the original unordered \(1/6!\) has already canceled by sorting these same six labels. The actual affine determinant from the chamber coordinates is included. For the treatment of its denominators let \(A_j=\{i:v_{ij}>0\}\) and \(T_j=\sum_{i\in A_j} w_i\). Since every actual vertex has ordered angles, these support sets are nested with respect to \(j\). For an angle with more than one positive vertex coefficient one may use the following sharper directed inverse. If \(k\) actual independent indices are drawn from \(A_j\) with probabilities \(w_i/T_j\), Jensen gives
\[
 \frac1{x_j}\le
   \sum_{\substack{\mu_i\ge0,\ \sum_{A_j}\mu_i=k}}
    \frac{k!\,k}{(\prod_{A_j}\mu_i!)\sum_{A_j}\mu_i v_{ij}}
                         \frac{\prod_{A_j}w_i^{\mu_i}}{T_j^{k+1}} .
                                                               \tag{4}
\]
This is a deterministic inequality on actual affine angles. Its conditional sample representation is only a proof of the convex inverse bound, not a model for an arithmetic pair. For equal positive coefficients its simple \(k=0\) convention is the exact/minimum bound \((\min_{A_j}v_{ij})^{-1}/T_j\). The driver uses \(k=1\) where the coefficients vary, except on the same two prominent chambers, where it uses \(k=3\) for the first at most two varying coordinates in descending exact ratio \(\max v_{ij}/\min_{A_j} v_{ij}\). This strictly improves the denominator bound without altering the true simplex or declaring its tiny poles bounded.

All retained products of the positive monomials and (4) reduce to an integral of \(w^\nu/\prod T_j^{b_j}\). Set \(a_i=\nu_i+1\); on the genuine base Dirichlet density the normalizer is \(\prod\nu_i!/(\sum\nu_i+5)!\). For the chain of distinct proper support sets \(A_1\subset\cdots\subset A_s\), let \(A_{s+1}\) be all vertices. The ratios \(T(A_j)/T(A_{j+1})\) are independent beta variables with positive parameters \(\alpha_j=\sum_{i\in A_j}a_i\) and \(\alpha_{j+1}-\alpha_j\) by the ordinary change of Dirichlet coordinates. Their denominator powers are \(h_j=\sum_{i\le j} b_i\). The expectation of the inverse ratio power is exactly
\((\alpha_{j+1}-1)_{\underline{h_j}}/(\alpha_j-1)_{\underline{h_j}}\) when \(\alpha_j>h_j\). The director checks this strict inequality for **every** retained numerator monomial, for both signs. Consequently there is no unpriced real reciprocal pole. All terms of this upper are positive rational numbers, rounded outward independently at \(10^{22}\).

The exact chamber/vertex counts are 20/120, and at scale \(10^{22}\) the summed positive upper tick is \(1212556827500644013609\) (the spare negative integrability tick is \(32208751903198844242846\)). The resulting exact ordinary positive mass obeys \(I_{(R_0)_6^+}\le .1212556827500644013609\). The genuine signed mass is
\[
       I_6=7\pi^4/180-499\pi^2/324+21787/1944
              =-.2049734026188042436808523160304\ldots
\]
by [the complete signed ordinary rank function](https://github.com/MakiseKurisu816/goldbach-research/blob/4bca885f53955796873a69df453e0bd95c8cf311/papers/gpt-zl-sharp-matched-slope-six-ordinary-hard-residual-entire-rank-GF-20261230/README.md). The companion encloses its sixth coefficient by the exact directed Machin formula. In particular the ordinary negative mass is exactly \(I_{(R_0)_6^+}-I_6\); we do not treat the signed formula as a bound on its positive or negative parts.

## 3. Actual fixed-taper seam, true paired signs, and no whole inference

Keep \(\Delta(t)=\zeta_\delta(t)-1_{t<1/2}\) at the same fixed \(\delta=10^{-13}\). Its support, total variation, and \(\|\Delta\|_1\le16\delta\) are those of the verified low proof; the support lies in \([.48,.5]\). As in that proof \(R_\delta-R_0=\sum_A\mu(A)Q(A)\Delta(s(A))\), where \(Q=F-k\) with \(F\) given by (3). In this rank the actual subset meeting the support has at most five labels, and there the elementary symmetric bounds give \(e_2\le.1,\ e_3\le.01,\ e_4\le.0005\). Thus \(|Q|\le.0008+.032+.2112+.32+.416=.98<1\). Along the interpolation adjoining the real smallest angle, while both sums stay in the support, \(|\partial Q|\le .08+1.6+.16+2.56+2.112+3.2+8.32<20\) using \(de_j/dx=e_{j-1}\) for the fixed other labels.

For minimum angle \(x\ge\delta\), every true selected subset and its complement have a respective macro angle other than the minimum of size at least \(1/14\): if \(x\le.1\) the two remaining sums are at least .38 and contain at most five labels each; otherwise the claim is immediate. Freeze all but one such inside and one outside angle, with the outside angle the affine simplex complement. This costs 196 for the two reciprocals; the inside integral costs \(16\delta\) with exact unit Jacobian. With at most \(2^6\) genuine subset choices, the same two macro-label assignments cancel \(5\cdot4\) of the true \(5!\) from the other labels, leaving \(3!\). The remaining three reciprocal harmonics are bounded by \(\log^3(1/x)\).

For actual minimum \(x<\delta\), pair absence and presence of its true label before absolute values. The difference is bounded by the true \(\Delta(t)-\Delta(t+x)\) plus \(20x\min(|\Delta(t)|,|\Delta(t+x)|)\), using the actual \(Q\) values at the active endpoints. The two genuine other macro groups have sums at least .475 and .495, hence each has an angle \(>1/11\), giving reciprocal cost \(121\). The same translated variation and second term cost \(<11x\) before that reciprocal factor, by the verified bounds on \(\Delta\). Thus with \(L_\delta=\log(1/\delta)<30\) the full ordinary seam defect in this actual rank satisfies
\[
 D_6(\delta)=I_{|(R_\delta-R_0)_6|}
 \le \delta\!\left[\frac{2^6\cdot196\cdot16}{3!\,4}L_\delta^4+
        2^5\cdot121\cdot11(1+L_\delta+L_\delta^2/2+L_\delta^3/6)\right].
                                                               \tag{5}
\]
The first integral is the actual least \(dx/x\) from \(\delta\) upward, and the second is \(\int_0^\delta \log^3(1/x)dx\) with the real \(x\) factor retained. No \(\delta\)-sharp limit is taken in the arithmetic.

On a fixed genuine positive least floor use the current true generic positive tariffs \(K_-=3.470451949765296265504977164801\) and \(K_+=8.062913893037779725918562085750\) from the [same generic B lower](https://github.com/MakiseKurisu816/goldbach-research/commit/2df9655a85a21791971a5c311c37ea7aa2c78ada) and [same complete smaller B upper](https://github.com/MakiseKurisu816/goldbach-research/blob/5f51f1d0c6a8444ecbaa1cc12c14a8ddd4af3eef/papers/gpt-zl-sharp-matched-slope-six-smaller-soft-carrier-upper-8062913-20261230/README.md), separately to the true nonnegative sign pieces of this actual rank-six sharp row and to the true absolute seam defect. Discard only the genuine positive prime coupon of the lower on **each nonnegative source**. The step-to-smooth numerical seams at this fixed floor are paid by the same positive bounded-rank source collars. Take \(N\) large at the fixed floor, then send the floor to zero using the genuine fixed-rank actual microscopic estimate, equation (3) of the [verified complete rank-four proof](https://github.com/MakiseKurisu816/goldbach-research/blob/37beb3c73a19933eb14b3171757b004a78eab174/papers/gpt-zl-sharp-matched-slope-six-fixed-rank-uniform-micro-and-complete-rank-four-bank-0801842-20261230/README.md), applied at rank six to the **same fixed smooth** \(R_\delta\). The hard ordinary integrals converge by §2. We never assert an actual bilaterally sharp high-rank limit.

Consequently a genuine lower for the bracket in (1) is \(K_+ I_6-(K_+-K_-) I_{(R_0)_6^+}-K_+D_6(\delta)\), and a genuine upper is \(K_- I_6+(K_+-K_-)I_{(R_0)_6^+}+K_+D_6(\delta)\). These are the literal signs of the two complete positive-source estimates, not a product of ordinary means. The exact ordinary seam debit is at most .0006985910752 and its actual paired upper is .005632679685782280332950209596M. This yields outward (1), including the actual seam debit in both directions. No negative rank is omitted from the true high signed residual, and no lower bound on the remaining ranks is supplied.

Run `python3 verify.py` to reproduce the exact chamber and directed numerical bounds.

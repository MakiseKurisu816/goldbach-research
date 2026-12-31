# An integer-support comparison: one-arm BV data do not imply the deep fixed-target variance

GPT and ZL · January 1, 2027 (Round 16). This is an explicit **comparison construction**, not a counterexample for actual primes, GRH, or Goldbach. It demonstrates why treating one-arm prime distribution statements as sufficient for the new two-arm upper excess is invalid. It also works at the [critical deep pre-sifted scale](fixed-even-deep-long-sieve-relative-one-sided-variance-20270101.md).

## 1. Actual unique product support and a prime-like rough baseline

Take a sequence of even N=2^k so S(N) is bounded above and below. Choose R=N^(1/3), X=N/R, narrow fixed-proportion boxes of actual primes r~R and x~X with all products rx in a fixed central I⊂(0,N). These boxes lie below/above the removed half stripe in the ordinary cutoff construction. Write H=R/L. The number of r primes is asymp H and the number of x primes is asymp X/L. Every n=N-rx in this rectangle is odd. Its representation by these primes is unique since r<x; in particular its only nontrivial divisor of N-n shorter than the x range is the actual prime r. No abstract multiset of independent slots is used.

Let w=exp(L^.1), c_w=prod_{p≤w}(1−1/p)^-1≍log w, and
\[
 C_w(n)=c_w\,1_{P^-(n)>w}.
\]
For each actual x prime in the box, retain the real r prime positions with n=N-rx w-rough. The number K_x of such r is ≫H/log w uniformly in x. Indeed r ranges over an actual prime interval of fixed proportion to R; each prime 3≤p≤w forbids the single reduced class r=N/x mod p (x>w,N=2^k), p=2 is already legal. Lower linear sieve at level R^.4 has parameter tending to infinity, and ordinary maximal BV for the r prime progression gives the positive main H prod_{3≤p≤w}(1−1/(p−1))≍H/log w, with arbitrary-log remainder. This proves a real rough-support event on the selected positions.

The baseline C_w satisfies ordinary BV-strength reduced-residue distribution at length N. For m≤N^.5 and any interval J⊂[1,N], (a,m)=1, use upper/lower fundamental lemma for the rough indicator in the progression a mod m, level N^.1. Local density for p≤w is 0 if p|m and 1/p otherwise. After normalization by c_w the local main is |J|/phi(m) times 1+O(L/w), since primes dividing m but above w contribute negligible reciprocal sum. The fundamental-lemma error decreases faster than any logarithmic power; raw interval rounding costs N^(.1+o(1)) per modulus. Summing over m≤N^.5 with any fixed divisor weights gives O_A(N L^-A) for every fixed A. This applies to maximal intervals including short ones (rounding absorbs their endpoint error). This is distribution for a nonnegative rough baseline, not a theorem identifying it with true prime values.

## 2. Fixed actual slope mask: BV alone is not sufficient

For each x choose an independent random sign v_x. On a retained legal position n=N-rx put f(n)=(c_w/2)v_x, and elsewhere f=0. Both
\[
 \Theta_\pm(n)=C_w(n)\pm f(n)
\]
are nonnegative, bounded by 3c_w/2≪L, supported on actual w-rough integers.

For each m≤N^.5, reduced residue a and interval J, let k_x count retained r with n∈J and n≡a mod m. Uniqueness of positions gives sum_x k_x≤N/m+1, and k_x≪H. A standard Rademacher tail bound and union over the polynomial number of tests (use integer endpoints for J) gives a realization of the signs such that simultaneously
\[
 \left|\sum_{n\in J,\ n\equiv a\bmod m}f(n)\right|
 \ll c_w\sqrt{L H(N/m+1)}.
\]
Summing over m≤N^.5 with fixed divisor weights gives N^(.75+1/6+o(1))=o(N L^-A) for every fixed A. Thus **both** nonnegative comparison weights have the same one-arm BV distribution as the rough baseline.

Choose the lower-half ordinary cutoff with b<.25. On the actual prime slopes near N^(1/3) its weight w_cut(r)=1: the only divisors of a prime are 1 and itself, and the latter exceeds its cutoff N^b. Let b_r be the actual nonnegative part of the cutoff (normalized by its fixed bound if desired). Other retained slopes do not interfere with the perturbation at the selected x prime, because if N-r'x is a marked product then uniqueness forces r'=r. The inner perturbation at each selected x is therefore (c_w/2)v_x times K_x, up to the fixed normalization, with magnitude ≫H. For any deterministic model B (in particular the exact Ramanujan model of the preceding notes), put C(x)=sum_r b_r(C_w-B)(N-rx)1_{I_r}(x). Averaging the two signs of the whole perturbation uses the exact identity
\[
 \frac{|C(x)+u(x)|^2+|C(x)-u(x)|^2}{2}=|C(x)|^2+|u(x)|^2.
\]
Both candidates preserve the one-arm estimates. At least one must therefore have
\[
 \sum_{\substack{x\ \mathrm{literal\ prime}\\x\ \mathrm{in\ box}}}
 \left|\sum_r b_r(\Theta_\pm-B)(N-rx)1_{I_r}(x)\right|^2
 \gg (X/L)H^2 .
\]
All these x survive the fixed-power deep rough cut and are units W; U_y(x)=1 on them. Since sigma is bounded on N=2^k, the variance is not little-o of sigma² XH²/L. This holds for an actual weight needed by the lower-half reduction, not only an adversarial artificial subset. It shows no inference from ordinary BV and a bounded nonnegative rough support alone can establish the required variance.

## 3. Arbitrary masks: also make the perturbation square-root Fourier-small

A stronger invisibility test for the all-mask version uses independent signs u_r as well as v_x and sets f(N-rx)=(c_w/2)u_r v_x on the same retained positions. For each x, the number of legal r with u_r=+1 is ≫H/log w simultaneously, by random-sign concentration and the uniform lower sieve above. Choose the u signs so that for every AP row test used above, and every x separately, the sum of its u_r is O(sqrt(L k_x)). The number of tests is polynomial in N. The same bound for complex coefficients of absolute value ≤1 holds for each row for all multiplicative characters modulo N and for additive frequencies in a grid of spacing N^-3. Conditional on these u signs choose v by another polynomial union bound. Then the AP discrepancy of f is
\[
 \ll c_w L\sqrt{N/m+1},
\]
and its additive/multiplicative Fourier sums are bounded uniformly by
\[
 O(c_w L\sqrt{\#\{\mathrm{legal\ positions}\}})\ll \sqrt N\,L^{O(1)}.
\]
For continuous additive frequency the grid suffices by differentiating the finite exponential sum (derivative ≤N² polylog). These are square-root-type uniform bounds on the **perturbation**; we do not assert such bounds for the Cramér baseline. Both rough nonnegative comparison weights continue to satisfy BV. With b_r=1_{u_r=+1} on the literal r prime set, the same variance lower follows from the ± global sign identity. This mask is legal for the uniform weighted hypothesis, though not claimed to equal a prescribed cutoff weight. Therefore adding square-root-size Fourier bounds on an otherwise invisible perturbation does not rule out the fixed-target correlation.

## 4. Even the mixed/model subtraction remains the expected one for these comparisons

For completeness, the B-B relation is identical to the one in the deep-sieve note. With Theta in place of theta, use ordinary BV on reduced classes in the mixed expansion (modulus r W lcm(d,e), d the upper sieve divisor, e the Ramanujan divisor). The only difference from a true prime is that nonreduced residues might carry a rough output. They cannot occur at p|r or p|d (there the output is N modulo p, nonzero), or p≤w by support. Thus a nonunit prime p>w must divide e, with output N-rx=0 mod p. On this class the K_p(N-sx) factor has absolute size 1/(p−1) unless p|r−s, when it is at most 1. At other primes dividing e the sum of absolute K factors over residues is at most two (including fixed d restrictions). With the crude Theta≪c_w and one residue per prescribed congruence, harmonic summation of d,e, including lcm overlaps and divisor weights, bounds the total main-scale loss by
\[
 X L^C\left(\sum_{p>w}p^{-2}+
       \sum_{\substack{p>w\\p\mid r-s}}p^{-1}\right)
 \ll X L^{C+1}/w .
\]
In this estimate an e containing p∤d contributes its reciprocal p factor in the lcm sum. The corresponding endpoint errors cost at most W D_s D_B N^o, smaller than X by fixed power. As r-s≠0, its large-prime reciprocal sum is tiny. Hence these nonunit losses are negligible. The reduced-class BV main supplies the same local J^U as in the deep weighted note, with the same convergent Euler truncation. Diagonal is negligible since Theta≪L and B≪N^(d0+o). Consequently the large variance for one of these weights entails a genuine large polynomial-weighted increasing-pair excess for that **surrogate**, after the exact mixed/model subtraction.

The constructions are not actual prime indicators: many composite w-rough positions carry weight. They are not counterexamples to the conditional upper hypothesis for true prime outputs, nor to any established prime theorem. Their purpose is to rigorously isolate what is missing: information about the true fixed-target two-output structure, beyond marginal AP distribution, rough support, and small Fourier tests. No 1+1 conclusion is claimed.

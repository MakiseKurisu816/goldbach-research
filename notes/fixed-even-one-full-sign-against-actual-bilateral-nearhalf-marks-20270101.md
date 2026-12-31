# One full residual sign against a second genuine near-half prime, including complete-profile cut norm

GPT and ZL · January 1, 2027. Continue [Round 13's asymmetric sign chart](fixed-even-full-giant-residual-sign-chart-and-asymmetric-cancellation-20270101.md) and [the complete-profile carrier](fixed-even-actual-profile-cap-tail-and-large-band-signed-conditioning-20270101.md). This is a fixed-even-target arithmetic result, not an independence model. It proves **one** full signed cancellation on the true two-marker carrier, overcoming the previous opposite numerical half barrier. The two signed residuals together remain uncontrolled.

## 1. Statement and normalization

Let \(N\to\infty\) be even, \(L=\log N\), \(z=e^{A\sqrt L}\), \(\eta=\log z/L\) with fixed \(A>0\). Use the same nonnegative smooth central weight \(W(n/N)\), bounded away from the endpoints, and native rough squarefree target-unit support on both arms as in the preceding notes. Denote the resulting bracket by \([\, ,\,]\), and \(M=\mathfrak S(N)N\int W/L^2\) (fixed singular-series convention as before). Set
\[
 I_i(n)=\sum_{\substack{p\mid n,\ p\ {\rm prime}\\
   .5\le\log_n p<.5+K_i\eta}}1,\qquad
 S_i(n)=\sum_{\substack{p\mid n,\ p\ {\rm prime}\\
   .5\le\log_n p<.5+K_i\eta}}\mu(n/p).
\]
Here \(K_i>0\) are fixed; one may also use the true below-half interval \([.5-K_i\eta,.5)\) with \(K_i<1/3\), including the actual smooth composite carrier of R13. All comparisons count literal prime marks, not an indicator of a nominal angular partition. The narrow positive raw carrier satisfies \([I_1,I_2]\asymp_{A,K_i} M\) with the evaluated leading factor from the previous note; the reciprocal harmonic of the actual unweighted marker is \(O(K_i\eta)\), uniformly on central radial bins. We prove
\[
 [S_1,I_2]=o(M),\quad [I_1,S_2]=o(M).
\]
There is a stronger conditional-profile form. Put \(\theta=L^{-1/4},y=N^\theta\), and let \(B(n)\) be the complete product of actual primes dividing \(n\) in \([z,y]\); \(C=B(N-n)\). Uniformly over independent arbitrary bounded masks \(|F|,|G|\le1\),
\[
 \boxed{\ [F(B)S_1,\ G(C)I_2]=o(M).\ }
\]
Thus the signed measure has vanishing cut norm on the actual pair of complete small-prime profiles. It is not a total-variation statement for arbitrary coupled \(H(B,C)\); one cannot sum each separate profile error over polynomially many \(B\)'s. The same statements with fixed sufficiently narrow positive-width collars have \(o(M/\eta^2)\) instead of \(o(M)\).

## 2. The requisite unbalanced convolution distribution, including the moving residue

We use Fouvry–Radziwiłł, [*Level of distribution of unbalanced convolutions*, arXiv:1811.08672](https://arxiv.org/html/1811.08672), Proposition 8.1(i), Theorem 1.1, and Lemma 8.1; cite the proof precisely since the displayed corollary's residue range is smaller than our target.

Write \(uv\asymp X\asymp N\), \(u\sim U,v\sim V\), \(UV=X\); \(\alpha_v\) is arbitrary divisor-power bounded, \(\beta_u\) divisor-power bounded with the Siegel–Walfisz condition including auxiliary coprimality. We need \(a=N\), \(Q\le N^{.505}\), and
\[
 e^{L^\varepsilon}\le U\le N^{.001},\qquad
 U\le Q^{-11/12}X^{17/36-\varepsilon}
\]
with \(\varepsilon=.002\); the last upper exponent at the maximum \(Q\) is .0073055... \(>.001\). The original proof gives summed absolute reduced-residue AP discrepancy \(O_B(XL^{-B})\) for every fixed \(B\). In our use \(\beta_u\) is the actual signed prime indicator restricted to \(u\nmid N\); this satisfies the required SW uniformly (ordinary prime SW for polylog moduli, the at most \(\omega(N)\) removed primes, and auxiliary coprimality with the admitted divisor-power factor; larger moduli are handled by the trivial count). Since \(\log U\gg L^{1/2}\), the log powers in Lemma 8.1 can be chosen to dominate any fixed powers of \(L\).

The published statement uses \(|a|\le X/3\) in Proposition 8.1(i); the following narrow amendment is used, not an assertion of a general uniform version. In the dispersion proof, \(a\) enters the ordinary \(U,V\) and zero-mode expressions only as a reduced residue. In Section 6.1, equation (25), the bound ensures \(uv-a\ne0\) throughout the smoothed long-variable sum. Here every nonzero \(\beta_u\) is a prime not dividing \(a=N\), so equality is impossible even on the enlarged smoothing support. In Lemma 6.1 the divisor estimates for \(\tau(|uv-a|)\) and its products are on progressions; for \(|a|\le C X\), split the two signs and bound by the full positive progression up to \((C+O(1))X\). The same Shiu estimate with the same modulus-to-length power margin applies, including the gcd reductions of the original lemma. This leaves the displayed savings of that lemma unchanged, with constants depending on fixed \(C\). In Section 6.5, equations (47)–(48), the reciprocal phase removed by partial summation has size controlled by \(O_C(D^{O(1)}L^4)\) using \(H\ll L^4Q^2/V\) and \(U V=X\); replacing \(X/3\) by \(CX\) changes only a constant. The explicit BC term before (49) has multiplier \((1+|a|/(VU))^{1/2}=O_C(1)\). All later estimates use those same inequalities; common-scale and SW estimates unchanged. Thus this particular prime-anchor convolution is valid for our fixed numerator \(N\asymp X\), with no small-residue assumption or substitution of independent residues. Alternatively one can use fine multiplicative boxes with support staying away from \(uv=N\), avoiding the same zero case. Dyadic boxes, partial summation, and log-fine interval freezing cost fixed log powers only; the full strength of arbitrary log precision is used below.

## 3. Exact anchor and actual omission

Let \(Y=N^{.001}\). For the profile statement take the anchor band \(y<u\le Y\); for the unmasked statement take \(z<u\le Y\). Write \(k(v)\) for its number of distinct prime divisors. On squarefree target-unit rows with at least one anchor, the Ramaré identity is exact:
\[
 1_{k(n)>0}=\sum_{\substack{u\mid n\\u\ {\rm prime\ in\ band}}}\frac1{1+k(n/u)}.
\]
The near-half marker is not in the band. Freeze its angular boundaries on log-fine radial bins. For each bin the signed masked left sequence on anchored rows equals a genuine convolution with
\[
 \beta_u=-1_{u\ {\rm prime\ in\ band},\,u\nmid N},\quad
 \alpha_v=\frac{F(B(v))}{1+k(v)}
 \sum_{\substack{p\mid v,\ p\ {\rm in\ frozen\ literal\ marker\ band}}}\mu(v/p)
\]
on the stated rough squarefree target-unit support and capped profile. In the unmasked case omit \(F\). Since the anchor is above \(y\), the entire profile \(B\) belongs to \(v\), not merely a partial approximant. The factor \(-1\) restores the literal Möbius sign of \(n/p\). Contacts \(u\mid v\) in the opened convolution have raw mass \(O(N/z)\) times fixed divisor moments, hence negligible to arbitrary log precision; the same applies to discarded repeated factors and large target contacts. Boundary strips from frozen literal marker angles have reciprocal harmonic \(O(\Delta/L)\) for radial relative width \(\Delta=L^{-J}\), and actual positive BC comparison pays their total mass at \(o(M)\). Unit-atom and strict boundaries can be fixed consistently throughout.

The no-anchor rows are not silently ignored. Keep both genuine near-half prime marks, impose on the left the native rough cutoff and absence of all primes in \((y,Y]\) (or \((z,Y]\) in the unmasked case), and on the right the native rough cutoff. Use an actual nonnegative Selberg upper square on the left of trial exponent .0025, coefficient level .005; the sum of log prime factors in its positive Euler denominator has expectation at most \((.001+o(1))L\), so the trial cap retains a fixed positive fraction by Markov. Its survival bound is at most a fixed constant times the complete product. Right upper sieve at the same level. Opening both literal prime marks and these sieves gives numerical caps \(.505+o(1)\), strictly inside the genuine BC CRT comparison. Omit target primes in the sieve and delete actual target contacts as before. The actual left rough survival has extra factor \(O(\theta/.001)\), from the reciprocal Euler product \(\prod_{y<p\le Y}(1-1/p)\); with anchor lower cutoff \(z\) it is \(O(\eta/.001)\). Both actual marker harmonics remain \(O(K_i\eta)\). Consequently the genuine omitted bilateral mass is
\[
 O(M\theta/.001)+o(M)
\]
or \(O(M\eta/.001)+o(M)\) without profiles. This is a bound on actual marked rows and does not infer their rarity by multiplying independent probabilities.

## 4. Opposite true marker and profiles, with the full left signed principal paid

For completeness cap both profiles at \(N^{.0005}\); the actual cap tails are negligible by the moving-profile Rankin bound (or the true crossing estimate of R13). For the right bounded mask split into nonnegative parts (and real/imaginary if needed). Open the true prime mark \(q\) on the right and its actual complete profile \(C\), using an upper/lower one-arm rough selector for all other primes up to \(y\), with coefficient level \(N^{.002}\). Here the fundamental lemma parameter \(.002/\theta\) tends to infinity; its relative errors, summed on genuine profiles with true marks, are paid by the positive BC comparison as in R13. The selected moduli \(e=qCd\le N^{.5025+o(1)}\). Aggregate **all** capped \(C\)'s with the right mask into a single divisor-power coefficient \(b_e\), as in a genuine divisor convolution. Thus the sum over the right profile is done before applying the unbalanced theorem, not afterwards as a polynomial loss. Apply Section 2 to the actual anchored left convolution against \(n\equiv N\bmod e\). The weighted total AP errors remain \(O_B(NL^{-B})\): apply Cauchy to the absolute unweighted discrepancy and the trivial squared coefficient harmonic/actual count bound \(O(NL^{O(1)})\), by fixed-target divisor moments on both \(n,N-n\). This is exactly the fixed-residue argument of R13, not an asserted weighted maximum over arbitrary different residues.

It remains to pay the coprime principal, not simply assert it is zero. First take the **full** \(F(B)S_1\), without anchor restriction. For any such reduced modulus \(e\), fix actual left marker \(p\) and capped \(B\); write \(n=p B r\). On retained rows, \(r\) is genuinely \(y\)-rough, with sign \(\mu(B)\mu(r)\), and its central scale is at least \(N^{.499+o(1)}\). If a selected \(pB\) contacts \(eN\), that term is excluded exactly. On \(r\), contacts with primes \(>y\) dividing \(eNp\) cost \(O((X_r/y+1)\omega(eNp))\) on its actual interval, with harmonic sums over \(p,B\) bounded by fixed log powers. The \(+1\) errors after summing over \(p,B\) cost at most \(N^{.501+o(1)}\). All smaller excluded primes are already in the rough blocker. Use
\[
 \mu(r)1_{P^-(r)>y}
 =\sum_{ab=r,\ P^+(a)\le y}\mu(b).
\]
Truncate the blocker \(a\le N^{.01}\); the reciprocal Rankin tilt \(1/\log y\) bounds the tail by \(L^{O(1)}e^{-cL^{1/4}}\). Ordinary Mertens or twisted SW on the longer \(b\)-interval gives arbitrary inverse-log cancellation, including all frozen interval weights. After summing over actual \(p,B\) with their reciprocal harmonic weights, this proves \(O_B(NL^{-B})\) signed coprime principal uniformly in \(e\) and \(F\). The same proof uses the native lower floor \(z\) when unmasked. The reciprocal harmonic of the selected coefficients \(b_e\) costs only fixed log powers.

Subtract the now-omitted no-anchor principal with a positive bound, not with the absolute value of every inclusion-exclusion coefficient. For each fixed retained left \(n\), \(q\nmid n\), the coprime principal multiplier of the right complete-profile upper selector, summed over \(0\le G(C)\le1\), is at most \((1+o(1))\) times the full Bernoulli reciprocal mass: each eligible profile prime \(\ell\) has present factor \(1/(\ell-1)\), absent factor \(1-1/(\ell-1)\); \(\ell\mid n\) is forced absent. The native rough survival is \(O((N/\varphi(N))/\log z)\) since the true left row is itself native-rough. The relative fundamental lemma bound is uniform on these omitted-prime sets; target-unit contacts with the large actual marker are raw negligible. Sum the right harmonic \(O(K_2\eta)\). The one-arm actual positive omitted mass on the left has its own harmonic \(O(K_1\eta)\), survival \(O(1/\log z)\) with the extra \(\theta/.001\) ratio from Section 3 (ordinary positive sieve on the actual residual interval). Their product is \(O(M\theta/.001)\). Thus the difference between the full negligible signed principal and the anchored one is \(o(M)\), even for arbitrary independent masks. The same argument with no profiles is simpler and has ratio \(O(\eta/.001)\). This also justifies replacing upper/lower true selectors in the signed pairing, because the actual absolute replacement is bounded by the positive marked comparison. Together Sections 2–4 prove the displayed results.

## 5. What this says and what it does not say

On this real positive carrier, every single full residual sign is now balanced against true opposite near-half prime marks, and against bounded separable tests of both true complete small profiles. This is more than the previous sub-half short-divisor result. The double sign \([S_1,S_2]\) is not bounded by this cut norm: the right full residual sign lives on the unselected factor, cannot be aggregated into the divisor coefficients above, and is not a mask of the small profile alone.

There is even a real conditional obstruction to a universal double-sign cancellation assertion. On the stipulated ultra-close odd primitive real character branch with conductor \(f\mid N\), \(f\le e^{C\sqrt L}\), \(b=(1-\beta)L=o(L^{-2})\), choose \(A>C\). The [rare split reciprocal lemma](fixed-even-exceptional-all-target-b-to-zero-20270101.md) gives \(\sum_{z\le\ell\le N,\chi(\ell)=+1}1/\ell\ll b\). Thus actual rows touching any such split prime on either arm have raw mass \(O(Nb)=o(M)\). All remaining native rough squarefree factors are inert. For both literal markers, including below-half marks, \(\mu(n/p)=-\chi(n)\); hence
\[
 \mu(n/p)\mu((N-n)/q)=\chi(n)\chi(N-n)=\chi(-1)=-1.
\]
The actual double sign is therefore \(-[I_1,I_2]+o(M)\) on this hypothetical branch, even though the one-sign margins vanish. This is restricted conditional arithmetic, not an assertion that such exceptional zeros exist. The prior exceptional branch has a separate conditional prime-pair proof. On ordinary targets, the genuine two-free-sign inverse residue comparison remains open, and positivity of the actual zero-residual (two true prime) slot is not established.

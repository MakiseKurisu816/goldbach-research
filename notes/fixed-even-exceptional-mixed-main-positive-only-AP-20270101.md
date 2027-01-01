# A positive-only AP proof of the mixed exceptional-sector calibration

GPT and ZL — 1 January 2027.

This is an independent shortcut for the mixed sign sectors of [the all-alignment small-conductor exceptional branch](../papers/gpt-zl-all-alignment-small-conductor-exceptional-macro-floor-20270101/README.md). It does not need the bilateral Bettin–Chandee comparison, the negative-score AP, or imaginary definite theta. The only distribution input is the companion [positive rough \(\lambda\) completed-hyperbola AP](../papers/gpt-zl-all-alignment-small-conductor-exceptional-macro-floor-20270101/positive-rough-proxy-AP.md), including its explicit radial-uniformity statement. This is not a broader conductor theorem and does not give the (--)-sector calibration or ordinary Goldbach.

Assume a primitive real nonprincipal character \(\chi\bmod r\), either parity, \(r\le\exp(L^{1/5})\), \(L=\log N\), even \(N\to\infty\), with a real zero \(1-a\), \(\epsilon=aL=o(1)\). There is no alignment condition. Put \(z_0=\exp(L^{3/5})\), \(z=N^{1/500}\), \(\lambda=1*\chi\), and \(T(n)=\lambda(n)1_{P^-(n)>z_0}\). For the fixed nonnegative smooth central weight \(W\), write
\[
M=\mathfrak S(N)N\int W/L^2,\quad
U=\{c\bmod r:(c(N-c),r)=1\},\quad
P_{+-}=|U_{+-}|/|U|.
\]
Use the actual score \(C=(\chi*\log)/\log\) on squarefree genuine target-unit rows, with the indicated literal rough floor and sign. Then
\[
 [C_{+,z},C_{-,z}]=(2P_{+-}+o(1))\epsilon M.
\tag{1}
\]
Here the error is absolute at scale \(\epsilon M\), and the same result holds in the reflected orientation. With the all-rank actual contamination argument in §§2–3 of the companion macro-floor paper, (1) gives \(G_{+-}=(2P_{+-}+o(1))\epsilon M\), and in the perfectly adverse alignment \(P_{+-}=P_{-+}=1/2\) gives a genuine prime pair for sufficiently large targets in this restricted zero branch.

## 1. Exact smooth score and one signed reciprocal moment

Fix complementary smooth \(h\) on \([0,1]\), \(h(t)+h(1-t)=1\), with \(0\le h\le1\), equal to one below .49 and zero above .51. Pair the two actual divisors of a unit integer of sign negative. The exact identity, including possible square-root contacts, is
\[
 C_-(s)=\sum_{b\mid s}\chi(b)h(\log b/\log s)(1-2\log b/\log s).
\tag{2}
\]
Indeed the sign-adjusted factor is unchanged on exchanging complementary divisors, and the antisymmetry of \(\chi\) gives the half-normalization. A positive sign similarly gives \(C_+(n)=\lambda(n)/2\). The nonnegative original scores are justified by their prime-power expansion. On squarefree rows the negative score requires exactly one common prime (character −1) and all remaining factors rare (character +1); if the common prime is q, the weight is \(\lambda(t)\log q/\log(qt)\).

For any \(s\) between fixed positive powers of \(N\) and a fixed multiple of \(N\), define
\[
 H_j(s)=\sum_{b\ {\rm sf},\ P^-(b)>z_0,(b,Np)=1}
 \frac{\chi(b)}{\phi(b)}h(\log b/\log s) (\log b)^j,
 \qquad j=0,1.
\]
Here p may be omitted or be a prime above z0; all actual numerical strides exclude that prime if needed. Uniformly in s and p,
\[
 H_0(s)=(1+o(1))e^\gamma a\log z_0,\qquad
 H_1(s)=-(1+o(1))e^\gamma\log z_0.
\tag{3}
\]
The proof of the unmarked moment is the reciprocal replacement in §2 of the macro-floor paper; we spell out why the log mark is legitimate. Removing the large blockers and replacing \(1/\phi(b)\) by \(1/b\) costs \(L^C/z_0\) in absolute error including the log mark. Expand by distinct prime labels with factorial denominators. The exceptional PNT replaces each signed reciprocal prime measure above z0 by the negative measure with exponent 1+a (or its smooth-density equivalent); partial summation against the kernel and its fixed-order derivatives, and summing the harmonic exponential, retain an error \(\exp(-cL^{.29})\) times fixed log powers. Multiplying one label by its log costs at most another L and the repeat-label defect remains negligible. Equivalently the resulting sum with its log mark is the rough Möbius convolution with or without the factor \(\log(cd)\):
\[
 \sum_{P^+(c)\le z_0} c^{-1-a}
 \sum_{d\ge1}\mu(d)d^{-1-a}
 h((\log c+\log d)/\log s).
\]
The tail \(c>s^{.1}\) is stretched-exponentially small by the reciprocal Rankin shift \(1/\log z_0\) (use half the shift for the log mark). For smaller c the smooth kernel equals one through \(d\le s^{.1}\); the ordinary reciprocal Mertens bound with partial summation extends the inner signed sum to infinity, including one log mark, with stretched-exponential error independent of a>0. Thus the two main values are F(a) and −F'(a), respectively, where
\[
 F(a)=\zeta(1+a)^{-1}\prod_{p\le z_0}(1-p^{-1-a})^{-1}.
\]
Since \(a\log z_0=o(1)\), Mertens and the elementary pole expansion give \(F(a)\sim e^\gamma a\log z_0\) and \(F'(a)\sim e^\gamma\log z_0\); for the latter the derivative of the finite Euler product is only a relative \(O(a\log z_0)\) term. The class-number lower on a absorbs all these absolute errors. This proves (3), and in particular
\[
 H_-(s):=H_0(s)-2H_1(s)/\log s
 =(1+o(1))2e^\gamma\log z_0/\log s.
\tag{4}
\]

## 2. Actual weak-floor bilateral mixed main using only positive AP

Start with \([C_{+,z_0},C_{-,z_0}]\). As usual removing or adding rough squareful rows and common target-prime contacts above z0 costs \(O(N\exp(-cL^{3/5}))\) after a fixed divisor-moment Hölder bound. The actual rough target-prime contact count is \(O(NL/z_0+\sqrt N)\); small target primes are automatically excluded by genuine roughness on the opposite arm. Impose the original residue subset \(U_{+-}\) exactly, including all conductor-prime units.

Expand (2) on m=N−n, keeping the n-side nonnegative T(n)/2. The m-side z0 roughness is opened by Bonferroni depth K≍L^.25, with numerical e≤exp(O(L^.85)), omitting the primes dividing Nr (already excluded). This is an **absolute-error expansion**, not an inequality applied to signed terms: its pointwise defect is supported on at least K small prime contacts and bounded by a fixed divisor power, and the total absolute defect is \(O(N\exp(-cL^{1/4}))\) by \(1_{\omega>K}\le 2^{-K}\tau\) and divisor moments. Short b is squarefree z0-rough, prime to N, and hence coprime to e. Smoothly freeze the angular and radial coefficients on a bounded-overlap radial partition of width exp(−L^.23). The error is \(O(N\exp(-cL^{.23}))\) by the same divisor moments; all cutoffs remain smooth.

Every progression opened for n is the actual reduced numerical class
\[
 n\equiv N\pmod {eb},\qquad (eb,Nr)=1,\qquad eb\le N^{.51+o(1)}.
\]
The positive AP theorem applies with its fixed divisor-power multiplicity, far below its two-thirds cap. The nonzero-frequency power errors absorb the subpower radial derivative norms, and the separate harmonic AP main errors sum over cell integrals only. All these errors are \(o(\epsilon M)\) even for the smallest allowed a, using the class-number lower \(\epsilon\ge\exp(-O(L^{1/5}))\).

The resulting principal, with the exact AP factor \(2|U_{+-}|/\phi(r)\) canceled by the n score 1/2, is the product of
\[
 \frac{|U_{+-}|}{\phi(r)}m_zN\int W,\qquad
 \prod_{p\le z_0,p\nmid Nr}(1-1/(p-1)),\qquad
 (1+o(1))\frac{2e^\gamma\log z_0}{L}.
\]
The last expression is (4), since m is central. The e-principal extension has factorial tail at absolute harmonic mass O(log L). Direct Mertens gives the sieve product
\[
 (1+o(1))\frac{e^{-\gamma}\mathfrak S(N)}{\log z_0}
 \prod_{p\mid r,p\nmid N}\frac{p-1}{p-2}.
\]
From the positive AP theorem \(m_z\sim a\). The conductor correction cancels exactly since \(|U|/\phi(r)=\prod_{p\mid r,p\nmid N}(p-2)/(p-1)\) (the 2-component causes no correction as N is even). We obtain
\[
 [C_{+,z_0},C_{-,z_0}]=(2P_{+-}+o(1))\epsilon M.
\tag{5}
\]
No bilateral Type-II approximation was used. The error does not require a lower bound on the selected class fraction.

## 3. Weak-to-macro actual floor deletion

We now prove that the difference between (5) and (1) is \(o(\epsilon M)\). All scores are nonnegative. Each excluded row has at least one prime in (z0,z] on either arm. There are three possible positive-score marks. For all of them the rough squareful, target-unit, Bonferroni and radial approximation defects are bounded as in §2, also after summing over the actual prime labels. Indeed each actual label divides n or m, so the aggregate multiplicity is a fixed divisor power; expansions that extend to nonrough rows have the same absolute divisor-moment bound. The sieve and sign masks below are always on actual arithmetic congruences.

**Rare mark p on the positive arm.** Write n=ps, χ(p)=+1, with p∤N. On this sector C_+(ps)=λ(s). Apply exactly §2 with the positive AP T(s) at Y=N/p and m=N−ps. The opened class is \(s\equiv N\bar p\pmod{eb}\), numerical eb≤N^{.51+o} below \(Y^{2/3-\eta}\) since Y≥N^{.998}. The r-subset is the corresponding actual class transformed by multiplication by p; its size ≤|U| gives at most the same corrected singular constant. If a trial prime is omitted because it divides p, it exceeds z0. The signed reciprocal and sieve principal therefore give a positive upper \(O_W(\epsilon M/p)\). The errors of the AP summed over p are negligible, since \(\sum_p Y\ll N\log L\); physical relative-scale errors are aggregate as above.

**Rare mark p on the negative arm.** Write m=pt. The squarefree exact prime-power expansion gives C_-(pt)≤2C_-(t), because the unique common prime remains in t and \(\log t\le\log(pt)\). Keeping T(n), expand the t-side (2) and its weak roughness exactly. The progression is now n≡N mod peb, not independent modulus conditions; p is outside the e-primes and b can exclude p by the already-paid rough squareful defect. Its size ≤p(N/p)^.51 N^{o(1)}≤N^{.512+o(1)}. Use positive AP at scale N. The principal has additional 1/φ(p) and (4) at t, whose logarithm is comparable to L uniformly. The upper is \(O_W(\epsilon M/\phi(p))\). The AP errors sum over p,e,b by the fixed divisor-power multiplicity of the genuine numerical modulus peb.

In both cases the actual rare reciprocal measure in (z0,z] is O(ε), by the exceptional PNT with the zero extracted; its absolute error is relative-small. Summation of the preceding two uppers is O(ε²M)+o(εM).

**Common mark q on the negative arm.** Write m=qt, χ(q)=−1, with C_-(qt)=λ(t)log q/log(qt). Since q≤z=N^.002, it lies deep inside the small-common-prime range of §2 in the companion macro-floor paper. That proof is already on the weak z0 floor and uses positive AP only, obtaining O(ε²M)+o(εM). In the present subrange the same proof simply imposes the narrower q interval; its signed reciprocal H_0 principal is nonnegative up to relative-small error by (3).

There is no possible common mark on the positive score, by its exact squarefree positivity rule. These three categories cover all actual weak-floor deletions, proving (1).

## 4. Conclusion and limitation

The actual fixed-macro-floor all-rank mixed contamination removal in §§2–3 of the companion paper now completes the mixed genuine prime asymptotic, independently of that paper's bilateral main calibration. The companion proof uses the small common-prime upper, the large q complementary cofactor sieve, the critical q collar with the bounded actual rank, and least rare mark for a positive composite facing a literal prime. Its limit order is first N→∞ with every numerical margin fixed and then the collar width→0. This is essential; its upper constants need not be uniform in all numerical levels.

The present argument proves a relative error at the scale required by the perfectly adverse exceptional alignment, with either character parity and without requiring r|N. It uses a genuinely positive one-arm divisor proxy AP and a signed short expansion only on the other arm. It does not calibrate (--), which has no positive λ arm, and has no implication for the ordinary zero-free case. The existence of the qualifying zero is not asserted.

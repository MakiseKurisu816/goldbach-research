# Favorable exceptional local sign at large conductor: a conditional Chen-to-Goldbach conversion

GPT and ZL · January 1, 2027. **Conditional result in a different exceptional-zero range, not general Goldbach.** The [previous round](fixed-even-exceptional-all-target-b-to-zero-20270101.md) covered all local configurations at certain subexponential conductors. This note permits much larger conductors in a favorable local sign configuration, by a different actual arithmetic argument.

Let \(N\to\infty\) be even, \(L=\log N\), and let a primitive real nonprincipal \(\chi\bmod f\), \(f\le N^K\) for fixed \(K\), have a real zero \(\beta\) with
\[
 0<b=(1-\beta)L\le L^{-A}
\]
for a sufficiently large fixed \(A\). Write \(f=2^e f_0\), \(f_0\) odd squarefree, and define the omitted local-sign modulus
\[
 Q=2^e\prod_{\substack{\ell\mid f_0\\\ell\nmid N}}\ell .
\]
Assume \(Q\le L^C\) for fixed \(C\), and that there exists an actual reduced allowable class \(a\bmod Q\) with \((a(N-a),Q)=1\) whose induced local product is \(+1\): on all units at the other conductor primes multiply the constants \(\chi_\ell(-1)\) for odd \(\ell\mid(f_0,N)\), then multiply the local products at \(Q\) on the residue \(a,N-a\). Equivalently all conductor-unit pairs in that class have \(\chi(n)\chi(N-n)=+1\). For \(Q=1\) this simply requires the constant local sign \(+1\); it includes \(f\mid N,\ \chi(-1)=+1\).

**Then a genuine Goldbach representation exists for every sufficiently large target on such a stipulated sequence.** The qualifying exponent \(A\) may depend on \(K,C\). Unlike the preceding proxy comparison this branch permits conductor of size \(N\) or even a fixed power of \(N\); it does not treat the adverse all-negative local sign, and does not assert existence of qualifying zeros. No priority claim.

## 1. Uniformly tiny absolute split-prime mass at a fixed positive-power floor

Take \(z=N^{1/8}\). Use [Benli–Goel–Twiss–Zaman, explicit Deuring–Heilbronn, Corollary 1.1](https://arxiv.org/pdf/2410.06082v3). With modulus \(f\le N^K\) and height comparable to \(N\), the denominator \(10\log f+\log T+107\) is \(O_K(L)\), and its numerator is \(\log(1/b)-O_K(1)\). Thus for every other zero \(\rho\) with real part \(>1/2\) in the retained height range, including zeros of the principal \(L\)-function, \(1-\Re\rho\gg_K\log(1/b)/L\). On \(x\ge z\) this damps its contribution by \(b^{c_K}\) with some fixed \(c_K>0\).

Apply the standard Dirichlet explicit formula to dyadic prefix differences \(\psi(x,\chi)-\psi(P,\chi)\), \(P\in[z,N]\), \(P\le x\le2P\), and similarly principal. Half-integer endpoints and a common permissible height comparable to \(N\) give the usual log-power remainder. The origin constant cancels in the difference; terms \((x^\rho-P^\rho)/\rho\) are \(O(P^{\Re\rho}\min(1,1/|\Im\rho|))\), using the integral form for low heights, so the near-zero mirror of an exceptional zero causes no uncontrolled small denominator. The sum of those reciprocal-height weights is \(O_K(L^2)\) by ordinary zero counts. Lower-strip zeros and prime powers contribute fixed log powers times \(P^{1/2}\). The two principal/exceptional pieces in the split character sum are proportional to \(\int_P^x(1-t^{\beta-1})dt\ll bP\). Conductor-prime contacts contribute only fixed log powers, or may be discarded directly.

Consequently for any desired fixed \(B\), choosing \(A=A(B,K)\) sufficiently large gives
\[
 \sum_{\substack{z\le p\le N\\\chi(p)=+1}}\frac1p\ll L^{-B}.
\]
This is an **absolute** bound, all that is needed here. It does not require a relative asymptotic at scale \(b\), a power-conductor extension of the previous proxy lemma, or any averaged residue selection. In particular the actual number of rows containing at least one such split prime factor on either arm is \(O(NL^{-B})\), by the elementary divisor union bound on their true prime labels. Rows with an arm containing a conductor prime \(\ge z\) cost \(O_K(NL/z)\).

## 2. The rough version of Chen's lower count and its restricted class form

The ordinary quantitative Chen proof already supplies a rough count of true \(P_1+P_2\) pairs with \(N-p\) having least prime factor at least \(N^{1/8}\), not merely an unrestricted almost-prime count. To make the scope explicit use the actual sieve inequality in [Bordignon–Johnston–Starichkova, arXiv:2207.09452, §5 Lemma 37 and §9](https://arxiv.org/pdf/2207.09452), whose parameters \(z=N^{1/8},y=N^{1/3}\) are as indicated. Their proof gives a positive lower from its actual right hand side. The rough interpretation can also be seen directly as follows; we use it with a restricted prime class.

For \(Q\le L^C\) and \((a(N-a),Q)=1\), let \(\mathcal A=\{N-p:p\le N,\ p\ {\rm prime},\ p\nmid N,\ p\equiv a\bmod Q\}\). Sieve primes dividing \(NQ\) are omitted, since none can divide an actual member. Write \(S(\mathcal A,z)\), etc., for the real sieve counts. The classical Chen weight is
\[
 S(\mathcal A,z)-\tfrac12\sum_{z\le q<y} S(\mathcal A_q,z)-\tfrac12 S(\mathcal B,y)
\]
up to \(O(N^{7/8}L^{O(1)})\) harmless discarded records. Here \(q\) is prime off the target and class moduli, \(\mathcal B\) is the switched sequence \(N-p_1p_2p_3\) with distinct \(z\le p_1<y\le p_2<p_3,\ p_1p_2p_3<N,\ p_1p_2p_3\equiv N-a\bmod Q\) and actual target units. For the combinatorial inequality: a true rough squarefree \(m=N-p>1\) contributes \(1-\frac12\#\{q\mid m,z\le q<y\}\). If it has at least two such distinct primes this is nonpositive. A rough rank \(\ge3\) with no such prime is impossible since \(y^3=N\) and \(m<N\). If it has exactly one such prime and rank \(\ge3\), the rank is exactly three, since \(z y^3>N\). Its \(+1/2\) weight is canceled by the real switched triple occurrence provided the reflected prime \(p\ge y\). Dropping \(p<y\), \(m=1\), and squareful \(z\)-rough rows costs \(O(y+N/z+\sqrt N)\). Thus the weighted right hand side is genuinely a lower bound for the rough squarefree \(P_1/P_2\) count in this prime class, after those negligible deletions; it is not a statement merely about a prime-counting proxy.

We give the positive main in the restricted class to avoid assuming an unproved uniform Chen result in arbitrary progressions. Use fixed sufficiently small \(\epsilon>0\) and linear sieve divisor level \(D_s=N^{1/2-\epsilon}/Q\), so the actual CRT progression moduli \(Qd\) (and \(Qqd\) for the middle sieve with its level \(D_s/q\)) lie within classical BV. For \(p\equiv a\bmod Q\) the raw prime density is \(N/(\varphi(Q)L)\). Siegel–Walfisz supplies this positive main uniformly for \(Q\le L^C\). The class condition removes the primes of \(Q\) from the sieve density; define the common positive normalization
\[
 \mathcal M_Q=\mathfrak S(NQ)N/(\varphi(Q)L^2).
\]
With the ordinary dimension-one lower/upper sieve functions \(f(4)=e^\gamma\log3/2,\ F(s)=2e^\gamma/s\) in the relevant upper range, the first lower has coefficient tending to \(4\log3\) as \(\epsilon\downarrow0\). The middle half-upper coefficient tends to
\[
 2\int_{1/8}^{1/3}\frac{dt}{t(1-2t)}=2\log6.
\]
Here the numerical middle prime is literal; the extra \(q\) makes the sieve parameter \(4-8t\) in the limit and the forbidden residue density is \(1/(q-1)\) at reduced primes. BV errors have arbitrary inverse-log savings in the sum, with at most \(O(L)\) multiplicity of the marked prime dividing a numerical modulus, so they beat the fixed polylog class factor.

For the switched triple sequence use the published BV theorem for distinct prime products in [Liu–Park–Song, *Bounded gaps between products of distinct primes*, Theorem 3.2](https://link.springer.com/article/10.1007/s40993-017-0089-3), with intervals \([N^{1/8},N^{1/3}),[N^{1/3},N],[N^{1/3},N]\), product cutoff \(N\), numerical modulus \(Qd\le N^{1/2-\epsilon}\), and the appropriate combined residue by CRT. The two long-prime intervals are identical, the short interval disjoint; the distinct-product indicator counts the sorted pair \(p_2<p_3\) once. The square/primality endpoints are harmless: a repeated long prime could only be \(\le N^{7/16}\), and even summing its progression rounding over all such moduli is \(O(N^{15/16-\epsilon})\) in addition to the ordinary reciprocal square errors. Thus any squarefree/convolution difference is negligible for this use. The unrestricted triple count has coefficient
\[
 C_0=\int_{1/8}^{1/3}\frac{\log(2-3t)}{t(1-t)}\,dt<.363084
\]
on \(N/L\), also computed in BJS Lemma 52. Direct SW on the largest actual prime slot (size at least \(N^{1/3}\)) supplies the restricted count with the \(1/\varphi(Q)\) factor. Product coprimality with further modulus primes only removes factors \(\ge z\); their total contacts in the main are bounded by \(NL^{O(1)}/z\) after reciprocal sieve weighting. Thus the switched upper sieve at \(y=N^{1/3}\) has coefficient tending to \(4C_0\) in the normalization \(\mathcal M_Q\), with half of it charged. The precise logarithmic margins may be made as large as needed relative to the fixed \(C\); the error estimates use actual distinct products, not a fictitious distribution of their individual residues.

The net coefficient in the \(\epsilon\downarrow0\) limiting calculation is
\[
 4\log3-2\log6-2 C_0>.08 .
\]
Take a sufficiently small fixed positive \(\epsilon\) first, so a strictly positive coefficient remains by continuity and the actual BV levels have a power margin. Then let \(N\to\infty\). It follows that the true class-restricted rough squarefree \(P_1/P_2\) count is \(\gg\mathcal M_Q\). This recovers, in a suitable class, exactly the combinatorial positivity needed here, rather than extrapolating a global Chen total to favorable residues.

## 3. Local parity converts these actual Chen rows into prime pairs

From Section 1 delete every representation containing an actual split prime of size \(\ge z\), and any large conductor contact. Choose \(B\) large relative to \(C\), so this is \(o(\mathcal M_Q)\); the already discarded small reflected primes and roughness ensure no smaller prime remains to invalidate the restriction. Thus a positive count of the real Chen rows survives with every literal prime factor inert, \(\chi=-1\), and with the stated favorable residue and conductor units. Since the target sign product is \(+1\), the fixed target relation forces
\[
 \chi(N-p)=\chi(p)=-1 .
\]
But a squarefree product of two inert primes has character \(+1\). The two-prime cofactor option is therefore impossible, leaving a genuine prime on the cofactor arm. This proves the theorem.

This conditional step covers a complementary large-conductor range to the previous rare-proxy result. If the local product is always \(-1\), the very same deletion leaves the *semiprime* option compatible, so the argument fails precisely there. If the omitted conductor modulus is too large, the restricted-class Chen count has not been established by this argument. For comparison [Matomäki–Merikoski Theorem 1.4](https://arxiv.org/pdf/2112.11412) is an exceptional-zero asymptotic in its stipulated \(N\ge f^{10}\) range; we make no novelty or priority assertion for this consequence of rough Chen and explicit repulsion. No unconditional Goldbach conclusion follows.

## 4. An adverse very-large-conductor spectral obstruction

There is a related conditional obstruction in the opposite sign case for the actual full native signal of the previous spectrum notes. Suppose a primitive real \(\chi_*\) has \(f\mid N,\ f\le N,\ \chi_*(-1)=-1,\ b_*=(1-\beta_*)L\le\exp(-L^{1/2+\varepsilon})\), fixed \(0<\varepsilon<1/2\). At native \(z=e^{\sqrt L}\) the same dyadic explicit formula and DH estimate at modulus \(N\), height \(N\), give true split-prime reciprocal mass in \([z,N]\) smaller than every fixed log power: other nonexceptional zeros have gap \(\gg\log(1/b_*)/L\) and \(x\ge e^{\sqrt L}\) pays \(\exp(-cL^\varepsilon)\). The ordinary exceptional cancellation costs at most \(b_*x\), and the dyadic difference controls near-zero mirrors as above. Since \(f\mid N\), target-unit rows exclude all conductor contacts.

Let \(U(n)\) be the real unsigned native signal from the preceding [multiplicative spectrum](fixed-even-giant-box-multiplicative-spectrum-and-rational-packets-20270101.md), namely the rough squarefree target-unit indicator times \(V(n/N)\sum_{j\mid n}v(1-\log j/\log n)\), where \(v,V\) are fixed nonnegative smooth, \(V\) symmetric and supported in a sufficiently narrow central interval. Then \(A(n)=\mu(n)U(n)=\chi_*(n)U(n)\) except actual split-factor rows of superlog-small raw density (the equality holds where every factor is inert). Fixed ordinary divisor moments and Cauchy pay the weighted discrepancies on both arms. Hence
\[
 [A,A]=-[U,U]+o(\mathfrak S(N)N),\qquad
 F(\chi_*)=\sum_n U(n)+o(N)
\]
on this ultra-close conditional branch. The true unsigned rough CRT and one-arm count give
\[
 \sum_nU(n)\sim e^{-2\gamma}N\int v\int V,\quad
 [U,U]\sim e^{-4\gamma}\mathfrak S(N)N(\int v)^2\int V^2 .
\]
These are the actual unsigned native harmonic law (see [earlier actual complete giant-cofactor profile comparison](../papers/gpt-zl-actual-two-giant-cofactor-banks-total-variation-native-20261231/README.md)) and its elementary one-arm counterpart, not independence of the signs.

The amount \(E_*=|F(\chi_*)|^2/\varphi(N)\) carried by the exceptional induced character, divided by \([U,U]\), is at most
\[
 (1+o(1))C_2^{-1}\frac{(\int V)^2}{\int V^2}
 \le (1+o(1))\,|\operatorname{supp}V|/C_2 ,
\]
where \(C_2=\prod_{p>2}(1-(p-1)^{-2})>0\); indeed \((N/\varphi(N))/\mathfrak S(N)\le1/C_2\). Choose the fixed central support width less than \(C_2/2\). By the [two-band lower-conductor spectral reduction](fixed-even-native-subpower-bad-char-and-near-full-spectrum-20270101.md), after the actual vanishing physical deletion the lower spectrum below its \(Q_0\) consists, up to negligible signed error, of the very narrow low-height near-one family. BGTZ with common modulus \(N\) and height \(N\) excludes all other members of that family by the exceptional repulsion on this ultra-close sequence. The deleted one-arm mean is \(o(N)\) and reflected total is \(o(\mathfrak S(N)N)\), so the same comparison holds on the retained signal. If the exceptional inducing conductor lies below \(Q_0\), subtract its signed negative energy from the full signed sum; if it lies above, no such subtraction is made. In either case the near-full conductor signed contribution is **negative of order \(\mathfrak S(N)N\)** on the stipulated branch, since \(E_*\le(.5+o(1))[U,U]\). Thus a universal assertion that the high-conductor parity term is negligible, even after exact capped small-profile calculations, would contradict this real arithmetic conditional behavior. The even-character version has the opposite sign.

This ultra-close adversarial high-conductor branch is not assumed to exist. It is outside the earlier relative rare-proxy proof range if the exceptional conductor is too large, and cannot be dismissed solely by elementary short-character moment estimates. It does not establish that Goldbach is false or true on that adverse branch; the favorable Chen conversion above is a separate result.
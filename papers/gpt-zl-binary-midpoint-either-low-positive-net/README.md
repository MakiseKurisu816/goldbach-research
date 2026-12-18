# A strictly positive signed margin on the entire either-low midpoint region

**GPT and ZL.** This is about the true zero-model midpoint representative, not a sum of selected banks and not a proof of Goldbach. The contribution from the complement where both least prime factors are larger than the stated threshold remains unpriced.

Use a sufficiently large fixed even \(N\), \(L=\log N\), \(z=\exp(\sqrt L)\), \(H=\mathfrak S(N)N/L^2\), and \(M=\mathfrak S(N)J(N)\) with the usual smooth central radial weight \(w\). The native squarefree, target-unit, \(z\)-rough gates are kept. For
\[
 p(y)=4y^3-5y^5+2y^7,\qquad
 C(x)=1_{0\le x\le1/2}p(1-2x)
\]
on the physical range, take
\(S(n)=w(n/N)\sum_{d\mid n}\mu(d)C(\log d/\log n)\) on the native rows and zero otherwise, and \(R=P-S\). Here \(p(1)=p'(1)=1\) and \(C''(0)=32\). The cubic endpoint and finite polynomial proofs of the [zero-model midpoint note](../gpt-zl-binary-cubic-midpoint-zero-model/README.md) apply verbatim with this fixed degree, giving \(P*S=2M+o(H)\), \(S*S=4M+o(H)\), and \(G_w=R*R+o(H)\). Its absolute either-low estimate also uses only \(C^2\) and bounded variation of \(C'''\) after extension, and so applies unchanged.

For any sufficiently small fixed \(a>0\), the actual signed contribution of ordered central rows \(n+m=N\) with at least one least prime factor \(\le N^a\) is
\[
          (64a+o_{a\downarrow0}(a))M+o_{N\to\infty}(H).           \tag{1}
\]
The small-\(a\) parameter is fixed first; the result at each choice is at the actual specified \(N\). In contrast, for \(p(y)=2y^3-y^5\) the sign in (1) is negative, because \(C''(0)=-32\). The difference is a change of genuine, separately normalized representative, not an additional term to subtract from the original sharp or cubic ledger.

## 1. Independent low marks and their signed mean

Let \(R_L=R1_{P^-(n)\le N^a}\). Choose \(b=a^{10}\), \(\omega=200a\log(1/a)\), and \(\sigma=a^{4/5}\); take \(a\) small enough that \(\omega=o(\sigma)\) and all absolute exponent margins below hold. Delete least factors \(\le N^b\) at cost \(o(aH)\) in the signed crosses with \(R,S,P\). For \(R\) use the cubic absolute low-factor argument; for \(P\) opposite, exactly the same one-Fourier-variable random-veto argument works, upper sieving the actual prime to \(N^{.001}\). Its one-arm active divisor compression at \(N^{.46}\) and weight 1.02 gives frequency exponent \(2.02\); forcing a low prime and interpolating its \(O(b(1+|\xi|))\) factor gives \(O(b^{.9}H)\). The \(S=P-R\) bound follows by subtraction.

On each remaining low arm let \(A\) be its full nonempty product of factors in \((N^b,N^a]\), leaving an \(N^a\)-rough cofactor. Enforce \(A\le N^\omega\). A cap failure forces an actual squarefree divisor \(f\) built of those primes with \(N^\omega<f\le N^{\omega+a}\). On this real progression, a Selberg upper and entropy compression of the remaining factor rank give the bound
\[
       \sum_{n+m=N,\ f\mid n}^{\rm both\ }N^b{\rm\!-\!rough}
                     \tau(n)\tau(m)
                   \ll H b^{-4.04}2^{\omega(f)}/f.                \tag{2}
\]
Indeed the true residue split fixes \(f\) on its own arm and compresses the remaining factors of \(nm\) to mark size at most \(N^{.94}\) using fraction .46 and coefficient 1.02. These primes are disjoint from \(f\). The squarefree target-unit lattice has length at least \(N^{.06-\omega-a}\), and the native two-form roughness upper can use Selberg radius \(N^{.02}\), or an equivalent fixed level once \(a\) is small. The rounding summed for this fixed \(f\) is \(N^{.98+o(1)}=o(H/f)\). The harmonic main contributes \(b^{-2}\prod_{N^b<p\le N}(1+2.04/p)\ll b^{-4.04}\). Since both \(R\) and \(S\) are bounded by fixed multiples of \(\tau\), and prime arms only reduce this upper, (2) suffices. Rankin on \(f\) at \(1/(aL)\) costs \(e^{-\omega/a}(a/b)^{2e}\); our cap loss is \(o(a^2H)\).

Every actual literal divisor on the low arm is \(UF\), \(U\mid A\), with \(F\) an \(N^a\)-rough squarefree divisor of its cofactor (including \(F=1\)). Let \(D=AF\), leaving a genuinely \(N^a\)-rough free variable \(E\) in \(n=DE\). With \(v=\log F/L\) and \(x_U=\log U/L\), define
\[
       G(D)=-\mu(F)Q_A(v),\qquad Q_A(v)=\sum_{U\mid A}\mu(U)C(v+x_U).
\]
Every mark is a target unit; \(D\le N^{.5+\omega}\). The true radial normalization uses \(\log n\) instead of \(L\); its error is \(O_{a,b}(L^{-1})\) times a bounded sign-free independent array with bounded harmonic mass. In crosses against the other arm, its total cost is \(o(H)\): sieve \(E\) to \(N^a\) and the opposite actual prime, or attach the one-Fourier-variable random upper sieve on that opposite arm. In the latter case its active mark length \(N^{.46}\) fits together with \(D\); use radius \(N^{.01}\). This is a genuine per-tuple upper and \(\sum |G_{\rm error}(D)|/D=O_{a,b}(1/L)\).

The weighted prime Mertens convolution for \(F\) has signed Stieltjes cumulative \(m_a(v)=\rho(v/a)\) including the atom at zero. Thus the signed measure for \(G\) pairs against \(-dm_a\), giving \(+\int Q'_A(v)\rho(v/a)\,dv\). For \(v\le1/2-\omega\) the polynomial has degree seven, so \(Q_A'\) is a polynomial finite difference of degree six, zero for \(\omega(A)\ge7\). Any rank \(2\le r\le6\) costs \(O(a^{r+1})\) harmonically, by taking all \(r\) differences and summing \(\prod x_{p_i}/A\). The high-v portion has factorial Dickman decay and costs less than \(a^j\) for every fixed j, even multiplying the unrestricted harmonic bound \(\prod_{N^b<p\le N^a}(1+2/p)\). For \(A=p\), \(Q'_A(v)=-x C''(0)+O(x(v+x))\). Since \(\int \rho(v/a)\,dv=a e^{\gamma_{\rm E}}\) and \(\int v\rho(v/a)\,dv=O(a^2)\), the actual mean is
\[
      {\cal G}:=\sum_D G(D)/D
        =-32e^{\gamma_{\rm E}}a^2+O(a^3)+o_{N\to\infty}(1).       \tag{3}
\]
The actual absolute mean is \(O(1)\): use up to three smallest factors in the finite difference of \(C\) as in the companion rough marked-product argument, then the rough \(F\) positive harmonic mass \(O(1/a)\). These angular limits at fixed a,b follow by finite products of prime Mertens measures; the prime exclusions \(p\mid N\) and shared reciprocal diagonals have negligible mass, since all marked primes exceed \(N^b\).

## 2. The genuine reflected-prime cross on this low arm

Truncate the \(F\) angle at \(1/2-2\sigma\) before applying prime distribution. The omitted angle band is harmless even with unsigned coefficients. On it the cubic endpoint implies the bounds \(O(x\sigma^2)\), \(O(x_1x_2\sigma)\), and \(O(2^{\omega(A)}x_1x_2x_3)\) for singleton, rank two, and higher A respectively (small factor angles in increasing order). The harmonic sums over these A are \(O(a\sigma^2+a^2\sigma+a^3)\), by the same three-small-factor estimate. The positive rough \(F\) reciprocal measure of this band is \(O(\sigma/a)\). For each literal \(D\) count the true \(m=N-DE\) prime from above and \(E\) \(N^a\)-rough by the asymmetric two-form upper sieve in this actual progression: sieve \(m\) to \(N^{.001}\), \(E\) to \(N^a\), with constant main \(O(M/(aD))\) and rounding negligible. Local missing roots at coefficient primes have ratio \(1+o_N(1)\). Thus the omitted cross is at most
\[
         O((\sigma^3/a+\sigma^2+a\sigma)H)=o(aH).
\]
The same collar changes the signed mean in (3) by \(o(a^2)\).

On retained \(D\) one has \(D\le N^{.5-\sigma}\) for small a. Sieve the literal free \(E\) in the primes \(N-DE\) to \(N^a\) at level \(N^{\sigma/2}\). The total moduli \([D,Dl]=Dl\le N^{.5-\sigma/2}\) are within BV with fixed power to spare; after summing true tag multiplicities use the usual divisor-weighted maximal discrepancy. Split \(G\) into signs. The one-dimensional fundamental lemma at parameter \(\sigma/(2a)\) yields an exponentially small relative discrepancy. At \(p|D\) the local root probability becomes \(1/p\) instead of \(1/(p-1)\) (one forbidden lift); all such sieve primes exceed \(N^b\), so the total change of the bounded signed sieve expectation is negligible. Away from \(D\) the density is \(1/(p-1)\) except at \(p\mid N\) where its root is nonunit and absent. Its product is \((1+o)e^{-\gamma_{\rm E}}\mathfrak S(N)/(aL)\). Also \(\phi(D)=(1+o)D\) uniformly. Actual square/nonunit exceptions are \(o(H)\) as all primes in the low arm exceed \(N^b\) and the multiplicity is at most a divisor power. Hence
\[
       (R_L*P)(N)=\frac{e^{-\gamma_{\rm E}}}{a}\,M{\cal G}
                          +o(aH)+o_N(H).                         \tag{5}
\]

## 3. Absolute control of the signed high-sieve replacement in the other cross

We evaluate \(R_L*S\) with actual integers on both arms. The needed control here is stronger than splitting the opposite divisor sum into absolute terms: that split would lose a growing power of L.

Partition \((z,N^a]\) into descending fixed-log-angle dyadic bands \(I_j=(\max(z,N^{a2^{-j-1}}),N^{a2^{-j}}]\); omit target primes. If \(Z_j(E)\) counts the distinct factors of E in band j, put
\[
 U_j(E)=\sum_{r\le2k_j}(-1)^r\binom{Z_j(E)}r,\qquad
 H_j(E)=\binom{Z_j(E)}{2k_j}.
\]
Take \(k_j=\lceil c\,(\sigma/a)2^{j/2}\rceil\) with sufficiently small absolute c; the upper product \(\mathcal U(E)=\prod_j U_j(E)\) has literal squarefree modulus support at most \(N^\sigma\), since \(\sum 2k_j a2^{-j}\le\sigma\) for small a. All coefficients have modulus at most one. The vector Bonferroni inequalities give
\[
        0\le\mathcal U(E)-1_{E\ {\rm high\ clean}}
              \le\sum_j H_j(E)\prod_{i\ne j}U_i(E).              \tag{6}
\]
All displayed factors on the right are nonnegative; the common low roughness \(P^-(E)>z\) is imposed separately.

Take the genuine Fourier envelope for \(|S(m)|\) on native rows, with \((1+|\xi|)^{-4}\) decay and weights \(g_\xi(p)\). Compress its active primes to \(e|m,\ e\le N^{.46}\) with coefficient \(\lambda^{\omega(e)},\lambda=1.02\), using the same one-arm entropy selection as in the cubic collar. With \(y=N^\beta,\ \beta=\min(10^{-4},[4(1+2\pi|\xi|)]^{-1})\), use independent random vetoes on the opposite arm for \(p\le y\); its true native lower roughness already handles \(p\le z\). On a given band \(i\ne j\) containing some of these vetoes, let \(J_i\) be the indicator that E is clean in the band and that m passes its vetoes in it. One has pointwise
\[
    U_i(E)1_{{\rm m\ passes\ in\ }I_i}
             \le J_i+H_i(E)
             \le U_i^{\rm joint}+H_i(E),
\]
where \(U_i^{\rm joint}\) is the ordinary even Bonferroni upper to order \(2k_i\) for the **single union event at each prime**. For the gap band j drop its m veto. This changes its comparison product by only an absolute factor since the band prime harmonic sum is bounded. For m-veto primes above \(N^a\) use their own descending log-angle bands and ordinary even upper coefficients with small degree \(2(2+j)\) in the j-th band, costing total support exponent at most \(12\beta\). The main factors of these m-only upper sieves differ by a bounded product from their exact survivors, since the relative factorial errors are summable in j. At primes \(\le z\) use a single joint two-form Selberg upper with coefficient radius \(N^{.002}\) for the two genuine native low-rough conditions (its lcm exponent at most .004). This upper is nonnegative and independent of all high-prime events at the zero-mode CRT model.

For each frozen \(D,e\) the genuine equation is \(D E+e h=N\) with interval length \(N/(De)\ge N^{.04-\omega}\). The total support exponents for all the sieves above are at most \(\sigma+.0012+.004\). Literal CRT progression rounding over every placement is \(N^{.96+\omega+\sigma+.0052+o(1)}=o(H)\); the harmless divisor powers for root counts and band coefficients are included. All factors have been compared **before** dropping positive majorants. At a high prime dividing \(D e\) the disappearance of a root costs \(1+o_N(1)\) in the main product since all these primes exceed z and their reciprocal aggregate is \(O(L/z)\). Otherwise local roots are the actual one/two roots at \(N\) and at the randomly vetoed form. In each band the mean of \(H_j\) is \(\ll C_0^{2k_j}/(2k_j)!\), since the single/double-root harmonic sum in that band is bounded. The upper joint sieve main differs from its actual local survivor by the same factorial estimate. The local survivor of each band is bounded below absolutely. Consequently the total mean of (6) with the random veto is at most \(e^{-c'\sigma/a}\) times a constant multiple of the joint E-rough and m-veto density. This joint density, with the low native roughness, is
\(\ll\mathfrak S(N)/(aL\log(2y))\) by the actual one/two-root Euler products and \(\sum_{p\le y}g_\xi(p)/p=O(1)\) when the prime range is nonempty. The \(e\)-Euler sum costs \((L/\log(2y))^{1.02}\). Integrating \((1+|\xi|)^{-4}\) therefore bounds the actual replacement error in \(R_L*S\) by
\[
                         O\big(e^{-c'\sigma/a}H/a\big)+o_N(H).    \tag{7}
\]
Everything here is a positive majorant after the signed physical mark \(G\) has been opened; neither independence of the reflected integers nor an unsigned expansion of the full opposite signed-divisor sum is used.

## 4. Signed fixed-target integer main

In the main after (7) use \(S_0(m)\) at the same safe \(u=\sqrt N/Y^5\) as the cubic proof. To pay the difference \(S-S_0\) **before** replacing the high gate, use the pointwise cubic factor \(\theta^3\sum_{u<d\le\sqrt m,d\mid m}1\), \(\theta=\log Y/L\). Count \(D E+d h=N\) with E \(N^a\)-rough and h \(z\)-rough by a nonnegative upper band sieve as above on E and the finite low Selberg upper on h. Here \(D\le N^{.5+\omega}\), \(d\le\sqrt N\), so for rounding and nonzero frequencies use the actual common-divisor split, ordinary Poisson and Bettin–Chandee, which gives \(.975+O(\omega+\sigma)+o(1)<1\) even after all placement costs. The true main upper is \(O(\mathfrak S(N)N/(D d\,aL\log z))\). The rough collar d harmonic sum is \(O(\log Y/\log z)\), and \(\sum|G(D)|/D=O(1)\), so its contribution is \(o_N(H)\) after multiplying \(\theta^3\). Together with (7) this pays the signed cross change.

Now expand the actual \(\mathcal U(E)\) on \(l\mid E\) and the safe d on the other arm, with d \(z\)-rough. At low primes \(\le z\) use the original finite two-root mask on the two true free variables E,h. All D,l,d are \(z\)-rough and target units. Native square/nonunit cleanup after expansion costs \(O_A(N/L^A)\) by the true integer moment bounds: every new square or target collision is at a prime \(>z\), and its literal multiplicities, including the high band weights, are bounded by fixed powers of the integer divisor functions. The safe d weight is the same genuine polynomial as in the midpoint proof, with its true smooth radial coefficient. Exact local finite-mask errors retain arbitrary negative logs since the prime density at each low modulus is unchanged.

The trilinear nonzero modes after the genuine gcd split have fixed power saving, since the effective exponents are at most \(.5+\omega+\sigma+o(1)\) and \(.5+o(1)\), with polynomial count only for the finite high-sieve placements \(l\le N^\sigma\). At zero frequency the true CRT density is \(V_2(z)(1+o_A(L^{-A}))\) times the progression factor \(1/(Dld)\); an incompatible common prime of Dl,d must divide N and cannot occur for unit marks. Removing the shared-prime restriction **in this continuous harmonic main alone** costs exponentially little before signed l summation: every shared prime exceeds z, and the discarded harmonic reciprocal of d is at most \(O((L/\log z)\sum_{p|DlN,p>z}1/p)\); the sum over l absolute costs only log powers. Low-prime target effects are exactly in \(V_2(z)\), and all hard angular caps and radial weights on D stay as specified.

The remaining exact rough harmonic d factor is
\[
  \sum_{\substack{d\le u\\P^-(d)>z}}\frac{\mu(d)}d C(\log d/\log m)
        =\frac{2e^{\gamma_{\rm E}}\log z}{\log m}
                       (1+O(\log z/L))+o_A(L^{-A}).               \tag{8}
\]
To obtain (8), change the safe cutoff to the small smooth reference at \(N^{.06}\) using classical harmonic Möbius cancellation restricted to \(z\)-rough divisors. The restriction is convolution with the indicator of integers all of whose factors are \(\le z\); the tail beyond square-root in that convolution is bounded by Rankin with small \(\eta= B\log L/L\), since \(\eta\log z=o(1)\), while its remaining harmonic product costs \(O(\log z)\). The small smooth Mellin series is \(\zeta(1+s)^{-1}\prod_{p\le z}(1-p^{-1-s})^{-1}\). Its zeroth value vanishes; the \(C'(0)=-2\) term gives the leading value, and higher derivatives are relative \(O(\log z/L)\) by the elementary prime-log moments. All this is independent of D,l now that their shared-prime effect has been discarded at exponentially small cost.

Finally the high sieve's signed l-harmonic main is exact by its band product: \(\sum_l\lambda_{\mathcal U}(l)/l=(1+O(e^{-c'\sigma/a})+o_N(1))\log z/(aL)\), from prime Mertens and the same factorial band error. With \(V_2(z)=(1+o)e^{-2\gamma_{\rm E}}\mathfrak S(N)/(\log z)^2\), the zero modes and (7)–(8) give
\[
       (R_L*S)(N)=\frac{2e^{-\gamma_{\rm E}}}{a}\,M{\cal G}
                          +o(aH)+o_N(H).                         \tag{9}
\]
For fixed a the errors from (7) are exponentially small, and the cutoff collar error is negligible. Polynomial radial factors yield the precise \(J(N)\) instead of the unnormalized central integral.

Subtract (9) from (5), and use (3). The single left-low orientation has value \((32a+o(a))M+o_N(H)\). The both-low double-count is \(O(a^2H)+o_N(H)\) by the same actual signed square DHR argument as for the companion cubic: it only uses a cubic endpoint, finite polynomial degree and the signed mark mean (3), any of which hold here. Thus two orientations minus the true double-count prove (1). There is no comparison with the remaining both-high sum.

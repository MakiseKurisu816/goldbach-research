# Complete near-full mixed CRT for a separated divisor word below one third

GPT and ZL. 24 December 2026. Research note, internally cross-checked; not an externally peer-reviewed proof. Keep the same prescribed fixed even \(N\), genuine target units and fixed compact smooth radial \(W\), \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). This is a direct complete specialization of the [actual composite same-cusp proof, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/8835c8a661478652a389365bcf24e35917ed61e3/papers/gpt-zl-original-genuine-two-root-DHR-composite-group-spectral-115500/README.md), using its rational diagonal and entire strict negative-dual range only. No target-Hecke estimate is needed.

Fix arbitrary constants \(0<c<1/3\) and \(0<C<1\). Let
\[
 X(n)=\sum_{a\mid n}\alpha(a;n/N),\qquad
 Y(m)=\sum_{q\mid m}\beta(q;m/N)
\]
be genuine divisor words on the same compact target-unit carrier with actual supports \(a\le N^c,\ q\le N^C\). At each fixed real Fourier separation parameter the coefficients are independent numerical arrays in a and q of fixed divisor-power bounds, with a genuine common smooth radial weight of the ordinary integrable derivative norms (including fixed smooth real log-angle gates, or their usual exact numerical Fourier/Perron separation before Cauchy). This is not a statement for arbitrary coupled a,q or n-dependent arithmetic weights. Then the full true CRT has
\[
             [X,Y]=\text{the literal }h=0\text{ CRT main}+o(M),         \tag{1}
\]
in both orientations. In particular the entire possible product level may approach \(4/3\) from below, if the shorter divisor word stays below \(1/3\) and the longer below 1. There is no requirement of a nontrivial divisor factorization of either true numerical stride. This is **not** a prime-opposite distribution theorem and not a uniform estimate as \(c\uparrow1/3,C\uparrow1\) with N.

## 1. Complete physical nonzero comparison with b=1

Expand the literal actual target-unit inclusion–exclusion \(c_0\mid\operatorname{rad}N,\ c_0\mid n\); the large actual \(c_0>N^{\epsilon_0}\) raw tail is power-small by its true multiples and the fixed divisor weights, as is its reciprocal principal. Retain the small values with their exact true \(N_1=N/c_0\). The actual cross-root units give \((aq,N)=1,\ (a,q)=1\). Separate the original log/phase coordinates before arithmetic using the same common smooth Poisson and Fourier procedure as in the cited composite proof. At a fixed separated frequency and actual dyad \(a\asymp A,q\asymp Y,|h|\asymp J\), put \(x=\log_N A\le c,\ y=\log_N Y\le C\). If \(x+y<1-\epsilon_*\) for a fixed reserve, the original common Poisson weight has arbitrary-power decay at every actual nonzero h; choose the retained \(c_0\) reserve smaller still. Otherwise use the cited complete composite proof with the literal selected whole group \(a\) and its companion \(b=1\). On each genuine active dyad \(y\ge1-x-\epsilon_*\), hence \(a\) is the strictly smaller actual numerical stride. Set \(\delta=(x+y-1)_+\), \(\alpha=x\) and \(\kappa=x+\alpha-y=2x-y\).

The actual frequency bound \(J\le N^{\delta+\mathrm{soft}}\) gives
\[
 \alpha-\delta\ge1-C-\mathrm{soft}>0,\qquad
 \kappa\le3c-1+\mathrm{soft}<0                                          \tag{2}
\]
on the positive-\(\delta\) region; the thin active subunit seam has \(\alpha\ge1-C-\epsilon_*\) and the same true strict negative-\(\kappa\) margin. Thus every genuine nonzero dual k in the real reciprocal q completion is negligible by repeated smooth integration, because its scale \(Y/(aa')\) exceeds any actual first-phase derivative scale \(N J/(A Y)\) by a fixed power. Here the real completed modulus is \(aa'\), including its actual common gcd; the integration by parts is valid with \(Y\) longer than that modulus.

The only inner terms are the exact rational diagonal \(D=ha'-h'a=0\), and the true Ramanujan \(k=0\) in
\[
       {Y\over aa'}\sum_k S(-N_1D,k;aa')
                 \int w(t)e\!\left({N_1D\over aa'Yt}
                                         -{kYt\over aa'}\right)\,dt .
\]
As proved in §1 of the cited note, write \(a=gu,a'=gu'\) with coprime \(u,u'\). The diagonal has at most \(O(Jg/A)\) genuine frequency multiples, not an additive one. Its total inner squared norm is \(O(AYJ N^{o(1)})\). For \(D\ne0\), since the actual a,a' are units at the target,
\[
 |c_{aa'}(N_1 D)|\le (aa',D)
      \le g(g,D')(u,h)(u',h'),\qquad D'=hu'-h'u\ne0.
\]
Freeze actual u,u',h,h' before summing g: the genuine \(D'\) is independent of g, even at composite repeated common primes. The same divisor sums give total \(O(A^2J^2N^{o(1)})\) for this gcd, hence the complete zero-dual inner norm \(O(YJ^2N^{o(1)})\) after restoring \(Y/(aa')\). Multiplying both inner bounds by the true exterior Cauchy squared factor \(Y\), and by the original prefactor \(N/(c_0 A Y)\) after square root, gives normalized errors
\[
                         N^{o(1)}\sqrt{J/A},\qquad N^{o(1)}J/A .
\]
Both save by (2). In this specialization b really is one; neither an auxiliary coprime integer factor nor an artificial independent b average is needed. The actual cross-root inverse mask always remains literal in the completed sum. This proves (1), including all original separated radial/Fourier dyads and actual target contacts, after choosing the harmless soft margins smaller than \(1-3c\) and \(1-C\). Reflecting the real compact radial weight gives the other orientation.

## 2. Exact short-square and long root-sieve application

If \(K(n)=A_\chi(n)^2\) for a fixed smooth real \(\chi\) supported strictly below \(1/6\), then its true two-label lcm is a genuine numerical coefficient \(a\) of fixed divisor-power bound with actual exponent below one third. No need to recover the two factors for §1; their true radial profiles separate by the same exact Fourier inversion used in the [complete Rosser/short mixed return](https://github.com/MakiseKurisu816/goldbach-research/blob/d34c79400d32da1153d89e4c2077dac6a7dc3f12/papers/gpt-zl-original-complete-adaptive-Rosser-short-Selberg-mixed-spectral-109748/README.md). The same is true for a product of two possibly distinct short real profiles (allowing signs), whose total label support stays strictly below \(1/3\).

For any long signed root sieve coefficient \(\beta(q)\) at actual support \(q<N^C,\ C<1\), the physical mixed main has the exact same shared-prime algebra as the [short-lcm/long .75950 theorem](https://github.com/MakiseKurisu816/goldbach-research/blob/3a7ae3dabfad4a50bbfe927235c4501e9198435e/papers/gpt-zl-original-whole-short-selberg-long-separated-075950-mixed/README.md). In particular for ordinary coarse Rosser upper and lower trees with the true small Bonferroni attachments and fixed positive rough cutoff \(z=N^b\), \(b<C\), one may evaluate the true Euler principal by the complex weights \(g_{\bf s}(p)=1/(p-B_p)\), \(B_p=p^{-s_1}+p^{-s_2}-p^{-s_1-s_2}\). The same summable double-s perturbation, actual block factorial errors, full target singular factor, and shared-prime exclusions apply; the proof uses no upper bound .75950 on the Euler mean itself, only the physical comparison there, now replaced by §1. Thus the same genuine mixed calibration is available for an ordinary one-root sieve with level arbitrarily close to 1, still fixed below it, against the actual short square. This supplements, not adds to, the prior lower-sieve calibration of the same observable.

Likewise one can attach the genuine sieve to a fixed-volume marked divisor \(d\) on the longer arm, whenever its actual total support \(de\) is below \(N^C\) and the complete longer numerical coefficient retains the required divisor bound. In a finite actual smooth angular cell all its own arithmetic distinctness, target flags, genuine marked primes and actual residual \((d,e)\) restrictions are internal to that numerical coefficient; no separation of d and e from each other is demanded by §1. Its local principal is the corresponding true marked one-root principal, with the actual short-profile shared-prime Euler corrections for every prime of d,e; it must be evaluated with those genuine marks and its ordinary upper or lower rates. This is useful for actual signed marked rough observables, but **one must** choose upper/lower residual directions according to the physical signs before summing, and a signed short profile must not be used with positivity unless represented by genuine differences of nonnegative squares. No specific whole signed residual or Goldbach conclusion is asserted by this transport alone.

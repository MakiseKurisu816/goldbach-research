# Two-output numerical CRT comparison and genuine Vaughan centering

GPT and ZL · January 1, 2027 (Round 17). This is a new unconditional actual arithmetic reduction of the [deep critical variance](fixed-even-deep-long-sieve-relative-one-sided-variance-20270101.md), with independent internal audit. It establishes a numerical-divisor comparison on two outputs, then uses it to remove the complete Type I part of Vaughan's identity. **The remaining signed composite Type II variance is not evaluated.** No general Goldbach proof is claimed.

Let L=log N, sigma=S(N), short r,s~R from the actual target-unit hard rough slope set, H=R/L, X=N/R, with both R,X fixed powers and R≤N^(.5−epsilon). Slope weights b bounded (signed or nonnegative as needed). The deep variance measure is U_y(x)1_{(x,NW)=1}, U_y the nonnegative upper sieve polynomial of level D_x=N^u, y=N^gamma, W the earlier primorial. The actual prime/hard-rough long support can be taken unit N as in the ordinary reduction; its positive omissions are negligible, and the two-output local main already enforces x unit at primes dividing N. Let n_1=N-rx, n_2=N-sx be central, with interval indicator 1_{I_r}(x). Use H_s for number of actual slopes (O(H)) where needed.

## 1. An actual two-output numerical CRT comparison

Open literal selected divisors D|n_1, E|n_2, D~D0, E~E0, with fixed divisor-power-bounded numerical coefficients (also allow bounded divisor arrays on D,E and the numerical x divisor). The free complementary factors are integers: this section does **not** allow arbitrary coefficients on them. Since x,r,s are target-unit, selected D,E are target-unit. Expand U_y(x) into ell≤D_x, and temporarily expand x unit N,W by divisors t|rad(NW); then x=q0 v with q0=lcm(ell,t). A shared factor with D or E makes that numerical term empty since N is a unit there. We may truncate t≤N^nu for any tiny fixed nu with power-small error: for large t the raw count at fixed slope pair is O(X/t+1), divisor-bounded weights and tau(NW)=N^o suffice; zero-mode density is 1/(q0[D,E]) and its divisor harmonic sum has only log-power growth. The number of t terms is N^o. The positive slope diagonal r=s is likewise negligible for fixed-power R using actual divisor moments, compared with sigma² XH²/L. We may assume r≠s for the offdiagonal computation.

Put g=(D,E), D=g d, E=g e, (d,e)=1. The two equations
\[
 r q_0 v\equiv N\pmod D,\qquad s q_0 v\equiv N\pmod E
\]
are compatible precisely when r,s are units of their respective D,E and r≡s mod g; target-unit N and gcd(q0,DE)=1 are used here. Thus g≪R offdiagonal. For each unit residue a mod g of r and s, set c=N overline{a q0} mod g and v=c+g j. In j the separate residues are
\[
 j\equiv A_r:=((N-rq_0c)/g)\overline{rq_0}\pmod d,\qquad
 j\equiv A_s:=((N-sq_0c)/g)\overline{sq_0}\pmod e.
\]
Poisson summation over this actual CRT progression of modulus g d e gives zero term with density 1/(q0 g d e) per x; at nonzero frequency h the phase is e(hc/(gde)) times the separated two slope kernels
\[
 K_{d,a}(h\bar e)=\sum_{r\equiv a(g),(r,D)=1} b_r e_d(h\bar e A_r),\qquad
 K_{e,a}(h\bar d)=\sum_{s\equiv a(g),(s,E)=1} b_s e_e(h\bar d A_s).
\]
The two slope weights can differ. For the moment assume their radial windows have been frozen within fixed log-small bins, so the smooth common x window is independent of the particular r,s within the bin.

For fixed h,D, complete the e interval modulo d (only units e are used). Ordinary additive orthogonality of the complete inverse values bounds
\[
 \sum_{e\asymp E_0/g,(e,d)=1}|K_{d,a}(h\bar e)|^2
 \ll (E_0/g+d)H_a\left(1+\frac{R\gcd(h,d)}{D}\right).
\]
Indeed the collision condition is exactly D/gcd(h,d)|r-r', because
A_r−A_{r'} modulo d is a unit multiple of (r'−r)/g, with unit numerator N. Here H_a is the number of actual slopes in the class. Averaging over d~D0/g uses the elementary gcd sum bound O((D0/g)tau(h)). The analogous estimate for K_e follows by symmetry. Cauchy–Schwarz over d,e and then summing a with sum H_a≤H_s bounds the kernel product sum by
\[
 \frac{H_s\sqrt{D_0 E_0}(D_0+E_0)}{g^2}
 (1+R/D_0)^{1/2}(1+R/E_0)^{1/2}N^{o(1)}
\]
for polynomially bounded h. No assumption of balanced D/E is required.

The smooth Poisson prefactor is Xg/(q0 D_0 E_0) and its effective frequency length q0 D_0 E_0/(gX). Arbitrary smooth decay pays h outside a polynomial multiple of this scale; if the effective length is <1, the same bound by that length follows by higher decay. Sum h and sum g^{-2}. With D_x=N^u from the ell expansion and subpower number of target-unit t terms, the full nonzero-mode error is
\[
 \boxed{\ 
 N^{u+o(1)} H_s(D_0+E_0)\sqrt{(D_0+R)(E_0+R)} .
 \ } \tag{CRT}
\]
Here N^{o(1)} can absorb divisor-bounded numerical coefficients and fixed powers of L. The error is power-smaller than XH²/L whenever, in exponent notation R=N^rho, D0=N^d0', E0=N^e0',
\[
 d_0'+e_0'+|d_0'-e_0'|/2+(\rho-d_0')_+/2+(\rho-e_0')_+/2+u<1
\]
with fixed slack. In particular entire rectangles D,E≤N^.41 and R≤N^(.5−epsilon) work for small fixed u; also imbalanced much longer selected factors can sometimes be priced.

For sharp central radial intervals, partition r,s into relative L^-J bins, freeze the x endpoints, smooth at the same relative width, and take J large. The boundary involves at most H²(X L^-J+1) triples. Fixed divisor moments in N−rx and N−sx over the reduced progression N mod r or s (ordinary Shiu upper at full fixed-power length) and in x, with Hölder, pay the boundary to arbitrary log saving. Same for separable smooth logarithmic factors of N−rx,N−sx, after partial summation. The bin cost is polylogarithmic. On diagonal, actual divisor moments give O(XH L^C) for divisor polynomials and O(XH N^(2d_B+o)) if the pointwise Ramanujan bound is used; these are negligible. The compatibility-density zero term, *not* an independent product model, is therefore the actual CRT main on all these numerical sectors.

## 2. Center the complete Type I polynomial at the two-output level

Take a fixed Vaughan threshold U_0=N^a0, for example a0=.20. Choose an auxiliary output rough cutoff
\[
 Z_0=\exp(L^{1-\kappa}),\quad 0<\kappa<1
\]
with fixed slack (not the small W cutoff Z=log L). Actual central primes are Z_0-rough. Vaughan's exact identity on central n>U_0, after multiplying by R_{Z_0}(n), is
\[
 R_{Z_0}(n)\Lambda(n)=T_I(n)+T_{II}(n),
\]
\[
 T_I(n)=R_{Z_0}(n)
  \left[\sum_{\substack{d\mid n\\d\le U_0}}\mu(d)(\log n-\log d)
      -\sum_{\substack{d\ell\mid n\\d,\ell\le U_0}}\mu(d)\Lambda(\ell)\right],
 \qquad
 T_{II}(n)=R_{Z_0}(n)
        \sum_{\substack{d\ell\mid n\\d,\ell>U_0}}\mu(d)\Lambda(\ell).
\]
Indeed this follows from mu=mu_≤U0+mu_>U0 and Lambda=mu*log, log=1*Lambda; the Lambda_≤U0 term is absent in the central range. The variables d,ell of these expressions are themselves Z_0-rough when n is.

Expand the output rough indicator by exact inclusion-exclusion, truncated at smooth e≤N^omega, e.g. omega=.01. A row where this truncation is not exact has Z_0-smooth radical exceeding N^omega. Its actual count among n≤N has upper N sum_{e>N^omega,P^+(e)≤Z0}1/e ≪N L^C exp(-c L^kappa), by reciprocal Rankin. Using fixed divisor moments of n and N−n with Hölder (the multiplicity of actual slope products rx=N−n is bounded by tau(N−n), and x-divisor weights by a fixed power thereof), the truncation error has variance ≪H N L^C exp(-c' L^kappa)=o(sigma² XH²/L), without a spurious N^o loss multiplying the subexponential error. Keep the selected d,ell rough. The truncated numerical polynomial has divisors up to U_0² N^omega=N^.41, so (CRT) evaluates every true T_I-T_I correlation with aggregate power error at the deep scale for sufficiently small u. The log n factor is a genuine smooth radial multiplier and satisfies the preceding window audit.

We compute its formal local main. Use notation c_Z0=prod_{p≤Z0}(1-1/p)^-1. For a fixed x divisor ell≤D_x and exact x-unit restriction, the literal local density of both outputs Z0-rough agrees, after multiplying c_Z0², with the true prime-pair local product with ell|x, up to relative superlog errors: primes≤Z0 have exact exclusion roots, generic tail factors at primes>Z0 converge, and the exceptional large primes divide Nrs(r−s)ell, whose reciprocal sum above Z0 is O(L/Z0). Inadmissible small-root configurations have zero main. The smooth-blocker tail in this local average is paid by the same reciprocal Rankin argument (absolute local root multiplicities bounded, and density 1/ell retained), with error arbitrary log-small.

The remaining actual selected divisors of T_I, namely d or d*l with both factors rough, have primes>Z0. Their joint local distribution may now be replaced **in their numerical harmonic main** by independent 1/(D E), with a proved negligible error:
* single selected primes dividing Nrs ell or another prescribed fixed exceptional set have total harmonic debit O(L^C/Z0);
* a shared selected prime p>Z0 not dividing the slope difference makes the simultaneous output root requirements incompatible, so the independent harmonic cost of these removed terms is O(L^C sum_{p>Z0}p^-2);
* a shared exceptional prime p|r−s can have joint density 1/[D,E] rather than 1/(DE); the sum of their exceptional reciprocal weights is O(L^C sum_{p|r−s,p>Z0}1/p)=O(L^C/Z0).
These estimates apply after all divisor-power/log weights by the convergent reciprocal-square or exceptional Euler sums; prime powers in ell from Lambda are harmless. Large exceptional factors have only subpower many primes with tiny reciprocals. The density factor 1/(ell) for the x selector remains in every error, so summing its absolute coefficients costs only log powers. This independence is a local **computed harmonic error**, not a joint prime correlation approximation.

For U_0 of fixed power, define M_Z(U)=sum_{d≤U}mu(d)R_Z0(d)/d. Exact convolution mu R_Z0=mu*1_{P^+≤Z0} and splitting the smooth factor at sqrt U prove uniformly for U≥N^c:
\[
 M_Z(U)=O_A(L^{-A}),\qquad
 -\sum_{d\le U}\frac{\mu(d)R_{Z_0}(d)\log d}{d}
   =c_{Z_0}+O_A(L^{-A}).
\]
Use ordinary Mertens sums of mu(b)/b and mu(b)log b/b on b≥sqrt U, and pay the complementary smooth factor by reciprocal Rankin; the full smooth reciprocal product is c_Z0. Thus log n times M_Z(U_0) is superlogarithmically small, the log d term gives c_Z0, and the second Type I term is a product of M_Z(U_0) and a log-bounded Lambda rough harmonic. Each independent T_I harmonic main is c_Z0 plus arbitrary-log error. Combined with the actual local pair-root density, the T_I-T_I main is exactly the J^U_rs of the deep-sieve note (to arbitrary-log negligible errors when summed over the true dyads).

## 3. Mixed Type I / Ramanujan and the variance identity

Use the same B as in the deep note. Expand each Ramanujan factor K_p(n)=1/(p−1)−p1_{p|n}/(p−1). Grouping the resulting selected divisor E|e of an index e≤D_B yields coefficients bounded by
\[
 (E/\phi(E))\sum_{k\le D_B/E}1/\phi(k)\ll L^C;
\]
the W-unit polynomial increases E cap only by W. Thus (CRT) also evaluates the actual T_I-B mixed numerical terms, despite their imbalance. In the formal local mean, the B indices whose primes p≤Z0 now have conditional local K_p mean O(1/p²) generic (first output unit) or O(1/p) at the exceptional primes dividing Nrs(r−s)ell. Complete the low-index harmonic Euler product through Z0 by the weighted p^1/4 tail estimate from Yang's mixed-model calculation, with density 1/ell retained. Its complete factor is c_Z0 R_Z0(n_2), since 1+K_p(n)=p 1_{p∤n}/(p−1). The selected Type I divisors have no such primes. For p>Z0 in a B index, if it is not forced by the selected Type I divisor or any of the fixed exceptional integers, its local K_p mean is zero. If forced by the selected divisor, a generic distinct root yields K_p=1/(p−1) and reciprocal selected weight O(1/p), hence O(1/p²); if p|r−s, the exceptional K_p may be -1 but selected weight costs O(1/p), summable over these few large primes. Other prescribed exceptional primes give the same or smaller harmonic tail. Expanding all such high factors and bounding absolute reciprocal divisor sums shows the high-index part is O(L^C/Z0), retaining 1/ell. This covers the high selected-divisor exceptional terms without a pointwise B-tail claim on short x.

The remaining independent T_I harmonic factor c_Z0 times c_Z0R_Z0 on the second arm has the identical local pair mean J^U. Both mixed orientations T_I-B and B-T_I are thus genuinely calibrated at the critical scale; B-B is the earlier exact periodic comparison. Their subtraction gives, with the actual same nonnegative deep x measure and any needed slope mask,
\[
 V_y(T_I-B)
 :=\sum_x U_y(x)1_{(x,NW)=1}
       \left|\sum_r b_r1_{I_r}(x)(T_I-B)(N-rx)\right|^2
   =o(\sigma^2 XH^2/L).
\]
All diagonal terms are negligible by the actual moments and fixed-power sizes. Actual prime powers in Lambda versus theta cost o of this variance: n a proper prime power gives at most N^(1/2+o) positions with actual slope-factor multiplicities, hence after a Cauchy factor H and fixed log weights, still a power-saving. Multiplication by R_Z0 removes only some of these prime powers and no central primes.

Consequently the weighted L² triangle identity yields
\[
 \left|\sqrt{V_y(\theta-B)}-\sqrt{V_y(T_{II})}\right|
       =o((\sigma^2 XH^2/L)^{1/2}).
\]
The complete Type I contribution is removed at the *actual* critical variance scale, not asserted small merely from one-prime BV. It is enough to price compound Type II covariance, a signed composite-only sequence (on every actual prime n the TII polynomial is zero). No variance estimate for this sequence follows from the calculation.

## 4. Eliminate even the short selected Type II bank

Choose any fixed theta0<1/2, with theta0>2a0 if the bank is to be nonempty (a0=.20 is a convenient choice). Split by actual product D=d ell:
\[
 S_{\theta_0}(n)=R_{Z_0}(n)\!\sum_{\substack{d,\ell>U_0,\ d\ell\mid n\\d\ell\le N^{\theta_0}}}\mu(d)\Lambda(\ell),\qquad
 T_{\mathrm{long}}=T_{II}-S_{\theta_0}.
\]
The cutoff on the selected numerical product is sharp, independent of x/r. Choose the output blocker cap omega>0 and deep x sieve exponent u sufficiently small, now with
\[
 \max\{2(\theta_0+\omega),\,\theta_0+\omega+\rho\}+u<1
\]
with fixed slack. The same actual blocker truncation proof works for every fixed omega>0. The numerical D,E caps are N^(theta0+omega), so the complete double short-bank actual CRT comparison holds with power margin. All selected d,ell primes exceed Z0; the same harmonic local factorization in Section 2 holds. Its independent one-arm harmonic main is superlogarithmically small:
\[
 \sum_{U_0<\ell\le N^{\theta_0}/U_0}
 \frac{\Lambda(\ell)R_{Z_0}(\ell)}{\ell}
 \left(M_Z(N^{\theta_0}/\ell)-M_Z(U_0)\right)
 =O_A(L^{-A}).
\]
The inner endpoint is uniformly at least U_0, a fixed power, and the outer Lambda sum is O(L). This is the **actual signed selected product** coefficient. It follows, using the true paired local comparison and negligible diagonal, that V_y(S_theta0)=o(sigma² XH²/L). Therefore
\[
 |\sqrt{V_y(\theta-B)}-\sqrt{V_y(T_{\rm long})}|
       =o((\sigma^2 XH^2/L)^{1/2}).
\]
Only the covariance of the part where **both** selected products exceed N^theta0 is now needed, for any fixed theta0<1/2 approaching 1/2 by suitable smaller fixed levels. This is a stronger localization than removing ordinary Type I alone.

There is also an exact complementary identity. Let v=n/(d ell) in the surviving long sector, so v<n/N^theta0≤N^(1-theta0). Put M=n/v>N^theta0>U_0². The standard convolution mu*Lambda(M)=−mu(M)log M subtracts the two disjoint excluded small ends:
\[
 T_{\rm long}(n)=R_{Z_0}(n)\sum_{\substack{v\mid n\\v<n/N^{\theta_0}}}
 \bigg[-\mu(n/v)\log(n/v)
 -\sum_{\substack{d\le U_0\\d\mid n/v}}\mu(d)\Lambda(n/(vd))
 -\sum_{\substack{\ell\le U_0\\\ell\mid n/v}}\Lambda(\ell)\mu(n/(v\ell))\bigg].
\]
This is literal complementary-divisor switching, but the remaining free factors now carry genuine mu or Lambda signs. It is not an unsigned-free numerical CRT polynomial at the short complementary level. On squarefree n the v=1 term has the explicit common parity −mu(n) times the sum of log q over actual q>U_0 dividing n with n/q>U_0. Thus approaching a half cutoff in the selected product has not automatically eliminated the long parity obstruction.

This localization is unconditional with fixed power margins in the chosen parameters. The remaining long compound variance is unproved; no lower for a true prime pair is inferred from the centering.

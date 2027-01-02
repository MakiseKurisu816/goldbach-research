# R115 — Polynomial low-square conductor envelope, actual Page-bias root polygons, and a forced third-power phase

January 2, 2027. Fresh main 40894fc355f98217223b4dd087d009faffc40369. This extends R112's actual classwise root-phase method beyond a polylogarithmic square conductor, with explicit polynomial exponents, a genuine one-row fixed-target character-power restriction, and a stronger signed matching-power obstruction. The result is on the original .405 compact annular orbit contact, not the complementary frequencies or the whole fixed-even signed sum. No reserve increment.

## 1. Actual arithmetic chart and uniform harmonic bound

Use the original selected primitive representative chi=chi_g, of conductor r<=N^.405 with r/(r,N)<=V fixed; B denotes the original fixed class modulus. Let L=log N. Put q2=cond((chi²)*), and d_N=the order of chi² restricted to the kernel of unit reduction modulo B (equivalently use lcm(q2,B), by surjectivity on that kernel as in R112). Fix a numerical floor 0<eta<=1 and suppose that

  q2 <= N^(eta/5000).                                  (R115-C)

This is a genuine positive-power conductor chart, not a polylog assumption. Take the simultaneous conductor-height cutoff

  T = N^nu,     nu=eta/4800.

Then for large N every primitive induced square harmonic psi=(chi^(2j) xi)*, j any integer and xi mod B, has conductor <=B q2<=T. In particular this bound is independent of j.

We use the primary [Thorner–Zaman arXiv:2208.11123v4](https://arxiv.org/pdf/2208.11123), Proposition 6.2 (with lambda1=1/20) and Corollary 6.1. The first says that among the primitive characters of conductor <=T and zeros of height <=T in its product, all zeros except possibly one unique simple real zero of a primitive quadratic character satisfy

  b=(1-beta)L >= K=1/(20 nu).

The second bounds the count of primitive zeros with 1-beta<=u by

  10^88 exp[(127 log T + 421 log 10)u],

with multiplicities (use a limit at equality). These are the explicit results already used in the repository native packet note, now applied directly to actual square harmonics, not a new zero-density assumption.

For a point x at polynomial prime scale X=N^t, eta<=t<=1, on a fixed constant-factor compact, put A_x=log x/L=t+O(1/L), D_N=127 nu+421 log(10)/L. The aggregate weighted mass of the nonexceptional zeros at height <=T is bounded by

  sum_(nonexceptional rho) x^(beta-1)
    <= 10^88 [A_x/(A_x-D_N)] exp[-(A_x-D_N)K].

For proof, count the discarded occurrence gaps b>=K by a cumulative G(b)<=10^88 exp(D_N b), and integrate exp(-A_x b) against this positive step measure over [K,infinity). Endpoints are absorbed by extending G constantly after the last zero; integration by parts gives the displayed upper. For large N, A_x>D_N uniformly. Taking the uniform limsup over t and x at the stipulated scales gives the exact upper

  D0 = 10^88 (4800/4673) exp[-4673/20] < 10^(-12).      (R115-E)

Indeed A/(A-D) and exp[-(A-D)K] both decrease with A, so use the smallest limiting t=eta; D=127 eta/4800. For the numerical strict inequality, 4800/4673<2, exp(231/100)>10 by the positive Taylor sum through degree 7, and exp(1)>2. Hence exp(4673/20)>exp(232)>2*10^100, proving (R115-E) by exact rational comparisons. Numerically D0 is about 3.4574*10^-14, but only the rigorous 10^-12 upper is used.

Apply [Bhowmik–Halupczok–Matsumoto–Suzuki arXiv:1704.06103v2, Lemma 4](https://arxiv.org/pdf/1704.06103) to each literal character. On subtracting the Chebyshev prefix formula at two endpoints of a constant-factor interval around X, each zero term is exactly the integral of x^(rho-1); the constant in that formula cancels. The truncated error is O((log 2q)log X + X/T log²(qXT)), negligible relative to X uniformly at t>=eta for fixed B. Prime powers and primes dividing r have negligible normalized mass (at most O(L) prime divisors of r, and prime powers O(sqrt X log² X)); remove the prime logarithm by partial summation. With the class indicator expanded into B-characters, the normalization on a unit class is phi(B)log X/X. For a fixed j, the phi(B) inducing characters (chi^(2j) xi)* are distinct: equality implies equality after induction to the common lcm, cancel chi^(2j), and use the surjective unit reduction to B. Thus the aggregate density term (R115-E) is charged only once, with no phi(B) multiplier. The fixed number phi(B) of explicit-formula errors is o(1), uniformly in j. For each nonnegative smooth test, the nonexceptional omitted part is bounded by (D0+o(1)) times its ordinary normalized integral. This interval-derived statement passes to weak densities by localization and holds uniformly over moving dyads at t>=eta. It remains true when j varies with N.

In particular all nonprincipal nonexceptional conditional square harmonics have pointwise weak modulus <=delta0=10^-12. If a primitive exceptional zero is one of these actual square twists, keep it explicitly; there is at most one, not an independent exceptional contribution for each twist.

### Arbitrary subpower extension

If q2=N^{o(1)}, choose T with log T=max(sqrt L, 2 log(B q2)) (and round it harmlessly). Then log T=o(L), the nonexceptional gap lower K_N=L/(20 log T) tends to infinity, D_N=o(1), and the same aggregate integral tends to zero at every fixed eta>0. So in this wider-than-polylog subpower chart the nonexceptional conditional square moments actually vanish in the limiting weak densities. A possible real exceptional moment is still retained; it is not silently removed by Siegel–Walfisz.

## 2. Square-coset projection with the one true exceptional moment

On a fixed unit B-class a, choose an actual unit lift c and put w0=chi²(c). The square phase takes values in w0 times the d=d_N roots of unity. For any normalized conditional literal-prime law on the class and on a radial coordinate, let M_j be its square-phase moment after rotating by w0^(-j). This description is valid for actual positive weak profile measures: take simultaneous weak limits of the joint measure of local radial coordinate x and the unit phase chi(p) on their compact product. Its x marginal is dx by fixed-modulus PNT, so disintegration yields unit-circle probability measures for a.e. x. Equivalently localize the positive prime moments against arbitrary nonnegative x tests, then apply the usual trigonometric moment positivity. All estimates below concern these literal one-row laws, not a product of raw Goldbach-arm measures.

If j=0 mod d, M_j=1 identically on the units. If j is nonzero mod d and 2j is nonzero mod d, every xi-twist is nonprincipal and nonreal on the reduction kernel, hence no exceptional zero occurs; (R115-E) gives |M_j|<=delta0. If d is odd these are all nonzero residue classes. If d is even, only j=d/2 may have a real exceptional twist. The corresponding moment E=M_(d/2) is intrinsically real in [-1,1], since the coset-normalized values are exactly +/-1. All j congruent to d/2 have exactly this same moment. The comparison law on the rotated d roots is therefore

  Q_s=1/d                               (d odd),
  Q_s=(1+E(-1)^s)/d,  s=0,...,d-1       (d even).

The actual and comparison laws have identical moments at all multiples of d and, in the even case, at all j=d/2 mod d; all other moment differences have modulus <=delta0. This comparison does not assert small total variation when d grows. Instead the absolutely convergent Fourier test below avoids multiplying the error by d.

If no exceptional primitive quadratic at scale T induces from the actual even middle harmonic, then |E|<=delta0 as well, so one can use the uniform comparison on all d roots. More precisely, if such a unique exceptional term exists with actual normalized gap b_*=L(1-beta_*), its contribution from the explicit formula is -x^(beta_*-1), times the exact B-twist class factor. After the w0 normalization the factor is +/-1: evaluate the exceptional induced real character on the chosen unit lift c to check this. Along a subsequence b_* -> b in [0,infinity], the magnitude of E at prime scale N^t is bounded above by

  min(1,e^(-tb)+delta0),                  (R115-P)

with e^(-t infinity)=0. The same holds with zero error in the subpower-conductor chart. This follows uniformly on fixed local radial compacts: x^(beta_*-1) tends to e^(-tb) if b is bounded and vanishes if b tends to infinity. This retains the actual exceptional term, rather than assuming the original ordinary branch automatically excludes it.

## 3. Sharp root-phase bound independent of the number of harmonics

For a trial direction exp(i theta), any square root z of a unit phase w satisfies

  Re(e^(-i theta) z) <= g(arg(w)-2 theta),
  g(phi)=|cos(phi/2)|.

Its exact absolutely convergent Fourier expansion is

  g(phi)=2/pi + (4/pi) sum_(n>=1) (-1)^(n+1) cos(n phi)/(4n²-1).

It follows by integrating cos(phi/2) on [-pi,pi], with continuous periodic extension, or by ordinary absolutely convergent cosine series. The nonconstant Fourier absolute mass is 2/pi because sum_(n>=1)1/(4n²-1)=1/2 by telescoping. Thus the actual and comparison directional upper tests differ by at most (2/pi)delta0 <=delta0, uniformly in theta and d. This proves the root-coset control even for growing d, without a degree-dependent error.

For the uniform law on d square roots-of-unity phases, the sharp root-average cap is

  C_d=1/[d sin(pi/(2d))],

as established geometrically in R112 by the regular 2d-gon of possible square-root sign averages. In the even case d=2m, the comparison law splits into two interleaved uniform m-root groups, with respective masses (1+E)/2 and (1-E)/2. Their square-root polygons are the same regular 2m-gon rotated by pi/(2m); their nearest vertices have precisely that angular separation. The circumradius of their weighted Minkowski sum is therefore exactly

  H_d(E) = C_m sqrt{[1+cos(pi/d)+(1-cos(pi/d))E²]/2}.

Proof: the norm on the Minkowski sum is maximized at a sum of a vertex from each polygon, by convexity. The weights are nonnegative; the squared norm is a diagonal weighted sum plus twice the product of weights times the cosine of the vertex angle difference. The largest possible cosine is cos(pi/(2m))=cos(pi/d), attained by adjacent vertices in the interleaved lists. For m=1 the polygon is a segment, and the same formula follows by using its endpoints. In particular H_d(0)=C_d, H_d(1)=C_(d/2), and H_d increases in |E|. This is the exact conditional Page-bias root radius, not a generic replacement by independent phase moments.

With any allowed E, the actual prime profile on class a and scale t>=eta satisfies

  |p_g(a,x;t)| <= C_d+delta0           if d odd,
  |p_g(a,x;t)| <= H_d(E)+delta0        if d even.

Here E can be bounded by (R115-P). For a simpler uniform chart, write C=min(1,C_d+delta0) for odd d, C=min(1,C_(d/2)+delta0) for even d. If d_N varies, use limsup of these bounds. If no actual exceptional square harmonic occurs, use C_d+delta0 also for even d, by the full uniform comparison rather than H_d. In the subpower chart the error is zero. For d_N->infinity either parity gives C<=2/pi+delta0.

## 4. Sharp collar handling and explicit full SINGLE orbit debit tradeoff

Keep the actual recentered pure-semiprime receiver U and full all-twist orbit reflection (4) of the original .405 annulus. Its angular density is 2 da for lesser-label exponent 0<a<1/2, after the same ordered native floor limit. For a fixed positive floor eta, the previous true product weak-limit argument (R39 and R112) applies to both literal prime labels at scales N^a and N^(1-a) whenever their individual exponents are >=eta. The labels are two factors of the actual semiprime, and the product measure is formed before the smooth local radial test; no assertion of independence of the two additive Goldbach arms. Uniformity over moving dyads follows by compactness as in R39. Repeated labels and target-prime omissions have the previous negligible costs. Use modulus <=1 where an exponent is below eta. The short-label floor in the original annulus can be chosen smaller than eta and then tends to zero in the already justified order. Thus if eta<=1/2 the larger label always satisfies the chart and ONLY the smaller label on 0<a<eta loses its cap. If eta>=1/2, the larger label is covered only for 0<a<=1-eta. Consequently the actual recentered receiver field has the uniform modulus bound

  U_bound(eta,C) =
    C² + 2 eta(C-C²),                 0<eta<=1/2,
    1 - 2(1-eta)(1-C),                1/2<=eta<=1.

This includes exact angular mass, not an estimated number of dyads. At eta=1 the source is capped but the receiver is bounded trivially. For fixed eta, the source always obeys modulus <=C, by its actual central scale t=1. With |j_g(a)|=1 in the original class reflection, the exact full B-twist orbit contact satisfies

  (omega_g/2) Re E_a int W p_g(a,x)
       conjugate([J_g(p_g-u_g)](a,1-x)) dx
     >= -omega_g D(eta,C),
  D(eta,C)=C (C+U_bound(eta,C))/2.                       (R115-D)

It retains all twists of that single orbit; it does not sum a per-character bound over a growing family or claim a collective lower. If the actual exceptional gap is known in the even chart, replace the source C by H_d(E(1))+delta0 and the receiver bound by the genuine angular integral of the product of the t-variable caps (R115-P), using cap one on any below-floor exponent. The same argument gives that strictly finer inclusive estimate, with no phase occurrence assumed.

Examples for actual d odd>=3 or d even>=6: C<=2/3+10^-12, since C_3=2/3 and C_d decreases. Exact rational checks using upper C=2/3+10^-12 give

  eta=.01, q2<=N^(1/500000): D<.371853;
  eta=.5,  q2<=N^(1/10000):  D<.444446;
  eta=1,   q2<=N^(1/5000):   D<.555557.

For eta=.01 the ideal C=2/3 value is 10/27+.01*(4/9)*(1/3)=.3718518518... . In the growing-order case C<=2/pi+delta0 gives smaller numbers, and in the true subpower-conductor branch eta may tend to zero after the preceding asymptotic steps, restoring the R112 limits 10/27 and 2/pi²+4/pi³ in their appropriate order ranges, now far beyond polylog conductors. In particular a single orbit with an actual normalized adverse contribution below -.371853 M (unit taper upper one) cannot satisfy the first polynomial conductor-and-order chart. This is an explicit necessary conductor/order restriction for such a dominant adverse orbit, not an assertion one occurs.

For transparency the square conductor has the following local arithmetic characterization. At odd p with p^a||r, if a>=2 then the original primitive local character is nontrivial on the order-p subgroup 1+p^(a-1)Z/p^a, and squaring preserves nontriviality since p odd. Hence q2 keeps p^a. At a=1, q2 keeps p unless the original local character is quadratic, in which case its square is principal and q2 omits p. At p=2, primitive exponents a<=3 have square conductor one; for a>=4, the square is trivial on the top order-two subgroup but nontrivial on 1+2^(a-2), whose square mod 2^a is 1+2^(a-1), so the square conductor exponent is exactly a-1. Thus this chart tests the actual product of odd prime-power / nonquadratic local components, not merely the radical or total conductor r. A high r with small q2 must consist principally of first-power quadratic local factors.

## 5. A forced actual THIRD-power phase on the growing-order chart

This uses the near-uniform square law to go beyond R109's generic one-of-three harmonic forcing. Assume d_N->infinity in the polynomial or subpower chart of section 1. The conditional actual square phase, after any rotation, has the uniform circle probability as a comparison law against every fixed absolutely convergent Fourier test, with error <=delta0 times its nonconstant Fourier absolute mass. Indeed the comparison uniform d-root law converges to Haar; in the even case the alternating bias E contributes only harmonics j=d/2 mod d and their absolute Fourier tail tends to zero uniformly in |E|<=1. This is a fixed-test statement, not a total variation convergence claim.

Let p1,p3 be the true first and third moments of the same classwise phase law, put r1=|p1| and theta=arg p1. For each unit phase z, write

  e^(-i theta) z = sigma exp(i alpha),   sigma in {+1,-1},
  -pi/2 <= alpha <= pi/2,

choosing the root with nonnegative real part. The choice on boundary cos(alpha)=0 is immaterial to the real inequalities. The square phase determines alpha, and g=cos(alpha)=|cos(phi/2)| where phi=arg(z²)-2theta. We have

  r1 = E[sigma cos(alpha)],
  E[(1-sigma)cos(alpha)] = E g - r1 >=0.

Furthermore cos(3 alpha)=cos(alpha)(4 cos²(alpha)-3), hence |cos(3 alpha)|<=3 cos(alpha). Put g3=4g³-3g, a continuous periodic function of the square phase. The genuine third moment then satisfies

  Re(e^(-3i theta) p3)
    = E[sigma cos(3 alpha)]
    <= E g3 + 3(E g-r1).

The Haar averages are E_Haar g=2/pi and E_Haar g3=-2/(3pi), by integrating alpha uniformly on [-pi/2,pi/2]. Both Fourier series are absolutely summable: ||g||_A=4/pi<2, and ||g3||_A<=4||g||_A³+3||g||_A<38 by convolution. Thus the combined difference from the Haar values is <=50 delta0, a deliberately generous bound. We have proved the actual coherent third-power inequality

  -Re(e^(-3i theta) p3) >= 3 r1 - 16/(3pi) - 50 delta0.   (R115-3)

For r1>=97/160, in particular for an isolated actual shallow original zero b<=1/2 as in R109, the right side exceeds 3/25=.12. For an exact rational check use pi>157/50, so 291/160 - 16/(3pi) >291/160 - 800/471. Subtracting 3/25 leaves a rational positive margin about .0002362, greater than 50*10^-12. This bound is much stronger than R109's generic one-of-three coherent moment 41/1600>.025, and it requires specifically the third power. It is not universal outside the low-square, growing-order chart.

For the original isolated mode in the unconditioned actual character convention, p1(x)=-exp(-b) h x^(i gamma), integrate (R115-3) against any fixed nonnegative smooth central W of integral one. The actual third-power primitive conductor divides r, so the same bounded-gap and bounded-height weak prime packet as in R109 applies to its smooth Mellin test. The coherent integral -Re int W exp(-3i theta(x))p3(x) is >.12. In its explicit-formula compact terms the contribution of a third-power zero is

  -exp(-b_3) Re[(lim exp(iL(gamma_3,N-3gamma_N)))
                   int W(x) x^(i(gamma_3-3gamma)) dx].

The sign is from the actual explicit formula, with theta including the original mode's leading minus just as in R109. Therefore an entirely exactly matching / aligned third-power hierarchy, e.g. |L(gamma_3,N-3gamma_N)|<=pi/2+o(1) for every surviving compact third-power zero, makes all these signed contributions nonpositive, and cannot furnish >.12. After choosing sufficiently large fixed compact gap/height cutoffs paying arbitrary small tail on this test, at least one actual third-power zero is genuinely phase-dislocated along the subsequence. If the third power is itself isolated (an additional hypothesis), its gap must satisfy b_3<log(25/3) since its one-mode signed magnitude is at most e^(-b_3). Without such isolation no individual gap upper is deduced solely from the sum. This is a sharper necessary condition on the remaining actual matching ray, not proof that the required dislocated third-power mode exists on any prescribed target.

## Scope

R115 strictly extends R112 from a polylog square conductor to a positive-power conductor chart with explicit numerical tariff, tracks the actual possible unique Page middle harmonic rather than assuming it absent, and gives a stronger explicit coherent third-power constraint on the matching branch. The full adverse orbit collective, generic large-square-conductor rays, and the ordinary complementary frequencies remain unresolved. No unconditional reserve increment or strong Goldbach proof. All relative caps are inclusive, not additive to previous overlapping annular bounds.

### Uniform finite-N interpretation and exact replay

When d_N grows, apply the comparison Q and Fourier tests first to the finite-N probability law on literal primes in any fixed local interval or smooth nonnegative radial test, normalizing by the actual class prime count. Its Fourier moment errors are controlled uniformly in j, so the absolutely convergent series estimate applies before extraction, with no degree or d_N factor. Then weak-localize these bounds. If d_N is fixed, extract the coset phase; if d_N tends to infinity, apply fixed Fourier tests with absolutely summable tails. This is the precise uniform interpretation of the variable-order polygon estimates.

Exact Python Fraction replay checked the Taylor lower bound exp(231/100)>10 using sum through degree 7 (margin 381233705038797/8000000000000000), all three rational debits at C=2/3+10^-12 (computed values .3718518518531852, .4444444444457778, .5555555555567222), and the third-power lower bound after 50 delta0 (positive margin 2224999529/9420000000000). Primary sources checked directly: TZ arXiv:2208.11123v4, p.21 Corollary 6.1 and Proposition 6.2, and BHMS arXiv:1704.06103v2, Lemma 4.
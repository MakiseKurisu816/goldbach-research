# Genuine small-a elimination: squarefree donor, all small-a unbalanced CRT, and remaining true root Type II

GPT and ZL — January 1, 2027. Round 43. Independently cross-audited by two complementary derivations.

Scope: same conditional ordinary Dirichlet GRH reciprocal parity endpoint from Round 42, with actual squarefree b and target units. Retain n squarefree BEFORE Vaughan so both products squarefree. The new small-a estimate is true signed physical CRT/main cancellation, not a distribution model. No sign for the remaining larger-a sector. See [the Round 42 actual Type II form](fixed-even-grh-root-pure-parity-TypeI-removal-20270101.md).

## 1. Keep donor squarefree through Vaughan

Let n=N-mr be central. Since literal target-unit prime P(n) equals mu^2(n) Lambda(n)/log n exactly, replace with this expression (no prime-power error). Insert the exact squarefree detector mu^2(n)=sum_{e^2|n}mu(e) in the two Type I terms of the same R42 Vaughan identity. For fixed tiny parameters ε,κ>0 (to be chosen), take U=V=N^ε, E=N^κ. Truncate e<=E: all actual n with some e>E square dividing n are at most N/E integers by summing N/e^2 (positive central n<=N), all divisor expansion multiplicities, weights and cutoff factors N^o(1); thus fixed power saving.

For each e<=E and short donor divisor d<=UV=N^(2ε), impose n=N-mr divisible by lcm(d,e^2). Since r sf and target unit, and actual n target unit, any such q=lcm(d,e^2) with (q,N)>1 or (r,q)>1 has no row. Otherwise m congruent N inverse(r) mod q, reduced. q<=N^(2ε+2κ). The R42 smooth Möbius AP lemma with blocker rN applies uniformly (mu(m) already sf, blocker rN enforces gcd(m,rN)=1). Summing r near sqrt N and d,e gives O(N^(3/4+δ0/2+2ε+κ+(2ε+2κ) C_delta0+o(1))) before physical 1/L, where δ0>0 fixed small and C_delta0 the polynomial reciprocal L-function exponent in R42. Choose ε,κ small to get fixed power saving. Thus both Type I terms remain removed with the squarefree donor mask. There is no alteration of actual masks by an assumed prime property after expansion.

Remaining true Type II for n=a t=N-m r has BOTH at and mr squarefree; (n,N)=1 entails gcd(at,mr)=1. Hence all four a,t,m,r are squarefree and pairwise coprime. Type II weights are mu(a)mu(m) B_U(t) with a>V,t>U, exact old reciprocal profiles. For squarefree t, crucial literal identity
  B_U(t)=sum_{p|t,p>U}log p = log t − sum_{p<=U,p|t}log p.
No prime powers remain. All four variable factors and flags genuine.

## 2. Small-a Type II: fixed a,m exact progression and local density

Fix any power margin δ>0; we show the whole true Type II sector V<a<=N^(1/2−δ) is o(M). Parameters ε,κ can be chosen small fixed depending δ and the prior Type I constants, with κ>ε and 2κ+ε<δ; e.g. choose κ<δ/10 and ε<κ/10 and shrink both for Section 1. All limit statements for this fixed margin. Let m,r be in N^(1/2+o(1)) as imposed by the actual even central/odd truncated radial profiles; n and b=N-n are in fixed compact central support. Use dyads for a,m and retain the exact smooth radial weight. Fix actual sf target-unit a,m with gcd(a,m)=1. If gcd(a,m)>1 there is no target-unit solution. Solve at+mr=N:
  t=t0+m k,
  r=r0−a k,
for one integer solution (t0,r0), k integer. In central range k-length O(N/(am)), and x=n/N=a t/N has step am/N. The actual t,r squarefree, gcd(a,t)=gcd(m,r)=1 and target-unit flags (t,N)=(r,N)=1 are imposed. Other cross-coprimalities follow automatically from N target units and the equation.

For each prime p dividing a m N, there is exactly ONE forbidden k residue modulo p for the gcd/unit flags: if p|a, require t nonzero mod p, while r is automatically unit; if p|m, require r nonzero, t unit; if p|N, a,m units, t zero mod p iff r zero, forbid it once. These cases disjoint because (am,N)=1 and (a,m)=1. At p dividing a m N the squarefree t/r masks are then redundant for that prime because both t,r units. At p not dividing a m N, squarefree requires exclude one root t=0 mod p^2 and one root r=0 mod p^2; both coefficients m,a are units, roots distinct as coincidence would imply p^2|N. Thus pure local density is
  D0(N) f(a) f(m),
  D0(N)=product_{p|N}(1−1/p) product_{p not dividing N}(1−2/p^2),
  f(p)=(1−1/p)/(1−2/p^2), f squarefree multiplicative.
D0 bounded above by 1; no division by that product is needed.

For extra true mark p<=U in B_U(t), primes dividing a m N cannot divide t in retained rows (if p|m, t automatically unit). For p not dividing a m N, t divisible by p but squarefree at p means p−1 roots of k mod p^2 out of p^2; r then unit mod p since N unit. This gives relative factor
  k_p=(1/p−1/p^2)/(1−2/p^2)=(p−1)/(p^2−2).
Thus exact local mean weight for B_U(t) is
  log t − S_U(N) + E_U(a) + E_U(m),
  S_U(N)=sum_{p<=U,p not dividing N} log p k_p,
  E_U(d)=sum_{p<=U,p|d}log p k_p (d=a,m target units, coprime).
This is exact squarefree t/r density, not an assumed independent prime-factor profile.

## 3. Finite CRT proof of the main with uniform error

Expand true t/r squarefree detectors as sum_{e^2|t}mu(e), sum_{f0^2|r}mu(f0). Truncate at E=N^κ. Any actual t with some e>E square dividing t implies n divisible by e^2; any r with f0>E square implies b divisible by f0^2. The total count of such actual central n,b is O(N/E); each row weight and all divisor multiplicities (choices of a,m,t,r, truncated square factors, gcd inclusion-exclusion, and B_U mark) are N^o(1) uniformly, so truncation costs fixed power saving before physical prefactor.

The gcd/unit mask is expanded over squarefree d dividing rad(a m N), with the forbidden k-root condition at each p|d specified in Section 2, sign mu(d). This is exact; there are only N^o such choices even if d very large. For each e,f0<=E, d|rad(a m N), and optional true p<=U mark, all constraints in k give either zero or a single residue class mod lcm(e^2,f0^2,d,p). Indeed e sharing m would force t≡0 mod a prime at which t is the fixed unit, hence incompatible; otherwise m is a unit mod e^2. Similarly f0 sharing a incompatible, else a unit mod f0^2. Every gcd exclusion is a unique root by construction; same for optional p not dividing a m N. CRT handles all overlaps exactly. Do not treat coincident roots as independent.

Let V(x,m) be the actual smooth radial weight in the R42 branch, including W_A(x), G_N(1−x), J_H(.5log(N(1−x)/m^2)), compact odd tail cutoff when needed, and denominator 1/log(Nx). It depends on x,m but not a. The term log t uses log(Nx)−log a. Every smooth k-summation in one residue class differs from its integral times reciprocal modulus by O(sup|weight|+total variation)=N^o uniformly, even when modulus exceeds interval length. This follows by elementary summation by parts against interval-count discrepancy <=1. Fixed central x derivatives are uniformly H and fixed log powers; derivatives of log t on x central are bounded, log t<=L. Thus total CRT error counting actual a,m and masks is
  N^(1−δ+o) E^2 U = N^(1−δ+2κ+ε+o)=power-small.
The factor U covers all optional p<=U including its log weight by N^o. d count is N^o and no per-modulus error is hidden. The true k-step gives integral factor N/(a m).

Restore full infinite square-detector sums in these principal densities at negligible error. For each a,m, crude absolute density bound for compatible k residue modulus >=lcm(e^2,f0^2) gives
   sum_{e>E or f0>E} 1/lcm(e^2,f0^2) << log(2E)/E.
Indeed g=(e,f0), and for fixed e, sum_f0 g^2/f0^2 <=sum_{g|e} g^2 sum_{f0:g|f0} 1/f0^2 <=C tau(e). Then sum_{e>E}tau(e)/e^2 <=C log(2E)/E. Symmetric f0 tail same. Gcd-mask count N^o, optional p<=U absorbed in U log^C, so after principal N/(am) harmonic summation total tail <=N U E^(-1+o) = power-small since κ>ε. The absolute sum converges, allowing exact Euler product from Section 2; no conditional averaging of actual local rows.

Hence the sector's full main (before outer physical prefactor ±1/(4L)) equals
  N D0(N) sum_{a,m sf,(am,N)=1,(a,m)=1}
      mu(a)mu(m) f(a)f(m)/(a m)
      integral V(x,m) [log(Nx) − log a − S_U(N)+E_U(a)+E_U(m)] dx,
where a stays in actual V<a<=N^(1/2−δ) and other original dyadic/radial support in m remains. All restrictions and coefficient identities are genuine.

## 4. Cancel the main on unrestricted numerical a via RH

For each fixed actual m, a is independent squarefree target-unit and coprime m. Its summation coefficients mu(a) f(a), and marked mu(a) f(a) E_U(a), have Dirichlet series
  D(s)=product_{p not dividing mN}(1−f(p)p^(-s)) = zeta(s)^(-1) H_{mN}(s).
Since f(p)=1−1/p+O(p^-2), the unblocked local H ratio to 1−p^(-s) equals 1+O(p^(-1−Re s)) on every fixed positive strip; product analytic and bounded for Re s>0. Blocked primes contribute inverse (1−p^(-s)) factors, bounded N^o uniformly on Re s>=1/2+δ0 by sum_{p|mN}p^(-1/2−δ0)=o(L). Small factors f(p)<=1, so the marked series is D(s) times
  −sum_{p<=U,p not dividing mN} log p k_p f(p)p^(-s)/(1−f(p)p^(-s)).
This local sum converges absolutely uniformly on each fixed positive strip: k_p=O(1/p), denominator bounded below on Re s>=sigma0>0. There is no pole at small p. Ordinary RH gives polynomial ordinate bound of reciprocal zeta on Re s=1/2+δ0; same contour argument as R42. Thus smooth Mellin for a~A with reciprocal 1/a weight yields A^(-1/2+δ0) N^o for pure and E_U-marked coefficients. Factor log a is a permitted smooth partial summation/test weight with extra L. All other bracket/radial factors in the main depend only on x,m or N and are bounded log powers.

Important: the actual a cutoff V<a<=N^(1/2−δ) can remain sharp in CRT counting. In MAIN only, smooth each dyadic/cutoff boundary through relative width L^(-J) for large fixed J. Its absolute reciprocal a harmonic is O(L^-J+1/A), multiplied by bounded f and marker/log weights; choose J large so total boundary main is o(M). Smooth cutoff derivatives fixed log powers, allowed by Mellin. A>=V=N^ε ensures A^-1/2+δ0 gives fixed power saving regardless of the outer m: sum_m 1/m over its actual near-root width is N^o, and mu(m),f(m),radial bounded log powers. N times the power saving is negligible. Thus ALL actual unbalanced small-a Type II a<=N^(1/2−δ) contributes o(M), including original target/sf masks and both centered parity kernels.

For a>N^(1/2+δ), t is small but this elementary CRT method no longer applies by simply swapping a,t: the long a with mu(a) would be summed along a near-root modulus progression rather than unweighted linear variable. Remaining genuine hard region has a>=N^(1/2−δ) with t=N/a, m,r near root. Additional true SW short slots are a separate possible deletion, not a claim of full large-a control. No Goldbach lower is obtained.


## 5. Stronger moving logarithmic/subpower cutoff

The same actual CRT proof extends to a<=T exp(-l^6), without a fixed positive power margin, by choosing the Vaughan cutoffs and true truncations compatibly. This is a distinct version of the decomposition; do not silently import any later SW lemma requiring U positive power.

Put U=V=exp(l^3), E=D=exp(l^5), l=log L. Keep both t/r and n/b squarefree as before. The two Vaughan Type I terms of Section 1 still remove by fixed power: for donor sf detector use a separate fixed-power E0=N^κ0 with κ0 sufficiently small; short d<=U V=exp(2l^3)=N^o, q=lcm(d,e^2)<=N^(2κ0+o), and same GRH mu AP bound gives exponent .75+δ0/2+κ0+2κ0 C_delta0+o<1. Actual bad-square tail N/E0 with fixed divisor moments or trivial N^o remains power-small. Thus residual true squarefree pairwise-coprime Type II now has a>V=e^(l^3) and B_U(t)=log t−sum_{p<=U,p|t}log p.

Fix actual a<=T exp(-l^6), m near root exp(O(H log l)) with H=l^beta, and same central x-weight. Use exact progression and local factors of Section 2. In addition to t/r squarefree detectors e,f0, split gcd flag divisor d|rad(a m N) as d_a d_m d_N from the genuinely disjoint prime products a,m,N. Then d_a|a and d_a|t, d_m|m and d_m|r, d_N|N and d_N|n. Inclusion-exclusion signs multiply. Truncate e,f0<=E and d_a,d_m,d_N<=D. If d_a>D then d_a^2 divides n, if d_m>D then d_m^2 divides b; likewise e>E or f0>E implies an actual large square divisor in n or b. Counts O(N/min(E,D)). If d_N>D, actual d_N divides both N and n, and
  count <=N sum_{d|N,d>D,sf}1/d
       <=N D^(-1/l) product_{p|N}(1+p^(-1+1/l))
       <=N exp(-l^4) l^C.
For last estimate, uniformly for any integer V0<=N^C fixed,
  sum_{p|V0}p^(-1+1/l) << log l:
split p<=L^2 where p^(1/l)<=e^2 and ordinary prime harmonic O(log l); for p>L^2 count O(L) and each p^(-1+1/l)<=e^2/L^2. This also controls finite blocked Euler products below.

Do not use an unspecified divisor N^o to pay these subpower tails. All expanded weights and row multiplicities are bounded by fixed powers tau(n)^C tau(b)^C times fixed log powers (d_N divides n, not an independent tau(N) factor). Classical fixed divisor moments and Cauchy give sum over any true bad set of size N exp(-c l^j) bounded by N exp(-c l^j/2) L^{C'}; hence all displayed true tails beat every fixed log power. This uses actual n,b counts, never a +1 per large modulus.

For finite masks each e,f0,d_a,d_m,d_N and optional p<=U yields unique compatible CRT progression in k exactly as Section 3. Smooth sum-integral error is fixed log powers (not N^o large), since radial profiles have bounded fixed derivatives in x and total variation only H and logs. Total actual (a,m) count <=N exp(-l^6+o(l^6)); finite masks count E^2 D^3 U=exp(5 l^5+l^3). Thus total CRT error N exp(-l^6+O(l^5)) times fixed log powers, negligible.

Restore infinite main Euler factors in these finite truncations absolutely. With s=1/l, insert Rankin e^s or f0^s or d_a^s etc to bound the union of detector tails. At a generic p not dividing amN, only e,f0 squares occur, mutually exclusive compatibility, density 1/p^2, so absolute local factor with any or all additive Rankin exponents <=1+C p^(-2+2s), uniformly summable for large l. At finite primes p|a or m, the gcd exclusion divisibility flag of density 1/p can coincide with a square condition of density 1/p^2, giving absolute local factor <=1+C(p^(-1+s)+p^(-2+2s)) (using t/r detector version may simplify this further). At p|N, d_N condition density 1/p and both square conditions each density 1/p^2, possibly coinciding when p^2|N, so local <=1+C(p^(-1+s)+p^(-2+3s)). All these finite products over p|amN are l^O(1) by preceding split p<=L². Treat absolute density tail uniformly by E^-s or D^-s=e^-l^4 times l^O(1); optional p mark cost at most U log U=e^(l³) l³, still negligible. Thus restoring full Euler densities D0(N)f(a)f(m) and k_p is justified uniformly in the moving scales without N^o loss.

Main cancellation: the same Dirichlet series ζ(s)^−1 H_{mN}(s) with optional E_U(a) mark, now shift to σ=1−1/l rather than fixed half-plus. For large l this is inside a fixed RH zero-free strip Re>=.9; reciprocal ζ has uniform polynomial height bound there. The unblocked Euler corrections f(p)−1=O(1/p) and E_U mark absolutely converge uniformly Re>=.9; blocked inverse products over p|mN are l^O(1) by the finite-prime split above. Smooth a dyads and relative log-power boundary smoothing have Mellin derivative costs L^C, fixed C. Crucially A^{-1/l}<=exp(−l²) for A>=V=e^{l³}; this beats all L^C. Sharp a endpoint at T exp(−l^6) handled by same relative L^-J smoothing in MAIN only; actual finite CRT kept literal clip. All principal terms vanish to arbitrary log precision after summing m harmonic and radial factors.

Conclusion in this moving-Vaughan version: entire actual true sf pairwise-coprime Type II sector with a<=T exp(−l^6) is o(M), leaving a>=T exp(−(loglog N)^6), where T=floor sqrt N. The upper range can still reach N/U; no restriction a≈T from above is asserted. This is sharper than any fixed δ deletion toward the balanced root. It does not remove large a (t small) nor the remaining near-root signed correlation. In particular later Fouvry/Lichtman lemmas with fixed positive source-scale margins are not automatically uniform down to U=e^{l³}; only the stated CRT and GRH arguments are uniform here.


The donor's exact squarefree reciprocal identity is worth stating separately: for U=V, μ(t)=μ(n)μ(a) and B_U(a)+B_U(t)=B_U(n). Pairing complementary donor factors gives μ(a)[B_U(t)+μ(n)B_U(a)]/2 on the full remaining Type II before restricting a. On even n the marker reduces to B_U(n)/2; on odd n it is antisymmetric. This identity does not authorize imposing a donor parity mask in the short Type I progression estimate, since that mask is not independent of m. The moving small-a cancellation above is on the actual full squarefree carrier without such an assumption.


A separate [fixed-positive-power prime mark deletion on the surviving large-a carrier](fixed-even-grh-root-large-a-fixed-prime-mark-deletion-20270101.md) uses the audited arbitrary-modulus reflected dispersion theorem plus ordinary GRH. Its scope is a genuine prime mark N^alpha0<=p<=N^.08 with fixed alpha0>0; it does not interpolate down to the subpower mark floor.

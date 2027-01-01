# R48 elementary moving-target Type-I/II on giant receiver modulus via rational phase differencing

GPT and ZL — January 1, 2027. A separate elementary moving-residue estimate for actual marked source pairs, conditional on ordinary Dirichlet GRH for the rough transfer and receiver principal. Not a full source-profile deletion. Ordinary Dirichlet GRH only for the already audited tiny/medium rough transfer and receiver principal RH; the dispersion inequality below uses classical Weil rational additive sums over a PRIME factor, elementary differencing and Poisson, not Li/BFI fixed-a theorem or spectral assumptions. Scope: actual compact parity-mask-free D/O physical root, fixed even moving target N, receiver m0 with a genuine giant prime p of fixed angle λ>1/4 (unique for root m0), actual other receiver part. The actual source signed moment counts two genuine selected source prime factors (or grouped rough labels under fixed count pattern) with numeric boxes K=N^σ, M=N^τ, free complement L0=N^(1−σ−τ). All variables true. This gives new marked moments for heavy source pairs, NOT arbitrary full source profile or rank-specific unweighted deletion.

## 1. Numeric local discrepancy lemma for moduli q=p r

Use Q=N^(.5+o(1)), p=N^(λ+o(1)) true prime dividing q to exponent one, (p,r)=1, r=q/p=N^(rho+o(1)), rho=.5−lambda. Numeric q weights arbitrary bounded (or fixed log powers/divisor bounds N^o); p need not varied independently of r. Actual target a coprime q, can be N or N times any unit. Let source arrays eta_k, beta_m' bounded by N^o on k~K=N^(σ+o), m'~M=N^(τ+o). Let free variable l be smooth numeric interval length L_e≈N/(e K M), e≤N^κ fixed detector. Write Q≈sqrt N (subpower root variation), H_freq≪(1+Q/L_e)L^C. Assume fixed margins:
  tau > rho (M/r long enough),
  tau < lambda (M<p),
  sigma+max(0,.5−(1−σ−τ)+κ) < lambda (nonzero h1 k2−h2 k1 below p),
  max(0,.5−(1−σ−τ)+κ) < sigma (H_freq≪K),
and near heavy-pair case σ+τ>.5, so H_freq≈Q/L_e times fixed logs. Assume dispersion exponent
  tau + 2sigma + 1 + Bexp < 2,
  Bexp=(tau + max(rho,lambda/2))/2.
Also diagonal condition .5+tau<1 automatic here. Choose fixed tiny detector κ and smooth boundary log losses within all fixed margins, with κ smaller than the final power saving in discrepancy when summed e.

For fixed e,(e,q)=1, replace a by a_e=N bar e mod q, still true unit mod both p and r. The discrepancy of l progression vs exact reduced unit principal has Poisson representation. For any fixed numeric smooth l weight of scale L_e, compact interval or log-fine clip, its transform decays beyond H_freq by arbitrary log/power after using sufficiently many fixed derivatives. If l interval clip sharp, first smooth only a relative L^-J collar and pay actual source integer boundary count with genuine divisor moments (the existing mesh argument). The h=0 term for each true k,m',e unit is L_e/q times the integral; the reduced unit principal differs by O(N^o/φ(q)) by ordinary Möbius inclusion-exclusion on gcd(l,q)=1 under smooth weight. Sum this error over numeric k,m',q,e: at most K M N^(κ+o), negligible here. If (e,q)>1 or (k m',q)>1 the actual and reduced contributions vanish. Smooth central radial profiles initially frozen by the same reviewed numeric mesh; after freezing source and receiver group factors, Poisson weight can depend on q,e and the numeric l interval, not on k,m'. Original signed receiver λ_q is retained and merely bounded in Cauchy.

The nonzero Fourier discrepancy for fixed e (after negligible tails) is of shape
  D_e = (L_e/Q) ∑_{q} γ_q ∑_{m'~M,(m',q)=1} β_m'
                      ∑_{k~K,(k,q)=1} η_k ∑_{0<|h|≤H_freq} w_{q,h} e_q(a_e h bar{k m'}),
where |w_{q,h}|≤N^o, including Q/q factor, and γ_q arbitrary bounded numeric receiver coefficient. Cauchy over (q,m') gives
  |D_e|² ≤ N^o (L_e/Q)^2 Q M
        × ∑_q ∑_{m'~M,(m',q)=1}
                  |∑_{k,h} η_k w_{q,h} e_q(a_e h bar{k m'})|².
Here β removed in full, no assumption on its prime structure. Expand square. For fixed q,k1,k2,h1,h2 the inner m' sum is
  S(c;q)=∑_{m'~M,(m',q)=1} e_q(c bar m'),
  c=a_e(h1 bar k1−h2 bar k2) mod q.
The q coefficients / transforms are outside m' sum, all uniformly N^o.

## 2. Nonzero large-prime phase: elementary r-step differencing

If p∤c, factor CRT:
  e_q(c bar m')=e_p(c bar r bar m') e_r(c bar p bar m').
Set a_x equal to this unit phase on the true integer interval with (x,q)=1, zero outside. Apply elementary shifted Cauchy with shifts j r, j=1,...,J, J=floor(M/r), J≥N^c for fixed c>0. Since J r≤M, outer extended support length O(M); exact translation sum J∑a_x=∑_x∑_{j=1}^J a_{x+jr} gives
  |S|² ≪ M [ M/J + J^-1 ∑_{1≤j<J} |∑_x a_{x+jr} overline(a_x)| ].
In a true correlation the two mod-r phases agree exactly and cancel, while both unit masks require gcd(x,r)=1 and x,x+jr nonzero mod p. The remaining phase modulo p is
  e_p(A[(x+jr)^(-1)−x^(-1)]), A=c bar r ≠0 mod p.
Here 1≤j<J<p (since M<p), r unit mod p, so poles 0,−jr distinct. Expand gcd(x,r)=1 exactly by ∑_{d|r,d|x} μ(d). Each d|r is coprime p; write x=d t. The interval of t in the correlation is a numerical interval of length ≤M/d<p. Complete this incomplete sum modulo p. For every additive Fourier frequency b, the complete sum excluding the two poles of the rational phase
  A[(d t+jr)^(-1)−(d t)^(-1)] + b t
has absolute O(sqrt p) by the classical Weil bound for nondegenerate rational additive sums over a prime field: the two simple poles have nonzero coefficients, distinct positions, and cannot arise from an Artin-Schreier form or be removed by linear b t. Conductor degree bounded uniformly (p large). Completion costs O(log p). Thus every correlation is O(τ(r) sqrt p log p)=N^(lambda/2+o). The gcd expansion did not require r prime or squarefree, nor drop any actual unit condition. Consequently
  |S(c;q)| ≪ N^o sqrt(M(r+sqrt p)) ≪ N^(Bexp+o).
All constants uniform in true a_e, c and actual q; no moving-numerator cost appears because c only enters as coefficient nonzero mod p.

If p|c, then p divides the integer h1 k2−h2 k1 since k1,k2,a_e units mod p. By strict size |h1 k2−h2 k1|<p (using e cutoff and H_freq margins), this difference is literally zero. For true singleton prime k and |h_i|<K, this forces k1=k2,h1=h2. More generally for arbitrary numeric k~K, number of exact equal-ratio pairs is O(K H_freq log N): write k1=d a,k2=d b,(a,b)=1, h1=a t,h2=b t (same sign); max(a,b)≤H_freq<K, group in dyads A. At most O(A²) pairs a,b, O(K/A) d and O(H_freq/A) t; each dyad O(K H_freq), logarithmic number. This also covers composite grouped short k if its true profile SW needed elsewhere. Bound diagonal m' sum trivially by M.

## 3. Explicit exponents after Cauchy

The diagonal square contribution is
  N^o (L_e/Q)^2 (Q M) (Q K H_freq M)
     ≪ N^o L_e Q K M²
     ≪ N^o (N/e) Q M,
where H_freq≈Q/L_e up to logs. Its exponent ≤1+.5+tau+o<2. Off-diagonal square contribution is
  N^o (L_e/Q)^2 (Q M) (Q K² H_freq² N^Bexp)
     ≪ N^o Q² M K² N^Bexp
with exact cancellation of L_e² and H_freq², exponent 1+tau+2sigma+Bexp. This is the stated strict power test. No missing factor Q or M in Cauchy: both displayed counts included. Sum e coefficients |μ(e)|≤1 up to N^κ; choose κ strictly smaller than half the remaining square saving (and satisfy other inequalities). Then total discrepancy o(N/L^A) for arbitrary fixed A by power.

For the prior balanced4 obstruction source (.241,.248,.254,.257), select k prime angle .248, m' prime angle .257, free complement length .495. Receiver true giant p_g≈.370, other r≈.130 including real tiny h² factor. Then Bexp=(.257+.185)/2=.221; off-square exponent 1+.257+.496+.221=1.974, fixed saving .026, so error exponent .987 before tiny detector sum. Choose κ=.003 with room. H_freq exponent .005+κ, K+H_freq=.256<.370, M=.257<p=.370, M>r. Narrow fixed boxes e.g. with halfwidth .0002 preserve all fixed margins. For marked pair (.248,.254) the square exponent 1+.254+.496+.2195=1.9695; for (.254,.257) it is 1+.257+.508+.221=1.986, still strict with slightly smaller κ. Thus all genuine heavy source pairs in this balanced4 angle example are individually eligible for this new giant-modulus Type-I/II marked moment. No fixed-a spectral theorem needed.

## 4. Actual rough/medium transfer and receiver principal

Return to physical source n=k m' y, k,m' selected true sf macro source groups with every prime>N^(1/12), distinct labels, free y Y-rough, Y=L^K0 (fixed high log power). For direct heavy pair examples k,m' singleton true primes, disjoint fixed-positive bands (or pay true coincident p² rows). Insert exact tiny-prime y Möbius detector e|y supported on primes<Y, e≤N^κ as above. Actual omitted y tiny radical>N^κ implies actual n has same divisor, count N exp(−κ L/(K0 l))poly(l) by reciprocal Rankin; fixed source/receiver divisor moments pay. Restore true source sf and n target-unit as in R46 by actual Y-rough bad counts N/Y and NL/Y, K0 large. No fake independent square sieve.

For receiver m0 with actual unique giant prime p_g in fixed narrow band λ>.25, write m0=p_g m_free. Use genuine b sf detector ∑_{h0²|b,h0≤L^C}μ(h0), and actual bad b count N/L^C. For fixed d=(m_free,rad h0), m_free=d v, v sf, (v,h0)=1. q=lcm(m0,h0²)=p_g h0² v=p_g r, r actual small cofactor. p_g fixed-power≫h0, p_g∤v in true sf receiver, so q contains p_g exactly once. If other receiver macro profile marks selected, expand exact finite Newton profile locally, retain subpower large-free cutoff X=N^(1/l³) through all distribution steps and use same actual q numeric coefficients; per-q mark multiplicity fixed. Cross collisions paid true b square counts plus separate reciprocal principal corrections as prior. For simple entire giant receiver band no extra marks necessary. Unit target gcd(N,q)=1 retained. Actual q~root up to polylog, r exponent .5−lambda+o. Thus the above moving discrepancy applies for each fixed receiver detector list, numeric source mesh and e, and arbitrary q weights from this physical giant shape.

Restore physical radial and exact reduced principal on true Y-rough source. Principal fix n, source marks, actual receiver giant p_g,h0,d (and any other true receiver macro selections), free v on smooth numeric support. For single giant λ<.5 fixed, v positive-power if no extra marks; with extra marks keep free cutoff X. Exact μ(m0)=−μ(d)μ(v), denominator φ(p_g)φ(h0²)φ(v) under genuine flags. Blocker n N p_g h0, RH reciprocal μ(v)/φ(v) power or exp(−.4logX+o(logX)) saving. Sum all fixed prime harmonics and source count, logs. Thus actual Y-rough marked moment o(M).

REDO actual medium prime extraction on free y before final R-floor. Selected marked k,m' already >R*=N^(1/12), so any medium prime p∈[Y,R_e] (R_e=N^(1/12−δ), fixed δ>0) lies only in y. Insert genuine Ramaré, n=p s, long coefficient counts actual selected source pair or grouped marker choices on s, divided by 1+j_med(s), with independent numeric k,m' pattern and shifted free interval y/p; separate true product-boundary/angle boxes by reviewed log-fine mesh. Fake p²|n count N/Y paid. Use existing moving prime FR/Fouvry strict range for this new actual coefficient and arbitrary numeric receiver q weights, restore principal fixing actual marks and free μ(v). Then true source sf R_e-rough. Additional actual medium end seam [R_e,R*] width δ paid by existing genuine proper-divisor seam (bounded source marker multiplicity and receiver profile). δ→0 gives exact final R*=N^(1/12). If receiver free subpower cutoff used, restore its small-free part ONLY now by prior absolute true R-rough bound. This renewed medium transfer is essential; do not restrict an earlier signed aggregate.

Therefore actual signed SOURCE PAIR MARKER on the original giant receiver m0 band is o(M) under stated strict numeric inequalities, including pair product above half. Whole receiver-only macro selectors within giant band are allowed via finite Newton and free cutoff with bounded mark multiplicity. No arbitrary joint source rank normalization.

## 5. Honest consequence and open gap

For the specific balanced nongiant rank4 example, the true heavy pair markers above half now have zero signed moment on the actual giant receiver band .37, beyond older <half Type I. But they also count genuine rank3 or higher-rank source configurations with the same pair and free rough complement. One must construct an exact calibrated combination preserving low ranks or new full source-weight theorem to infer a rank4-specific deletion. No claim that a nonzero marker multiplicity can be divided out inside an arbitrary arithmetic coefficient. No sign on remaining G, no complete prime-root deletion or unconditional Goldbach result.


## 6. Exact limitation of the new pair markers for universal rank-four calibration

The R46 universal calibration obstruction persists if we add arbitrary true pair kernels w(x,y) supported in the new balanced pair marker charts (individual source angles near .24–.26, total near .5), even allowing heavy pair sums>.5. This is a precise local algebraic limitation, not a claim about all new uses of the analytic theorem.

Allow arbitrary symmetric one/two/three-color angular kernels, arbitrary actual labeled short-divisor-only g(C) kernels (absorbing g(empty)), and the new sum over genuine unordered prime pairs w(alpha_i,alpha_j). Fix actual receiver giant macro profile where all corresponding signed identities hold. At rank1 prescribe weight1; ranks2,3 prescribe weight0. On rank2, its sole pair has sum1, outside w support, so the forced two-color edge is unchanged from R46:
  f(x,1−x)=−1−g_1(min(x,1−x)).
At rank3, the only extra w contribution is sum over its genuine three atom pairs. Its forced triple kernel is the R46 prior h(x,y,z) minus this sum. (Rank2 coarsened edges involving atom+complement of total1 still have zero w.) Consider a balanced rank4 open profile with all true atoms near .24–.26, e.g. (.241,.248,.254,.257), avoiding exact half. Each of the six unordered triple partitions merges one actual pair into a group of angle near .49–.51, leaving two singleton atoms near .25. Because w requires both arguments near .25, its only extra contribution evaluated on that coarsened triple is w of the two singleton atoms. Every actual unordered pair of the original four atoms occurs as these two singleton groups in exactly ONE triple partition (merge its complement). Hence summing the six changes to h subtracts exactly the new actual sum of pair weights w, canceling it identically. The R46 short-divisor label cancellation is unchanged, leaving residual coefficient6. This applies to any angular weight w in these new heavy or short pair charts. It also applies to a receiver-specific choice of these functions provided rank2/rank3 calibration is required on the corresponding actual coarsened profiles; a coarsening has a subset-angle set contained in the original, so removing old subset-based anchor profiles does not by itself evade calibration when the original balanced4 profile has no anchor.

Thus the new direct pair moments are genuinely stronger analytic information, but they cannot by themselves remove this balanced rank4 via the universal <=3-color + short-divisor-only + balanced pair linear algebra. A kernel that depends on a real factorization of the unmarked free complement L (e.g. source fourth coordinate) could break this limitation, but has not been proved here.

A simple double-Poisson attempt with l split into two independently free rough variables X,Y yields Kloosterman sums S(h1,h2 a/bar{km};q) with frequencies H1≈Q/X,H2≈Q/Y and prefactor XY/Q². In the same Cauchy over q,m, merely differencing a normalized Kloosterman correlation in m leaves extra q-amplitude and both frequency counts. In balanced angles the crude off-square exponent becomes about 2.47, not below2; divisor Voronoi likewise introduces dual length Q²/L≈N^.505. These are NOT rigorous fourth-coordinate estimates and are not used for progress claims. A genuinely new average trace, source profile detector or joint signed identity is still required.

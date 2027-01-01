# Round 45 actual finite monotone mark-union deletion, with no positive-power residual assumption

GPT and ZL — January 1, 2027. Independent main audit. Conditional ordinary Dirichlet GRH only, on the already compact parity-mask-free true D/O root residual established in R42/R44. No general Goldbach or outside-frequency sign. The strengthening is that an entire monotone union of admissible true source/receiver mark patterns, with overlaps and arbitrary eligible multiplicities, can be deleted, not merely marked occurrence weights.

## 1. Exact input carrier and admissible anchor boxes

Let L=log N, l=log L, T=floor sqrt N, H=l^β, 0<β<1, Z_H=H log l. R42 compactifies both D and O, the latter via the already-paid even cutoff κ(s/Z_H); |s|≤2Z_H with s=.5 log(r/m). R44 then reduces source to actual squarefree rough composites n=N-mr of ranks k=2..11, each prime >N^.08. Both n and mr central, target units, mr sf, actual m,r>0. There is no explicit parity mask. Physical prefactor ±1/(4L), actual radial weight including D_H or O_H times the even cutoff bounded O(H), fixed derivatives are polylogs uniformly on dyadic scales. The donor log n canceled its reciprocal. Use exactly this compact physical carrier; no new truncation after imposing m-only masks.

Primary Lichtman (arXiv:2309.08522v1, Prop.5.2, https://arxiv.org/html/2309.08522v1#S5.Thmprop52), verified lines 701–714. For an actual true source prime z of exponent α and independent long source coefficient s=n/z, three independent numerical modulus arrays with q_i levels t_i, t3=.5−t1−t2+o, it gives discrepancy O_A(N L^-A) when margin ε>0 obeys:
t1<α−ε,
2α+t2+2t3<1−8ε,
θ+α+t1+5t2+2t3<2−15ε,
2θ(α+t3−t2)+α+t1+5t2+2t3<2−15ε,
θ=7/32. Their true short source vector is 1-bounded and SW, supported on factors >z0=N^(1/l³); true z>N^.08 satisfies roughness, GRH ensures SW with auxiliary modulus blockers as in R44. Independent long/source and all three modulus arrays must be 1-bounded; finite constants may normalize.

Fix finitely many pairwise disjoint source prime exponent bands (all within (.08,.5) where used) and pairwise disjoint receiver prime exponent bands bounded below by common κ>0. Edges are admissible triples: one source band and two distinct receiver bands (for same band two distinct actual labels, can also allow with count requirement two). Every edge satisfies above strict inequalities throughout its box, with t3≥δ0>0 fixed to ensure gross third numerical group remains positive-power (this is NOT the free cofactor condition). Finite family, so choose common ε. Receiver marks always actual prime factors of m, independent of r; source marks actual prime factors of n.

Let F(j_source,j_receiver) be Boolean indicator that a selected edge is present. More generally any monotone Boolean predicate on these count vectors such that whenever F=1, at least one admissible anchor triple is present among the marks (same band needs at least two marks). We delete the original signed physical contribution restricted by F=1. It is an actual indicator on integer rows, not random weights. Works for any fixed k and then ranks 2..11 combined. No assertion most rows have legal anchor triple.

## 2. Exact finite Newton expansion, anchor designation, and third group

Each source count j_i≤11. Each receiver count l_i≤ceil(1/κ) since m≤N and labels≥N^κ; use one larger fixed integer K. On finite count grid, Newton expansion is
 F(j)=∑_{a} c_a ∏_i binom(j_i,a_i),
 c_a=∑_{0≤b≤a} (-1)^(|a|-|b|) [∏ binom(a_i,b_i)] F(b).
This follows from binomial inversion in each coordinate. If F(a)=0, monotonicity gives F(b)=0 all b≤a, hence c_a=0. So for each nonzero term, fix one admissible anchor triple contained in count multi-index a. Coefficients are finite integers depending only on chosen fixed boxes. No expansion based on prime independence.

The product binom(j_i,a_i) counts unordered distinct actual labels in each disjoint band. Designate one selected source label from its anchor band as z; if a_z choices, divide by constant a_z. Put all other selected source labels in s=n/z, preserving source rank k−1, sf, rough floor, target units. For each s, the number of choices of extra selected labels is a bounded product of binomial coefficients in its actual counts, at most 2^11. It is independent of value z after temporarily dropping z∤s. Actual source z prime vector can be normalized and R44 conditional SW holds. Repeated source z collision reinstatement: n divisible z², z>N^.08; true count O(N/N^.08), fixed divisor moments absorb physical and principal correction as in R44.

Similarly designate one selected p1 and p2 from the two anchor receiver bands; divide by product of positive integer multiplicities, or a_i(a_i−1) if same band and two ordered anchor labels. Let D be product of all other selected receiver marks, and v0=m/(p1 p2 D). This is actual positive integer, sf and unit for true rows, distinct from all marked primes. Selection count in q3 below includes each possible D. Since every marked prime≥N^κ, number of decompositions of fixed numerical product into such marked primes and remaining cofactor is bounded by 2^ceil(1/κ) (with constant combinatorial multiplicities), not only τ^C. All coefficients therefore fit 1-bounded arrays after dividing by fixed constant. No arbitrary factor profile restriction on the **free** v0 is imposed, apart from its numeric cutoff and coprimality.

Insert actual receiver squarefree detector h²|b truncated h≤L^C, bad tail paid by N/L^C actual b-count plus fixed divisor moments and log weights as in R44. Marked primes cannot divide h for large N. For true v0 put d=(v0,rad h), v0=d v, v sf,(v,h)=1. Then reduced numerical modulus q=lcm(m,h²)=p1 p2 D h² v, and q1=p1,q2=p2,q3=D h² v. For fixed h,d and q3, numerical v0 D=d q3/h² determines m/p1p2, and extra selected marks D dividing that known integer are the bounded finite decompositions described above. q3 coefficient includes μ(D)μ(v)μ(d) (and constant sign from p1p2), actual internal coprimality, masks, and numeric v0 cutoff. q3 exponent t3=.5−t1−t2+o unaffected by D,h,d. Temporarily omit cross collisions of anchors with q3 or each other only after paying actual fake p²|b counts O(N/N^κ) with fixed divisor moments. Internal D,v distinctness can be retained in q3. For source and receiver overlap the congruence and target units force no common factor on true physical rows; reduced principal has its usual gcd(n,q)=1. All four factor sequences are independent once mesh separates radial weights; no arbitrary cross-profile arrays.

## 3. New subpower free-cofactor cutoff: true physical small part is o(M)

Crucial: no hypothesis that selected prime exponent sums stay a fixed power below .5. Set X=exp(L^.6). Remove physical rows v0≤2X in each marked term, using positive weights and actual n rough, before invoking dispersion. Smooth cutoff F_cut(v0/X) zero ≤1, one ≥2; omitted part bounded by indicator v0≤2X.

On root compact support, m lies between C1 T exp(−2Z_H) and C2 T exp(2Z_H), where C1,C2 positive fixed central constants. For each ordered choice of all but one marked receiver prime and v0≤2X, the final marked prime p is constrained to its fixed band p≥N^κ and to an interval whose log ratio ≤4 Z_H+O(1). If nonempty, its harmonic ∑1/(p−1) is Oκ((Z_H+1)/L), uniformly over fixed other choices: Mertens prime harmonic with error O(1/log p) at both endpoints (or partial summation of PNT), and ∑_{p≥N^κ}1/p² negligible. Log intervals are intersected with the mark band; endpoint clipping only reduces the bound. Other marked-prime harmonic sums are Oκ(1) since their fixed exponent bands bounded in [κ,.5]; fixed number of labels. For v0≤2X, ∑ 1/φ(v0)≪ log(2X)≪L^.6. Because φ(product)≥ product φ, actual tuple-weighted reciprocal modulus harmonic is
  ∑_{marked small v0, m root} 1/φ(m) ≪ (Z_H+1)L^(-.4).
Unordered labels, bounded anchor counts and source binomial coefficients only decrease or multiply by fixed constants. This estimate counts true numeric m independent of b; central support without exact r restriction is safe upper bound only.

For each fixed actual m unit mod N, positive count of r with n=N−mr central and rough floor N^.08 is
 ≤ C N/(φ(m)L).
Proof: interval length ≤N/m≥N^.49 for large N, sieve affine form by primes ≤N^.001. When p∤m there is one forbidden class for n=0; p|m and (m,N)=1 gives none, losing at most m/φ(m). Standard elementary Selberg one-dimensional upper bound with level N^.02 gives interval length times Euler product O(m/(φ(m)L)), plus CRT error N^.04+o(1) absorbed since N/m≥N^.49. One can use R42 explicit Selberg positivity proof restricted to one form (no need random deletion or b roughness). p=2 either one class or impossible given units, fine. Conditions n sf, finite rank, marks are dropped only in this upper bound. This is not an AP asymptotic or two-arm independence.

Physical prefactor O(H/L), hence omitted signed small-v0 magnitude
 ≪ N H/L² · (Z_H+1)L^(-.4) = o(M)
because H,Z_H are polyloglog, M comparable to S(N)N/L² with singular series bounded below and fixed radial normalization. This holds for each actual finite marked term, even at exponent-sum resonances. No parity masks. We insert the smooth lower cutoff v0≥X BEFORE discrepancy, so no small-v0 principal main has to be subtracted or independently estimated. Cutoff is a function of each decomposed v0 inside independent q3 coefficient; its Mellin derivatives are uniform and no effect on q3 level.

## 4. Dispersion and principal cancellation on large free v0

With v0≥X, v=v0/d≥X/L^C. Form q arrays as §2, using fixed h,d and dyadic numerical scales. Separate actual radial weight W(n/N,m) by relative L^-J meshes on z,s,p1,p2, numeric q3; full near-root m=p1 p2 d q3/h². Smooth fixed derivatives on normalized scales are bounded by fixed log powers, chart count fixed log powers, mesh approximation absolute error paid by true divisor moments and principal reciprocal modulus harmonic as in R44. If imposing compact product support, use smooth radial cutoff already present. The smooth v0 cutoff stays inside q3 coefficient and doesn't introduce cross restrictions. Source z true prime SW rough, long s independent bounded constant, gamma/lambda/nu 1-bounded after constant normalization. All q_i target-unit: q3 includes detector h²; any h with (h,N)>1 impossible on true b so omitted. Lichtman Prop5.2 gives O_A(N L^-A) each chart using fixed margins. This restores exact reduced principal for every marked term.

Fix actual n,z,s, all selected receiver marks p1,p2,D, h,d. Reimpose cross collision flags. Principal q_mod=lcm(m,h²)=p1 p2 D h² v, all factors coprime after flags except already consolidated h,d. Therefore coefficient factors as a fixed sign divided by φ(p1 p2 D h²), times μ(v)/φ(v), with blockers v coprime to nN h p1 p2 D, sf automatic μ. All marks independent numerical constants, no extra prime-profile constraints on v. Its dyadic numeric range, smooth radial weight depending on n,p1,p2,D,d v and smooth cutoff v0≥X are valid. Remaining h,d independent. If blocker includes n and any specified mark, log blocker O(L), uniformly.

Explicit RH principal improvement at subpower size: Dirichlet series for μ(v)g(v), g(v)=v/φ(v) on sf v, with blocker R is
 F_R(s)=∏_{p∤R}(1-g(p)p^-s).
Divide by ζ(s)^-1; correction factors on unblocked primes 1+O(p^(-1-σ)) uniformly on σ=.6 (small numerator zeros harmless), converge absolutely. Blocked inverse factors ≤exp(C∑_{p|R}p^(-.6)) ≤exp(C' L^.4), since #primes dividing R ≤ C L and ordered distinct primes p_j≥j+1. This explicit bound replaces unspecified N^o. RH gives polynomial reciprocal ζ growth on σ=.6 (as in R42/R44). Smooth Mellin shift for v~V≥X/L^C, with 1/v factor, gives O(V^(-.4) exp(CL^.4) L^C) ≤exp(−.4 L^.6+O(L^.4+l)), uniformly. Smooth v0 cutoff fixed derivatives relative to v, dyadic compact supports, radial derivatives fixed log powers. Summing O(L) dyads harmless. No assumption of cancellation of μ(v) on arbitrary prime-profile subset.

Principal z,s,n count O(N L^C) or O(N) times bounded coefficients; p1,p2,D harmonic Oκ(1) per mark (even full ∑ reciprocal φ ≤L per variable would suffice), h,d polylogs, fixed charts. Exponential-in-log saving above beats all log factors, principal o(M). Fake collisions in principal reimposed using reciprocal harmonic: when p≥N^κ repeats across anchors/q3, either equal anchor labels in independent arrays or p divides v or selected D. For p|v in an unrestricted numerical harmonic range, ∑_{v~V,p|v}1/φ(v) ≪ L^C/p (positive or empty), including smooth weights. Likewise collision of independent marked prime choices gives shared ∑1/(p−1)^2 ≪N^-κ (others harmonic fixed). φ(product)≥prod φ ensures true reduced principal magnitude bounded by these harmonics. If p divides h impossible fixed powers. Thus all fake principal corrections o(M) without pretending physical b divisibility still holds. Source collision errors paid by true n repeated-square count and full reciprocal modulus harmonic. Mesh approximation principal error paid by fixed log harmonics as R44.

Each Newton term with nonzero coefficient is therefore o(M). Finite sum proves entire actual Boolean union deletion. All cross terms are included once by exact binomial expansion, not by adding overlapping zero estimates.

## 5. Concrete true nonempty sectors, directed strict margins

Example covering every source rank 6–11 n≤N on one receiver mask: source band α in (.08,.167] (at rank≥6 at least one prime ≤N^(1/6)); receiver anchors t1∈[.0709,.0711], t2∈[.1989,.1991]. Gross third t3∈[.2298,.2302]+o. Conservative independent upper bounds:
t1−α≤−.0089;
2α+t2+2t3 ≤ .334+.1991+.4604=.9935;
θ+α+t1+5t2+2t3 ≤ .21875+.167+.0711+.9955+.4604=1.91275;
2θ(α+t3−t2)+α+t1+5t2+2t3 ≤ (7/16)(.167+.2302−.1989)+.167+.0711+.9955+.4604=1.78075625.
Choose margin ε=10^-4 and sufficiently large N; all strict. All source primeness floor and SW conditions checked. The receiver mask simply 'm has at least one actual prime in each of these bands', no mark weight. Both positive fixed bands can occur simultaneously in near-root m (remaining product exponent about .23). No claim count is asymptotic positive; this is nonvacuous arithmetically permitted support. All possible marked-subset sums, even resonant, handled by §3, not needed to enumerate.

Example with multiple eligible second-band marks: α=.29±.001, t1=.26±.001, t2=.09±.001, t3≈.15. All anchor inequalities have fixed margins at independent endpoints. m may have two actual p2 marks. More general finite unions of these boxes overlap; exact Newton expansion handles them jointly. For source rank-specific predicate, fix k and remove rank mask from coefficients only in positive upper steps; root carrier still actual sf rough rank on final statement.

For any finite mesh within the open pointwise anchor-admissible region, all boxes completely inside region can be deleted together by theorem. To pass to all admissible points as mesh shrinks needs a separate boundary/tightness argument; do not claim automatically. The remainder includes receiver m with no admissible two-prime anchor (no suitable positive-power factor grouping; the literal prime m part is negligible by the same small-cofactor argument), and all other Goldbach frequency branches. No estimate/sign on complement or unconditional conclusion is made.

## 6. Singleton anchor and resonant examples (added after main theorem)

Singleton q1=1 is permitted by literal Prop.5.2: its statement only lists the four inequalities for Q1,Q2,Q3, and in its standard dyadic convention (Q,2Q] the interval Q1=1/2 contains 1 with coefficient gamma_1=1. The parameter level t1=0+o, hence take t1=0. This same finite Boolean/Newton theorem allows anchor patterns with just one actual fixed-power receiver prime assigned to q2 and q1=1. All extra selected receiver labels are still absorbed in q3 and free v0 cutoff works because at least one marked receiver prime ≥N^κ is present. True modulus now p2 D h² v; no p1 collision or weighting factors. q1 singleton is not an assertion of unrestricted moduli, since q2 must be a large actual mark and q3 factor level satisfies strict inequalities.

Useful example: source α∈(.08,.1112], one receiver band t2∈[.22278,.22282], t3∈[.27718,.27722]+o. Conservative exact endpoint bounds:
  t1−α≤−.08,
  2α+t2+2t3≤.2224+.22282+.55444=.99966,
  θ+α+t1+5t2+2t3≤.21875+.1112+1.11410+.55444=1.99849,
  2θ(α+t3−t2)+α+t1+5t2+2t3≤(7/16)(.1112+.27722−.22278)+.1112+1.11410+.55444=1.8522075.
Choose ε=10^-5 and sufficiently large N (remaining o margin). Thus entire source ranks9–11 (all n≤N of those ranks have a prime ≤N^(1/9)<N^.1112) on receiver m possessing at least one such marked band are deleted. All multiple eligible marks included by finite Newton expansion. For q1 singleton validity, note the exact numeric dyad requirement from Prop.5.2, not merely a limiting t1 approaching zero.

Resonant example illustrating genuinely new cutoff: source α=.10±.0001; receiver t1=.070±.0001,t2=.150±.0001; t3=.28±.0002+o. All inequalities comfortable: first gap≥.0298, second ≤.2002+.1501+.5604=.9107, third ≤.21875+.1001+.0701+.7505+.5604=1.69985, fourth ≤(7/16)(.1001+.2802−.1499)+.1001+.0701+.7505+.5604=1.58190. A marked subset of FIVE t1 labels and ONE t2 label has exponent sum exactly .5 at band centers. It fails any uniform fixed positive-power residual assumption. The physical small-free bound of §3 deletes rows with v0≤2 exp(L^.6), and RH principal for v0≥exp(L^.6) pays all other marked rows. This is precisely why all feasible subsets and their overlaps are now handled even at resonance; no guess of integer occurrence or distribution required.

## 7. Stronger finite count-mask scope

Monotonicity of F itself is not necessary. Any bounded function of the fixed finite prime count vectors, supported only where at least one legal anchor pattern is present, has the same conclusion. In the Newton coefficient formula, c_a≠0 requires some b≤a with F(b)≠0; by the support hypothesis b contains legal anchors, so a also contains them. All remaining proof steps identical. This permits exact multiplicity/absence conditions among finitely many specified positive-power bands, or arbitrary finite count-vector weights on supported union. It does not permit arbitrary numerical row-dependent weights or unrestricted spectral residues.

## 8. Broader direct subpower cutoff

The same proof allows X=exp(L/l^3). The small-cofactor bound is then O(M H(Z_H+1)/l³)=o(M), since H=l^beta, beta<1. The blocked inverse Euler cost exp(O(L^.4)) is still beaten by exp(−.4 L/l³). This also deletes the absolute physical m-prime sector, and for every fixed κ>0 the entire physical m-sector whose product of primes below N^κ is at most X (mark all fixed-power primes, at least one on this support; finite possible counts). The latter bound needs no anchor feasibility. By swapping m,r in the absolute count, the same removal applies to r. This is on the same compact rough-source carrier only.

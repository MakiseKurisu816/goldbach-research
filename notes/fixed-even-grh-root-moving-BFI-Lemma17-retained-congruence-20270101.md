# R49 retained-congruence moving BFI II Lemma 17 chart
GPT and ZL — January 1, 2027. Independently cross-audited moving-target derivation, under ordinary Dirichlet GRH for the Goldbach source/receiver transfer. Primary BFI II pp.379–385, DOI 10.1007/BF01458321, sec10 GDZ LOG_0043, sec11 LOG_0044. Uniform moving spectral factorization Lichtman arXiv:2309.08522v1 Lemma9.6, §10 proof, plus standard spectral large sieve (Theorem8.2). Do not cite BFI Theorem4 or Maynard Proposition8.3 as moving results. This proof uses no auxiliary amplifier; it retains the original receiver congruence in the BFI square, then completes it and applies the spectral bound pointwise in the two arithmetic parameters, with an elementary exceptional factor. It avoids the possible shifted-support issue of BFI p381 and requires no fixed external a.

## Statement and parameters
Same hypotheses and preliminary dispersion reduction as the [R48 moving-target BFI derivation](fixed-even-grh-root-moving-BFI-typeII3-all-moduli-20270101.md), §§1–3: actual moving even integer a∼x, independent divisor-bounded actual rough source factors on dyads K=x^κ,L=x^ell,M=x^(1−s), N0=KL=x^s, s=κ+ell, Q=x^(.5+o(1)), all source factors target-units, SW for β(n)=η*λ (ordinary Dirichlet GRH sufficient for actual source). Define C∼N0, D∼L, U∼N0/Q, H=Q/M x^η for an arbitrarily small fixed η>0; on log exponent scale U,H=t=s−.5 (ignore η until strict margins chosen). Assume fixed strict conditions
.5<s<2/3,
0<t<κ,
κ+2ell<1,
1−s−1.5κ−(θ/2)(.5+s+κ)>0,
1.75−2.5s−(θ/2)(.5+s)>0,
θ=7/32.
Then the moving absolute all-moduli triple-convolution discrepancy at Q is O_A(x/log^A x) uniformly for a∼x. Source radial/angle mesh and conditional signed Goldbach transfer as in audited R48 §6, unrestricted receiver modulus shapes.

This is a NEW chart, not the R48 Lemma16 chart. Near rank7 uniform source choose K singleton (1/7), L triple (3/7), M triple (3/7); exact equal source fails strict diagonal condition, but every nearby nonidentical profile can choose L<M. Remaining spectral margin at equal point is .081473... and .204241...; all other conditions strict at equal point. Thus local chart + actual thin angular count gives o(M_normalization) on entire fixed sufficiently small near-equal rank7 collar, with the equal tube priced before taking the limit.

## 1. R48 retained-u reduction and large moving gcd detector
After exact initial S1/S2/S3 cancellation, source close cutoff J(|n1−n2|L0^B/N0) before Poisson, and shifted Fourier/Mellin separation as in R48, switch u=(n2−n1)/q with |u|∼U up to polylogs. Expand 1_(q,a)=1=∑_{d|a,d|q} μ(d) but retain u and congruence modulo d u; no enlargement to |a|U. Initial contributions for d≥x^(t+η0) (fixed arbitrarily small η0) bounded absolutely by x^{o(1)}(M/Q)H(Q/d)(N0²/Q+N0)≪x^{o(1)+η}N0²/d=o(E0), E0=M N0²/Q=x N0/Q; this uses q∼Q and if d>3Q no terms. Choose η≪η0. The remaining τ(a)=x^o terms satisfy d≤x^(t+η0). Cauchy as R48 yields |R1|² ≪x^{o(1)+O(η)} M² N0 L/Q² · max_d B_d, where
B_d = ∑_{u∼U'}u ∑_{c∼C} ∑_{v∼D} |∑_{h≤H,k∼K,vk≡c(mod d u),(vk,c)=1} b(h,k)e(a h u overline{vk}/c)|².
U' between U/polylog and O(U). Actual c,v,k units d u because original n1,n2 coprime and d u divides difference; retain c unit d u and congruences (then v,k unit). The β/h phase shifts and dyadic Mellin coefficients are bounded by fixed log powers or x^{Oη}. For target B_d≪K³L² x^-ε. Enlarge outer c,v by smooth nonnegative majorants g(c),f(v), and drop c target-unit and v target-unit masks, though keep unit d u and inverse conditions. Positivity of whole square justifies this enlargement before expansion. Original k retains source coefficient; weights divisor-bounded. Smooth g,f supported on positive compact constant-scale dyads C,D and derivatives C^-j,D^-j.

## 2. Exact completion with moving multiplier, no shifted-support loss
Expand square. The pair condition k1≡k2 mod t0=d u and k_i units t0 is necessary; v≡c bar{k1} mod t0. For c unit t0, inverse condition requires (c,k1k2)=1,(v,c)=1. Write b=h1 k2−h2 k1.

If b=0, absolute count of v in AP ≤O(D/(d u)+1). Weighted total diagonal ≪x^o C H K(D U/d+U²), because # k1,k2,h1,h2 with h1 k2=h2 k1≪x^o H K: reduce ratios to coprime numerator/denominator and sum divisor count (equivalently for each hk product use τ). This bound drops pair congruence in count only, not actual one in v. First exponent 4s−1, requires κ+2ell<1 to beat target3κ+2ell; second exponent s+κ+3t, margin1.5−2s>0. No power claim at exactly balanced rank7.

For b≠0 use Poisson over residue v mod t0, with period c t0, retaining unit v modulo c. By CRT the completed sum is
  (1/(c t0)) ∑_{l∈Z} fhat(l/(c t0)) e(±l bar{k1}/t0)
       S(± l bar{t0}, a u b overline{k1k2};c)
  = (1/(c t0)) ∑_l fhat(...) e(±l bar{k1}/t0)
       S(±l, (a/d) b overline{k1k2};c).
Signs may depend on Fourier convention and are immaterial; exact equality follows S(A,B;c)=S(A t0,B bar{t0};c). Since d|a set a'=a/d. Truncate |l|≤J0:=O(C d U/D)x^η by repeated integration by parts (all scales polynomial; arbitrary fixed many derivatives), tail negligible even summed all indices; split signs and dyadic |l|.

When l=0, Ramanujan |S(0,a'b overline{k1k2};c)|≤gcd(a'b,c). Uniformly ∑_{c∼C} gcd(a'b,c)/c≪τ(|a'b|) x^o (expand gcd as ∑_{h|...} φ(h), count multiples ≤2C). So total ≪x^o (D/d) H²K² U, by dropping pair congruence, exponent ell+2κ+3t and margin1.5−2s>0. No assumption c unit a; b≠0,a'≠0.

For nonzero l, exact identity (matching Fourier convention)
 (1/c) fhat(l/(c t0))=∫ f(c ξ)e(± l ξ/t0)dξ.
As f supported v∼D and c∼C, ξ belongs to one common compact interval of length O(D/C), independent of t0,k1, etc. Outer weight u/(c t0)=1/(cd), so after this transform the whole factor is 1/d and the final integral contributes O(D/C). The inner additive phase is now e(l θ_tuple), θ_tuple=(± bar{k1}±ξ)/t0, depending on u,k1 and ξ but not c. Smooth c weight g(c)f(cξ) satisfies derivative bounds C^-j uniformly in this interval. This is simpler than the convolution shift of BFI p381; we explicitly DO NOT replace the tuple-dependent additive phase by a common one. We use the pointwise spectral estimate below for each tuple.

Expand (c,t0)=1 by ∑_{s0|t0,c}μ(s0), now c=s0 c', c'∼C/s0. Let g0=(k1,k2), k_i=g0 v_i, (v1,v2)=1. Then b overline{k1k2}=(h1 v2−h2 v1) overline{g0 v1v2} mod c. Put r=g0 v1v2, n=h1 v2−h2 v1. Since k_i units t0, (r,s0)=1; inverse requires (c',r)=1. Swap Kloosterman arguments and multiply units to write
 S(l,a' n bar r;s0 c')=S(l bar r,a' n;s0 c').
Exact cusp setup: level q0=r s0, canonical cusp 1/s0, γ=c' s0 sqrt r=c sqrt r. Smooth c' weight on c'∼C/s0 with uniform scaled derivatives. l-variable has additive phase depending tuple, n-variable coefficient from h-pair count times originally bounded b(h,k). All other coefficient restrictions can be retained. Signs l,n split, and dyadic supports as needed.

## 3. Uniform pointwise spectral bound, including arbitrary bad primes of a'
For each fixed r,s0 and tuple with l∼J>0,n∼N_f>0 (nonzero signs handled by Kuznetsov), b_n arbitrary coefficients, l weight e(l θ_tuple) on a dyad/interval, define ℒ = sum over c' unit r of above smooth weighted Kloosterman double sum. Let R∼r, S∼s0, ℂ=C sqrt R, level q0∼R S, X=ℂ/sqrt(|a'|J N_f).
The exact argument in Lichtman 2309.08522v1 Theorem10.1 proof lines1564–1625 gives the following POINTWISE (not averaged over r,s0) regular spectrum bound; use his Lemma9.6 ABL Fourier factorization for arbitrary r,s0 and a', no gcd restriction on a' and level, followed by spectral LS Theorem8.2 at infinity and cusp 1/s0 (both μ=1/q0). For exceptional use the same factorization and Cauchy with the elementary Bessel transform bound (1+X^θ)/(1+1/X) (his Lemma8.3), without invoking the averaged exceptional large sieve. Thus
 |ℒ| ≪ x^o [ℂ (1+X^θ)/(1+X^-1)] √J
       × (1+X^-2+J/(RS))^(1/2)
       × ∑_{w|a'^∞,w≪N_f} (|a'|w)^(θ/2) (1+X^-2+N_f/(w R S))^(1/2)||btilde(w)||.
Here btilde(w)_n=b_{wn}; imposing (n,a')=1 in factorization only decreases norm. The phase from canonical cusp is unit depending n,r,s0 and can be absorbed in btilde without norm cost. Spectral holomorphic/Eisenstein treated exactly as regular in cited proof. Smooth separation in c',l,n uses Fourier/Mellin with bounded scaled derivatives, and sharp dyads/intervals kept as coefficient support; no derivative of e(l θ_tuple) needed. This bound follows from the cited proof before its sum over r,s; it is valid with tuple-dependent θ and c'-weight. We can take crude ||btilde(w)||≤||b|| and ∑ w^θ count x^o since number of a'-smooth w≤N_f is x^o (Rankin). Consequently
 |ℒ| ≪ x^o ℂ √J (1+X^-2+J/(RS))^(1/2)(1+X^-2+N_f/(RS))^(1/2) ||b||
       × [ (|a'| N_f)^(θ/2) + (ℂ²/J)^(θ/2) ],
where 1/(1+X^-1) discarded, and X^θ times (|a'|N_f)^(θ/2) equals (ℂ²/J)^(θ/2). This weaker form is enough. It avoids any ambiguity in printed Theorem10.1 (10.2) gcd typo, since its cusp identity explicitly uses (c',r)=1. It uses no unproved uniform Hecke assertion: Lemma9.6 is precisely arbitrary-level scalar factorization including bad primes.

## 4. Distinct k1,k2 spectral and numerical count
Let δ=log d/log x, γ=log g0/log x, σ=log S/log x. All satisfy δ≥0, γ≥0, σ≥0, δ≤t+η0, σ≤δ+t+o(1). Since k1≠k2, v1−v2 nonzero multiple t0, and u≥U/polylog, both k_i∼K imply g0≤O(K/(dU)) polylog; hence γ+δ≤κ−t+o(1), or no terms. Thus R exponent 2κ−γ, N_f≤H K/g0 exponent κ+t−γ, J≤J0 exponent Cexp+δ+Uexp−Dexp=κ+t+δ. The key moving Bessel relation is
 |a'| J0 (H K/g0) ≪x^{Oη} C² R,
because x (C U/D) H K/g0 = C² K²/g0 up to constant scales, using C=N0=KL, U=N0/Q,H=Q/M and x=KLM. Hence X^-2≪x^{Oη}; since γ+δ≤κ−t and t<κ, both J,N_f ≪x^{o(1)+Oη}R≤RS. The upper spectral bound's large-sieve brackets are x^{Oη+o(1)}. The factors √J and √J (C²R/J)^(θ/2) are increasing in J (θ<1), so take largest J and N_f; then both θ factors are bounded by x^{o(1)+Oη}(|a'| H K/g0)^(θ/2) by the upper-scale Bessel identity.

For fixed r and s0, the number of tuples (g0,v1,v2,u) is x^o: g0|r, v1v2=r/g0, and u|v1−v2≠0. For each tuple the n-frequency coefficient counts ≤1+O(H g0/K)=x^{Oη+o(1)} h-pairs per n, because v_i∼K/g0, (v1,v2)=1 and h1 v2−h2 v1 fixed. Total h-pairs O(H²), so norm² ≤x^{Oη+o(1)}H². More explicitly sum over all tuple (r,s0) norm² ≤x^{o(1)+Oη}R H² since each fixed r has x^o tuple factorizations and s0|d u x^o. Cauchy over at most R S x^o tuples gives sum norms ≤x^{o(1)+Oη}√(R S) √(R H²), as used in direct BFI norm. This is valid even though θ_tuple varies. After multiply D/(C d) from exact integral and factor ℂ=C√R, total exponent at most
 ell + Rexp + σ/2 + (2t+2κ−γ)/2 + (κ+t+δ)/2 − δ
   + (θ/2)(1−δ+κ+t−γ)
 ≤ ell+3.5κ+2t+(θ/2)(1+κ+t)+o(1)+O(η+η0).
All δ terms cancel except favorable negative θδ/2; all γ terms favorable. Subtract from target3κ+2ell yields stated margin 1−s−1.5κ−(θ/2)(.5+s+κ).

## 5. Equal k1,k2 off-diagonal
If k1=k2=k but b≠0, reduce r=k, n=h1−h2≠0. Now u not constrained by nonzero k difference, but sum over (k,u,s0|du) has at most x^o K U tuples for any dyadic s0 (no need to combine tuple-dependent phases). For each, ||b||²≪x^o H³ by H pairs per hdiff and H² total pairs. Thus sum tuple norms ≤x^o K U H^(3/2), exponent κ+2.5t. R exponent κ, N_f≤H, J≤J0 as above. Same exact moving Bessel relation |a'| J0 H ≍ C² K; hence X^-2≪x^{Oη}. N_f≤RS since t<κ, but J/(RS) may exceed 1. The extra sqrt is ≤ x^{o+Oη} max(1,(J/(RS))^(1/2)), exponent ≤(t+δ)/2 (use σ≥0). Again θ factors combine with √J monotonic at maximal J,N_f. Multiply D/(C d), ℂ and sum norms, yielding exponent
 ell−δ+κ/2 +(κ+2.5t)+(κ+t+δ)/2+(t+δ)/2+(θ/2)(1−δ+t)
 ≤ell+2κ+3.5t+(θ/2)(1+t)+o+O(η+η0).
Target margin s−3.5t−(θ/2)(1+t)=1.75−2.5s−(θ/2)(.5+s). No hidden u loss, no forced common phase.

## 6. Rank7 fixed collar, exact numerical receipt, actual thin tube
At uniform rank7 κ=1/7, ell=3/7,s=4/7,t=1/14. Target B exponent 9/7=1.2857142857. Distinct off exponent=ell+3.5κ+2t+(7/64)(1+κ+t)=1.204241071428...; margin 73/896=0.0814732142857 (direct rational receipt: 1−4/7−3/14−(7/64)(17/14)=3/14−17/128=73/896). Equal off margin=1.75−10/7−(7/64)(15/14)=? =9/28−15/128=183/896=0.2042410714286. Main diagonal 4s−1 equals9/7, so no claim at equal point. For any sufficiently small fixed near-equal rank7 neighborhood, sort source angles x1≤...≤x7. Choose actual K singleton x4, L=x1+x2+x3, M=x5+x6+x7. Then M−L≥x7−x1>0 for any nonidentical profile, i.e. κ+2ell<1. All other conditions strict uniformly on small fixed neighborhood by continuous margins. Remove a tiny actual source tube max_i|xi−1/7|≤ε by the independently established physical marked-prime angular seam/positive bound (not a random model: e.g. fixed-u word with actual one/three source marks and genuine sieve bounds, each marked harmonic interval O(ε+1/log x)); The exact marked angular tube price is supplied in the [multi-mark seam note](fixed-even-grh-root-multi-mark-angle-tube-20270101.md). Cover compact complement by finitely many strict source charts for actual independent complete prime allocations, with exact multiplicity and count masks and physical radial smooth partition as R48 §6. All chart discrepancies o(M_normalization) under Dirichlet GRH. Then ε→0 after N→∞. This removes the true near-equal rank7 collar for arbitrary receiver moduli, conditional on stated GRH and verified actual tube pricing; not all rank7 or 4–8, and not a Goldbach proof.

**Explicit fixed collar:** \(|x_i-1/7|<1/80\) suffices. With median singleton K and the smallest/largest triples L,M, deviations satisfy \(|\kappa-1/7|\leq1/80\), \(|s-4/7|\leq4/80\). The distinct-off margin is at least \(73/896-(387/64)/80>0\), the equal-off margin at least \(183/896-(167/16)/80>0\), and \(\kappa-(s-.5)\geq1/14-5/80>0\). Here the only remaining strict seam is \(M-L\to0\), and \(M-L\geq x_7-x_1\). Physical marked-prime tube pricing pays it before the compact angular limit. The entire retained-congruence chart was independently audited against the primary BFI and Lichtman proofs.

**Later in R49:** [sparse tuple count and restricted-frequency refinement](fixed-even-grh-root-moving-Lemma17-sparse-tuple-weighted-sharpen-20270101.md) enlarges the distinct-factor range and covers the former unbalanced rank-four example. [Rank six](fixed-even-grh-root-rank-six-complete-angular-coverage-20270101.md) and [rank seven](fixed-even-grh-root-rank-seven-complete-angular-coverage-20270101.md) are both fully deleted in the conditional genuine nongiant source bank, after actual multi-mark seam pricing. This supersedes the preliminary near-equal-only rank-seven scope.

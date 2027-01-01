# R55 audited: all-receiver source Type II_3 sparse bad-base fourth moment, conditioned on actual target squarefull excess
Independently audited spectral and physical transfer. Extends audited R49/R51 retained 3-source-group dispersion via R53 positive cross-density and R54 sparse fourth moments. Unlike R54 fixed receiver or medium target-divisor method, this is an all-receiver-moduli estimate on an actual source angular region, with target selectivity only through squarefull excess. In particular applies to squarefree even N (including N=2p), which can lack usable medium divisors. Ordinary Dirichlet GRH only for actual source SW and restored receiver principal; no automorphic GRH. No strong Goldbach proof or unconditional reserve gain.

## 1. Actual setup
Use R49 moving BFI Lemma17 [R49 retained Lemma 17 proof](fixed-even-grh-root-moving-BFI-Lemma17-retained-congruence-20270101.md) §§1–2 and R51 [R51 moving good-Hecke proof](fixed-even-grh-root-moving-Hecke-product-convolution-r51-20270101.md). Source K=x^κ singleton true prime k1,k2 (distinct branch), L=x^ell second heavy true prime or independent bounded actual product, M=x^(1−κ−ell) third actual product. A=KL, s=κ+ell, t=s−.5>0, U,H≈x^t, Q≈√x. Short actual prime groups source support target-unit and ordinary GRH SW. Original moving target x=N; d|N target unit detector, d≤x^{t+η0} from R49 larger-d absolute deletion, δ=log d/log x. Pair congruence k1≡k2 mod d u, k_i units d u, u∼U up to polylogs; s0|d u auxiliary squarefree Möbius for c-unit detector. r_spec=k1k2, R≈K², (r_spec,s0)=1, exact divisor cusp 1/s0 at full level K_level=r_spec*s0. Actual phase scalar a'=N/d, unit r_spec. Determinant n=h1 k2−h2 k1 is unit r_spec, nonzero, injective in h pair since H≪K. Dyadic |n|∼T≤T0=HK, J≤Jmax=K d U, C≈KL, D≈L, original Bessel X²≈(Jmax/J)(T0/T); pref D/(C d). Same elementary arch separation, target unit masks and finite actual q transfer as already independently audited R49/R51. Each fixed ordered pair k1,k2 determines u|k1−k2 and s0|d u, so total true tuples ≤K² x^o for fixed d. Old diagonal, zero dual, repeated k estimates unchanged.

Define actual excess P_N=N/rad(N), ε_N=log_N P_N (not assumed small unless stated). Let a'=a_q*a0 with a_q supported on primes of s0 and a0 good unit level (since a' unit r_spec). Then a_q≤s0 P_N: radical a_q divides s0, while a_q/rad(a_q)≤N/rad(N). This is true for every target, independent of whether it has any medium divisor. Let n=w n0, w maximal s0-smooth part, n0 good level. Number w≤T s0-smooth is x^o per tuple; likewise all actual target/unit divisor sums. Write l=d_l y with d_l maximal level-smooth part, y good.

## 2. Exact inverse good Hecke and mixed (2,4,4)
For d'|(a0,n0), exact full-level Fourier identity as R51:
 ρ_c(a'n)=∑_{d'|(a0,n0)} μ(d') λ(a0/d') ρ_c(a_q w) λ(n0/d').
No division by any Fourier coefficient and no assertion about bad-prime eigenvalues. Apply Hölder (2,4,4) with common scalar λ(a0/d') in mixed measure |ρ∞(d_l)ρ_c(a_q w)|; l polynomial in measure |ρ∞(d_l)|², n polynomial in measure |ρ_c(a_q w)|². Canonical exact cusp phases absorbed into respective coefficients. Smooth spectral test separated before this step as R51.

Scalar mixed L2 by Cauchy between cusp measures. At infinity good identity λ(a0/d')ρ∞(d_l)=ρ∞((a0/d') d_l), exact density Topacogullari Lem2.7 with gcd≤d_l, K_level=R s0, so squared density ≤x^o (1+√N d_l/(R s0))≤x^o d_l (κ>1/4 in actual chamber). At exact AL cusp other good identity λ(a0/d')ρ_c(a_q w)=ρ_c(a'w/d'), gcd≤s0 gives density ≤x^o (1+A√w), A=√(N/d)/(R√s0)≤x^{.5−2κ}. Thus mixed scalar L2 ≤x^o d_l^{1/4}(1+A√w)^{1/4}.

l L4 unchanged good Hecke common-divisor expansion, product index length ≤J²/(d_l e_l²), norm ≤x^o J/(d_l e_l), sum common e_l harmonic then sqrt. Ordinary LS yields l L4≤x^o √(J/d_l)(1+J²/(R s0))^{1/4}. At Jmax exponent extra t/2+δ/2 (drop favorable s0); pref D/(Cd) times √Jmax has favorable δ^−1/2, cancels extra δ/2 exactly. (Small J Bessel √J X^θ monotone; LS bracket monotone J.) Product with scalar d_l^.25 leaves favorable d_l^-1/4, so sum level-smooth d_l subpower.

## 3. Sparse n-side fourth moment with bad base
Fix w,d', signed dyad T. Let B_w be actual hpair count with w|n, |n|∼T (can further restrict w exact and d' divides good part, only decreases). For n poly P_n=∑ b_{w d' z}λ(|z|), z=n0/d', use exact good Hecke |P_n|² at common divisor e fixed, absorb base ρ_c(a_q w) into Fourier coefficient at m=a_q w z1 z2/e². Support m≤x^o a_q T²/(w d'^2 e²), gcd(m1,m2,K_level)≤s0 since z_i good. Convolution ℓ1≤x^o B_{w d'e}² and squared ℓ2≤x^o B_{w d'e}² (divisor multiplicity, injective hpair map, coefficients bounded subpower). R53 independently audited positive cross trace at exact AL cusp, off-diagonal kernel (m1 m2)^.25 sqrt(gcd(m1,m2,K_level))/K_level, thus ≤x^o sqrt(a_q/w) T/(R√s0)≤x^o x^{ε_N/2} T/(R√w). Triangle in L2 over e and true ∑_e B_{w d'e}≤x^o B_w by divisor count over actual n, then square root gives n L4
 ≤x^o √B_w [1+x^{ε_N/2} T B_w²/(R√w)]^{1/4}.
This uses exact base bad-support bound, not a bad-prime Hecke eigenvalue assumption. Scalar and n extras combine via (1+A√w)(1+B/√w)≤O(1+B+A√w) for A≤1, where B=x^{ε_N/2} T H⁴/R. Thus after scalar+n and pointwise Bessel n-side (T0/T)^{θ/2}, need bound
 √B_w/H * (T0/T)^{θ/2} [1+B+A√w]^.25
uniformly, with θ=7/32. No aggregate independence or random arithmetic assumed.

## 4. True per-tuple counts and all dyads
Actual hpair count B_w≤min(H(T/K+1), T, H²/w+H): first fix h1 and interval for h2 length O(T/K+1), second injectivity of n integer, third fix h1 and solve h2 in a unique residue mod w since k1 unit s0 and w supported s0. Constants harmless x^o. Also w≤O(T) when B_w>0, T0=HK. Split fourth-root bracket into 1, B^.25,(A√w)^.25.

Diagonal 1: for T≥K, √B_w/H≤x^o sqrt(T/T0), pays Bessel. For T≤K, B_w≤min(H,T); after Bessel max at T=H by monotonicity, giving H^−1/2 K^(θ/2)=x^((κθ−t)/2). Thus diagonal cost max(0,(κθ−t)/2).

B^.25: bound √B_w≤H; factor T^(1/4−θ/2) increases since θ<1/2, max at T=T0. Gives x^{ε_N/8}(H⁵/K)^{1/4}, exponent (5t−κ+ε_N/2)/4 (if negative harmless).

A√w: in actual remaining chamber κ=b,ell=c and a≥19/128, heavy b≥313/1152, c≤341/1152. Then A√H≤x^{.5−2κ+t/2} and exponent .25−1.5κ+.5ell<0 because 3κ−ell>.5 (using stated bounds). If w≤H, scalar term≤1 so diagonal cost. If w>H, B_w≤H by exact congruence count, w≤T. Thus factor ≤x^o H^-1/2 A^.25 T^.125 (T0/T)^(θ/2). Monotone T since 1/8>θ/2, maximum T=T0. Exponent at max .125−.375(κ+t)≤0 exactly from remaining R51 source condition 2κ+ell≥5/6 (κ+t≥1/3). Hence bad w-tail entirely paid. No need a priori restriction w support beyond exact s0 units. This is why squarefree target bad-base scalar can be handled without false unit assumption.

All e,d',w,d_l sums x^o per tuple. Large original target detector d already paid. Thus extra spectral exponent relative R51 baseline is
 t/2 + max(0,(5t−κ+ε_N/2)/4,(κθ−t)/2).
Here t/2 l L4 term, plus δ/2 canceled by pref. Base distinct R51 D/(C d)*C sqrt R*sqrt J*H*K² has exponent ell+3.5κ+1.5t−δ/2 before extra. Target K³L². Distinct strict margin requirement
 ell−κ/2−1.5t > t/2 + max(0,(5t−κ+ε_N/2)/4,(κθ−t)/2).
Equivalently all three:
 2.5κ+ell<1,
 14κ+9ell+.5 ε_N<6.5,
 (2+θ/2)κ+.5ell<.75.
First and third hold uniformly in remaining true rank4 chamber. First 2.5b+c≤2b+(1−a)/2≤7(1−a)/6<1 since a≥19/128. Third using b≤(1−a)/3≤109/384≈.28385, c≤341/1152≈.29601 gives ≤(2+7/64)(109/384)+.5(341/1152)<.75. Previous diagonal, h=0, equal-k and κ+2ell<1 margins all strict as R51. Thus genuinely new all-moduli source chart in this target class.

## 5. Physical consequence and scope
For actual rank4 remaining a≤b≤c≤d, a∈[19/128,1/6], b≥313/1152, d≤341/1152, choose source K=b, L=c genuine individual heavy primes, M=a*d product; exact fixed-bin allocation GRH SW and receiver principal transfer as R49/R51. All actual receiver shapes allowed, including single high giant prime plus arbitrarily small true free cofactor. Since c≤(1−a−b)/2 and b≤(1−a)/3,
14b+9c≤(23/3)(1−a).
Thus all source a>(7+3ε_N)/46 vanish on every receiver, off genuine source thin seams: multiply second strict condition by 2 gives 28b+18c+ε_N<13, true if (46/3)(1−a)+ε_N<13. In particular any squarefree even target (ε_N=0) deletes all a>7/46≈.1521739, including targets N=2p with no usable medium divisor. Example actual source (.155,.280,.282,.283), receiver high giant .45 and free .05, b,c chart 14*.280+9*.282=6.458<6.5, passes if ε_N<.084; prior fixed-r all-target floor 19/128 and sparse fourth high giant wedge fail, and target-divisor method can fail for N=2p. This is genuinely target-selective through squarefull excess, not target medium divisor existence, and uniform all receiver in new angular slice. For arbitrary N with high squarefull excess no guarantee. Even squarefree source a≤7/46 not universally deleted; e.g. near-balanced heavy a=.149, b,c,d≈.2837 may fail strict second norm. Do not claim all-target or Goldbach.

Primary cross trace/positive test from audited R53/R54 notes, Topacogullari Lemma2.7 printed p153, exact same cusp normalization as R51; no f⊗k separation here so harmless cusp translation in n coefficients. Ordinary LS Lichtman Thm8.2 and pointwise elementary Bessel Thm8.3. The mixed scalar/bad-base normalization, all tuple dyads and actual source/receiver transfer were independently audited.

## 6. Stronger audited small-prime valuation refinement

Keep all foregoing parameters, and set g=rad(a_q), an actual squarefree divisor of N, g|s0|d u. Because original target detector d and u are both <=x^(t+eta0+o), any prime dividing g individually is <=x^(t+eta0+o). Define P_g=prod_{p|g} p^{v_p(N)−1}. Then a_q <=g P_g <=s0 P_g, exactly (a' divides N). In the n fourth cross-kernel replace global P_N by P_g; all per-tuple calculations remain unchanged, and only the excess term carries P_g^{1/8}.

Fix g (at most x^o choices as g|rad N) before summing ordered distinct k1,k2 and u,s0. The necessary actual pair congruence k1≡k2 mod d u implies g|k1−k2. Thus number of integer pairs k_i in K-dyads is O(K²/g+K), and since g<=d u<=x^(2t+eta0+o)<<K on actual chamber, this is O(K²/g). Imposing prime k_i only decreases the count. For each distinct pair the exact original u divides k1−k2 (and s0|d u), so each pair permits x^o tuples; d fixed outer most x^o options. Consequently the final tuple triangle in §4 above gains g^-1, uniformly for all actual masks and additive phases; no congruence law of distribution is assumed.

Retain additionally the previously dropped favorable s0^-1/4 factor in the l fourth moment. The bound sqrt(J)(1+J²/(R s0))^.25 multiplied by (Jmax/J)^(θ/2) is increasing in J, so evaluate at Jmax≈K d U (small η harmless). At this scale Jmax²/(R s0)≈d² U²/s0 >=dU up to subpower losses, since s0|d u. Therefore the exact extra l factor is <=x^o (dU)^.5 s0^-1/4. This produces precisely the original t/2+δ/2 exponent but also an additional factor s0^-1/4<=g^-1/4.

All three branches of the §4 above bracket gain g^-5/4 from these two independent factors. Diagonal and scalar branches can discard it; excess branch has
P_g^{1/8} g^-5/4 = prod_{p|g} p^{(v_p(N)−11)/8}.
Thus after summing x^o choices of g, replace epsilon_N in all final statements by
 epsilon_11(N;ξ)= log_N prod_{p<=N^(13/192+ξ)} p^{max(v_p(N)−11,0)},
for arbitrary fixed ξ>0, choosing all η0,η losses small enough relative to ξ and strict margins. Indeed t=b+c−.5 <=2(1−a)/3−.5<=13/192 on actual chamber. All omitted primes individually exceed the possible prime factors of s0. This cutoff is unrelated to the original rough sieve floor.

The new strict chart is 14b+9c+.5 epsilon_11(N;ξ)<6.5, with other two same uniform tests, and in particular all a>(7+3 epsilon_11)/46 disappear on every actual receiver. This includes ALL targets N whose prime valuations at and below N^(13/192+ξ) are at most 11, and allows arbitrary valuations of primes above that cutoff. It includes every squarefree even N, every cubefree N, N=2p² with large p even though global squarefull excess is huge, etc. It does not assert uniform closure for e.g. N=2^j (epsilon_11 nearly 1), nor for all surviving a<=7/46 even when epsilon_11=0.

This stronger criterion follows from actual retained congruence and exact divisor support, not a probabilistic receiver or target model. No alteration of original cross trace above, no new primitive/oldform assertion. This replaces the squarefull excess in §5, and is not additive. The stronger retained-congruence tuple count and level factor were independently checked.


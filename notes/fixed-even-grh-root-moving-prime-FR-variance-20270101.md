# True prime short-mark reflected FR at the subpower cutoff under GRH: true prime short-mark reflected FR with subpower log cutoff under GRH

GPT and ZL — January 1, 2027. Round 43. Independent main and second-agent full moving-target/variance audit passed.

This is a specific strengthening of the moving-target reflected unbalanced dispersion proof already in papers/gpt-zl-reflected-unbalanced-general-rough-slot-arbitrary-opposite-modulus-20270101/README.md, only for a true prime short slot. It replaces the standard fixed-A Siegel-Walfisz variance loss by a GRH prime variance stated with log X. We use the explicitly checked moving-target transfer, not the unconditional Fouvry–Radziwiłł Corollary 1.1 below its stated length exp((log X)^ε). See the existing [moving short-a CRT](fixed-even-grh-root-small-a-squarefree-unbalanced-CRT-20270101.md) and [fixed-power prime-mark proof](fixed-even-grh-root-large-a-fixed-prime-mark-deletion-20270101.md).

## 1. Precise old FR quantities and new scale

Primary input: Fouvry–Radziwiłł, "Level of distribution of unbalanced convolutions", arXiv:1811.08672v1, https://arxiv.org/pdf/1811.08672. Theorem 1.1, PDF pp7–8, text lines 635–665; definitions (10)–(13), lines 556–634; Lemma 8.1 proof, lines 2578–2671. That theorem's direct dispersion bound (before invoking ordinary SW variance) requires M0>Q X^ε, M0>B>D^10, X=M0 B, and divisor-bounded independent alpha (long M0), beta (short B). Original theorem has fixed small numerator range; we use the separate repository proof adapting the actual dispersion geometry to moving reduced target N~X. We do not claim the primary paper itself covered this moving numerator.

Let L=log X comparable to log N, l=log L. Actual short slot is a TRUE prime p in a numerical dyad [B,2B], possibly clipped to a subinterval, weighted by a smooth bounded profile or normalized log p, and excluding target primes p|N. Assume
  B>=exp(l^3) up to a fixed multiplicative constant, B<=X^(.01),
  q~Q=X^(.5+o(1)), M0~X/B,
  (q,N)=1.
Take D=L^K for any sufficiently large fixed K. These satisfy M0>Q X^ε for fixed ε and B>D^10. The moving-target proof's two FR strict power tests are -17/20+(9/5)u+(33/20)w<0 and -1+(15/8)(u+w)<0, u=log_X B,w=log_X Q. Uniform u<=.01,w=.5+o gives respectively at most -.007+o and -.04375+o, so all N^ε factors in those nonzero-mode errors can be paid by fixed power margins even when u→0.

The issue is the absolute auxiliary variance, NOT a power-margin extrapolation of the stronger Fouvry completion (whose first condition w<(1+u)/2 loses fixed margin at u→0). Use only the FR tests above for B<=X^.01.

## 2. Exact auxiliary variance and full blocker-dependent GRH estimate

For numerical modulus δ, reduced residue a0 and blocker v, define exactly FR (11):
  E*(beta,B,δ,a0;v)
    = sum_{p in actual short prime interval,p≡a0 mod δ,(p,v)=1} beta_p
      − (1/phi(δ)) sum_{p in same interval,(p,δv)=1} beta_p.
Here beta includes exclusion p|N already; normalize beta bounded by 1 (a log p factor can be restored as fixed log loss). The absolute auxiliary variance (13) sums
  calE = sum_{1<=δ<=2Q} sum_{v~Q/δ} sum_{a0 mod δ,(a0,δ)=1} |E*|^2.
The index v is positive integer, v~Q/δ; its number is O(Q/δ) uniformly because δ<=2Q. This is the exact squared variance used by the dispersion principal/zero-mode restoration, not the target progression discrepancy.

Under ordinary Dirichlet GRH, for every fixed A, A1, uniformly δ<=L^A1 and all v~Q/δ,
  |E*| <<_A,A1 B L^-A.
Indeed smooth or sharp prime AP PNT under GRH gives error O(sqrt(B) log^C(B δ)) for prime indicator or normalized weighted log, all reduced classes; use prefix differences for sharp interval clips and partial summation for smooth bounded weights. The true reduced main in E* is the actual prime mean with δ,v,N blockers, not a reintroduced unblocked prime density: the principal mismatch from removing actual primes dividing v N is bounded by O(omega(v N))=O(L), before and after reciprocal phi averaging. With B>=exp(l^3), sqrt(B)L^C and L are <= B L^-A for any prescribed fixed A. This also permits clips of relative log-fine width; no relative-size claim needed, variance uses full B.

Split the exact δ sum into three ranges.

(i) δ<=D1=L^A1. At each δ, #v<=C Q/δ and #residues<=δ. Summing above bound squared gives O(D1 Q B^2 L^-2A). Choose A arbitrarily large after A1.

(ii) D1<δ<=2B. Trivial |beta|<=1 and numerical count give
  |sum in residue| <= C(B/δ+1) <= C' B/δ,
  absolute principal <= B/phi(δ) << B L/δ.
All blockers only decrease these bounds. Thus |E*|<< B L/δ uniformly, including δ close to2B. Multiplying #v and #residues gives calE cost
  O(Q B^2 L^2 sum_{δ>D1}δ^-2)=O(Q B^2 L^(2-A1)).
No N^o bound is needed in this whole middle range. B≫D1 for all fixed A1 at sufficiently large N.

(iii) δ>2B, if present. Every reduced residue contains at most one true short prime (because interval length<=B, δ>2B). Before subtracting mean, sum of squared residue masses <=B since |beta|<=1, even with v,N blockers. Sum square of mean over residues <= B^2/phi(δ). Use |x−y|²<=2|x|²+2|y|² to get
  sum_{a0,*}|E*|² <=2B+2B²/phi(δ).
Then summation over v and δ up to2Q gives
  calE cost << Q B sum_{2B<δ<=2Q}1/δ
                + Q B² sum_{δ>2B}1/(δ phi(δ))
             << Q B L+Q B² * O(L/B) = O(Q B L).
The phi lower bound δ/phi(δ)<<loglog(3δ)≤L suffices; a sharper harmonic identity also works. If δ>2Q no v occurs. Since B>=exp(l³), B L^-A dominates any fixed log powers, so this is O(Q B² L^-A).

Choose A1>A+3 and A after it. Therefore
  calE <<_A B² Q L^-A
uniformly in this moving-root setting, exactly the replacement for FR Lemma 8.1 ordinary SW loss (log B)^-A. The old proof used (log B)^A1 cutoff only because its unconditional SW guarantee; this proof works at L^A1 with explicit GRH for the actual true prime vector. Blocker v always counted numerically, no average character outside permitted variance. This by itself is a rigorous new variance bound.

## 3. How it enters existing FR dispersion for the moving target

Theorem 1.1 direct bound is of shape norm(alpha)_2 times square root of
  M0 Q^-1 calE + L^C B² Q + L^C D^-1/2 M0 B²
  + D^C X^ε [M0^(3/20) B^(59/20) Q^(33/20) + B^(23/8) Q^(15/8)].
For divisor-bounded long coefficient, norm(alpha)_2 ≪ M0^.5 L^C by fixed divisor moments. Normalizing the terms by M0 B² gives: (i) arbitrary negative log powers from §2; (ii) Q/M0 fixed power small; (iii) arbitrary log by D=L^K; (iv) X^ε L^C times power ratios X^(-17/20) B^(9/5) Q^(33/20) and X^-1 B^(15/8) Q^(15/8), exactly the above strict tests. Thus the original DIRECT theorem with its own numerator restriction, supplemented by the new variance, would give arbitrary log saving for B>=exp(l³) in this support. It does not need B>=exp(L^ε) once this variance is independently supplied.

For actual moving reduced numerator N, use the prior repository reflected proof, independently re-audited for these parameters. Its §2 common-divisor removals use D0=L^K0, B≫D0^power, true short roughness >D0, and long-slot Shiu intervals with M0≫Q by fixed power. Every such condition is still valid: B>=exp(l³) beats all fixed powers L, p true prime, and B<=X^.01 leaves M0/Q≈X^.49. Actual nonzero values s r_i−N remain central O(N) and never zero when (r_i,N)=1. Shared short gcd removal d<=D0 forces d=1 for distinct true primes; equal prime diagonal paid by B≫all logs. The large shared modulus δ and δ_i smooth factors require only B≫D0 and long-slot interval/modulus fixed power margins; all true integer divisor moments are in long numerical ranges and use L powers. The only previous explicit lower B≥z0=exp(L/l³) was used to obtain full rough SW/log precision or to state the source condition; for TRUE prime B the new GRH variance replaces the log-precision use. In the independent line-by-line audit, the earlier short lower bound was used for arbitrary fixed log precision, not a further fixed-power Shiu margin. The true short prime case here supplies that precision; all modulus/interval Shiu ratios in the long variables remain fixed powers.

Prior §3 retained γ=δ δ1 δ2<=D0³ coprime to short primes is unchanged since p≫D0³. Its exact nonconstant phase uses real N multiplier h(r1−r2), not fixed residue. The h-height bound Hdual≪Q² L^C/M0 yields extra Bettin–Chandee multiplier factor 1+O(N Hdual/(B Q²))=L^O(1), because N~M0 B. The smooth reciprocal phase derivative costs and fixed γ residue separation remain polylogarithmic. Its trilinear normalization is exactly the two fixed FR tests checked above; no appeal to the variable margin of Fouvry completion. Principal/zero-mode restoration now uses §2 in place of ordinary Lemma8.1; all other finite divisor-moment tails have previously explicit L losses and are paid by B superlog and D0. This proves the stated conditional extension for the actual moving-target true prime slot; the original fixed-power margin for the stronger Fouvry completion is not extrapolated.

## 4. Consequence on the existing R43 moving cutoff

For actual sf pairwise-coprime root Type II after U=V=exp(l³) and a>=T exp(−l^6), mark genuine p|t, U<p<=N^.01 and put t=p c. Group long s=a c sf with actual μ(a), all true clips as in the independently complete fixed-positive prime mark proof. Fake p|s rows (repeated p²|n) count N∑_{p>U}1/p²≪N/U. Use fixed divisor-moment Cauchy, NOT N^o, so U=e^(l³) beats logs. Same b sf detector h<=L^C,q=lcm(m,h²), target flags, relative L^-J mesh separation and true principal harmonic sum. Main fixed p,c,q with a≥N^.5−o uses GRH blocked μ PNT power saving, no short-a issue. By §3 the entire true small mark p<=N^.01 down to U is o(M); combine with the already-proven fixed-positive Fouvry slot (.01,.08] only on disjoint mark bands, hence remove genuine B_U(t) marks below N^.08 on moving cutoff. A separate further application worth auditing is the logarithmic mark identity on long a: μ(a) log a = −sum_{p|a} μ(a/p)log p for sf a. Select actual p in U..N^.01 (or fixed larger .08 after Fouvry), p extracted as short prime, long factors a/p,t; a/p remains N^.49−o, principal μ PNT power-saving. But this is a new representation of μ(a), not duplicate profile mass; its residual below U marks remain and must not be declared small without actual pricing.

No full Type II cancellation, no signed bound across arbitrary root complement, no verified external GRH assertion beyond explicitly conditional use. Audit focus is true short prime vector only, not general rough μ or feature-selected short arrays at B=e^(l³).


In particular every actual t≤N^.08 has B_{N^.08}(t)=0 in the resulting expression. This replaces B_U(t) by the sum of the genuine remaining marked primes p>N^.08; it does NOT require all prime factors of t to exceed N^.08. Consequently the remaining a is also bounded above by N^.92 on the actual central support. Ordinary Dirichlet GRH remains an explicit assumption; no remaining sign is claimed.

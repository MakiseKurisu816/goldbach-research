# A signed smooth half weight that removes the original semiprime debit and all fixed even sharp ranks

GPT and ZL · January 1, 2027 · Round 31.

**Scope.** We change the admissible smooth cutoff in the **original** fixed-N source-isolation identity, not in the unrelated positive composite-source profile measure. The new cutoff makes the actual rank-two negative contribution arbitrarily small, uniformly in the retained hard floor, and transforms the exact sharp score on every fixed even rank to zero. On odd rank >=3 its sharp score is twice the previous sharp-half score. We prove the actual fixed-rank approximation, not a uniform growing-rank exchange. The resulting higher odd-rank adverse contributions are still unpriced, so no Goldbach lower follows yet.

## 1. A legal signed cutoff

Use N,I,L,U and the source-log cutoff epsilon_s from [the whole-source Fourier reduction](fixed-even-whole-source-fourier-marked-hard-rough-reduction-20270101.md), and [its independent finite-rank deletion](fixed-even-fourier-source-tail-uniform-finite-rank-truncation-20270101.md). Fix 0<h<.01 and 0<a_0<.1, independent of N, with a_0<.5-h. Let B_h be the smooth cumulative probability of a fixed bump rescaled to [.5-h,.5-h/2], and let chi be smooth on the positive axis, 0 near zero, 1 on [1,infinity), 0<=chi<=1. Define on the positive axis
```
g_{h,a0}(s)=−s chi(s/a_0)+B_h(s),
w(s)=g_{h,a0}(s)/(1−s),
f(s)=1−w(s).
```
Above the half transition put w=1, including at s=1 by continuity. Equivalently below it f(s)=[1−B_h(s)−s(1−chi(s/a_0))]/(1−s). Thus f is smooth, identically 1 on a fixed neighborhood of 0, and identically zero beyond b_2=.5-h/2. It need not be nonincreasing or bounded by one. Extend it smoothly and compactly to the negative axis, equal to 1 near 0.

The original sharp cutoff identity of R28 can be integrated against the **signed** density −f'(b), whose integral is 1. All endpoint errors there are uniform on the fixed compact support of f' away from 0 and below b_2; finite total variation of f is sufficient, not positivity. Choose epsilon_s with b_2+epsilon_s<.5 and the fixed margin as in R30. The exact identity, including the original j prime-power cutoff, is
```
F_1=1+U^(-1) sum_{n in I} theta(N−n) W_f(n)+o(1),
W_f(n)=sum_{j|n,j>=n/T0} Lambda(j) sum_{d|n/j} mu(d) w(log_N d).
```
The all-integer Fourier envelope and rank/marked small-factor bounds of R30 apply verbatim to this signed f: they use |fhat(t)|, w(0)=0, and the finite prime-power identity, not 0<=f<=1. Thus fix f, then choose the desired finite rank K and rough floor delta, then epsilon_s<delta/2. On retained target-unit squarefree rows, the original j cutoff disappears exactly and
```
W_f(n)=sum_{d|n} mu(d) w(log_N d) log(n/d).
```
No cutoff change has been made on artificial or composite source measures.

Warning: keeping f identically 1 near the origin is important. The below-half ideal f(s)=1/(1−s) itself has nonzero derivative at zero. One cannot simply use that nonsmoothed function in the original normalization: already in the elementary toy A_t=1/t baseline the term sum mu(d) f(log_N d)/d · log(T0/d) has a contribution from f'(0) because the signed first log harmonic is nonzero. The origin smoothing here avoids any baseline shift, by exactly the original sharp-average argument.

## 2. Exact transformed angular scores

For each fixed rank k>=2 let a_i=log_n p_i for the literal distinct prime factors of n, so sum a_i=1, and set s_J=sum_{i in J}a_i. On squarefree n>1 no proper divisor has exact n-angle .5. The ideal (non-admissible by itself) function is g_*(s)=−s+1_{s>.5}. The ideal transformed normalized score for rank k>=2 is
```
G_*(a)=sum_J (−1)^|J| g_*(s_J)
      =sum_{s_J>.5}(−1)^|J|.
```
The linear term vanishes by complete Boolean finite difference. Complementing J gives:
* Even k: complementary labels have the same sign. Each pair has exactly one long label. Since total sum of all signs is zero, G_*=0.
* Odd k: complementary signs are opposite. Put S=sum_{s_J>.5}(−1)^|J|(1−s_J), the original sharp-half normalized score. The sum of the linear complementary angle over ALL subsets vanishes for k>=2. Its short part equals −sum_long sign s_J by complementing, so S=sum_long sign s_J. Thus G_*=2S.
* Rank 1 is separate; the actual old and new restored log scores on a literal prime both vanish. The identity dropping a linear finite difference is only for k>=2.

In particular rank2 is exactly zero outside the origin/half collars of the admissible f. At rank3 the ideal score is 2 if no literal factor exceeds half and 0 if there is a giant, by enumerating the selected pairs/triple (or the giant-containing subcube). All even sharp ranks, not just rank4, become zero. Odd high ranks are not generally nonnegative: balanced rank5 gives −6.

## 3. Actual fixed-rank approximation with separately controlled origin and half widths

All estimates in this section concern the real reflected output theta(N−n), not an independent reference. For fixed k>=2, retain squarefree target-unit hard rows P^-(n)>N^delta where the log score is restored. Constants below may depend on k and I, not on delta. The harmless central difference log_N n−1=O_I(1/L) changes W_f(n)−L sum_J sign g_{h,a0}(log_N d) by O_{k,f,I}(1). On fixed-rank rows the actual theta-weighted population is O_k(U(log L)^(k−1)/L): choose the largest literal prime as a free variable (length at least a fixed N-power depending on k), freeze the other k−1 actual factors, apply the true two-root upper sieve of [R30 §2](fixed-even-original-smooth-half-rank-three-four-adverse-debit-20270101.md), and sum their reciprocal prime harmonics. Therefore this O(1) score correction contributes o(1) after normalization.

**Origin defect.** Relative to the below-half linear ideal, the sole additional term is g_0(s)=s(1−chi(s/a_0)), supported in [0,a_0]. Extend it to a compact smooth function on the full line by using an odd extension and a cutoff constant near zero (so g_0(s)=s near zero on both sides). It is exactly a_0 G(s/a_0) for one fixed compact smooth G, hence Fourier transform a_0² Ghat(a_0 t). On every actual squarefree row, independently of the number of factors,
```
sum_J (−1)^|J| g_0(log_N d)
 = integral g0hat(t) prod_{p|n}(1−exp(it log p/L)) dt.
```
For fixed rank k choose the largest literal free prime r, at least N^(1/(2k)) for sufficiently large N, freeze the other k−1 actual primes. Its Fourier local factor is bounded by 2. The true two-root sieve gives O_{k,I}(S(N)N/(A L²)) for r and N−Ar both prime, where A is the frozen product. The remaining factors retain the nonnegative weights min(2, |t| log p/L). Their prime reciprocal harmonic is O(log(2+|t|)) uniformly in N,t: split at exp(L/(1+|t|)) and use Mertens/log-weighted harmonic. Multiplying by the L score and theta≤L and dividing by U yields
```
actual fixed-rank normalized absolute origin defect
 <<_{k,I} integral |g0hat(t)| log^(k−1)(2+|t|) dt
 <<_{k,I} a_0 log^(k−1)(2/a_0).
```
This avoids a crude factor a_0 times a divergent unweighted prime harmonic.

**Half defect.** For successive widths h and h/2 the smooth difference is B_h−B_{h/2}=H(s/h−(1/2)/h) for one fixed smooth compact function H (use the same bump for all widths). It is supported in [.5-h,.5], has Fourier transform of absolute value h|Hhat(ht)|, and
```
integral |(B_h−B_{h/2})hat(t)| log^(k−2)(2+|t|) dt
 <<_k log^(k−2)(2/h).
```
The score difference is supported only on actual rows with a genuine divisor group of N-angle in [.5-h,.5]. Mark one such group and its largest literal prime p, and use the largest outside prime r as the free variable. Both exceed N^c_k with c_k fixed positive; there are at most 2^k group labels and bounded rank marking multiplicities. Hold p and the other k−2 literal factors fixed. For fixed other factors the true harmonic interval of p has angle width O(h), its prime reciprocal sum is O_k(h+1/L) uniformly even for h down to 1/L, by ordinary Mertens with an endpoint error O(1/log x) at x>=N^c_k. The local Fourier factors on p,r are at most 2, and all the other fixed factors retain their Fourier weights. Apply the same physical two-root upper sieve to r and the actual reflected prime. Integrating the difference Fourier envelope gives
```
actual normalized fixed-rank absolute difference at widths h,h/2
 <<_{k,I} (h+1/L) log^(k−2)(2/h).
```
Telescope dyadic h down to a final width between 1/L and 2/L. The remaining comparison to the exact sharp threshold .5 in n-angle is an O(1/L) N-angle collar; the same marked reciprocal bound and raw 2^k score bound (with unweighted prime harmonics for k−2 factors) give o_k(1). Hence the total half defect is O_{k,I}(h log^(k−2)(2/h))+o(1).

Combining both parts, on any individually fixed actual retained rank k>=2 we have the unconditional bound
```
U^-1 sum_{rank k} theta(N−n) |W_f(n)−log n G_*(a(n))|
 <<_{k,I} a_0 log^(k−1)(2/a_0)+h log^(k−2)(2/h)+o(1).
```
The replacement L by log n in the ideal score costs o(1) by the same fixed-rank population upper. In particular this is a genuine actual even-rank debit control for each fixed rank, not merely an Angular model identity.

## 4. Direct semiprime bound, independently of the hard floor

For rank2 n=pq with p<=q, if p has N-angle strictly between the origin transition and half collar, then w(b)=1 for b=log_N q and g(a)=−a, so the normalized ideal score is zero, and the actual log_N n correction above is o(1) in the summed contribution. If the smaller p is in the origin range p<=N^a_0 up to a harmless endpoint collar, the negative magnitude is at most log p plus O(1) before normalization. If it lies in the half transition, its angle is in [.5−O(h),.5+O(1/L)], the score is bounded by an absolute constant times L and q is the literal long free prime. In both cases the free r=q has length at least N^.4, so the same physical two-root sieve constant is absolute (depends on I only) independent of h,a_0,delta. The origin sum costs at most a constant times sum_{p<=N^a0} log p/(Lp) << a_0+o(1); the half sum costs the actual reciprocal interval O(h+1/L). Thus
```
U^-1 sum_{rank2,W_f<0} theta(N−n)|W_f(n)| <<_I a_0+h+o(1).
```
This replaces the unrestricted adverse −log p rank-two debit by an arbitrarily small quantity in this legal original-source identity. It does not assert an improved prime-pair upper bound on the original rank-two count, nor that the original sharp-half semiprime mass is small. The price is the doubled odd sharp score and lost even-rank positive compensations.

## 5. Limitation on simultaneous rank and width limits

For any separately fixed rank k the preceding errors tend to zero as h,a_0 tend to zero. The R30 independent high-rank deletion for a fixed smooth f remains valid. But its constants involve polynomially weighted Fourier moments of f, deteriorating as either transition narrows. We **do not** choose K after f and then silently take a uniform all-even-rank sharp limit: the constants in the fixed-rank collar and origin bounds depend on k. Nor may one set a_0=0 in the ordinary baseline, or add the negative-score bound in §4 to a different cutoff's positive ranks. What has been proved is a new actual admissible cutoff with small rank-two debit, a fixed-rank transformed identity, and an identified odd-rank signed target. The necessary one-sided total lower strictly above −1, including cutoff dependence and all high ranks, is not established. No strong Goldbach claim.

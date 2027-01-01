# Whole medium-prime row deletion: delete all medium-prime donor rows and collapse full Type II to finite-rank rough composites

GPT and ZL — January 1, 2027. Round 44. Independent main and second-agent audits passed.

Scope: ordinary Dirichlet GRH conditional. Start with original R42/R43 squarefree donor Type II BEFORE deleting small a, i.e. use moving Vaughan U=V=e^{l³}, all actual a,t>U. Its short Type I terms already paid with donor squarefree mask by R43. Use established moving-target reflected FR/Fouvry theorem and new true-prime variance audited separately. This is a signed reduction on actual physical rows, not an estimate on remaining rough composites. See [the original full squarefree Type II reduction](fixed-even-grh-root-small-a-squarefree-unbalanced-CRT-20270101.md) and [the audited moving prime FR variance](fixed-even-grh-root-moving-prime-FR-variance-20270101.md).

Set L=log N, l=log L, U=e^{l³}, R=N^.08, Y=L^K for sufficiently large fixed K chosen after necessary log saving. For large N, Y<U<R. Actual root branch is
  S_J=±1/(4L) Σ_{at+mr=N, a,t>U; at,mr sf,target units} μ(a) μ(m) B_U(t) V_H(m,r),
where n=at and b=mr are central, m,r near square root, V_H includes 1/log n and centered D/O radial profile. All four factors pairwise coprime. B_U(t)=Σ_{p|t,p>U}log p on actual sf t, so it vanishes on t<=U. Source weights bounded by fixed log powers; all radial derivatives fixed log powers; absolute expanded physical mass bounded by N L^C by fixed divisor moments.

## 1. Exact medium-row Ramaré extraction, no factor-profile assumption

For actual sf n, let j(n)=#{prime z|n:Y<=z<=R}. On j(n)>=1 insert 1=Σ_{z|n,Y<=z<=R}1/j(n). Write n=z s; actual n sf gives s sf and z∤s, so j(n)=1+j(s). Denominator 1/(1+j(s)) is independent of the selected short z and ≤1. Since all a,t pairwise coprime, marked z belongs exactly one of a,t:

A. z|a: write a=z c, s=c t. μ(a)=−μ(c). Long grouped coefficient (including sign) is sum over c t=s of −μ(c) B_U(t)/(1+j(s)), with t>U exact and dependent cutoff z c>U handled below. No long mark otherwise depends on z.

B. z|t: write t=z e, s=a e. μ(a) independent, and B_U(t)=B_U(e)+1_{z>U}log z. Split z<=U and z>U and these two additive weights, so short z weight 1 or log z with actual interval and target-unit restrictions; long coefficient grouped over a e=s, μ(a)/(1+j(s)) (with B_U(e) where needed), a>U exact, z e>U dependent cutoff. In case log z term, z>U automatically enforces z e>U. All long coefficients divisor-bounded with fixed log powers and retain s sf,(s,N)=1. No assumption that a or t has independent factorization distribution.

Temporarily omit z∤s only after true repetitions paid: fake z²|n count <=N Σ_{integer z>=Y}z^-2 ≪N/Y. All expanded weights including denominator and case multiplicities bounded by fixed τ(n)^C τ(b)^C L^C. Cauchy with fixed divisor moments makes cost ≤N L^C Y^-1/2, as small as desired by K large. Restore same fake terms in principal by actual n count without any progression restriction. This is not a per-modulus +1.

## 2. Exact receiver squarefree detector and source cutoff separation

Insert b squarefree detector Σ_{h²|b}μ(h), truncate h<=L^C0 with C0 fixed large. True bad b count O(N/L^C0) and divisor moments pay arbitrary necessary inverse-log order. Keep actual m sf, target units. Fixed h and d=(m,rad h) determines q_mod=lcm(m,h²)=m h²/d, m uniquely recoverable from q_mod; restrict actual m sf and gcd(m,h)=d, q_mod target unit. q_mod is numerical arbitrary modulus near N^(.5+o), including nonsf, exactly same setup as earlier reflected proof. For physical congruence n≡N mod q_mod, r=(N-n)/m; radial is smooth function W_H(n/N,m) including compact central supports. All fixed relative derivatives fixed log powers. Number h,d copies fixed log powers.

Separate each genuine product z c>U, z e>U via relative L^-J numerical meshes of z,c/e and remaining factors, leaving exact independent conditions inside long grouping. Any mesh straddling threshold forces a or t in a relative O(L^-J) collar about U. Actual n multiples of such a or t have weighted ungrouped count (before divisor multiplicities) ≤Σ_{d in collar} N/d≪N(L^-J+1/U). Cauchy with fixed divisor moments pays all physical cutoff approximation errors; smooth radial mesh errors use total absolute expanded mass ≤N L^C and sup error O(L^-J+C'). Same ungrouped true integer counts pay principal boundary with additional harmonic reciprocal modulus sum, and all masks can be reassembled after discrepancy. For principal terms no actual congruence needed to bound bad n, and physical radial compacts n. Use fixed J large, number of charts fixed log powers independent of K (dyads O(L), meshes L^J). For each chart short true prime vector beta_z (1 or log z) independent long s coefficients. Normalizing all fixed log weights leaves exactly old reflected short-long setting at n=z s central, s≫q_mod by a fixed power.

## 3. True prime moving variance down to Y=L^K with required loss

Earlier R43 note gave exact FR auxiliary
  calE(β,B,Q)=Σ_{δ<=2Q} Σ_{v~Q/δ} Σ_{u mod δ,*} |E*(β,B,δ,u;v)|²,
where E* uses actual v,N blockers and reduced residue means. For B in [Y/2,N^.01] (dyadic short prime scale), normalize beta ≤1. Need one prescribed log saving A_req (chosen after mesh and all log weights), not claim arbitrary loss for a single fixed K. Set δ threshold D1=L^A1 with A1>A_req+3. Small δ<=D1: GRH prime AP error O(√B L^C) plus O(L) removed primes dividing v,N, works for actual interval clips and smooth weights by partial summation. Therefore calE small part ≪D1 Q B L^(2C), i.e. relative to B²Q loss L^(A1+2C)/B. Medium D1<δ<=2B: |E*|≪ B L/δ, summed relative loss L²/D1. Large δ>2B: each residue at most 1 prime, squared sum ≤2B+2B²/φ(δ), total relative loss O(L/B). Take K>A1+2C+A_req+10 and K>A_req+10. Then all three give calE≪B² Q L^-A_req. Also choose K above all fixed D0=L^K0 powers used by reflected common-divisor removals and required diagonal B≫L^C. No change to moving-target power margins: for u=log_N B<=.01,w=log_N Q=.5+o, FR tests -17/20+(9/5)u+(33/20)w<0 and -1+(15/8)(u+w)<0 have fixed negative margins. Prior direct FR proof with explicit auxiliary variance applies after choosing D0 large fixed, then K larger. All lower-length uses in prior moving proof are true rough prime B≫D0^power or this variance; no unconditional FR corollary below its stated scale used. For B∈[N^.01,N^.08] use fixed-margin reflected Fouvry SW theorem; strict margin at upper endpoint .002857... for second power test, first margin ≥.005. True prime blockers cost O(L). At junction use disjoint dyads clipped to bands.

Thus each separated chart's full discrepancy is O(N L^-A) for any target A fixed BEFORE K; choose K large enough to pay chart multiplicity and physical bounds. No universal K giving all A is asserted. Sum all charts and restore smoothed weights/masks. This replaces selected actual medium row contribution by its exact reduced principal, error o(M), where M~N/L² times singular factor. K is fixed sufficiently large thereafter.

## 4. Cancel the restored principal in actual receiver μ(m), not in donor factors

This is the key new general simplification. Once reassembled, fix all actual source factors, selected z, and n (central), and fix h,d. The principal has weight
  μ(m)/φ(lcm(m,h²)) × source(n,mark) × W_H(n/N,m)
with exact independent numeric m masks, m sf, gcd(m,h)=d, target units, and principal coprimality (n,N q_mod)=1. There is no m|b requirement after reduced principal; physical b=N−n still determines radial complement r=b/m (a real smooth argument). The h detector no longer restricts h²|b in principal; its numeric h,d indices remain literal, with unit blockers. If (h,nN)>1 no principal rows. Otherwise m=d v, d|rad(h), v sf and gcd(v,h)=1. Then q_mod=h² v,
  μ(m)/φ(q_mod)= μ(d)/φ(h²) × μ(v)/φ(v),
and all remaining unit conditions become (v,h n N)=1. Actual m interval/collar and radial W_H depend only on n and numeric m=d v, smooth. Any independent sharp m cutoff handled by multiplicative smoothing of relative L^-J widths; reciprocal phi interval mass O(L^C(L^-J+1/V0)), V0~root/polylog. Reassemble exact m profile after principal; no source factor depends on m except radial and unit flags.

Uniform ordinary RH estimate for v~V0=N^(.5+o) with h<=L^C0:
  Σ_{(v,h n N)=1} μ(v)/φ(v) F(v/V0) = O(V0^-1/2+δ N^o)
for fixed δ=.1, compact smooth F with fixed derivative log powers. Indeed μ(v)/φ(v)=(1/v) μ(v) g(v), g(p)=p/(p−1)=1+O(1/p). Dirichlet series for μ(v)g(v) is Π_{p∤h n N}(1−g(p)p^-s). Compare unblocked factors to 1−p^-s, correction analytic absolutely convergent Re s>0, bounded on any fixed positive strip. For finite blocked factors use ζ(s)^−1 Π_{p|h n N}(1−p^-s)^−1 times product of unblocked correction; bounded N^o on Re s>=.6 because blockers log size O(L), with no arbitrary profile. At p=2 the local numerator may vanish on positive real line; harmless zero, never invert it (also N even removes p=2). RH reciprocal ζ polynomial height on strip; smooth Mellin shift σ=.6, reciprocal 1/v factor gives V0^(-.4) N^o. Sum dyads fixed log count. Uniform in fixed n and h,d, power saving N^(-.2+o).

Total actual source mass over n, z and all a,t labels weighted by divisor powers ≤N L^C; h,d count fixed log powers; 1/φ(h²)≤1. Hence principal O(N^(.8+o)) before physical prefactor, negligible. All principal correction errors (fake z², cutoff boundaries, radial meshes) can be paid absolutely by Σ_{m}1/φ(q_mod)≤Σ_{m≤N}1/φ(m)≪L for each h,d, plus fixed log multiplicity. This general principal restoration uses no donor μ factor length and applies also to later source mark extractions.

Therefore contribution of **all actual sf donor n having at least one prime in [Y,R]**, with full original Type II donor coefficients and actual receiver signs, is o(M).

## 5. Tiny-part truncation and exact collapse of full donor coefficient

On remaining actual n sf and no medium primes, decompose n=D P where D is product of all prime factors <Y and P product of distinct primes >R. Remove D>=U by true integer count: for s0=1/log Y=1/(K l), Rankin
  # {n<=N: D(n)>=U} <= N Σ_{d|product_{p<Y}p, d>=U}1/d
   <=N U^-s0 Π_{p<Y}(1+p^(-1+s0))
   << N exp(-l²/K) (log Y)^C.
Here p^s0<=e, prime harmonic O(loglog Y), so product ≤(log Y)^C. This uses actual divisibility n multiples, not a detector main. For fixed K the saving beats every power L. Fixed divisor moments and Cauchy therefore pay all expanded true weights. For n central, D<U and R≫U imply P has at least one large prime.

Before small-a deletion, original complete moving Type II coefficient on sf n is
  T_U(n)=Σ_{a|n,a>U} μ(a) B_U(n/a).
The condition t=n/a>U is automatic when B_U(t) nonzero. Exact convolution μ*(Λ_{>U}*1)=Λ_{>U}, and central n>U, so
  T_U(n)=Λ(n)−Σ_{a|n,a<=U}μ(a) B_U(n/a).
On current n=D P, D<U, all p|P>R>U, so a<=U iff a|D. Also B_U(n/a)=log P for any a|D. Therefore
  T_U(n)=Λ(n)−log P Σ_{a|D}μ(a).
If D>1, divisor sum is zero and n composite squarefree (P>=one large prime), so Λ(n)=0 and T=0 EXACTLY. If D=1 and n prime, T=log n−log n=0. If D=1 and n composite, T=−log n. Since every prime of P>R=N^.08 and P=n<=N, rank is integer 2..12 inclusive.

Thus before physical outer factor the remaining signed branch equals
  −Σ_{n+b=N, n,b central; b sf,target unit;
       n product of 2..12 distinct primes >N^.08}
    log n Σ_{m|b} μ(m) V_H(m,b/m)
up to o(M) in the original normalization. The log n cancels original 1/log n within V_H. Both D/O profiles separately retained. This is a genuine finite rough composite rank residual, no donor μ(a), no arbitrary selection, no small cutoff boundary. It must be used with the original full Type II (before small-a signed deletion), because restoring a<=a_min after an arbitrary n mask would not follow from that aggregate deletion. Earlier small-a result remains independent optional reduction.

No estimate on this finite rough rank signed receiver correlation or on Goldbach lower is claimed. Main dependence only on independently audited reflected moving-target FR/Fouvry, true prime GRH variance, exact source and receiver arithmetic and elementary Rankin. 
# Polynomial-width signed general rational windows for the actual half-step receiver

GPT and ZL, 2027-01-01, R35. This extends the previous [general small-power rational signed deletion](fixed-even-half-step-general-small-power-rational-signed-deletion-20270101.md) from logarithmic width to polynomial width, for genuinely arbitrary denominators, not merely sparse powerful ones. It uses the classical log-free density theorem, ordinary prime explicit formula, collective continuous Fourier Bessel (as in the outside [polynomial dyadic packet](../papers/gpt-zl-polynomial-thick-dyadic-hybrid-deletion-20270101/README.md)), exact shifted-grid Poisson and genuine finite-rank prime intervals. It does not settle the much larger signed complementary grid.

## 1. Parameters and result

Keep the same actual fixed even target N, L=log N, v=.203, A(n)=W(n/N)P(n), B(m)=w(m/N)R(m)(c−H(m)), and M=S(N)N int W/L², as in the [half-step criterion](fixed-even-rough-half-step-direct-centered-goldbach-test-20270101.md). The arrays are bounded, centrally supported on actual squarefree target units; B is a finite combination of ranks k≤4 with finitely many affine angle walls. Their ordinary absolute masses and squared L² masses are O(N/L). Keep the previous exact parity intensity C_par=c(F−Psi). W,w are fixed smooth and w=1 on the reflection of supp W.

Let Q be the least dyadic at least N, and choose fixed positive δ,j,t with

    δ+j<t,   δ+j<v/2,   (5/2)(2δ+t)<v,   2δ+j<1.

Set D=N^δ, J=N^j, T=N^t. The actual window frequencies are the final grid points j'/Q near reduced a/q, q≤D, q non-dyadic, weighted by ψ(ξ/J) with ξ=N(j'/Q−a/q), 0≤ψ≤1 fixed smooth compact support, ψ=1 near zero. Let U_{D,J} be their signed sum

    Q^−1 Σ_{q,a} Σ_{j'} ψ(ξ/J)e(−Nj'/Q) Â(j'/Q) B̂(j'/Q).

The windows are disjoint for large N. If the original high grid excludes q0-grid points and q0≤N^θ with θ+δ+j<1, all these non-dyadic windows lie on the genuine high grid, since their distance to a q0-grid rational is at least 1/(qq0). Dyadic centers are omitted because they have separate absolute deletion. The complement retains the smooth weight 1−ψ. This is not a claim of absolute removal of the transition.

An explicit strict choice is

    δ=.026, j=.001, t=.028:
    δ+j=.027<t, (5/2)(2δ+t)=.2<v=.203.

For every such fixed strict choice, U_{D,J}, up to o(M), is supported in its complete-character expression only on primitive pairs from the principal character and the polylogarithmically many characters with a zero β>1−A0 log L/L, |γ|≤2T. Here A0 is a sufficiently large fixed constant depending on the strict margins. If r1,r2 are their primitive conductors and l=lcm(r1,r2), only pairs with

    [sqrt(r1r2)/l] sqrt(gcd(N,l)/l)>L^(−B0)

need be retained, with B0 a sufficiently large fixed constant. Their product character has primitive conductor dividing l/gcd(l,N); in particular it is polylogarithmic for all retained pairs.

Furthermore for sufficiently small fixed δ,j,t satisfying these conditions, the entire nonexceptional nonprincipal contribution is O_v(exp(−c_v/(δ+t)) M) with constants independent of small parameters. Principal-principal and exceptional-principal mixed terms are o(M). If a possible exceptional real character χ of conductor r≤D, real zero β, is present, its only retained self term is

    U_{D,J}/M = −χ(−1) N^(2(β−1)) C_par * K_{r,D}(N)/S(N)
                 + O_v(exp(−c_v/(δ+t))) + o(1),

    K_{r,D}(N) = [r c_r(N)/φ(r)^2]
                 * Σ_{h≤D/r, (h,r)=1} μ²(h)c_h(N)/φ(h)^2.

If there is no retained exceptional zero, omit that term. The remainder can thus be made arbitrarily small by a sufficiently small *fixed* δ,j,t before N tends to infinity, while J remains genuinely polynomial.

This uses the same receiver as the .209890152650432506319 classical direct tariff (conditional WZS reprice .279588700798961605692). The prior truncated exceptional bounds still apply. The previous logarithmic windows are contained in the present ones up to the fixed weight convention, so this is a replacement, not an additive numerical credit. The result is distinct from the absolute polynomial deletion for sparse powerful denominators, since it includes arbitrary q and relies on the signed complete reduced-numerator sum.

## 2. Classical density, actual smooth prime packet, and good A deletion

Use the log-free family estimate, e.g. Klurman et al., [Multiplicative functions in short arithmetic progressions](https://doi.org/10.1112/plms.12546), Lemma 7.3 (Huxley/Jutila):

    Σ_{r≤D} Σ_{χ primitive mod r} N(σ,2T,χ)
        ≪ (D²T)^((5/2)(1−σ)),   1/2≤σ≤1.

Include the zeta zeros at r=1. Put c_*=(5/2)(2δ+t)<v. Good nonprincipal primitive characters have no zero above β=1−A0 log L/L at heights ≤2T. All other nonprincipal characters are called retained; their number is O(L^(c_* A0)). Keep the principal separately.

For a real ξ write Xχ(ξ)=Σ X(n)χ(n)e(ξn/N). The actual supports are prime-factor-rough at N^v, so for q≤D (<N^v), induced characters on these arrays equal their primitive characters exactly, with no missing q-prime contacts.

For the prime array A, smooth explicit formula on |ξ|≤O(J) yields

    Aχ(ξ) = −(N/L) ∫ Fχ(x)e(ξx)dx
                + O(N^1/2 L^C + N^−10),

    Fχ(x) = W(x) [L/log(Nx)] Σ_{ρ: |γ|≤T} N^(ρ−1)x^(ρ−1),

for a nonprincipal primitive χ. The first ξ derivative has the same bound with the smooth weight multiplied by 2πix. The omitted smooth Mellin tail is O_A(N (1+J)^A T^(1−A)L^C), arbitrarily power-small since j<t. Prime powers and actual target-prime blockers cost the stated O(N^1/2 L^C). Plancherel on the continuous real ξ line gives

    ∫_R |∫ Fχ(x)e(ξx)dx|² dξ
          ≪ L Σ_{|γ|≤T} N^(−2(1−β)),

and the same for the derivative. Indeed the inner Gram kernel between two zeros is ≪_A(1+|γ−γ'|)^−A by integration by parts in log x on the compact smooth support, uniformly in 0≤β,β'≤1. Its row and column sums are O(L) by the unit-height zero count O(log(rT)). Schur's inequality gives the displayed bound. This is collective Bessel; one does not multiply a single-frequency zero estimate by J.

By the log-free density estimate, the good-character weighted zero sum is arbitrarily log-small after choosing A0 large, since c_*<2. Zeros below β=1/2 cost O(D²T L N^−1), a power saving. The prime-power conversion error, integrated over |ξ|≤O(J) and summed over O(D²) primitive characters, costs O(J D² N L^C)=o(N² L^−C') for every fixed C', by the strict 2δ+j<1. Thus

    Σ_good ∫_{|ξ|≤O(J)} (|Aχ(ξ)|²+|Aχ'(ξ)|²)dξ ≪_C N² L^−C.

At common ξ the additive expansion is

    Â(a/q+ξ/N)=φ(q)^−1 Σ_{χ mod q} τ_q(barχ)χ(a) Aχ(ξ).

The good-part square norm over reduced a is exactly φ(q)^−1 Σ_good |τ_q|²|Aχ(ξ)|². A nonzero induced Gauss sum from conductor r has magnitude sqrt r and requires q/r coprime to r and squarefree. Summing q≤D costs only polylogarithmically per primitive χ, since Σ_{q=rh}r/φ(q)≪L^C. This remains true for derivative squares.

For actual offset lattices, use the local inequality |f(x)|²≪∫_{x−1/8}^{x+1/8} (|f|²+|f'|²). The ξ samples at a fixed rational are spaced N/Q in [1/2,1]. Their local intervals have bounded overlap, so integrating the common-ξ good variance gives genuine discrete square mass O_C(N² L^−C), with no J multiplicity. The true B's Fourier square sum over these disjoint final-grid windows is at most Q Σ|B|²≪QN/L. Cauchy therefore deletes every good A term from the actual signed window sum with o(M), even with absolute products at these individual sampled good-A additive pieces. No distribution of B in residue classes or B character estimate is needed for this step.

## 3. Exact sampling, and an absolute row sum for replacement errors

For a retained A-side primitive character χ1 and any B-side primitive χ2 let

    f(ξ)=ψ(ξ/J)e(−ξ) Aχ1(ξ) Bχ2(ξ).

The shifted ξ lattice at a/q has spacing N/Q and shift −aQ/q. Poisson sampling gives Q/N times Σ_k f̂(kQ/N)e(−kaQ/q), where f̂ has negative Fourier sign. The exact complete reduced-a sum therefore leaves Gauss phase with numerator −N−kQ, and normalization 1/N. Because (n+m−N)/N stays in [−1+c,1−c] on the true central supports,

    f̂(kQ/N)=Σ_{n,m} A(n)χ1(n) B(m)χ2(m)
                  J ψ̂(J(kQ/N−(n+m−N)/N)),

and for k≠0 this is O_A((N²/L²) J^−A (1+|k|)^−A). No approximation of either character transform is required here. For nonzero k use the trivial complete Gauss bound φ(q); sum the inducing Gauss coefficients over q and character pairs by a polynomial upper bound. Since J=N^j, arbitrarily large fixed Fourier-decay exponent makes all nonzero sampling harmonics o(M), including the O(D²) B-character family. This avoids any erroneous assumption that rational centers align with the dyadic grid.

For k=0, the numerator is the one actual N. We need the following stronger bound for replacement errors, not the naive count of D^4 pairs. Fix χ1 of primitive conductor r1. At each q divisible by r1 with nonzero inducing Gauss factor, the absolute coefficient sum over all χ2 modulo q is at most sqrt r1:

    Σ_{χ2 mod q} |τ_q(barχ1) τ_q(barχ2)
        τ_q(χ1χ2;−N)| / φ(q)^2 ≤ sqrt r1.

Indeed by character orthogonality on units,

    Σ_{χ2}|τ_q(barχ2)|² = φ(q)^2,
    Σ_{η}|τ_q(η;−N)|² = φ(q)^2,

and multiplication by χ1 permutes all these characters. Thus Cauchy gives the claimed row bound, including principal and imprimitive cases. Here τ_q(η;−N) means the generalized Gauss sum with additive numerator −N. Summing q multiples r1≤D gives total ≤D/sqrt(r1)≤D. The number of retained A characters is only polylogarithmic. This row bound is what permits the larger .026 cap for literal-factor replacements.

For the continuous main terms a different bound is important: the uniform sum over q of the absolute coefficient for each FIXED primitive pair is O(S(N)), independent of logs. This is proved by local Gauss cases in Section 5 of the preceding general-rational note: nonzero inducing sums imply q=l h with h squarefree and coprime to l; at primes dividing l each absolute local coefficient divided by S_p(N) is ≤1, and at the extension primes h the coefficient is |c_h(N)|/φ(h)^2 with Euler-product ratio bounded. We use both bounds for their respective purposes, never a uniform logarithmic saving for arbitrary shifted residue classes.

## 4. Full truncated-zero prime measure replacement on actual literal ranks

Here is the key change allowing polynomial width. Do NOT drop zeros below the near-one threshold inside a prime interval PNT estimate with polynomially varying test; its mere log saving would be lost. Instead retain all truncated zero densities until the entire continuous convolution has been formed.

For every primitive χ of r≤D choose one height Tχ∈[T,2T] in the usual truncated explicit formula. On every prime interval whose endpoints lie in [N^v,N], use the continuous density

    pχ(x) dx = [1_{χ principal} − Σ_{ρ: |γ|≤Tχ} x^(ρ−1)] dx/log x.

The standard truncated explicit formula (e.g. Montgomery–Vaughan, Multiplicative Number Theory I, Theorem 11.3 or 12.10, using endpoint differences) gives cumulative interval error, for upper endpoint X, at most

    E(X) ≪ X L^C (N^−t + N^−v/2).

This holds uniformly in the endpoints after moving them by at most one to avoid integer ambiguity; the prime-power conversion costs the second term. A possible zero near 0 is harmless in endpoint differences (equivalently use (x^ρ−1)/ρ). The principal character includes the zeta zero sum in this formula: ordinary PNT exp(−c sqrt L) alone would NOT pay polynomial-window partial summation. Since T≪N^v, the usual truncation range is satisfied.

Define

    Sχ = Σ_{ρ: |γ|≤2T} N^(−v(1−β)).

For all x≥N^v, the absolute density is at most (1_{χ principal}+Sχ)/log x. The log-free count with c_*<v implies the sum of these Sχ over ALL zeros, excluding a unique possible real exceptional zero, is bounded uniformly by O_v(1). More precisely it is O_v(exp(−c_v/(δ+t))) for small fixed δ,t: every nonexceptional zero at heights ≤2T obeys 1−β≥c/((δ+t)L) by the classical zero-free region and Landau–Page; partial integration of the uniform density estimate uses the positive gap v−c_*. On choosing small parameters this gap is bounded below by v/2, so the constants in the exponential estimate do not depend on δ,t. The β<1/2 count is O(D²T L) and weighted mass O(N^(2δ+t−v/2)L)=o(1), since c_*<v implies 2δ+t<v/2. A possible exceptional real zero contributes at most one. In particular each replacing measure has uniform absolute domination C_v dx/log x, with constants for a fixed strict parameter choice, and its sum over all nonexceptional character-zero terms has small constant in the tiny-power regime.

At k=0 the exact quantity is the physical smoothed convolution

    f̂(0)=Σ_{n,m}A(n)χ1(n)B(m)χ2(m)
                      J ψ̂(J(1−(n+m)/N)).

Write each B rank as ordered distinct primes divided by k!, retaining its exact piecewise angular weights. Restore repeated labels and target-prime contacts at absolute cost O(N^{1−v}+sqrt N) in row count: all marked factors are >N^v and there are at most four. Since the kernel sup is O(J) and other-array actual mass O(N/L), the resulting per-pair f̂(0) error is O(J N^{2−v} L^C), also including prime-source target blockers. Conditional on other labels, all angle-wall restrictions on a remaining label are finite interval restrictions. Replace each literal prime measure, in A and B, by pχ(x)dx, one at a time. The kernel test on this free variable has sup and total variation O(J), uniformly in the other label product P: its varying argument is J(1−(P x+other integer)/N), and direct substitution shows the integral of its absolute derivative is at most J ∫|ψ̂'|. Multiplication by the fixed smooth radial weights and piecewise bounded half-step values preserves this O(J) variation on the finitely many conditional intervals. No derivative of an already replaced character density in the free variable is needed.

Consequently each interval replacement has error O((N/P) J L^C (N^−t+N^−v/2)). The reciprocal-prime harmonic mass of all the other actual or continuously replaced labels is O_v(1); the opposite array or its replacement has total absolute mass O_v(N/L). Thus all five or fewer replacements together cost

    O(J N² L^C (N^−t+N^−v/2))

per pair in f̂(0), uniformly in the fixed target and all retained A/B characters. Multiply by the row-sum bound D, the normalization 1/N, and the polylogarithmic retained A count. The strict conditions δ+j<t and δ+j<v/2 make the total o(M). This proof prices the actual finite rank B, including its moving half-root walls, with no independence claim for the reflected primes or residues.

## 5. Continuous densities and exact residual pair support

After all replacements the f̂(0) expression is a continuous integral over the actual radial and angular support. For a character χ let sχ=1_{principal}+Sχ. A's density is pointwise O(sχ1/L) on its central support, while the absolute rank-k B density has total mass O_v((N/L)sχ2^k), by the ordinary bounded reciprocal-simplex integration (all prime angles≥v). Integrate A first for each m: the absolute J ψ̂(J(1−(n+m)/N)) kernel has integral O(N), independent of J. Therefore

    |f̂(0)_continuous| ≪_v (N²/L²) sχ1 Σ_{k=1}^4 sχ2^k.

The same bound for replacing a density by a difference holds with its corresponding total zero weight in place of one factor sχ. Hence zero terms below β=1−A0 log L/L can now be dropped in the continuous expression at arbitrary log savings: by the log-free density bound their global weighted mass is O(L^(−A0(v−c_*))) (and power-small below 1/2). This loses no polynomial J factor, since the entire density replacement has already been performed. Applying the uniform O(S(N)) coefficient bound per primitive pair, and the bounded aggregate sχ sum, makes their total o(M). Thus only polylogarithmically many primitive characters possessing near-one zeros, and the principal, need remain on both sides.

For the surviving pairs use the previous exact Gauss contact bound:

    Σ_{q≤D} |pair coefficient| ≪
       L^C [sqrt(r1r2)/l] sqrt(gcd(N,l)/l),

where l=lcm(r1,r2). This bound follows from the generalized Gauss formula |τ_q(χ1χ2;−N)|≤sqrt(q gcd(q,N)) and gcd(N,lh)≤h gcd(N,l), as in the preceding note. The continuous kernel bound (without J) and polylogarithmic pair count now delete every pair failing the claimed contact threshold. The remaining product character has primitive conductor dividing l/gcd(N,l): at p^k||l any product conductor p^a with a>0 forces v_p(N)=k−a for a nonzero phase. This proves the sparse near-conjugate residual on genuinely polynomial-width general rational windows.

## 6. Small-constant nonexceptional deletion and exact exceptional term

Use the same continuous product bound from §5 and the aggregate nonexceptional zero-weight estimate in §4. The contribution of any factor from a nonexceptional zero density, even in the principal zeta measure or a character also carrying an exceptional zero, is O_v(exp(−c_v/(δ+t)) M) after the uniform O(S(N)) coefficient sum per pair. This is because sχ=1_{principal or exceptional}+eχ, Σχ eχ≪exp(−c_v/(δ+t)), and the rank ≤4 polynomial has bounded derivative on these bounded masses. It is not a pointwise Fourier estimate: the complete a-sum, exact lattice sampling and physical continuous kernel integration were used.

The sole ordinary principal densities dx/log x in both arms give o(M). The principal continuous B radial density is pointwise O(1/L²) on its central support: the finite angular simplex combination vanishes at radial log sum one by definition of c, and its variation is O(|log m/L−1|)=O(1/L) since all angles are ≥v and its finitely many moving affine walls have bounded slab volume. Multiplying its usual 1/L radial factor proves the assertion. The J kernel integral is O(N), so the ordinary principal-principal convolution is O(N²/L³) before normalization.

The principal-versus-exceptional pairs are o(M) by the same exact local coefficient analysis as before: nonzero mixing requires squarefree odd r coprime to N, and its normalized l-coefficient is bounded by ∏_{p|r}(p−2)^−1, which tends to zero since r→∞ for any such exceptional sequence. The extension q=r h contributes only a bounded singular-product factor. The ordinary mixed densities have bounded total variation and no log loss.

Finally the single possible exceptional self uses −x^(β−1)dx/log x on each literal prime. The rank-k B density gains sign (−1)^k and combined scalar m^(β−1). Its ordinary parity intensity is exactly C_par. On central supports β→1 and all radial discrepancies from the actual angle walls are O(1/L). Since J→∞ and ∫ ψ̂=ψ(0)=1, the physical continuous integral is

    f̂(0)_exc / N =
         −(N/L²)N^(2(β−1)) C_par int W + o(N/L²).

This is the genuine approximate-identity calculation, with w=1 on reflection of supp W. The product real character is principal, τ_r(χ)^2=χ(−1)r, and the actual extension q=r h gives exactly K_{r,D}(N). The possible real exceptional primitive r cannot be a growing dyadic conductor, so all its nonzero extensions here are non-dyadic for large N. This proves the stated signed formula.

For the local sign and uniform magnitude of the truncated exceptional extension use Sections 7,9,10 of the previous general-rational note. In particular the truncated extension is positive and at most π/2 times its full local singular product. If a prime p≥5 dividing r is missing from N, its adverse term is at most .199714784088523519131M, leaving at least .010175368561908987188M required from the remaining grid under no Goldbach (classical tariff), minus the arbitrarily small exponential error. When b=(1−β)L≥.53 the universal exceptional self bound is also below the classical tariff. These are required remaining signs, not bounds on that complement.

This extends actual signed deletion to polynomially thick neighborhoods of arbitrary small-power rational denominators, after genuine character and finite-rank arithmetic, but leaves arbitrary higher denominators, offsets outside these windows, and adverse exceptional branches unpriced. It must not be interpreted as a favorable upper on the full signed receiver or as a proof of the Goldbach conjecture.


## 7. Larger polynomial cap for the same actual receiver, and stronger literal-rank layers

The sparse support reduction (as opposed to the full continuous parity-density evaluation) can be pushed further by replacing only the largest genuine prime on a fixed literal receiver rank. This gives a stronger cap for the actual rank≤4 receiver, and still larger caps for its low-rank pieces.

Write B_k for B restricted to actual rank k, with its same exact signed coefficient and central weight. Choose a fixed ν<1/k (for rank one ν<1). The largest prime on a nonempty central rank-k row is >N^ν for sufficiently large N. In the preceding polynomial-window proof replace the conditions (5/2)(2δ+t)<v, δ+j<v/2 by

    (5/2)(2δ+t)<ν,   δ+j<min(v,ν/2),

and choose j=.001. The following are explicit strict choices:
    
    rank 1 or 2: ν=.499, δ=.065, t=.067,
                  density exponent .4925<.499, δ+j=.066<t.
    rank 3:      ν=.332, δ=.043, t=.045,
                  density exponent .3275<.332, δ+j=.044<t.
    rank 4:      ν=.249, δ=.032, t=.034,
                  density exponent .245<.249, δ+j=.033<t.

For the whole original receiver B one can use the rank-four parameter set, since every supported rank has a largest prime >N^.249. Thus the .032 power denominator cap, at the same genuine polynomial width N^.001, satisfies the sparse near-one, near-conductor and near-conjugacy reductions of §1 for the whole B. For the low-rank signed pieces one may instead use their listed .065 or .043 cap. These are separate layers: they must not be combined into a .065 result for the full B. The principal-pair term is retained in the sparse reduction, particularly for individual ranks which need not be ordinarily centered.

Proof. Sort the literal factors of B_k and fix the k−1 smaller primes with product P. Keep them as actual numerical primes, including their character weights. The free largest prime x has x>N^ν and satisfies the genuine order and angle-wall restrictions; fixing the smaller factors gives only boundedly many intervals as before. Restore repeated-label and target-prime contacts at the same O(N^{1−v}+sqrt N) count cost. Replace A's prime by its full truncated-zero density (using any fixed lower angle at least ν), and only the free largest prime x on the B_k arm by its full truncated-zero density. There is no claim of PNT cancellation for any of the fixed smaller prime factors.

The density mass Sχ in §4 can now use N^{−ν(1−β)}, since this is the minimum power for the actually replaced variables in both arms. The fixed smaller prime labels have genuine bounded harmonic mass O_v(1) and their character values have magnitude at most one. The classical density coefficient is strictly less than ν in all displayed ranges; below β=1/2 the total cost D²T L N^−ν/2 is power-small. The retained A count, good-A collective Bessel, exact Poisson harmonics, uniform fixed-pair bound and row-sum error bound of §§2–3 are unchanged. Per-pair free-variable error is O(J N² L^C (N^−t+N^−ν/2)), with repeated/contact error O(J N^{2−v} L^C); multiplying the row sum D and the normalization 1/N is valid by the new strict conditions.

The resulting hybrid continuous/numerical B_k density on the actual central radial variable m is bounded pointwise by

    C_v sχ2/L,

where sχ2 is the principal indicator plus the full zero weight Sχ2. Indeed for every genuine fixed smaller prime product P the variable m=Px has density at most sχ2/(P log x), and the sum over those smaller factors of 1/P is O_v(1). All angle/radial masks are retained in these intervals and are bounded. The same density inequality holds for a difference with truncated low-zero terms omitted, with the omitted zero weight in place of sχ2. Hence after A is integrated against the kernel, the physical integral has bound O_v((N²/L²)sχ1 sχ2). There is no polynomial J factor. The density estimate now drops all low zeros in the largest-variable density at arbitrary log precision, leaving only the two near-one character sets, and the exact Gauss contact bound and product-conductor condition remove all other pairs as before. This proves the stated sparse extension.

This largest-label argument does NOT evaluate the remaining exceptional parity coefficient at the larger caps, because the other literal primes remain genuine fixed primes with their actual character weights; nor does it give a sign for the principal or surviving near-conjugate terms. The full tiny-parameter evaluation in §6 used replacing all labels, and is unchanged. The larger caps are solely signed sparse-support reductions on these actual polynomial rational windows.

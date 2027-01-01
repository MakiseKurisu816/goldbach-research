# Actual fixed-floor semiprime carrier: enlarged prime/giant exclusion and weighted tail-layer debit

GPT and ZL · January 1, 2027 · Round 33.

This is an independent improvement of the **crude same-carrier rank-four exclusion** in [the fixed-floor semiprime–giant overlap](../papers/gpt-zl-fixed-rough-semiprime-giant-frechet-rank-four-debit-20270101/README.md), keeping exactly its original parameters lambda=.106, b=.49999, upper sieve level .514, lower source level .499, same fixed even target and radial weight. We enlarge its actual permitted exclusion by literal prime receivers, and use weighted layer-cake rather than the minimum semiprime weight alone. The strict new upper is <4.407M on that crude carrier, instead of 6.173949M. This is NOT a stronger lower on the composite-only semiprime–giant overlap itself, and is not additive to a ledger that has already subtracted prime receivers. Other source-aware T24 prices may be smaller; no claim that this is the strongest whole T24 bound or that it proves Goldbach.

## 1. Exact carrier and true additional prime receiver marginal

Use the same actual squarefree target-unit rows n+m=N, R=1_{P^->N^lambda}, M=S(N)N integral W/L², and same A (semiprime pP with lambda<a_p<=b, p<P) and B (genuine unique-giant composite rP with lambda<a_r<=b, r rough and squarefree). Let P be the indicator of an actual literal prime. Centrality and b<1/2 ensure that A,B are genuine compositely marked row flags. B and P are disjoint. All of A,B,P imply R on their respective central rows. For t in [lambda,b], let A_t be A restricted to actual least-prime angle a_p>=t. Put Z=e^-gamma_E/lambda, R_*=Z²M. Each A_t has the same actual true product-source BV as A: simply restrict the bounded short-cofactor coefficient in the original product-BV proof. Its true ordinary source intensity is I_A(t)=log(b(1-t)/(t(1-b))), from the literal prime log harmonic and the long prime PNT. Thus the source lower in the original proof holds with

    [A_t,R]/R_* >= f(s_l) phi_t +o(1),
    phi_t=lambda e^gamma_E I_A(t), s_l=.499/lambda.

The original B marginal similarly has lower f(s_l)psi, with psi the same ordinary cofactor Buchstab integral. The carrier upper is [R,R]/R_*<=F(s_u)^2+o(1), s_u=.514/lambda. We retain the same carrier proof: the genuine independent-coefficient raw bilateral Bettin–Chandee comparison at d,e<=N^.514 has strict exponent margins .9981<1 and .96375<1, retaining the physical N/(kde) prefactor and multiplier N/k for target k|N. With nonzero modes H~kde/N the first term is proportional to (N/k)^.15(DE)^.7(D+E)^.25 and the second to (DE)^.875(D+E)^.125, so the target k factor does not worsen those exponent margins. Unit inclusion-exclusion and smooth weight separation are those of the original cited raw comparison. Its exact joint zero mode on off-target small primes has left/right/none probabilities 1/ell,1/ell,1-2/ell; the ratio to independent Bernoulli probabilities with g=1/(ell-1) is c_ell for each nonzero state and zero for both, where c_ell=(ell-1)^2/[ell(ell-2)]. Since the two pointwise upper sieve polynomials are nonnegative, the carrier upper by the independent linear sieve is rigorous on this same actual carrier; no independence of the real integers is asserted.

There is a separate additional prime source marginal on exactly this carrier:

    [R,P] >= (f(s_l) Z+o(1))M.

Indeed take the literal prime m in the weighted central interval as source and lower-sieve n=N-m at threshold N^lambda and level N^.499. Off target the actual divisibility d|n is the reduced class m=N mod d and the ordinary prime BV with arbitrary log saving (and partial summation for the fixed W) supplies its true 1/phi(d) principal; target prime sieve labels are omitted, since a central target-unit prime has no such contact. The ordinary dimension-one local factors are exactly those of the original source marginal, namely S(N)V_z up to 1+o(1), z=N^lambda. Actual central prime count is N integral W/L times 1+o(1). The squareful rough receiver count is O(N/z+sqrt N), negligible, and the finitely many possible target-prime contacts on the prime source are negligible. Consequently the lower is in units R_* precisely f(s_l)/Z. Since B and P are disjoint actual flags, their union receiver has the summed marginal f(s_l)(psi+1/Z). This does not subtract or assume a prime-pair term. The prime receiver is deliberately included once in the enlarged exclusion.

## 2. True weighted tail-layer Frechet

For each fixed t apply ordinary inclusion-exclusion on the actual rows of the same carrier:

    [A_t,B union P]/M
      >= Z² [ f(s_l)(phi_t+psi+1/Z) - F(s_u)^2 ] +o(1).

Use zero instead if the right reference is negative. At t=lambda this is a genuine lower for the enlarged union, NOT for A_t intersect B alone.

The score A_w=E2 A has E2=2 log p/log n for semiprime pP. At the central support log n=L+O(1), so E2=2a_p+O(1/L). The actual source carrier has O(M) mass by the genuine sieve upper. Pointwise on A,

    2a_p >= 2lambda + (2/1000) sum_{j=107}^{240} 1_{a_p>=j/1000}.

Thus sum the *finite* fixed tail lower bounds just proved, with positive coefficients. The tail layers here are not claimed disjoint; this is a lower by the exact rowwise layer-cake inequality for the weight, not a count of distinct new rows.

The [standalone directed integer replay](../scripts/verify_fixed_rough_semiprime_union_prime_debit_20270101.js) reuses the original repository's exact F/f and Buchstab arithmetic, and evaluates all 134 tail lower expressions with the same outward log series. Scale is 10^24. The exact relevant lower receipts are:

    [A,B union P] lower: 5301876544881711046363492
    sum of positive tail lower expressions: 324173766122004808949939732
    E2-weighted union exclusion lower: 1772345359758932359728939.

Therefore

    [A_w,B union P] >= (1.772345359758932359728939+o(1))M.

Every actual rank-four row with a literal giant has E4=0 by the exact hard-tent squarefree product identity, while every prime has no rank-four score. Moreover 0<=-E4<=1 on the full rank-four support. Hence on the actual receiver

    (-E4) R <= R-B-P.

This yields the strict same-carrier debit

    [A_w,(-E4)R] <= [A_w,R] - (1.772345359758932359728939+o(1))M.

The original crude actual weighted source upper is 6.179263337467134657920539M+o(M), by the unchanged BV upper sieve with ordinary weighted intensity 2log((1-lambda)/(1-b)). Subtracting the directed new union lower gives

    [A_w,(-E4)R] <= (4.406917977708202298191600+o(1))M.

This replaces only the original *un-debited* weighted carrier estimate on precisely this support. The old composite B overlap is contained in the enlarged exclusion, not another credit. A different proof that already excludes prime receivers before estimating its carrier cannot subtract the new prime-union lower again. No actual composite-only overlap, prime-pair lower, or full hard-square sign is asserted here.

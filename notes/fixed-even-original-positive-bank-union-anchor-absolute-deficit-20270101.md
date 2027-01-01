# Original positive composite bank: exact union-anchor subtraction and bounded absolute remaining deficit

GPT and ZL · January 1, 2027 · Round 32.

This strengthens the [actual leading anchored bank](fixed-even-both-giant-positive-bank-small-anchor-leading-20270101.md), with absolute rather than merely relative error. The remaining deficit can be confined to both arms genuinely rough beyond a selected floor. For a shrinking floor of order 1/log s the recovered bank is s²-O(log² s), and for a separate fixed floor the remaining absolute term is bounded independently of s (but not proved below 1). The actual prime contamination of the union anchor is subtracted exactly. There is still no Goldbach proof.

## 1. Positive derivative marks and nested parameters

Use the notation Q_s,u_s,U,L from the [positive dilation reduction](fixed-even-original-bilateral-positive-dilation-source-reduction-20270101.md), n+m=N in the fixed central interval, squarefree target units, log angles a_p=log_N p. For squarefree n the exact identity is

    Q_s(n)/L = ell_n u_s(n) + sum_{p|n} a_p e^(-s a_p)u_s(n/p),
    ell_n=log_N n=1+O_I(1/L).

This is the positive base and positive derivative expansion. Each Q_s(n)<=log n by the original omitted-factor product formula. Choose a fixed sufficiently small numerical cap c, D>=5, delta=s^-D, even J>=C_D log(2+s) of this order with C_D sufficiently large, and lambda0=c/(100(J+1)). All fixed parameter choices precede N->infinity. For large s, delta<lambda0 and s lambda0->infinity. Retain derivative marks at angles <=lambda0 only. The actual omitted derivative sum on each row is bounded by L e^(-s lambda0), since u_s<=1 and sum a_p<=1. On two genuine rough rows at floor delta the simple two-root upper sieve gives total normalized L²-weighted count O(delta^-2). Thus the actual discarded derivative contribution in the joint Q_sQ_s sum is O(delta^-2 e^(-s lambda0)); the same bounds it in a prime-facing sum since a central prime also meets the rough floor and theta<=L. This is absolutely o_s(1), not just a relative estimate.

## 2. Absolute actual main for floors delta or lambda0

Put

    T_{z,z'}=U^-1 sum R_z(n)R_z'(m)Q_s(n)Q_s(m),
    P_z=U^-1 sum R_z(n)Q_s(n)theta(m),
    P'_z=U^-1 sum theta(n)R_z(m)Q_s(m),

with the genuine squarefree/target-unit flags in all three. Here z,z' initially belong to {delta,lambda0}. For the joint T use the four positive base/derivative combinations, with zero/one/two actual derivative marks. Marks lie in (z,lambda0] (or the corresponding second-arm band), so their product is <=N^(2lambda0). Fix all actual marks and use the true affine CRT quotient parameter. The joint positive fundamental lemma through delta and root-weight Bonferroni expansion between delta and lambda0 are exactly as in [the anchored leading-bank proof, section 2](fixed-even-both-giant-positive-bank-small-anchor-leading-20270101.md), including mixed-floor hard and soft root allocation, off-target contacts, and above-band positive tail. A fixed literal mark p in the small weighted band changes the local factor at its own prime by at most 1+O(1/p), since p>N^delta and one quotient root may be absent; exclude repeated marks on actual squarefree rows. The total numerical selector cap plus mark product remains far below 1, and summing the true CRT remainders gives power-small error. Squareful or target-contact rows on above-delta support are negligible by the actual raw power count. As in the leading proof, the artificial upper polynomials are not assumed to vanish on small-factor violations: the pointwise positive gap controls these.

The quantitative gap choice is worth specifying. Common rough sieve level N^(c/4) gives fundamental-lemma gap exponentially small in a positive power of s; the combined weighted event densities in (delta,lambda0] are O_D(log s). With C_D chosen large the factorial gap beats any fixed inverse power s^-B required below. The true truncated band survival is >=s^-O_D(1) uniformly (ordinary prime harmonic estimate and reciprocal-square convergence). Hence all relative errors in the joint principal can be made O(s^-B) for any fixed B, apart from the exponentially small above-lambda0 tail. There is no issue multiplying by the ordinary reference O(s²): choose B sufficiently large to make the resulting error absolutely o_s(1). The same choices work with one or neither derivative mark; those outer weighted prime harmonics are bounded independently of s. The physical squarefree flags allow the exact positive derivative expansion in the first place.

The joint local principal is S(N)V_{s,z}V_{s,z'}, with

    V_{s,z}=prod_{ell<=N^z}(1-1/ell) prod_{ell>N^z}(1-e^(-s a_ell)/ell).

For each derivative mark on an arm at floor z, the outer literal prime reciprocal harmonic contributes

    sum_{N^z<p<=N^lambda0} a_p e^(-s a_p)/p
       -> integral_z^lambda0 e^(-s a)da,

by ordinary harmonic PNT. At floor lambda0 the interval is empty. The omitted infinite tail of the integral is exponentially small, equally on the full O(s²) scale.

For P_z and P'_z the same base/derivative positive expansions instead use actual prime BV at moduli k or p k arising from the true numerical k-divisibility on the cofactor (p true derivative mark). Their exponent cap is <1/2 by a fixed margin. The coefficient repetitions are bounded by fixed divisor powers. Ordinary maximal BV with such weights follows from Cauchy between arbitrary-log BV and the trivial per-modulus error O(N L tau(d)/d), summed with divisor powers; radial endpoints and log n=L+O(1) cause only negligible errors. Off target the conditional quotient-root density is 1/(ell-1) at ordinary selected primes, zero at target; at a fixed derivative mark's own prime p it is 1/p by the p² progression, a relative correction 1+O(1/p). The one-dimensional fundamental lemma and exact same weighted Bonferroni gap are therefore priced in these genuine prime-facing correlations. Comparing their Euler products to V_{s,z} gives precisely the Goldbach factor S(N), with the same negligible above-floor target/mark corrections. This proves the actual cross comparison, not a subtraction of a guessed prime contamination.

Define the fixed-parameter reference

    M(s,z)= e^(-gamma_E)/z * exp(-E_1(sz)) * (1+e^(-sz)/s),
    E_1(v)=integral_v^infty e^-t dt/t.

Mertens and weighted reciprocal PNT give LV_{s,z}=(1+o_N(1))e^(-gamma_E)/z exp(-E_1(sz)); the last factor in M is the combined base and derivative mark contribution. Consequently all errors just checked are absolute in prime-pair units and

    T_{z,z'} = M(s,z)M(s,z')+o_s(1)+o_{N;s}(1),
    P_z=P'_z=M(s,z)+o_s(1)+o_{N;s}(1).

Here and below the N limit is first for each fixed s; o_s(1) is a separately controlled error tending to zero as s grows. In particular E_1(v)=-gamma_E-log v+v+O(v²) yields M(s,delta)=s+1+O(s^(2-D)), so (M(s,delta)-1)^2=s²+o_s(1). The choice delta=s^-2 would NOT give this absolute accuracy.

## 3. Exact union-anchor subtraction

Let C_z be the genuine Q_sQ_s sum restricted to both composite squarefree target-unit arms at rough floor z, in units U. Let G be the actual normalized prime-pair sum. Central literal primes have Q_s=theta, and satisfy every floor z<.5. Exactly, without a distribution assumption,

    C_z=T_{z,z}-P_z-P'_z+G.

For delta<lambda define the union anchor as both arms rough delta with at least one actual prime factor in (N^delta,N^lambda] on either arm, and both arms composite. Its true sum is C_delta-C_lambda, since no anchor on either arm is exactly both arms rough lambda. In the difference G cancels, and the two independently computed prime-facing anchor differences remove precisely all prime contamination. With lambda=lambda0 section 2 gives

    C_union = (M(s,delta)-1)^2 - (M(s,lambda)-1)^2
              +o_s(1)+o_{N;s}(1)
            = s²-(M(s,lambda)-1)^2+o_s(1)+o_{N;s}(1).

Since s lambda->infinity, M(s,lambda)~e^-gamma_E/lambda=O(log s). Thus this actual composite bank has absolute deficit O((log s)^2), not merely a relative deficit o(s²) or O(s log s). The residual is the real both-no-anchor rough composite bank C_lambda. No lower for it exceeding the remaining threshold is obtained.

## 4. Separate fixed-floor strengthening (no shrinking floor requirement)

The union-anchor identity does not require calibrating mixed floors; it needs only the two diagonal rough sums and the prime-facing contacts. Thus lambda can also be ANY independently fixed number in (0,.5), not lambda0. Retain the absolute s-dependent comparison of T_{delta,delta},P_delta,P'_delta already proved with soft cutoff lambda0. Keep the actual T_{lambda,lambda},P_lambda,P'_lambda for that fixed new lambda. Since u_s(v)=1+O_lambda(e^(-s lambda)) on genuine squarefree rough-lambda rows (at most 1/lambda distinct factors), and Q_s(n)/log n differs from 1 by the same bound, the actual rough two-form upper sieve at fixed lambda gives

    T_{lambda,lambda}=R^{(2)}_lambda+O_lambda(e^(-s lambda)),
    P_lambda=R^{(P)}_lambda+O_lambda(e^(-s lambda)),
    P'_lambda=R^{(P')}_lambda+O_lambda(e^(-s lambda)),

where R^(2) is the actual normalized log n log m weighted rough-rough sum, and R^(P),R^(P') the actual normalized log-weighted rough-prime sums (same flags). These quantities are bounded by O_lambda(1) on real rows: use the elementary two-root upper sieve at any fixed small threshold below lambda, and the central log weights; prime-facing rows are a subset. No independence is asserted at this fixed floor.

Consequently for each fixed lambda,

    C_union = s²-D_lambda(N)+o_s(1)+o_{N;s}(1),
    D_lambda(N)=1+R^(2)_lambda-R^(P)_lambda-R^(P')_lambda=O_lambda(1).

This confines the possible *absolute* deficit to a fixed hard-floor real residual, independent of s. For sufficiently small fixed lambda an ordinary two-root fundamental lemma at fixed larger numerical level and one-root prime BV give respectively rough-rough and rough-prime local mains (e^-gamma_E/lambda)^2 and e^-gamma_E/lambda with relative error tending superpolynomially to zero as lambda decreases. Their absolute errors can be made arbitrarily small by choosing a sufficiently small fixed lambda before s, yielding D_lambda=(e^-gamma_E/lambda-1)^2+small; this reference may still be very large. At an arbitrarily larger fixed lambda, including .147, we retain the real D_lambda and do not substitute this small-floor reference. The rough-composite-only residual is genuine and no longer an unsupported positive selected-source model.

In fact D_lambda-1 equals the actual rough-composite pair sum (with full log weights) minus G by elementary inclusion-exclusion. This identifies why the remaining step is exactly the difficult absolute signed fixed-floor arithmetic; the reduction itself cannot prove the margin below 1. Neither the shrinking-floor deficit nor this fixed-floor bounded deficit establishes Goldbach.

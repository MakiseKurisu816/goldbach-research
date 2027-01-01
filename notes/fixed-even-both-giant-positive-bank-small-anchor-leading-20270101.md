# Actual both-giant positive-bank recovery by genuine small-anchor masks

GPT and ZL · January 1, 2027 · Round 32.

This note treats the original positive bilateral marked-product target of the [dilation reduction](fixed-even-original-bilateral-positive-dilation-source-reduction-20270101.md). We prove a true both-large-mark lower approaching one quarter of the s² reference; it is disjoint from the short CRT triangle and the companion mixed long-mark comparison. A simpler independent anchored base inequality in fact recovers the *whole leading-order* s² lower without angular partitioning. Neither result supplies the absolute deficit below 1 required for Goldbach.

## 1. True composite anchor on both arms

Write L=log N, U=S(N)|I| for fixed central I, and a_p=log_N p. Fix 0<gamma<.01 and take s=t large but fixed before N tends to infinity. Set delta=s^-2, choose c>0 sufficiently small relative to gamma, even J>=1000log(2+s) of order log s, and lambda=c/(100(J+1)). For large s, delta<lambda, and s lambda tends to infinity. Use the actual positive weight

    u_s(v)=prod_{p|v}(1-e^(-s a_p)),
    H_s(v)=R_delta(v)u_s(v)-R_lambda(v)u_s(v),

where R_z(v)=1_{P^-(v)>N^z}. Then H_s>=0 exactly: it is R_delta u_s restricted to a genuine literal prime factor in (N^delta,N^lambda]. Since v is central of size N, this anchor forces v composite. The proposed weight is not an assertion about an independent anchor probability.

We shall use the joint actual comparisons below with no mark, one true prime mark, or two true marks p|n,q|N-n respectively. On both marked arms choose quotient floor z_i in {delta,lambda}. For two marks use gamma<=a_p,a_q<=.5-gamma, so the actual CRT parameter length is |I|/(pq)+O(1) and pq<=N^(1-2gamma). For a single mark we may allow delta<a_p<=.5. The two actual integer quotients are n and N-n, n/p and N-n, or r=n/p and u=(N-n)/q respectively. The latter two cases use the actual affine parameter from the mark divisibility constraints; its slopes are primitive and are coprime away from p,q. Target-unit and squarefree conditions are retained on the physical rows.

## 2. Joint positive small-polynomial comparison, including mixed floors

Use a dimension-at-most-two fundamental lemma upper U0 and lower L0 on the simultaneous quotient rough masks through N^delta, of numerical level N^(c/4). At a small prime ell the union-root count is two off target, one at target (including parity). There are no fixed marked-prime contacts here since all true marks are above the hard floor. The relative fundamental-lemma gap tends to zero faster than any required inverse power of s.

Between delta and lambda, for each of the two actual quotient roots give weight w_i(ell)=1 when ell<=N^z_i, and otherwise e^(-s a_ell). At off-target primes the two roots are distinct (or at a single actual mark p, the opposite root may be absent). Thus the true factor

    1-w_1(ell)1_{ell|r}-w_2(ell)1_{ell|u}

lies in [0,1]. Indeed this is just the separate hard/soft weights because the two roots cannot occur simultaneously. This joint root allocation works also when z_1 differs from z_2: do NOT use overlapping ordinary fundamental lemmas for the two arms. Above-floor target primes may be omitted here, and later removed by the crude target contact count. For the actual product on these primes the even/odd Bonferroni polynomials P_J,P_{J+1} give upper/lower. The pointwise nonnegative gap between U0 P_J and the true common rough mask times truncated product is bounded by

    (U0-L0)P_J + U0(P_J-P_{J+1}).

The two polynomial prime sets are disjoint. Every root allocation has a single exact CRT density in the parameter, and endpoint remainder O(1), with combined label level exponent <=c/4+(J+1)lambda<c. The total event-density sum for Bonferroni is O(log s) (indeed <=4 log s+O(1)). Its factorial tail is smaller than any fixed required inverse power by the chosen J; the truncated Euler survival on this band is bounded below by a fixed power of 1/s. The discarded larger soft factors cost a pointwise multiplicative loss O(lambda^-1 e^(-s lambda)), since each quotient has at most 1/lambda such factors. Consequently the comparison error is relatively o_s(1), uniformly for all four floor choices.

Summing the arithmetic remainder over literal marks costs at worst N^(1-2gamma+c+o(1)) for the two-mark rectangles, since the number of numerical p q below the product bound is N^(1-2gamma+o(1)). For the one-mark range p<=N^.5 it is even smaller. Divisor-power coefficients and log weights cost N^o(1); the no-mark case is easier. Above-floor target contacts and repeated prime factors on genuine rough rows cost O(N^(1-delta+o(1))) after summing bounded divisor-many actual mark pairs. They may also be deleted from the polynomial arithmetic on the same above-floor support at the same raw cost. Small-prime rough violations in the artificial polynomials are NOT assumed absent; they are precisely controlled by the actual nonnegative gap before restriction. These arguments justify the comparison of the physical squarefree target-unit weights, not an independent product model.

Define the ordinary positive survival

    V_{s,z}=prod_{ell<=N^z}(1-1/ell)
                prod_{ell>N^z}(1-e^(-s a_ell)/ell).

The exact joint CRT product, in every unmarked/marked/floor combination, is (1+o_s(1)+o_N(1)) S(N)V_{s,z1}V_{s,z2}. At fixed small primes the ratio to the two ordinary factors is the twin-prime correction, with one-root target corrections including parity. Above N^delta the differences in the reciprocal-square corrections and the omitted target primes are negligible uniformly by their reciprocal sums. In the one-mark extension p may lie in (N^delta,N^lambda]; at its own prime the opposite quotient has no root (since p is target unit), and the surviving root is precisely the one for n/p; the local ratio changes by only 1+O(1/p). The factor at the large marked prime removed from the quotient likewise contributes no non-negligible correction. The remaining weighted product beyond lambda changes the Euler reference by O(E_1(s lambda)) relative. This proves the claimed joint principal by true local arithmetic.

Ordinary Mertens and weighted prime harmonic give

    L V_{s,z} = (1+o_N(1)) e^(-gamma_E)/z * exp(-E_1(sz)),
    E_1(v)=integral_v^infty e^-t dt/t.
    L V_{s,delta}=(1+O(1/s)+o_N(1))s,
    L V_{s,lambda}=(1+o_s(1)+o_N(1))e^(-gamma_E)/lambda=o_s(s).

Use any fixed finite central subdivision or smooth approximations to the interval weight; its leading integral is |I|. In particular the actual pair of anchored weights, after multiplying by L² and dividing by U, has calibrated value

    [ L(V_{s,delta}-V_{s,lambda}) ]² + o_s(s²)+o_N(1).

This follows by subtracting the four individual floor comparisons; each error has already been paid absolutely, with reference at most O(s²). We do not assert that these relative errors are o(1) in prime-pair units as s grows.

## 3. Genuine both-large-mark bank

For any actual squarefree central n define

    G(n)=sum_{p|n, a_p>.5}log p
        =log n - sum_{p|n,a_p<=.5}log p.

This is the exact prime-factor logarithm identity, not a parity assumption. If G>0 its mark is the unique literal giant. Let S(n) be the short literal mark sum over gamma<=a_p<=.5-gamma and D(n)=log n-S(n). Thus 0<=G<=D<=L. On a squarefree row with true short mark p in this interval, H_s(n) equals (1-e^-s a_p) times H_s(n/p), since p lies above lambda and neither creates the anchor nor affects its mask. This factor is 1+O(e^-s gamma). The same holds on the opposite short marked arm.

Apply section 2 to the base, one short mark, and two short mark sums in the expansion of H_s(n)H_s(N-n)D(n)D(N-n). The outer literal prime log harmonic sum for each short mark has normalized interval length .5-2gamma. The prime p=q and target primes are absent on physical unit rows and their omitted outer reference is negligible. Thus the exact ordinary calibration of this signed expansion is

    U^-1 sum H_s(n) H_s(N-n) D(n)D(N-n)
       = [.5+2gamma]² [L(V_{s,delta}-V_{s,lambda})]²
          +o_s(s²)+o_N(1).

The signed subtraction is legitimate here because the four actual comparisons, including all positive approximation errors, have been proved independently.

Now D-G is the omitted short mark sum on angles in (delta,gamma) or (.5-gamma,.5] on these hard rows. Pointwise

    0<=D(n)D(m)-G(n)G(m)<= L[(D-G)(n)+(D-G)(m)].

For its actual weighted upper, discard the anchor masks and keep true R_delta u_s on each arm. For a single omitted literal mark p, retain the actual quotient R_delta u_s and omit its extra factor 1-e^-s a_p<=1. The one-mark extension of section 2 applies up to p<=N^.5, including p in the low weighted band where only one root may exist at ell=p. The outer literal prime log harmonic is at most (2gamma+o_N(1))L per orientation. Hence the actual debit is O(gamma s²)+o_s(s²)+o_N(1) with absolute leading constant. No simultaneous two near-half omitted marks need to be priced for this upper.

On every genuine anchored composite, the long Q_s mark sum is at least u_s(n)G(n), because omitting a factor (1-e^-s a_p)<=1 only increases a marked cofactor product. Both anchors force both rows composite. Therefore section 3 establishes

    C^{both giant}_{s,s;delta,K}
      >= s²(1/4-O(gamma)-o_s(1))+o_N(1)

with K sufficiently large after fixing s and delta, e.g. K>=1/delta. This bank is supported only on the actual two marked primes both of angle >.5, hence disjoint from the short product triangle and the actual mixed long triangle with one short mark. The short triangle of R31 and the companion R32 mixed comparison recover respectively .5 and .25 in the nested leading limit; adding this disjoint lower recovers fraction 1 in the limit gamma down to zero, s sufficiently large at each gamma, then N tending to infinity at fixed choices.

## 4. Independent direct leading lower and absolute limitation

A simpler alternative, not additive to that angular union: on squarefree rows equation (3) of the dilation note gives Q_s(n)>=log n u_s(n), because each omitted mark factor is <=1. Both H_s anchors are real composites. Consequently the unmarked joint comparison alone gives

    C_{s,s;delta,K} >= [L(V_{s,delta}-V_{s,lambda})]²
                         -o_s(s²)+o_N(1) = (1-o_s(1)) s²+o_N(1).

This is a genuine leading lower in the original positive composite-pair bank, not an independent product of marginal prime counts. It does not imply the required C>s²-1: even the missing anchor reference L V_{s,lambda} is of order log s with these choices, so the proof's leading anchor loss may be of order s log s. We do not bound the absolute deficit by 1, send s to infinity with N, identify the leading-limit bank with the exact prime-pair term, or assert strong Goldbach.

The next sharper target is the union anchor (at least one real anchor), where the prime contamination of the unanchored side must be explicitly removed by true prime-facing anchored contacts. Its missing both-no-anchor region has both arms genuinely N^lambda-rough, a substantially smaller absolute expected bank but still unresolved.

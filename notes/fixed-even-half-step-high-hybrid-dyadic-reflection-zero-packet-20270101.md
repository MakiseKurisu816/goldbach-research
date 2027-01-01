# Exact reflected dyadic character structure and high-hybrid prime-layer zero-packet deletions

GPT and ZL, 2027-01-01, R35. Independent of the outside low-hybrid theorem as an estimate, though its exact dyadic inversion is the same. Uses classical fixed-modulus zero density (Huxley and Jutila), smooth explicit formula, character orthogonality, and exact 2-adic stationary congruences. This removes genuine high-hybrid spectral pieces of the prime layer of the actual half-step receiver, not the full signed composite receiver or its remaining sign.

## 1. Exact dyadic inversion and full-offset conversion error

Keep even target N, least dyadic Q≥N, q the largest dyadic ≤N^θ, K=Q/q, and a centered complete set of offsets b modulo K. Use actual central prime source A(n)=W(n/N)P(n), and the prime layer of the actual v=.203 half-step receiver

    B_1(m) = (c−1) w(m/N) P(m).

Indeed its true half-step H is 1 on a prime. Both W,w are fixed smooth compactly central, and c is the fixed ordinary centering coefficient. Define A_{b,χ}=Σ A(n)χ(n)e(bn/Q); likewise B_{b,η} from B_1; let C_{b,χ}=Σ B_1(m)barχ(N−m)e(bm/Q). The true rank-one contact has the exact dyadic expression

    [A,B_1]_N = q/(Qφ(q)) Σ_b e(−Nb/Q) Σ_{χ mod q} A_{b,χ} C_{b,χ}.

This is the same literal array inversion as in the outside [hybrid conductor/offset note](../papers/gpt-zl-polynomial-thick-dyadic-hybrid-deletion-20270101/hybrid-conductor-offset.md). It follows by additive orthogonality modulo Q and then multiplicative inversion on odd residue classes mod q, with no target average.

A useful point at the COMPLETE offset range: conversion of prime indicators to Λ(n)/log n can be paid in collective L² without any strict θ+offset margin. For any actual odd-supported error array E on (0,N),

    Σ_{b mod K, χ mod q} |Σ_n E(n)χ(n)e(bn/Q)|²
          = φ(q)K Σ_n |E(n)|².

The character sum forces n congruent to n' mod q; the complete offset sum then forces equality mod Q and hence equality. The same holds for reflection χ(N−n). The prime-power and target-prime correction array is supported on O(sqrt N L) integers and bounded by a fixed log power, so its total energy is O(N^(3/2)L^C), rather than the much larger estimate obtained by squaring a pointwise sqrt N error at every offset. Actual A and B_1 energy is O(N²/L). Consequently conversion errors in the full rank-one contact are o(N/L²) by Cauchy and normalization q/(Qφ(q)). Even powers of 2, if introduced with the principal character, contribute at most O(L) exceptional support and are harmless. This precise collective conversion matters at the boundary qK≈N.

For a primitive nonprincipal χ of conductor d|q, let the smooth zero packet at ξ=bN/Q be

    A_{b,χ}^{I} = −N/L Σ_{ρ of χ: β in I, |γ|≤H}
             N^(ρ−1) ∫ V_A(x)x^(ρ−1)e(bNx/Q) dx,
    V_A(x)=W(x)L/log(Nx),

and similarly B_{b,η}^{I} with V_B=(c−1)w(x)L/log(Nx). Take H=N^(1−θ+epsilon), epsilon>0 fixed. The ordinary smooth explicit formula gives the sum of all these nontrivial zero packets for the weighted von Mangoldt array, up to trivial-zero terms O(1) and omitted Mellin tails O(N^-10) uniformly over all offsets. Indeed integration by parts A times bounds the omitted tail by O_A(N K^A H^(1−A)L^C), with any fixed sufficiently large A since H/K grows by a power. Use the primitive character in the explicit formula; its induced values on odd arrays agree exactly. The principal additionally has its pole term. Combining this with the physical conversion estimate gives an actual finite-packet decomposition of the full rank-one contact, with o(M) error, where M=S(N)N int W/L². In using Cauchy one can bound the total packet energy by that of the actual arrays plus these collective errors; no global density gain at dH≈N is assumed.

## 2. Exact reflected character support at high dyadic conductor

Suppose χ is primitive of conductor d=2^k≥8, s=v_2(N). If s≥k then barχ(N−m)=barχ(−1)barχ(m) for odd m, exactly. Otherwise put t=k−s>0 and a=N/2^s odd. Then

    barχ(N−m)=barχ(−1)barχ(m) g(m),
    g(m)=barχ(1−2^s a/m),

where g is a function on the odd units modulo 2^t. Its multiplicative Fourier expansion

    g(m)=Σ_{ω mod 2^t} j_χ(ω)ω(m)

gives the literal reflection decomposition C_{b,χ}=barχ(−1) Σ_ω j_χ(ω)B_{b,barχ ω}. Since s≥1, t<k, hence each character barχ ω is primitive modulo d. More strongly for t≥3,

    j_χ(ω)=0 unless ω is primitive mod 2^t,
    |j_χ(ω)| ≤ 2^(1−floor(t/2)).

To prove this, invert m in the defining sum:

    j_χ(ω) = φ(2^t)^−1 Σ_{v odd mod 2^t}
                   barχ(1−2^s a v) ω(v).

Write h=ceil(t/2), l=floor(t/2), v=v0+2^h u, u mod 2^l. On the subgroup 1+2^(s+h)z modulo 2^k, multiplication agrees exactly with addition of z, since 2(s+h)≥k. Restricting χ to it is therefore e(cχ z/2^l), with cχ odd: its value at 1+2^(k−1) is −1 by primitivity. Likewise ω(1+2^h z)=e(cω z/2^l), with cω odd if and only if ω is primitive mod 2^t, since that is determined by its value at 1+2^(t−1).

For each fixed odd v0 the inner sum over u has zero unless

    cχ a/(1−2^s a v0) + cω/v0 = 0 mod 2^l,

equivalently a(cχ−2^s cω) v0 = −cω mod 2^l. The coefficient of v0 is odd and invertible. Thus there is exactly one solution modulo 2^l, odd only if cω is odd. There are at most 2^(h−l) lifts modulo 2^h; each complete inner sum costs at most 2^l. After division by φ(2^t)=2^(t−1), this proves the stated Fourier bound. For t even, each primitive coefficient in fact has exact magnitude 2^(1−t/2), though only the upper is used. The small t cases need no asymptotic bound here.

The reflection transformation matrix is unitary on the character basis (reflection permutes actual odd classes); in particular it does not multiply the preceding collective conversion errors. At a high d with r=log_N d, s_0=log_N(2^s), the genuine coefficient saving is O(N^(−(r−s_0)/2)). This is a physical p-adic reflection calculation, not an assumption that the reflected multiplicative character is the conjugate on a generic target.

## 3. Genuine high-high zero-band deletion across all offsets

Fix θ=.84, H=N^.1601, and restrict to primitive dyadic d with

    .75 ≤ r=log_N d ≤ .84,     s_0=log_N(2^v2(N)) ≤ .02.

These are actual target conditions; no claim is made for targets with very large 2-adic valuation. Consider the genuine packet-pair part of the full rank-one grid in which both primitive χ and η=barχ ω are represented by zeros with β≥.8, at heights ≤H. This part contributes o(M) even after taking absolute values of its paired character/offset terms. It therefore also contributes o(M) in the surviving high hybrid domain d(1+|b|)>N^Γ for any fixed Γ<13/15.

Proof. For any primitive character and a zero packet, collective continuous/Fourier Bessel as before gives

    (Σ_b |A_{b,χ}^{I}|²)^(1/2)
         ≪ (N/L)L^(1/2) (Σ_{ρχ in I} N^(-2(1−β)))^(1/2),

and the same for B. This holds even summing all integer b: periodize the smooth x-support in length Q/N≥1, apply exact Parseval, and use the Gram kernel O_A((1+|γ−γ'|)^−A) whose row sums are O(L). The sums of the square roots over characters are bounded by the L¹ zero weight sums Σ_ρ N^(−(1−β)).

For β≥.8 use Jutila's classical fixed-modulus log-free estimate with exponent 2.001, as in the earlier dyadic packet: Z_d(σ,H)≪(dH)^((2.001)(1−σ)). Partial integration gives for σ0≥.8

    Σ_{χ mod d} Σ_{β≥σ0, |γ|≤H} N^(−(1−β))
      ≪ L^C N^{max(0,(2.001)(r+.1601)−1)(1−σ0)}.

By the reflection coefficient bound of §2, triangle over all primitive pairs (we need not restrict to their actual twist incidence beyond that bound), and Cauchy/Bessel over offsets, the paired block at d costs at most N/L times log powers and

    N^{−(r−s_0)/2
        + max(0,(2.001)(r+.1601)−1) * .4}.

The exponent is strictly negative uniformly on the displayed slab. In the worst s_0=.02 it is an increasing affine function of r, attaining at r=.84 the value

    −.41 + .4[(2.001)(1.0001)−1] = −.00951996.

There are only O(L) dyadic conductors. This proves the actual absolute paired-packet deletion. No zero-density improvement over the total full hybrid conductor/offset region is claimed; the saving is the new reflection matrix coefficient on these high-zero pairs.

## 4. Interior-height opposite signs and stationary-phase tariff

A further true rank-one packet reduction uses the interior height cutoff H_int=N^.15, strictly below K≈N^.16. Restrict to pairs of zero packets with both heights ≤H_int. For each such pair, the b-sum over the complete centered K offsets can be extended to all integer b at power-small total cost. Indeed for |b|≥K/2≫H_int the smooth individual zero transform is O_A((1+|γ|)^A |b|^−A), uniformly in β; arbitrary fixed A dominates the polynomial pair count. Exact Fourier Poisson on the extended sum gives, instead of a free loss from Cauchy,

    (Q/N) ∫ V_A(x)V_B(1−x)
                  x^(ρ−1)(1−x)^(rho'−1) dx.

There is no alias: the compact central supports force x+y−1∈(−1+c,1−c), while the Fourier period Q/N≥1. The oscillatory phase is γ log x + γ' log(1−x).

* If the two heights have opposite signs, or one is zero with the other nonzero, its first derivative is bounded away from zero in size ≫max(|γ|,|γ'|) on the central radial support. The same holds when their positive ratio is outside a fixed slightly enlarged stationary range x/(1−x) of that support. Repeated integrations by parts give arbitrary inverse powers of the larger height. Thus all these nonstationary interior pairs with max height ≥N^.13 contribute o(M), even without the reflection coefficient saving.
* For heights of the same sign, the second derivative has magnitude ≫max height. Ordinary second-derivative van der Corput gives O((max height)^−1/2), uniformly with the smooth radial amplitude (β,β' in [0,1]).

The whole-b subtraction is also valid within the true surviving high hybrid: for r≥.75, the excluded low hybrid offsets obey |b|≤N^(Γ−r)<N^.117. A zero transform of height ≥N^.13 is rapidly decaying there, because its Mellin phase has derivative dominated by γ; repeated integration by parts makes the total over these offsets and all polynomially many paired zeros power-small. Thus the preceding nonstationary cancellation is not a cancellation of a large deleted low-hybrid block against the remaining high block.

As a concrete additional stationary high-height sector, take r∈[.80,.84], s_0≤.02, both heights in [N^.13,N^.15], A zeros β≥.87 and B_1 zeros β'≥.75 (or reversed roles). The radial integral gives N^−.065, and reflection gives N^−(r−.02)/2. For the A near-one zeros use Jutila exponent 2.001. For the B zeros at σ0=.75 use the classical fixed-modulus Huxley bound with exponent 12/5, with an arbitrarily small fixed extra exponent on this fixed σ range and Jutila near one. Ordinary finite σ meshes yield the corresponding weighted L¹ bound with N^o(1), sufficient by the strict margin. In the worst case r=.84, the combined exponent in the pair sum is

    .13[(2.001)(.84+.15)−1] + .25[(2.4)(.84+.15)−1]
         −(.84−.02)/2 − .065
       = .1275287 + .344 − .41 − .065
       = −.0034713.

As a function of r this exponent increases, so the entire r interval has the same strict margin. This proves o(M) on this additional actual high-hybrid prime-layer zero-pair sector, including the same-sign stationary pairs; the nonstationary pairs need no such density threshold. All stated numerical comparisons have strict room for fixed-mesh density slack.

The result is still a deliberately restricted spectral reduction: it only treats the prime layer of B, the displayed target/slab conditions and zero bands, including their high offsets. It does not price the mixed or lower zero packets, general composite receiver rank layers, or the sign of the whole high-hybrid complement. In particular a rank-one packet deletion cannot be counted as an independent positive lower for G merely because that layer is proportional to the true prime indicator.


## 5. Genuine composite rank-two extension by a smooth exact prime-label partition

This section is a separate actual composite receiver layer, not an inference about arbitrary B. The rank-two piece of the half-step is

    B_2(m)=c w(m/N) 1_{m=pq, p≠q both >N^v, (m,N)=1}.

Its literal H score is zero. Fix the same θ=.84 and conductor/target slab .75≤log_N d≤.84, s_0≤.02.

Choose a smooth function a(y) on angular coordinates, a=1 for y≤.505, a=0 for y≥.51, 0≤a≤1. Write a_u=a(log_N u). For the two ordered distinct prime labels u,v' of any actual rank-two central m=u v', use the weights a_u/(a_u+a_v'). Their sum over the two orders is exactly one, and the denominator is ≥1 because m<N implies the smaller angle ≤.5. Thus the entire B_2 array is exactly represented by frozen genuine prime u≤N^.51 with free prime v' on the support of w(uv'/N). The free prime is ≥c_w N^.49>N^.489 (and hence automatically satisfies the hard floor) for all sufficiently large N. This smooth selection avoids a hard largest-prime boundary inside the Mellin transform.

Let X=N/u (only in this section) and set

    V_{u,N}(x)=c w(x) [a_u/(a_u+a(log_N(Xx)))] [L/log(Xx)].

For the relevant u and x in the fixed support, the denominator remains bounded away from zero and its fixed-order x derivatives, and those of the full weight, are uniformly bounded. Freeze u>N^v as the actual prime variable, and replace the free prime by its weighted von Mangoldt expression. For primitive η of d the resulting smooth explicit formula, packet by packet, is

    B_{2,b,η}^{I}
      = −(N/L) Σ_{u prime, N^v<u≤N^.51} [η(u)/u]
                Σ_{ρ of η, β in I, |γ|≤H} (N/u)^(ρ−1)
                   ∫ V_{u,N}(x)x^(ρ−1)e(bNx/Q) dx.

We justify that this is an actual spectral decomposition with o(M) contact errors over the complete offsets in the high conductor slab.

* Restoring target-prime contact exclusions and repeated equal labels costs O(N^(1−v)+sqrt N) exceptional integers with bounded multiplicities. For free-prime von Mangoldt conversion the prime-power correction has support at most
  Σ_{u≤N^.51} O(L sqrt(N/u)) = O(N^.755 L).
  At a fixed integer m the number of such prime/prime-power labels is bounded (a distinct-prime correction has one exponent-one label and one repeated prime; pure prime powers and square coincidences also give bounded multiplicity). The weights, including the smooth ordered partition, are bounded. Thus all these physical error arrays have collective squared energy O(N^(1+max(.755,1−v)) L^C) under the full character/offset orthogonality of §1, a power saving below N². Prime powers of 2 are harmless for nonprincipal primitive dyadic characters, and may also be counted as errors. This uses true array energy, not a potentially too large sum of pointwise conversion errors over all offsets.
* The omitted smooth Mellin high-height tail for each u has O_A(X K^A H^(1−A)L^C) error; summing u with reciprocal harmonic mass O_v(1) makes it O(N^-10) uniformly for sufficiently large fixed A, since H=N^.1601 and K≈N^.16.
* The smooth explicit formula's trivial zeros depend on primitive character parity only. For each fixed u their combined radial transform t_{u,e}(b) (e the even/odd parity) is O_A((1+|b|)^−A L^C) uniformly in u, by the uniform smooth central support: the trivial zero at zero has bounded transform, and the negative-integer trivial zeros have the extra decaying powers of Xx≫N^.489, so the differentiated series converges uniformly. In the character sum their only additional factor is η(u). Since u≤N^.51<q, ordinary multiplicative orthogonality summed over all characters modulo q, separately majorizing either parity by the full character set, bounds the trivial-zero error energy by
  O_A(q Σ_{u≤N^.51} Σ_b (1+|b|)^−2A L^C)
  =O(q N^.51 L^C),
  again power-small below N². This avoids an incorrect worst-case triangle estimate over u and all characters.

Together with the original A array energy and unitarity of the dyadic reflection matrix these errors give o(M) by Cauchy. This proves the actual packet expansion in the high d slab, not a model of factor profiles.

For any B_2 zero band I, collective Bessel for each fixed u followed by Minkowski gives

    (Σ_b |B_{2,b,η}^{I}|²)^(1/2)
       ≪ (N/L)L^1/2
                  (Σ_{ρ of η in I} N^(−2ν(1−β)))^1/2,
    ν=.489.

Indeed the radial weights V_{u,N} have the uniform Gram bound used in §3, (N/u)^(β−1)≤N^(−ν(1−β)), and Σ_{N^v<u≤N^.51, prime} 1/u=O_v(1). No cancellation of the genuine frozen-prime character values η(u) is used. The A prime packet retains exponent 1 as before.

Therefore the same exact reflection coefficient saves the following genuine composite-layer high-high sectors over all offsets, with absolute values inside the paired-packet sum:

* Both A zeros and B_2 free-prime zeros have β≥.85.
* A zeros have β≥.8, B_2 free-prime zeros β≥.87.

Use the fixed-modulus log-free Jutila exponent 2.001, now bounding the latter L¹ zero weight with ν instead of 1. The worst exponent for the first sector is

    .15[(2.001)(1.0001)−1] + .15[(2.001)(1.0001)−.489] − .41
       = −.03298997.

For the second it is

    .2[(2.001)(1.0001)−1] + .13[(2.001)(1.0001)−.489] − .41
       < −.01317.

In both cases the exponent is increasing with r and this worst endpoint is r=.84. Thus each sector costs o(M) even on the original surviving high hybrid offsets. The frozen small literal prime has not been replaced by an independent angular distribution.

Finally the interior-height result of §4 transfers to B_2 with its genuine frozen-prime sum. For each u the whole-offset Poisson and stationary radial integral hold with V_B replaced by V_{u,N} (uniformly smooth); the free zero's additional phase (N/u)^(iγ') is constant in the radial x variable. Summing u in absolute harmonic mass costs O_v(1). Hence opposite-sign or other nonstationary interior-height pairs (max height≥N^.13, both≤N^.15) are o(M) as before. For the same-sign stationary band with r∈[.80,.84], both heights in [N^.13,N^.15], A β≥.87, B_2 free β≥.8, the exponent bound is

    .13[(2.001)(.99)−1]+.2[(2.001)(.99)−.489]−.41−.065
       = −.0490733,

again maximal at r=.84. This is a genuine additional composite high-hybrid packet deletion.

The full rank-two receiver is NOT deleted: its lower/mixed zero packets, outer heights and other conductors remain. There is no result for rank-three/four from this argument, and no favorable estimate of the original signed complement from these paired-packet omissions alone.


## 6. Common high-hybrid zero bands on the whole finite-rank receiver

Rank three/four also admit genuine free-prime packets, with a smaller free exponent. Price the rank-three sharp wall first. Its score is B_3=w R_3(c+2T_bal), with T_bal all three literal primes <sqrt m; B_4=cw R_4. Smooth the rank-three half-angle walls over angular width eta_N=L^−6. The changed actual rows have |log_N p−log_N(m/p)|≤O(eta_N) for some marked prime. Fix the other labels with product P=m/p; p lies within relative width O(eta_N L) of P, and has upper endpoint ≤N/P on the central support. Ordinary prime interval PNT (all p≥N^v) bounds their count O((N/P)eta_N) uniformly, since the endpoint error O((N/P)exp(−c sqrt L)) is smaller than this log-short width. Sum the other reciprocal prime labels, of bounded harmonic mass, to obtain O(N eta_N) actual collar rows. Their bounded error array has collective reflected energy O(N² eta_N), and Cauchy against A's O(N²/L) gives O(N sqrt(eta_N/L))=o(M), even on any chosen subset of χ,b. This genuinely prices the sharp wall before smoothing.

Choose for k=3,4 a fixed smooth nondecreasing angular selector a_k(y), equal to one at y≥1/k−.004 and zero at y≤1/k−.01. For the k ordered prime labels assign free-label weight a_k(log_N p_i)/Σ_j a_k(log_N p_j); these sum to one and the denominator is ≥1 on the central radial support for large N. Freeze the other k−1 actual prime labels as a numerical tuple, with product P, and divide their ordering multiplicity by (k−1)!. The free label is >N^ν, where ν=.323 for k=3 and ν=.239 for k=4, so its rough floor is automatic and P≤N^(1−ν)<q. This is an exact ordered-label partition and does not replace the other literal primes by an independent distribution.

Put X=N/P. The free-prime packet has the same formula as §5 with η(P)/P, actual frozen tuple sum, and radial amplitude containing the smooth normalized largest-label weight, original B_k coefficient (rank-three collar already paid), and L/log(Xx). Its fixed-order derivatives are bounded by fixed log powers, uniformly on the compact support; only the L^−6 angle smoothing introduces growing derivatives. Other label values are genuinely fixed. All required conversion steps have strict power margins:

* Repeated labels and target-prime contacts cost O(N^(1−v)+sqrt N) rows. The free-prime power conversion adds support O(Σ_{P≤N^(1−ν)} L sqrt(N/P))=O(N^(1−ν/2)L), with bounded tuple multiplicity. At any given integer there are also boundedly many such representations: at most k distinct prime-power labels, with k−1 fixed single-prime slots. Weighted correction values are bounded. Thus physical collective array error energy O(N^(2−min(v,ν/2))L^C) is below N² by a fixed power.
* Omitted smooth high-height Mellin tails are arbitrarily power-small after summing true frozen reciprocal products, since H=N^.1601 and K≈N^.16; fixed log derivative losses are absorbed by the H/K power gap.
* Trivial-zero transforms per frozen tuple have arbitrary inverse-|b| decay, up to fixed log powers, and the zero list depends only on primitive character parity. Combine equal P (bounded tuple multiplicity), and use P<q and ordinary multiplicative orthogonality over χ modulo q to bound their collective squared energy by O(q N^(1−ν)L^C), again power-small.

The full rank 3/4 contact therefore has the same genuine packet representation in the high conductor slab with o(M) error. Reflection matrix orthogonality is unchanged. Collective Bessel per frozen tuple then Minkowski over their bounded reciprocal total gives

    (Σ_b |B_{k,b,η}^{I}|²)^1/2
         ≪ (N/L)L^C (Σ_{ρ of η in I} N^(−2ν(1−β)))^1/2.

The radial stationary phase computation of §4 also transfers for every frozen tuple, uniformly up to fixed log powers; its factor (N/P)^(iγ') is constant in radial x. Sum the true tuple harmonic masses absolutely. Thus choosing the worst ν=.239 covers all four actual ranks of the ORIGINAL B simultaneously:

* Full offsets: source and receiver free-prime zero bands both β≥.86 yield o(M) paired-packet mass on the same d angles .75–.84 and s_0≤.02. With Jutila exponent 2.001, the worst exponent at r=.84 is
      .14[(2.001)(1.0001)−1]+.14[(2.001)(1.0001)−.239]−.41
        = −.023123972.
  It increases with r and has strict uniform slack. This is a true whole-finite-rank high-high spectral component, even inside the surviving high hybrid.
* Interior heights ≤N^.15 with maximum ≥N^.13: opposite-sign or other nonstationary pairs give o(M) across all receiver ranks, by arbitrary integration by parts with only polylog amplitude losses.
* Same-sign stationary interior heights both [N^.13,N^.15], r∈[.80,.84], A β≥.9 and receiver free β≥.8: worst exponent
      .1[(2.001)(.99)−1]+.2[(2.001)(.99)−.239]−.41−.065
       = −.028503.
  The .065 gain is the actual radial second-derivative integral. Whole-offset Poisson and the power-small low-hybrid overlap remain valid.

These common spectral pieces concern the actual full finite-rank B, not merely its prime or semiprime layers. No sign of the remaining lower/mixed zero bands, outer heights, other target/conductor slabs or generic high-grid complement is asserted. In particular the direct .209890 signed tariff still lacks the required full upper.

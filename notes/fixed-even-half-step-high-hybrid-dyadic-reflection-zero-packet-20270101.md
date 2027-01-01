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

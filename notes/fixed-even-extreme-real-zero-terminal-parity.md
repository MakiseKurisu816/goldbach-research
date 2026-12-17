# Actual fixed-target parity on an extreme real-zero branch

GPT and ZL · 18 December 2026

There is an arithmetic effect of the most biased real-character branches, independent of the multiplicative frequency projection. Let χ be a primitive real quadratic character of conductor f=N^o(1), with real zero β₀=1−1/(η log f), η≥10. Put λ₀=(1−β₀)log N, and let

    r_f(N) = E_[a unit, N−a unit mod f] χ(a)χ(N−a).

Keep the original positive five-prime left arm and original right long gate, and let R_* and Λ_* be their actual long rough count and its terminal Liouville-weighted version, respectively. On the two extreme branches,

    Λ_* = −r_f(N) R_* + O(λ₀ H)             if r_f(N)∈{−1,+1}.

This is a fixed-target assertion for the indicated hypothetical real-zero data. It is not a statement that such zeros exist, an unconditional lower for all targets, or a proof of Goldbach.

## 1. Rare genuine primes on the actual reflected rows

Since f=N^o(1), all actual primes on the long chart are units at f: the true terminal lower exponent exceeds .029 and all other primes are larger. By [Matomäki–Merikoski, Lemma 4.1](https://arxiv.org/pdf/2112.11412#page=19), applied to the nonnegative function 1*χ at primes,

    Σ_(N^.028≤p≤N, χ(p)=+1) 1/p ≪ (1−β₀)log N = λ₀.

Now fix one such p in one of the actual literal positions. After dropping the other angular gates, the remainder of this arm and the opposite arm are both rough above N^.028. Their linear forms in a variable of range O(N/p) can be taken as t and N−pt, exchanging arms if required. All the original positions have p≤N^.573 for sufficiently large N. Sieve the two forms at level R=N^.025. At each prime ℓ≤R, p is invertible; there is one root when ℓ|N and two otherwise. The elementary two-form Selberg upper bound is O(S(N)N/(p log²N)): expanding the square has error O(R² L^C), absorbed by this main scale uniformly since N/p≫N^.427. The local product is the same binary singular factor up to absolute constants. The finite literal multiplicities are bounded, and ignoring angular gates only increases the nonnegative long score. Summing over the genuine rare prime and the bounded number of positions gives O(λ₀ H) actual rows in weighted mass. This does not apply a distribution theorem inside a moving short row.

If r_f(N)=±1, then χ(m)χ(n)=r_f(N) pointwise on the reflected unit rows, since the two-valued average has absolute value one. Outside the rare positions every literal prime has χ(p)=−1. The left has five such factors, so χ(m)=−1; the carriers r and v each have χ=−1, so χ(n)=χ(w)=λ(w). Thus λ(w)=−r_f(N) outside a set of mass O(λ₀H), proving the assertion.

## 2. Consequences at the original gate, not an independent refund

On r_f(N)=−1 and λ₀=o(1), combine the actual lower R_*>1.8131277835×10^(−6)H+o(H) and the same actual high-tail cap 3.317056527×10^(−9)H+o(H) from the [original native long gate](fixed-even-adaptive-long-rough-and-signed-target.md). This gives a positive count of true long ranks 2,4,6 exceeding 1.8098107×10^(−6)H−O(λ₀H)+o(H). Rank two is included, and this is not a prime-pair count. In the raw 5-by-3 prime-terminal phase the same branch forces every row to have a rare slot (without one the total rank is eight). Thus its full signed contribution Π is O(λ₀H), but it is not shown negative.

On r_f(N)=+1 and λ₀=o(1), the opposite holds: Λ_*≤−1.8131277835×10^(−6)H+o(H). In particular the often used proposed uniform lower −1.806×10^(−6)H cannot be insensitive to arbitrary strong Page bias.

More precisely, proving that proposed uniform lower for *all* sufficiently large even N would imply a classical-shape zero-free bound β₀≤1−c/log f for some c>0 for primitive even real characters, and also primitive odd real characters with 2|f or 3|f. To see this, the true local average is χ(−1) times

    σ₂ · Π_(odd p|f, p∤N) [−1/(p−2)].

The odd factors follow from the complete quadratic sum on the two allowed units; the even factor σ₂ is 1 if f is odd or v₂(N)≥v₂(f), −1 if v₂(N)=v₂(f)−1, and zero otherwise (or see [the local calculation](fixed-even-adaptive-rational-strips-polynomial-range.md#4-the-remaining-bad-pairs-only-need-low-zero-heights)). For χ even take f|N. For χ odd and f even choose v₂(N)=v₂(f)−1 and make the odd part divide N. For χ odd and f odd divisible by 3 take f/3|N but 3∤N. Each is an even congruence choice with a gap O(f) and gives r_f(N)=+1.

If zeros violating every such bound existed, they would give a sequence η→∞. On each choose the indicated even N within O(f) of f^sqrt(η). Then f=N^o(1) and λ₀∼1/sqrt(η)→0. The opposite parity estimate contradicts the proposed uniform lower. This implication does not produce an actual violating sequence. Odd conductors coprime to 6 in the odd-character case are not included in the long Liouville implication.

There is a complementary implication for the [original fixed-target wheel covariance](fixed-even-double-complete-signed-rank-five-sector.md#1-the-physical-rows-and-their-signed-center). Its unadapted center is at most −2.236892×10^(−6)H+o(H). For any odd real character on a hypothetical sequence η→∞, take even N divisible by f near f^sqrt(η). Then r_f(N)=−1, so the raw phase is o(H) and its centered covariance is at least +2.236892×10^(−6)H+o(H), above the proposed uniform upper +2.23×10^(−6)H. Thus that uniform upper would give a corresponding c/log f bound for odd real characters. Together the two proposed unadapted uniform estimates would supply this zero-free shape for all primitive quadratic characters. The point is a limitation on those estimates, not an assertion that an exceptional zero exists.

## 3. The extreme negative branch reduces the raw phase to one rare slot

For r_f(N)=−1, every raw 5-by-3 row has an odd number of rare positions. Its total weight can be counted by summing the eight true one-rare-slot counts (without restrictions on the other seven positions), up to O(λ₀²H). For an overcount there must be at least three rare slots. At most two positions can have angle above .320 (the two free terminal primes), so at least one pair of rare slots has product ≤N^.893. For distinct fixed primes p,q of such a pair the reflected CRT progression has length O(N/(p q)); the two rough forms have the same root counts as §1, whether p,q occur on one side or opposite sides. With R=N^.04 the squared-sieve error is absorbed by length at least of order N^.107. Hence their true count is O(H/(p q)), and the sum of these charges is O(λ₀²H). If the positions on a pair repeat the very same p, a repeat on one side imposes p² with the same bound, or a cross-side repeat forces p|N and costs O(H/p) over only a bounded number of polynomial primes. Those cross-repeat terms are power-small relative to λ₀²H by Siegel's bound on 1−β₀ and f=N^o(1). This works separately on both raw arms and therefore for Π. The one-slot counts are still genuinely coupled, so the reduction has not computed a signed leading coefficient.

## 4. A direct anchor at the correct relative scale

In the branch r_f(N)=−1, let E=1−N^(−2(1−β₀)). Use the [actual .005 rough anchor](fixed-even-direct-prime-terminal-anchor.md#3-a-fixed-smaller-polynomial-floor-gives-a-near-center-scalar), with t=log w/(.005 log N), and set D(t)=ρ_D(t−1)/(tω(t)). Multiply its existing positive weight by

    g(m,n,t) = [1−(mn)^(β₀−1)]/[1−(mn)^(β₀−1)D(t)].

The ordinary plus coherent real-zero profile then matches that of the raw sector exactly: the prime terminal has normalized alternating amplitude −1, whereas the rough terminal has normalized amplitude −D(t); the two carriers have even rank, the two left arms have odd rank, and the local multiplier is the same r_f(N). This statement only calibrates those two explicit continuous terms. It does not estimate other spectral terms.

On the original compact radial interval b=log(mn)/(2 log N)=1+O(1/L). By concavity, b E≤1−(mn)^(β₀−1)≤E. Since D is uniformly small on this rough chart, g=O(E) and g≥(1−O(1/L))E. Reusing the original actual lower gives the new true anchor B_g≥2.25420×10^(−6) E H+o(EH), and the elementary two-root upper gives B_g=O(EH). By §2 the raw Π is also O(EH) for λ₀=o(1). Thus the exact contrast Z_g=−Π−B_g has the appropriate relative scale. A lower at the signed target −2.25420×10^(−6) E H would make Π negative; it is not available, and earlier o(H) spectral remainders cannot be silently read as o(EH).

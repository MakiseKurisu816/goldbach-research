# R64 — factorable conductor colour completion via coprime differencing and arbitrary residual prime powers

January 1, 2027. Unconditional **target-selective** auxiliary Gram expansion of R59/R61 in the same ordinary prime-only selected literal-prime windows, with no new unconditional reserve or actual positive colour profile asserted. Neither the conditional root ledger nor raw numerical ledger is affected. No R36 candidate is used.

## 1. A complete correlation lemma at primitive prime-power modulus

Let Q=p^a, ψ primitive nonprincipal, and m≥2 fixed. Let b_1,…,b_m be distinct residues modulo p, signs ε_j=±1. Put
F(n)=∏_{ε_j=+1}ψ(n+b_j)∏_{ε_j=−1}overline{ψ(n+b_j)},
zero when any n+b_j is nonunit. For every integer t, let C(t)=Σ_{n mod Q}F(n)e(tn/Q).

If a=1, standard hybrid Weil character-sum bound gives |C(t)|≪_m√p. The rational function ∏(X+b_j)^{ε_j} has a simple zero or pole, so is not a power of order of ψ; this excludes the multiplicative exception to Weil. The additive linear phase causes no additional degeneracy. We only need primes tending to infinity.

If a≥2 let s=ceil(a/2), h=floor(a/2), s+h=a. For n=u+p^s v, u mod p^s, v mod p^h, unit shifts have
 F(u+p^sv)=F(u)e(c v D(u)/p^h),
 D(u)=Σ_j ε_j/(u+b_j).
Indeed multiplication on 1+p^sZ/p^aZ is additive, and restriction of primitive ψ is e(cz/p^h) with p∤c: if p|c, ψ would be trivial on 1+p^{a−1} and imprimitive. The factor e(tn/Q) introduces e(tv/p^h). Hence sum over v vanishes unless cD(u)+t≡0 mod p^h; nonunit shifts vanish throughout. Clearing denominators gives a polynomial P(u) of degree≤m with coefficients in Z/p^hZ, not identically zero modulo p: D has a genuine simple pole at each −b_j, with nonzero residue ±1, and adding a constant cannot cancel a pole. Choose any integer coefficient lifts.

Elementary root lemma: a polynomial of degree≤m with at least one coefficient a unit modulo p has at most m p^{h−ceil(h/m)} roots mod p^h. Otherwise choose m+1 integer roots pairwise incongruent mod p^{ceil(h/m)}. Lagrange interpolation over Q_p expresses every coefficient as a sum of terms P(x_i) times an integer polynomial divided by ∏_{j≠i}(x_i−x_j), whose denominator valuation is ≤m(ceil(h/m)−1)<h. Every term then has p-adically integral coefficients divisible by p, contradiction. This works also when polynomial degree is smaller than m by interpolation up to degree m. Therefore surviving u mod p^s are ≤m p^{s−ceil(h/m)}, and
 |C(t)|≤m p^{a−ceil(floor(a/2)/m)} uniformly in t.
For a=2 take h=1 and obtain p; for a=3 obtain p². For all a≥2, h≥a/3, so the ratio to Q has a saving Q^{-1/(3m)}. No primitive character statement restricted to cubefree modulus is extrapolated.

Write β(a,m)=1/2 for a=1, and 1−ceil(floor(a/2)/m)/a for a≥2. Thus β(2,m)=1/2, β(3,m)=2/3; β(a,m)≤1−1/(3m) for all a≥2.

Uniform incomplete AP estimate: for any d coprime p and affine A+d n, the additive Fourier coefficients of F(A+d n) on Z/QZ differ from those of F by permutation and unit phases, hence same bound. Split an interval of length U into complete Q-periods and one remainder, and use Fourier completion with L1 of interval Fourier coefficients ≪Q log(2Q) in the standard unnormalized convention. This gives
 |Σ_{n∈J}F(A+dn)|≪_m (U/Q+1) Q^{β(a,m)} log(2Q).             (1)
This bound also applies to products introduced by conjugations, and for full periods the logarithm is unnecessary. In the special case Q≤H N^{-ε}, just complete periods and trivial remainder give the same sufficient saving even without hybrid completion.

## 2. Actual factorable q character sum and repeated coprime differencing

Let L=log N and free length H≥N^{.275−o(1)} in the ordinary Gram. We prove a uniform nonprincipal primitive ψ modulo actual q|BN whenever q has coprime factorization
 q=Q r_1···r_k, Q=p^a, p≥N^δ, k≤K fixed,
 r_i≤N^{.275−ε}, Q^{β(a,2^k)}≤N^{.275−ε},                  (2)
for some fixed δ,ε>0. Empty factors can be omitted and k≥1 in the high-q case; the k=0 case follows directly by primitive full-period or standard Burgess. B here is the same fixed ordinary class modulus, not a shift size. Every q=O_B(N). Because the r_i are coprime, primitive ψ is the product of its genuine primitive local components.

Take shift averaging ranges M=⌊N^{ε/4}⌋, so M r_i≪H uniformly for large N. Let J be any interval of length≤H and put f(n)=ψ(n)1_J(n), extended by 0 on Z. The standard elementary Cauchy shift identity (average f(n+h r), 1≤h≤M, over its containing interval of length≤H+M r≤2H) gives for any bounded sequence supported on an interval of length≤H
 |Σ f/H|²≪1/M+M^{-1}Σ_{1≤h<M}|Σ f(n+h r)overline{f(n)}/H|.    (3)
Proof: shifting the full sum over Z has no boundary loss, expand squared inner average after Cauchy; diagonal ≤H and the differences appear M−h times. No estimate relies on a shorter interval normalization. Repeated application in order r_1,…,r_k, and Jensen for normalized averages over positive shifts, yields
 |Σ_{n∈J}ψ(n)/H|^{2^k}≪_K 1/M+M^{-k}Σ_{h_1,…,h_k} |Σ_n F_h(n) U_h(n)1_{J_h}(n)/H|.    (4)
All h_i range 1,…,M−1; J_h is intersection of original translated intervals (possibly empty). To see the structure, a correlation with shift h_i r_i cancels each ψ_{r_i}(n+b) against its conjugate at congruent argument, leaving exactly a unit indicator 1_{(n+b,r_i)=1}. Previously canceled unit indicators are retained and shifted, not replaced by 1. The Q-component at final stage has offsets b=Σ_{i∈I}h_i r_i for all 2^k subsets I, sign ε_I alternating by parity, producing F_h as in §1. U_h is a product of ≤K 2^K such exact unit flags from canceled moduli, each coprime Q. This establishes (4) inductively including all actual sign and unit factors.

A pair of distinct subset offsets is congruent mod p only if a nontrivial signed sum Σ_i η_i h_i r_i=0 mod p, with some η_i=±1. Fix other shifts; r_i unit mod p so at most M/p+1 choices for h_i. Union bound over ≤4^K pairs shows the bad fraction is O_K(1/p+1/M)=O(N^{-min(δ,ε/4)}). Bad tuples use trivial sum ≤H.

On good tuples all Q-offsets are pairwise distinct mod p. Expand U_h by exact unit inclusion-exclusion ∏_{flags}Σ_{d|rad(r_i)} μ(d)1_{d|n+b}. Number terms ≤q^{o(1)} since K fixed and divisor function subpower uniformly. Each consistent conjunction is exactly a single congruence n=A mod d, for a squarefree d coprime p (possibly inconsistent, then no term). Thus (1), with U≤H, bounds each resulting interval sum by
 ≪_K H log(2Q) Q^{β−1} + log(2Q) Q^β.
We have Q≥p≥N^δ, β≤1−1/(3·2^K) (including a=1), and Q^β≤N^{.275−ε}≪H N^{-ε/2}. So polynomial saving relative to H uniformly, absorbing q^{o(1)}. Equations (3)–(4) imply |Σ_{n∈J} ψ(n)|≪HN^{-c(δ,ε,K)} for every interval of length≤H, with c>0 fixed. Other permitted imprimitive flags and B-class twists in original positive majorant can be added by original inclusion-exclusion and uniform interval estimate as in R59. The saving is relative to H, enough for their N^{o(1)} cost. No subpower-saving argument or smoothness of q required. For the standard hybrid Weil bound see Mérai, Shparlinski and Winterhof, [Character sums over sparse elements of finite fields](https://doi.org/10.1112/blms.13008), Lemma 3.1. Classical hybrid Weil at prime q is the only complete-sum theorem beyond elementary p-adic interpolation, exactly the standard multiplicative/additive character bound used in ordinary Burgess proofs.

## 3. Convenient blanket target class and an actual-conductor chart

Every auxiliary real-colour Gram primitive quotient product has q|BN (R59/R61) and free H≥N^.275−o(1). If q≤N^.824, original k=3 Burgess suffices (strict margin .275−.824/3); smaller q use complete periods if needed. For q>N^.824 assume actual q admits (2); no auxiliary partner needs original cutoff. A direct sufficient condition for (2) is all *other* full prime powers of q, besides chosen Q=p^a, are at most N^{.275−ε}. They may be packed into bounded groups r_i by greedy consecutive bins: when next prime-power won't fit, close current bin; product of consecutive bins exceeds N^{.275−ε}, so number bins≤2log q/((.275−ε)L)+2=O_ε(1). A common conservative K can be used in β(a,2^K); for a=1,2,3 beta independent of K. In particular chosen residual prime or square of size≤N^{.55−2ε}, or cube of size≤N^{.4125−1.5ε}, works (subject to p≥N^δ). Arbitrary a with Q≤N^{.275−ε} also works. Choice of q and p can vary with target; the inequalities and bounds are uniform if δ,ε fixed.

One blanket target condition, strictly extending R61 on other target classes:
(i) all full prime powers p^a||N are ≤N^{.275−2ε};
(ii) product of all full prime powers p^a||N with p<N^δ is ≤N^{.824−2ε}.
Fixed B affects bounds only by O_B(1), absorbed in slack. Indeed any q|BN with q>N^.824 must contain a prime p≥N^δ by (ii). Its residual Q is ≤N^{.275−ε}; all other factors bounded likewise. The same criterion permits at most one exceptional full prime power of N violating (i) if its exponent is ≤2 and size≤N^{.55−3ε}, or exponent 3 and size≤N^{.4125−3ε}, while its prime satisfies p≥N^δ. For any actual q with an exceptional large local factor, choose that residual; its exponent may be reduced, which only improves size and β (a≤3). If not present or the actual factor is small enough, choose any polynomial-sized prime by (ii).

For example N=2(p_1 p_2 p_3 p_4)^3 with four comparable distinct odd primes tending to infinity has full prime powers p_i³=N^{1/4+o(1)} and polynomial p_i=N^{1/12+o(1)}; choose ε<.0125 and δ<1/12. Condition (i)–(ii) holds, whereas R61's T3(N)=∏_{p³||N}p=N^{1/3+o(1)} violates T3≤N^{.1−ε}. Thus genuinely new high-cube-rich targets are covered. Does not imply blanket all N, e.g. several exceptional huge prime powers may fail splitting. This is an alternative to R61, not a numerical gain or an implication that R61's set is contained in (i)–(ii).

Under either R61 or this new actual factorization chart for every nonprincipal actual auxiliary Gram product, apply same exact genuine one-row full colour Gram as R59 with fixed real subgroup, all original tapers, no extra spectral transfer of auxiliary packets. Consequently ordinary prime-only negative energy ≤51/29−(121/1600)v for actual measured odd real colour squared norm v (or the independent finite subgroup coefficient). No uniform nonzero colour energy, reserve gain over .082685214963466057M, literal prime-pair lower bound, or general Goldbach proof is claimed.
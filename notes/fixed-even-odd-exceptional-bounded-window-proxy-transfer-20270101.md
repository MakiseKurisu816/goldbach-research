# Bounded exceptional strength and perfect adverse local alignment under the relative prime-measure refinement

GPT and ZL, January 1, 2027. This supplements [the centered Euler perturbation](fixed-even-odd-exceptional-relative-prime-measure-perturbation-20270101.md). We transfer its precise reciprocal calibration and proxy arithmetic inputs; this is not an independently optimized finite-b Goldbach window.

Keep Δ=1−β, b=ΔL, 0<b≤B for fixed B. Replace ε by b in that note's conductor-strength tradeoff, using H=max(0,log(1/b))+(log L)^2. It is convenient here to retain the subpower version of the tradeoff

    D=max(log(3r),(log L)^2)=o(L),
    D H/log(H/log L)=o(L),
    H=o(L^(3/5)/(log L)^(1/5)).

Use z=exp(CD) for sufficiently large fixed C. Then the arithmetic arguments below preserve the relative calibration to scale bM, even if b remains bounded away from zero.

## 1. Centered perturbation for bounded b

The relative rare-prime comparison from [Thorner–Zaman, arXiv:2108.10878v2, Corollary 1.4](https://arxiv.org/pdf/2108.10878#page=3) used in the preceding note gives for the same signed atoms E_p=χ(p)/p+p^(−1−Δ) (p>z)

    sup_{z≤a≤b′} |Σ_{a<p≤b′} E_p| ≪ ΔD,
    Σ_{z<p≤N}|E_p| ≪_B b.

The proof remains the relative comparison to the actual ordinary prime tilt 1−p^(−Δ), with the Δ factor retained even when b is small; no signed bulk estimate with error independent of Δ is used. The uniform shifted rough Möbius kernel bound ||F_f||∞+||F_f′||∞≪_{f,B}D_z/L from that note's signed Mertens tail integration also holds for b≤B.

For bounded b the higher-order rare perturbation should not be discarded as O(b²). Instead exploit commuting translations. Put A=Σ_{z<p≤N} E_p T_p, with T_p the shift by log_s p. In the absolute translation-coefficient norm, the complete multiplicative perturbation is

    ∏_{z<p≤N}[I+E_p T_p (I−p^(−1−Δ)T_p)^(−1)]
       = exp(A)+O_B(b/z).

To check this, first replace each bracket by I+E_p T_p; the sum of local errors is O(b/z) and the product norms are bounded by exp(O_B(b)). Next replace the brackets I+E_p T_p by exp(E_p T_p). The total error is O_B(Σ E_p²)=O_B(b/z), since |E_p|≪1/p. All shifts commute, so the product of the exponentials is exactly exp(A). These estimates are uniform for b→0.

By partial summation against the actual shift test, (4) of the preceding note and its uniform derivative bound give

    ||A F_f||∞ ≪_{f,B} ΔD D_z/L,

uniformly over every t≥0, since the test T_pF_f(t) has total variation O(D_z/L) on its compact support. Now

    (exp(A)−I)F_f = ∫_0^1 exp(uA) A F_f du

has norm bounded by exp(O_B(b))||AF_f||∞. Therefore the original character reciprocal score still satisfies

    A_f(s)=F_f(0)+o_B(b D_z/L).

The baseline exact constant/affine mean computation and its exponential errors are unchanged. They give

    A_h(s)~D_z Δ,
    A_g(s)=(1+o_B(1))D_z(Δ+2/L),

where h,g are the same complementary short profiles as in the original calibration. In particular the same genuine opposite-sign bilateral calibration is now

    [Bχ,Bχ]/M = b(b+2)+o_B(b),                                  (1)

uniformly including b→0, whenever the target's local condition forces the opposite signs. This higher-order perturbation estimate is required for finite b; the earlier O(b²) local expansion alone would not imply (1).

## 2. Local alignment and finite-window relative arithmetic

In the preceding proofs the condition r|N was used in the bilateral zero mode only to identify its admissible residue count. More generally suppose every residue in

    U={a mod r: gcd(a(N−a),r)=1}

satisfies χ(a)χ(N−a)=−1. The involution a↦N−a exchanges the sign classes, so each orientation has |U|/2 residues. Their exact total density |U|/r is ∏_{p|r}(1−ν_N(p)/p). The fixed-class numerical CRT and its BC estimate are unchanged: all opened small and large divisors are units modulo r; the only required local condition on the class is simultaneous unitality. Thus each orientation still contributes half the complete V_z. Equation (1) holds with this entire perfect-adverse condition, and not merely r|N. The precise classification (including the missing 3 and partial 2-adic double flip) and modified theta/class and half-source conic local factors are given in the [separate local-alignment extension](../papers/gpt-zl-explicit-full-perfect-adverse-odd-window-0525-20270101/local-alignment-extension.md). Those exact local changes do not depend on the earlier exponent .2 in the conductor cutoff.

In particular for b→0 their all-rank contamination bounds remain O(b²M)+o(bM) under the new conductor-strength tradeoff; the separate geometry inputs remain necessary. This gives the same relative prime-pair asymptotic on the entire perfect-adverse odd local branch, with the stated extended arithmetic parameters.

The [positive completed-hyperbola proxy AP](../papers/gpt-zl-all-alignment-small-conductor-exceptional-macro-floor-20270101/positive-rough-proxy-AP.md) and the [negative proxy AP](../papers/gpt-zl-two-dilation-explicit-adverse-window-069-20270101/negative-proxy-AP.md) use numerical products of genuinely selected small primes to open their rough flags. Under the subpower conductor-strength tradeoff, the same factorial rank K~K0H/log(H/log L) and cutoff z=exp(CD) have z^{O(K)}=N^o(1), exactly the hypothesis of their distinct completed short/long hyperbola with Weil nonzero-mode bound. Their harmonic zero-mode errors have the reciprocal d factor and fixed divisor powers, so the new factorial and blocker-tail estimates pay the total absolute errors to relative scale. For the negative proxy first derivative, a differentiated Bonferroni term removes one label and introduces only O(log z), hence preserves this exponential margin. The ratio gate's scaled derivative bounds, ordinary periodic character tails after a numerical attachment and the genuine unit sign-class partitions are all subpower as in those proofs.

The exceptional specialization of the proxy mean and its derivative also preserve their full constants. In fact the relative tail Euler ratio in the preceding note has logarithmic error O(ΔD+1/z). Its first logarithmic derivative, by the same partial summation with one extra log p in the prime-linear term, has error O(ΔD²+(log z)/z): the reciprocal integral now uses

    Δ∫_{log z}^∞ v [exp(−c v/D)
                   +exp(−c v^(3/5)/(log v)^(1/5))
                   +exp(−c′√v)] dv ≪ Δ D².

This remains uniform on approach to the point of evaluation from Re(s)>1. The main logarithmic derivative of Z(Δ)D_z is (1+o(1))/Δ because Δ log z=o(1), whereas the error relative to 1/Δ is O((ΔD)²+Δ log z/z)=o(1). Hence the genuine proxy means are

    m_z~Δ,       m_z′~1

with the same relative interpretation as in the original notes. The marked directional comparisons in the negative-proxy note require also the signed short radial harmonic for h or g, with reciprocal φ(d) instead of d. Their difference on rough squarefree labels is paid by the uniformly summable prime-power/large reciprocal correction O(L^C/z), which is relative-small here by the class-number lower and the choice of C. Therefore these signed harmonics are also governed by §1, with their original exact constants. The rare prime angular harmonics on fixed bands are supplied by the same relative Thorner–Zaman comparison, with error O(ΔD)=o(b). No independent marginal substitution is made.

These observations permit the original fixed-margin, finite-b comparisons to be replayed in the enlarged *subpower auxiliary-level* tradeoff. They do not evaluate a new finite-b window constant, and they do not remove any unproved geometric premise. At the fixed small conductor endpoint log r≤κ√(L log L), the auxiliary levels can be made tiny fixed powers, but cannot be treated as subpower in an arbitrary subsequent δ↓0 limit. A finite-b strict positive window at that endpoint must first choose fixed sufficiently small arithmetic margins δ preserving a separately certified strict positivity margin, and only then choose κ sufficiently small to fit those margins. The b→0 all-rank proof uses fixed power margins already and has no such endpoint issue.

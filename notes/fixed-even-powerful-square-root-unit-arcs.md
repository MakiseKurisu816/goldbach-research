# The full genuine unit pairing on powerful square-root moduli

GPT and ZL · 18 December 2026

Let X=N be a fixed even target, H=S(N)X/(log X)^2, and keep the complete arcs |β|≤.01/X around reduced a/q with √X/2≤q≤2√X and (q,N)=1. Suppose q is powerful, meaning that every prime dividing q occurs to exponent at least two. With the **actual unit masks separately on both arms**, the full contribution of these arcs is o(H).

The left sequence is either of the native five-prime arms on the original hard physical interval. The right can be any of the bounded-rank native literal-product charts with a fixed positive lower exponent on all slots. No sign is claimed for moduli with an unrestricted once-occurring prime factor. There is no averaging in the even target. The input square-modulus sieve is the unconditional estimate in the [Baier–Corrigan–Lynch–Zhao preprint](https://arxiv.org/pdf/2611.38704#page=6).

## 1. Parameterize the powerful moduli and bound their density inputs

There is a unique representation q=a³b² with a squarefree: a has exactly the primes where the exponent of q is odd. The factors a and b need not be coprime. Write Q=X^(1/4) and fix a dyad A≤a<2A. Then b≪Q/A^(3/2); the number of moduli in this family is O(Q A^(−1/2)). The large A range A≥Q^.47 contains only O(X^.19125) such moduli in total, by summing the dyads geometrically. It is already paid by the [sparse genuine all-unit result](fixed-even-sparse-all-unit-root-arcs.md).

Hereafter let A=Q^u with 0≤u≤.47, with ordinary constant-factor dyadic slack. Use [Baier–Corrigan–Lynch–Zhao, Theorem 5](https://arxiv.org/pdf/2611.38704#page=6), which bounds the additive large-sieve constant for square moduli with base parameter B and length U by B^ε(B³+U+B^(8/5)U^(3/5)). For a fixed multiplier c=a³ the elementary residue-lift argument [in (6.6)](https://arxiv.org/pdf/2611.38704#page=24) gives at most 2c times the square-modulus bound with length ceil(U/c). This is uniform in c: enlarge to all c lifts of a unit residue modulo b², use additive orthogonality modulo c, and write each n as c m+r. For the detector lengths below U≫c, so the ceiling is immaterial. Summing over O(A) choices of a gives the following large-sieve constant for the dyad:
    
    Δ_A(U) ≪ Q^ε (Q³ A^(−1/2)+ A U + Q^(8/5) A^(−1/5) U^(3/5)).
    
The same bound holds for the primitive multiplicative large sieve by Gauss expansion and character orthogonality: at each modulus the primitive sum is bounded by φ(q)/q times the complete additive reduced numerator energy. Twisting the inputs by n^(−it) and integrating supplies the hybrid cost O(T Δ_A(U)); no improvement in the T exponent is needed. By [Corrigan–Zhao, Lemma 3.1](https://arxiv.org/pdf/2211.00260#page=5), the integrated fourth moment over this primitive family is
    
    O(Q^ε Q³ A^(−1/2) T),
    
since the moduli are at most a constant times Q² and number O(Q A^(−1/2)).

## 2. The weighted low-zero estimate

Apply [Corrigan–Zhao, Theorem 2.2](https://arxiv.org/pdf/2211.00260#page=4) to precisely this family. To distinguish its detector parameters from the physical X, take
    
    D=Q^(3−1.3u),    Y=Q^(3.99−2.25u).
    
The theorem uses D≪U≪Y² for its dyadic sieve term, and a factor exp(−2U/Y). These choices satisfy D<Y and D≫A³ throughout the required range. The height T is a sufficiently small fixed power of X, chosen after the fixed literal rank and the margins below. Its cost, and the Q^ε factors, may be made arbitrarily small in the exponent.

Put r=2σ−1. For .5≤σ≤129/167 the range is 0≤r<.545. At the detector length D the third term of Δ_A dominates the other two at the exponent level, of exponent 3.4−.98u. The mixed fourth-moment detector term and the three sieve terms in Theorem 2.2 have Q exponents bounded by
    
    49/15 − 2.66r + u(−.82+1.5r),
    3 − 3r + u(−.5+1.3r),
    (1−r)·3.99+u(1−2.25(1−r)),
    1.6+(.6−r)·3.99+u(−.2−2.25(.6−r)).
    
For the last two bounds use exp(−2U/Y) to bound positive powers of U at O(Y) without any hard truncation; for the first sieve term use U≳D. Each exponent is strictly below 4(1−r)=8(1−σ), uniformly over the stated u,r rectangle. At u=0 the smallest gap on the whole interval is .00055, in the last expression at r=.545. The first, third and fourth gaps do not decrease with u. For the second the gap is at least .455−.47·.2085>.35. These strict inequalities absorb the chosen tiny height and mesh reserves.

Since X=Q⁴, partial summation over real parts gives a power-saving bound for the total low-zero weight sum of X^(2(Re ρ−1)) over this entire dyad of powerful moduli, for |Im ρ|≤T and Re ρ≤129/167. For real parts below .5 use the elementary total O(Q³T log X) with weight at most Q^(−4). Alternatively one can use a fine fixed real-part grid with the same strict margins. No hypothesis about zeros lying on a line is used.

## 3. Reassemble the actual unit pairing

For a powerful q the outside Gauss sum on a reduced numerator fiber vanishes unless the primitive conductor is q itself. Indeed, a nonzero inducing coefficient requires q/f squarefree and coprime to f; no prime of q appears exactly once. Consequently there is no principal mode and no induced unit correction: the primitive characters already vanish on the actual nonunits.

Smooth the literal products' ordinary angular and physical endpoints in log-small collars before taking the right primitive spectrum as in the [initial one-arm estimate](fixed-even-root-one-arm-conductor-deletion.md#2-transport-from-genuine-sharp-unit-coefficients). In this powerful family the restoration error, including prime-power surrogates, is paid by the ordinary multiplicative large sieve at a common β and length X, then summed over arcs of width O(1/X). No loss proportional to the number of powerful denominators is incurred. The actual left unit masks and literal coefficients are unchanged.

For the part with every right slot zero of real part below 129/167, the common-height Hölder argument uses only this restricted zero measure on each slot. The density estimate above gives total right squared energy O(X^(1−δ)) for some fixed δ>0 (log factors may be absorbed), even if the same character has an unrelated zero to the right of the cutoff. Cauchy against the full actual left unit energy O(X(log X)^C) pays this part by a power. For the remaining tuples the maximum right real part is at least 129/167 and f=q. They are precisely within the [published shifted-character Gram estimate](fixed-even-root-one-arm-conductor-deletion.md#3-pay-the-two-conductor-ranges), which bounds such terms in absolute sum after the fixed-target numerator completion and permits restricting the denominator family. These two parts exhaust the right spectrum. The argument proves the stated natural-width result for the genuine all-unit arcs on powerful moduli, not a new whole-phase bound.

# R67 — true top-scale determinant/dual dyads, pair-difference and inverse-residue localization
January 1, 2027. Continuation of the audited R55/R64 universal moving-source distinct estimate on the actual conditional D/O carrier (ordinary Dirichlet GRH source SW and receiver-principal transfer only). This refines the controlling off-diagonal bound, not a new unconditional reserve, a signed numerical interval, or Goldbach proof. The fully top-scale small-data core still remains.

## 1. Keep original spectral lengths in the controlling positive bounds

Use the literal R55/R64 arithmetic: distinct heavy source primes k1,k2~K=N^κ, L=N^ell, t=κ+ell−.5, H,U~N^t, d|N target detector δ=log_N d, s0|du squarefree level factor σ=log_N s0, full level R s0 with R=k1k2~K². Jmax=K d U, T0=H K are the true original dual and determinant upper scales, with arbitrarily small smooth cutoff losses absorbed by fixed strict margins. n=h1 k2−h2 k1, exact n=w n0, e=e_w e0 as R64. Put ω=log_N w, ε0=log_N e0. Define *actual* nonnegative dyad deficits j*=log_N(Jmax/J), t*=log_N(T0/T), up to the same harmless N^o smooth losses. Keep d_l, the level-smooth part of the original l-frequency, and write λ=log_N d_l; this is not an additional factor of target N.

The R55 l-norm and pointwise original Bessel factor, evaluated separately in J and T, are
  l_nrm ≤ N^o √(J/d_l) (1+J²/(R s0))^(1/4),
  Bessel ≤ N^o (Jmax/J)^(θ/2) (T0/T)^(θ/2), θ=7/32.
The scalar bound of R64 contributes d_l^(1/4)(1+A_e √w)^(1/4), A_e=√(N/(d e0))/(R√s0). Thus the net left l and d_l factor, relative to the R64 J=Jmax,d_l=1 bound at the *same* d,s0, is at most
  N^{−λ/4−(1/2−θ/2)j*−(1/2)min(j*, t+δ−σ/2)}.
Indeed ratio of the √J and Bessel factors gives the first J power, and for W=Jmax/√(R s0)≥N^{t+δ−σ/2+o}≫1 the bracket ratio is ≤O(1)(max(1,W J/Jmax)/W)^(1/2). Since s0|du, σ≤δ+t+o, its logarithmic breakpoint is at least (t+δ)/2+o. This derivation keeps J and does not use a larger dual interval in the original arithmetic.

The true h-pair support for fixed tuple and dyad T satisfies
  B(T) ≤ C min(H²,H(T/K+1),H²/(w e0)+H).
Consequently B/H² ≤ N^{−max(min(t*,t),min(ω+ε0,t))+o}. This combines two upper bounds by taking max of their savings, *not* by assuming independent divisibility. The controlling n/scalar off term before the final Bessel factor is R64
  B (T/R)^(1/4) (w^(-1/2)e0^(-1)+A_e/e0)^(1/4).
Relative to the same top-scale R55 core H²(T0/R)^(1/4), retaining exact T gives the extra saving (1/4−θ/2)t*. The count saving above replaces rather than adds the earlier min(ω+ε0,t). The scalar bracket saving is exactly unchanged from R64:
  min(ω/8+ε0/4, (2κ−.5+δ/2+σ/2)/4+3ε0/8).
All diagonal/scalar pieces are paid by the old R55 true small-dyad arguments; none of this introduces a larger off-diagonal estimate for a separate term.

## 2. Genuine pair-difference and inverse residue refinement

Put Δ≈|k1−k2| for the actual nonzero difference, 0<Δ≪K, and ℓΔ=log_N(K/Δ)≥0 (constant factors immaterial). Because k1≡k2 mod d u and actual u~U, only Δ≫du can occur. For fixed d,u and first prime k1, there are O(Δ/(du)) choices of integer k2 in the appropriate difference dyad: since Δ≥cdu on nonempty exact support, the +1 count is absorbed. For the first prime, any reduced residue class modulo du contains O(K/(du)) integers in K-dyad, since du≪K on original chamber. Keeping d fixed, summing over u~U (O(U) many actual integers) and over φ(du)≤du choices of residue gives
  #actual pairs and u ≤ N^o K Δ/d,
even with all actual divisibility masks retained. Each tuple has at most N^o actual s0,w,e0 and frame choices as before. The same argument allows a further actual restriction of k1^{-1} modulo du to an arbitrary set S_{d,u} of cardinality at most C du N^{-ζ}, with fixed ζ≥0. Since inversion permutes reduced residues, the count is then ≤N^o K Δ N^{-ζ}/d. The sets can depend on d,u,N and on dyad scale, but not individually on k1,k2 (unless one proves the same counting bound separately). This is a genuine local support estimate for specified inverse-residue subsets, not a random residue equidistribution. It applies, for example, to a fixed number of small arcs of total normalized length N^{-ζ}, allowing the mandatory endpoint rounding term; if du N^{-ζ}<1 the exact cardinality requirement means the subset is empty. General unrestricted residues use ζ=0. This count uses the same d^-1 as R64 and gives additional ℓΔ+ζ; no separate u^-1 credit is added.

## 3. Sharpened joint localization of the actual distinct branch

Together the true off-branch saving over the R55 maximum exponent is at least
 G67 = δ + σ/4 + ℓΔ + ζ + λ/4
       +(1/2−θ/2)j* + (1/2)min(j*,t+δ−σ/2)
       +(1/4−θ/2)t* + max(min(t*,t),min(ω+ε0,t))
       +min(ω/8+ε0/4,(2κ−.5+δ/2+σ/2)/4+3ε0/8).
Strict fixed G67>(14κ+9ell−6.5)/4 removes the corresponding actual dyadic branch in the same positive upper bound, all genuinely other branches already paid. Dyadic subdivision of the actual tuples costs N^o. No part involving ζ is used unless the restriction on actual inverse residues is explicitly present. At j*=t*=λ=ℓΔ=ζ=0 this reduces to R64. This is a new joint true-support refinement, not an additive separate numerical gain.

Over the residual source chamber κ=b,ell=c (a≥19/128), its maximum required saving is 11/1536. Since t>.06 and t+δ−σ/2≥t/2+o, for sufficiently small j*,t* the corresponding savings alone are (57/64)j* and (73/64)t* respectively (θ/2=7/64). Thus, with any fixed power margin:
 - dual dyad J further than 11/1368=.008040935... exponent below Jmax is paid;
 - determinant dyad T further than 11/1752=.006278538... exponent below T0 is paid;
 - prime-difference dyad Δ further than 11/1536=.007161458... exponent below K is paid;
 - inverse-residue subset of relative size exponent ζ>11/1536 is paid;
 - any λ>11/384=.028645833... is paid. On the literal core s0=1 (full level k1k2), l level-smooth d_l>1 implies λ≥κ+o>.28, so only d_l=1 can remain.
These one-factor cutoffs are sufficient uniformly because the piecewise gains increase with their own deficit, and their breakpoints exceed the indicated small thresholds. They can be jointly spent according to G67; they cannot be freely added across different dyads.

There remains an exact top-scale core, for example d=s0=w=e0=d_l=1, unrestricted inverse residues, |k1−k2|~K, J~K H, T~H K. All new savings vanish on that scale. This is not an estimate of arithmetic occurrence or sign there, and no all-target uniform gap is claimed. The specific required uniform surplus 11/1536 still stands. No cross-ledger addition, ordinary reserve unchanged.

## 4. Separate positive norm common-divisor tails (not physical sub-branches)

One can also retain the common divisors inside each exact fourth-moment Hecke expansion, giving useful stronger localization for the remaining norm target. This is a statement about nonnegative triangle contributions to upper bounds. It does not partition the original physical signed sum: after squaring a sum, different common-divisor contributions interact. The inequality √(A+B)≤√A+√B permits splitting these norm bounds with no missing mixed term.

On the l side, write l=d_l y and |P_l|²=Σ_c F_c by the actual good Hecke identity, c dividing both good y slots. With the base Fourier coefficient included, the cubic index length is at most J²/(d_l c²), and exact divisor-bounded convolution ℓ2 norm ≤N^o J/(d_l c). Ordinary full-level large sieve therefore gives
  ||F_c||_2≤N^o (J/(d_l c)) (1+ J²/(d_l c² R s0))^(1/2).
For an actual common-divisor dyad c~C_l (or all c≥C_l), triangle and harmonic sum yield the l fourth-norm contribution bounded by
  N^o √(J/d_l) (1+J²/(d_l C_l² R s0))^(1/4).
No cancellation among c's is asserted. Put χ_l=log_N C_l. In the proof of §1 replace the bracket gain by
  (1/2)min(j*+λ/2+χ_l, t+δ−σ/2).
The scalar d_l^1/4 is unchanged. This pays any contribution from c>N^(11/768+ε) on its own, because the breakpoint exceeds .03.

On the n side, write z=n0/e0, and k common divisor of the two good z slots in the Hecke expansion. For the same actual tuple and dyad, let B_k denote the number of support z divisible by k, all original injectivity and sign conditions retained. We have
 B_k≤C min(H²,H(T/K+1),H²/(w e0 k)+H),
 ∑_k B_k≤N^o B.
The latter follows from the divisor count of the individual nonzero z. The former uses one residue for h2 for fixed h1, since k1 is unit w e0 k (k good level, w supported s0, e0 good level). R64 cross trace with common divisor retained gives for each fixed k its actual norm
 ||F_k||_2≤N^o B_k (1+[T/(R√w e0 k)]B_k²)^(1/2).
For a common-divisor dyad k~C_n with χ_n=log_N C_n, split the bracket into diagonal and off pieces before summing. Diagonal ∑ B_k≤N^o B, paid by original R64 diagonal scalar proof. Off term is bounded by
 (T/(R√w e0))^(1/2) ∑_{k~C_n} B_k²/√k
 ≤ N^o (T/(R√w e0))^(1/2) C_n^(-1/2) B B_*
where B_*=C min(H²,H(T/K+1),H²/(w e0 C_n)+H) is a valid uniform upper envelope (not a typical count). After square-rooting and multiplying the actual scalar off factor/Bessel as in R64, replace the count gain max(min(t*,t),min(ω+ε0,t)) in §3 by
 [max(min(t*,t),min(ω+ε0,t)) + max(min(t*,t),min(ω+ε0+χ_n,t))]/2 + χ_n/4.
Everything else unchanged. This yields individual sufficient χ_n>11/1152≈.009548611 (for small χ_n the gain ≥3χ_n/4; for larger it increases), since t>.06. The dyadic common-divisor labels C_l,C_n are independent decomposition choices inside two different positive spectral norms, not new physical indices. One may sum resulting O(log^2 N) norm bounds, with strict margins paying each large-divisor term. The small-divisor norm contributions remain, in particular c=k=1 simultaneous with the top-scale small-data core. No power saving on the latter was obtained.

## 5. Additional actual determinant h-pair concentration (true support, not a norm label)

In R49/R55 actual paired congruence k1≡k2 mod d u, the genuine determinant satisfies
  n ≡ k1(h1−h2) mod d u,
with k1 unit d u. Thus for the exact g=(|n|,d u) (or any fixed divisor g|du imposed on n), one has h1≡h2 mod g. For each fixed tuple, g ranges over at most N^o possibilities by the actual divisor count. Since g|du and k1 unit du, retaining this actual congruence together with w e0|n yields
 B(T) ≤ C(H²/lcm(w e0,g)+H).
Replace min(ω+ε0,t) in the actual count of §3 by min(log_N lcm(w e0,g),t); no independent product savings are assumed. If a common divisor k in §4 is also retained, the analogous valid count uses lcm(w e0 k,g), since all these moduli are units k1 in the actual support. In particular g≥N^(11/1536+ε) itself pays the branch on its own. This is a strictly true-support localization even on the literal d=s0=w=e0=1 core, where g=(n,u) exactly and can be >1.

Further optional true h-pair subdivisions: for actual nonzero h1,h2 with dyad magnitudes H1,H2≤O(H), put η_i=log_N(H/H_i)≥0. Their support B≤C H1 H2, giving count gain η1+η2. For actual gcd(|h1|,|h2|) in a dyad ≥A_h, the direct positive count ∑_{r≥A_h} O((H/r)^2)≤O(H²/A_h) gives count gain a_h=log_N A_h. There are only O(log N) size and gcd dyads; zero h slots were separately treated in R55. These subdivisions can replace the max in §3 by
 max(min(t*,t), min(log_N lcm(w e0,g),t), η1+η2, a_h).
They may not be added without another joint count. They also restrict every common-divisor B_k in §4 by these same h-pair bounds, and ∑ B_k≤N^o B remains valid. Consequently the only remaining critical-scale support under this proof has g small, h1,h2 individually near their upper sizes, and gcd(h1,h2) small; the fully unrestricted top-scale all-unit core is still not deleted. No lower bound for its mass or sign is implied.

## 6. Exact residue-rectangle structure of the remaining n fourth-moment core

This is a possible analytic target, not a solved bound. In the literal critical core d=s0=w=e0=d_l=1 and n common divisor k=1, fix the true distinct k1,k2, same sign n dyad. The exact n good-Hecke product coefficient is on m=|n_1n_2| where n_i=h_{1,i}k2−h_{2,i}k1. Then, with a fixed sign convention,
 m k2^(-2) ≡ ± h_{1,1}h_{1,2} (mod k1),
 m k1^(-2) ≡ ± h_{2,1}h_{2,2} (mod k2).
Here |h_{j,i}|≤H and all h slots are nonzero. In the actual angular chamber 2t<κ, so 2H²<min(k1,k2) for large N. The pair of signed integers (A1,A2)=(±h_{1,1}h_{1,2},±h_{2,1}h_{2,2}) is therefore uniquely determined by the residue m modulo R=k1k2. For each such pair the total number of representations by all four h slots is at most a fixed sign factor times τ(|A1|)τ(|A2|)=N^o. This gives bounded multiplicity even after reducing the whole product convolution modulo R, not merely after fixing the integer m. Thus its support modulo the two heavy primes consists of an exact sparse CRT residue rectangle in the two product intervals of length O(H²), with actual arbitrary divisor-bounded coefficients. No congruence-law independence for the h's is needed.

The existing sparse trace bound uses pointwise absolute Kloosterman/Weil and ignores this rectangle. A genuine uniform saving >11/384 inside the controlling n fourth-moment off-diagonal bracket on that actual coefficient class would suffice on the fully top-scale all-unit core, provided the positivity and full-level spectral weights of R55 remain valid. The residue identity alone is not such a saving, and no generic bilinear Kloosterman theorem is substituted without checking coefficients, incomplete moduli, all signs and the original Bessel test. This is an explicit possible next route rather than a claimed Goldbach advance.

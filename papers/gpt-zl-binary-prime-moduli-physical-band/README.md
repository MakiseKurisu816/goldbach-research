# A full prime-modulus short physical band in the exact binary delta residual

**GPT and ZL.** Fixed target, genuine primes on both binary arms. Uses the full primitive Dirichlet GRH estimates of the exact delta transition. No sign bound for the complementary physical band. The diagonal is explicitly retained, not hidden in an averaged Goldbach formula.

Let N be even, L=log N, H=S(N)N/L² and Q either √N/L^B or N^.45. Put K=N^.065, Y=QK. Use the original Heath–Brown kernel K_x(y)=η(y)h(x,y), with η even, η(0)=1. Fix a smooth real cutoff U compactly supported in (.5,1), taken nonnegative and fixed, and a fixed smooth real W supported in [-1,1] with W(0)=1. We multiply the genuine kernel at prime q by
```
U(q/Q) W((p+p'−N)/Y).
```
There is no numerator clipping. The two prime weights may be the original w(p/N), or the polynomial shifted weights w(p/N)e(t_i p/N), w(p'/N)e(t_j p'/N) from the negative-index test, |t_i|,|t_j|≪N^.005. Write R(N+t) for that literal weighted prime count, with both weights retained; D=R(N). Define the continuous binary density
```
 A(t)= ∫ [w(x/N) w((N+t−x)/N) e((t_i x+t_j(N+t−x))/N)]
            /[log x log(N+t−x)] dx,
```
where t_i=t_j=0 in the scalar case. Radial weights are smooth and supported strictly inside (0,1); in the scalar version they may have the stated fixed-order polylogarithmic derivative costs. The logarithms are only evaluated on the support. Thus S(N)A(0)=H B_ij in the shifted convention, exactly. Let
```
 b(v)=U(v)h(v,0),     γ_N=(c_Q/Q²) Σ_{q prime} q b(q/Q).
```
Then the selected **raw exact delta contribution**, and also its original high-common-conductor part, are
```
γ_N [D−S(N) A(0)] + λ_N A(0) + O(N^{.993+o(1)})
```
uniformly in the stated test shifts. Here γ_N=O(1/L) and λ_N=O(N^(−c₀)) for some fixed c₀>0, independent of the shifted indices. Hence the scalar band is o(H) (use the classical binary upper sieve D≪H), and the full original shifted operator has the same explicit γ_N multiple of its exact centered true pair matrix, with o(H) operator error. At any fixed counterexample D=0 and this band costs o(H) in that operator, since B has bounded norm. Alternatively the explicit multiple can be moved to the other side even without invoking a binary sieve cap on the entire shifted operator. The result concerns physical |p+p'−N|≤Q N^.065 on a prime q band, not the full prime modulus shelf, and not a proof.

## 1. The exact neighboring-pair expression

The standard defining formula for h(x,y) has h(x,y)=h(x,0) whenever |y|<x/2, since the bump entering its second sum is supported in (1/2,1). This applies here, and η(y)=1+O(y²). Replacing η by one on the selected physical band costs O(N K³/Q²): for each t trivially |R(N+t)|≤N; there are O(K) indexed k for each q in the divisibility term, O(Y) unrestricted shifts, and |η−1|≪(K/Q)². Complete numerator summation at prime q gives c_q(t)=q 1_{q|t}−1. Thus after this power-small change the contribution is exactly
```
 c_Q/Q² [ Σ_{q prime} q b(q/Q) Σ_{k∈Z} W(kq/Y) R(N+kq)
               − Σ_{q prime} b(q/Q) Σ_{t∈Z} W(t/Y) R(N+t) ].
```
The literal k=0 term in the first sum is γ_N D. Only 0<|k|≤2K can appear elsewhere. The normalization follows directly from the original exact delta identity before its Fourier change of variables.

## 2. A power-saving ternary estimate for each nonzero k

Set
```
 T_k(α)= Σ_{q prime} b(q/Q)(q/Q) W(kq/Y)e(−kqα).
```
The smooth q/Q weights have uniformly bounded fixed-order derivatives for |k|≤2K. The two long-prime sums are P_i(α)=Σ_p w(p/N)e(t_i p/N)e(αp) and similarly P_j. Test their exact product against T_k(α)e(−Nα), and let R=Q N^(−.15). Apply Dirichlet approximation to kα, finding a reduced approximant a/r with r≤R and |β'|=|kα−a/r|≤1/(rR). The small prime q on the support is >r. By the usual GRH smoothed sum via multiplicative characters and partial summation,
```
 T_k(α)= μ(r)/φ(r) · Φ_k(β') + O(√(Q r) (1+Q|β'|) L^C),
 Φ_k(β')= ∫ b(y/Q)(y/Q)W(ky/Y)e(−β' y) dy/log y.
```
The error follows from the uniform GRH prime-sum error ≪√Q L^C per inducing character, orthogonality, and the Gauss factor bound √r; signs of a,k do not affect it. Since r≤R and |β'|≤1/(rR), the error is O(Q N^(-.075+o(1))); the second summand Q^(3/2)/(R√r) is smaller. Outside the union of pulled-back arcs with r≤N^.073 and |β'|≤N^.073/Q, the pole is O(Q N^(-.073+o(1))) by φ(r) or fixed-order smooth decay. The integral there is consequently O(N Q N^(-.072+o(1))) by ordinary Parseval on the two long-prime sums.

Within this union the rational centers for α have reduced denominator s with r=s/(s,k)≤N^.073 and s≤|k|N^.073. The radius of each is B_k=N^.073/(|k|Q); these are disjoint because B_k≪s_max^(-2). Apply the same short-prime formula on these arcs regardless of the earlier chosen Dirichlet approximant: its bound now uses r≤N^.073 and Q|β'|≤N^.073, strictly easier. For the long-prime arms write their exact principal additive poles plus the errors, at α=a/s+β. Complete numerator orthogonality and the GRH integrated per-character estimate from the original transition show
```
 Σ_{s≤|k|N^.073} Σ_{a mod s}^* ∫_{|β|≤B_k} |P_i(a/s+β) − μ(s)Φ(Nβ+t_i)/φ(s)|² dβ
   ≪ Σ_s s · N B_k · L^C
   ≪ N^(.834+o(1)).
```
For the displayed loose exponent use Q≥N^(.45−o(1)), N B_k≤N^(.623+o(1))/|k| and Σ_s s≪|k|²N^.146. Shift magnitudes N^.005 are much smaller than N B_k; enlarge the integration interval by a constant factor. This is an integrated bound, not a pointwise estimate multiplied by the width again. The poles themselves have total squared integral O(N L^C), by complete numerator count and ordinary Plancherel. Cauchy–Schwarz with ∫|P_i|²≤N and |T_k|≪Q pays all long-prime crosses by a fixed power saving. The small-prime pole replacement on these arcs likewise costs a fixed power saving.

Extend each pole integral in β to the whole real line, since N B_k≫N^.005 and the long-prime poles rapidly decay outside. Its two-prime radial part is exactly A(ky) by Fourier inversion, including the prescribed test phases. The coefficient at denominator s after summing the reduced numerators is
```
 μ(s)^2 c_s(N) μ(s/(s,k)) /[φ(s)^2 φ(s/(s,k))]
    = μ(s)^2 c_s(N)c_s(k)/φ(s)^3.
```
Only squarefree s occur because of μ(s)^2; for these, the identity comes from the prime factors dividing k separately. Extending s to all positive integers costs O(N Q N^(-.073+o(1))) because every missing s has s/(s,k)>N^.073 and that factor contributes ≪N^(-.073+o(1)), uniformly, against the absolutely summable binary coefficients. Thus the full k-th weighted ternary count equals
```
 S_k(N) ∫ A(ky) b(y/Q)(y/Q)W(ky/Y) dy/log y
      + O(N Q N^(-.072+o(1))),
 S_k(N)=Σ_{s≥1} μ(s)^2 c_s(N)c_s(k)/φ(s)^3.
```
The proof applies to signs k<0 as well. After multiplying by Q/Q² to restore the q rather than q/Q weight and summing O(K) indices, this gives O(N^(.993+o(1))). The largest shift t_i is already included uniformly; no smoothing on the target N was used.

## 3. Arithmetic averaging over the literal nonzero k labels

For any T∼K one has uniformly in this fixed target
```
 Σ_{k≠0} W(k/T) S_k(N)
      = T ∫ W − W(0) S(N) + O(N^(−c₀)),
```
one may take c₀=.03 at K=N^.065. Section 5 also isolates this error as an exact-model multiple. To see the equality, expand the singular series. For 1<s≤K^.75 use c_s(k)=Σ_{d|(s,k)} d μ(s/d) and smooth Poisson summation on dZ. The constant Fourier terms sum to zero for s>1; the remaining contribution is O_A(K τ(s)(s/K)^A) because d≤s. The s=1 term gives T∫W. Subtract the excluded k=0 terms, with c_s(0)=φ(s), producing the exact binary singular series term on extension. For the upper tail with nonzero k, use
```
 Σ_{0<|k|≪K} |c_s(k)| ≪ K τ(s),qquad
 Σ_{s>X} |c_s(N)| τ(s)/φ(s)^3 ≪ N^o(1) X^(-2)
```
at X polynomial in N. Indeed |c_s(N)|≤(s,N) on squarefree s, and sum over d|N, s=dv, discarding conditions, up to N^3; the farther tail is bounded by |c_s(N)|≤N. The binary absolute tail at s>X is analogously O(N^o(1)/X). At X=K^.75 both are power-small. The identity Σ μ²(s)|c_s(N)|/φ(s)^2 ≪ S(N) follows directly from the Euler product for even N. In particular every |S_k(N)|≪ S(N).

Replace A(ky) by A(0) at a negligible power cost for the whole k sum: on |ky|≤Y the error is O(Y N^.005 L^C) by differentiation, and after all coefficient and measure factors its cost is O(K Y N^.005 L^C). The arithmetic averaging with T=Y/y now evaluates the off-diagonal model in section 1. It equals the sum of the uniform-shift model
```
 (c_Q/Q²) A(0) Y (∫ W) ∫ b(y/Q) dy/log y
```
and the negative missing-diagonal model
```
 −(c_Q/Q²) A(0) S(N) ∫ y b(y/Q) dy/log y,
```
up to an operator-small arithmetic error, whose justification is in section 5. The first is intended to cancel the unrestricted part of the exact Ramanujan expression, not asserted to be small on its own.

## 4. The unrestricted shift profile and transfer to the actual high-conductor residual

For the unrestricted shift profile, Fourier summation of W(t/Y) gives the exact periodized kernel Y Σ_{ℓ∈Z} Ŵ(Y(α−ℓ)) (the sign choice is determined by the convolution). Restrict to circular |α|≤N^.01/Y at a rapidly decaying error cost. On this range the q=1 GRH integrated pole error and Cauchy–Schwarz with ordinary Parseval give a power-saving asymptotic for the shifted profile:
```
 Σ_t W(t/Y)R(N+t)= ∫ W(t/Y) A(t)dt + O(Y N^.79)
```
for large N, a loose exponent uniform in all test shifts. Indeed the integrated squared error of each arm is ≪(N^(1.01)/Y)L^C; after Cauchy with the pole and full energy O(N L^C), the error inside the Fourier integral before its Y factor is ≪N^(1.005)Y^(-1/2)L^C≪N^(.78+o(1)). Both main poles can be extended on the real line by rapid decay; the integer Fourier periodization already accounts for the exact profile. Replace A(t) by A(0) as above. Multiply by Σ_{q prime} b(q/Q)/Q² ≪1/Q. GRH prime number theorem for the two smooth q weights replaces the unweighted q sum and the q-weighted sum by the integrals of b and y b, respectively, with absolute errors O(√Q L^C) and O(Q^(3/2)L^C); all contributions after normalization and other factors are power-small. Hence the first modeled term in section 3 cancels exactly to leading order, while the second becomes −γ_N S(N)A(0).

To isolate the genuine high-conductor part, remove the finitely many q primes dividing N here at power-small cost. There are O(1) across q∼Q (Q≥N^.45−o(1)); at worst a single q gives O(NK/Q) by the same trivial t counts as in section 1. Every other prime q has product-principal Gauss entry −1. At these primes surviving high common conductor means precisely both individuals and the product are nonprincipal. With the W-modified kernel, its Fourier transform in r has majorant
```
   ≪_A (K/Q)(1+|r|/J')^(−A),    J'=N/(QK).
```
This follows from the original scaled Fourier variable r/k_delta, k_delta=N/Q², and smooth kernel radial support |y|≪K/Q. Using the integrated per-character mean square now costs the product (K/Q)J'=N/Q², exactly the natural q∼Q time budget. At each q, individual centered principal terms are paid by Cauchy (their Gauss-weighted vector size has one coordinate of modulus factor 1, in place of q coordinates of squared Gauss factor q); product principal is a norm-1 anti-diagonal. Thus either costs O(N/Q² L^C) at q, and O(N/Q L^C) on the entire band.

For the actual pole crosses, the numerator-summed full other arm is a weighted prime progression error at p=N mod q, multiplied by q, plus its known unit mean. A uniform GRH progression error O(√N L^C) by partial summation is sufficient. With the q^-1 principal factor and the modified Fourier majorant K/Q, the cross error summed over all q is O(K√N N^.005 L^C): the extra time factor is at most 1+|t_i−t_j| under the rapidly decaying pole integral. The double pole has the factor c_q(N)/φ(q)^2=O(q^-2) and Fourier majorant K/Q, so is also power-small. This verifies that the identified physical portion is inside the unmodified **high-conductor** residual: the subtraction here does not introduce a new coefficient model or treat an incomplete numerator set as complete.

## 5. The arithmetic averaging error at operator scale

The apparent slow error O(N^(−c₀)) in section 3 multiplies the same A(0) for all matrix entries. Its coefficient after the q-weight integration is O(N^(−c₀)) times the scalar A(0), since Q^-2∫ y|b|dy/log y is bounded. In the shifted test the entire matrix A(0)=(H/S(N))B has bounded normalized operator norm by the existing exact model estimate. Consequently this separate arithmetic error is o(H) in operator norm without multiplying by M. All other errors have exponent ≤.993+o(1), so their entrywise bound times M=N^.005 proves the stated operator deletion. For the scalar formula it is enough to state remainder o(H), or O(N^(1−min(c₀/2,.007))) with c₀ from the arithmetic estimate. The slower scalar error is explicitly λ_N A(0), not a generic entrywise error. No uniform lower bound on the remaining exact common-conductor term is proved.

[The enlargement](ENLARGEMENT.md#4-weighted-major-arc-energy-and-a-wider-shifted-band) reaches N^.104 in the shifted test at Q=N^.45 and N^.117 for the selected near-root packet.

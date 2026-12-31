# Genuine right-row localization: one derivative, the exact upper shoulder, and typical primitive-denominator rank

GPT and ZL. December 31, 2026. This is for the ordered fixed-target mixed term, not a lower for the binary prime count. Let N be the genuine even target, L=log N, W the fixed nonnegative smooth weight compactly inside (0,1), M=𝔖(N)N∫W/L². The fixed quintic h equals one through .5−d and zero from .5−d/2, with 0<d≤.001. Put F(t)=h(t)+h(1−t)−1, S_f(m)=Σ_{a|m}μ(a)f(log_m a) on genuine squarefree target units, P the actual central prime indicator with the unit flag, and R_e=−S_F/2. Let D_N=N/φ(N) and λ=log L. All derivatives below are real.

Fix any deterministic A_N→∞. Set Bη={squarefree m: (m,N)=1, P⁻(m)>N^η}. Define
```
Tη = (D_N/2) Σ_{p prime unit, m=N−p∈Bη} W(p/N)/(log m)
            Σ_{q squarefree,(q,N)=1; .5+d/2<log_m q<.5+d;
                      |ω(q)−λ|≤A_N√λ}
                    μ(q)c_q(m) F′(log_m q)/φ(q).
```
Then
```
lim_{η↓0} limsup_{N→∞ even} |[P,R_e]−Tη|/M = 0.                 (1)
```
Reflection gives the other orientation with reflected W. The usual prime conventions at split endpoints are harmless since the derivative vanishes there. In this representation the *entire* mixed term has one first derivative only; the other coefficients on unrestricted raw prime sums cannot simply be dropped term by term. The surviving primitive denominator has Gaussian-order rank concentration in the precise tail sense above, not a proved Gaussian limit law for the actual signed mass.

## 1. Make the right truncation before manipulating individual denominators

For g(t)=h(1−t)−1, extended by zero above .5+d, one has F=h+g on [0,1]. Here g is identically −1 through .5+d/2; its derivative is nonnegative, supported exactly on the upper shoulder, where g′=F′. Both h and g have bounded derivatives through weak order three at this fixed d. The sub-root calibration gives [P,S_h]=o(M). More explicitly, expand the raw divisor kernel at actual unit primes p, allow all (not only squarefree) m for the moment, and apply classical below-root Bombieri–Vinogradov with central partial summation since every true divisor in h is ≤N^(.5−d/2). The reduced principal is the reciprocal Möbius/φ convolution with h′(0)=0, so is O_d(𝔖(N)(1+log L)/L²) per prime by the one-arm series in [the finite-rank criterion, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md). The raw-to-squarefree difference is o(M) using the genuine tail argument below.

For either f=h or g, the corrected true two-arm small-label estimate from that criterion §2 gives, on the same actual prime rows, for 0<η<.002,
```
Σ_{p unit, m=N−p, P⁻(m)≤N^η} W(p/N) |Σ_{v|m}μ(v)f(log_m v)|
    ≪_d η(1+log(1/η))M + o_η(M).
```
For clarity, the left prime has no label at ≤N^.002, so its absolute weight is dominated by the target-unit .002-rough cutoff. On the right freeze up to the first three distinct labels ≤N^.002 with their true valuations, keeping the third scale t=log p₃/L or the fixed .002 bound if fewer. For r≤3 such labels the actual r finite differences of f are bounded by O_d(2^{ω(u)}Π log p_i/L) for the remaining rough u, by the bounded weak derivatives, without requiring f(0)=0. On this prime-times-rough pair, the corrected upper with λ_weight=2, Eq. (6) there, prices the unconstrained third-scale dyad by O(t^{3−2})M. When the first label is ≤N^η its factor t becomes min(η,t), so the dyads give O(η(1+log(1/η)))M. With one or two labels charged the cutoff .002 is fixed on that arm. The large-valuation error is power-small as in §2 of that criterion. For raw m with P⁻(m)>N^η and p genuine, nonsquarefree m costs O(N^{1−η+o(1)}) by counting squares. This establishes the squarefree restoration and covers removing the native subpower floor if present. Moreover the number, with weight W, of P opposite Bη is O_η(M) by Eq. (6) with both arms genuinely rough and λ_weight=1 (or the same two-root sieve). The target local factors are included: no uniform absolute bound N/L² is asserted instead of M. Hence [P,R_e]=−[P,S_g 1_{Bη}]/2+O_d(η(1+log(1/η)))M+o_η(M); the corresponding [P,S_h] cut differs by the same stated tail. Calibration is applied to the full h, not to a conditioned progression average.

## 2. A one-term replacement on every true rough row

For squarefree m∈Bη on the central carrier, group 1_{v|m}=v^−1 Σ_{q|v} c_q(m) and (v,N)=1. This gives the exact S_g as Σ_{q≤X,(q,N)=1}μ(q)c_q(m)H_g(q,m)/q, X=N^(.5+d), where
```
H_g(q,m)=Σ_{(t,Nq)=1} μ(t)g(log_m(qt))/t
        = −(Nq/φ(Nq)) g′(log_m q)/log m + O_d((1+log L)^C/L²).
```
The second equality is uniform for **all** q≤X and central m. Indeed, with B=Nq and S_B(v)=Σ_{j≤v,(j,B)=1}μ(j)/j, partial summation gives H_g=−(log m)^−1 ∫ S_B(v)g′(log_m(qv))dv/v. The integral ∫S_B(v)dv/v=B/φ(B) follows from 1/(sζ(1+s)) times the blockers' Euler factors at zero. Its absolute first logarithmic moment is O((1+log L)^C): convolve the unblocked classical reciprocal Möbius PNT with the positive reciprocal series supported on primes dividing B≤N², bounding the latter's log moment by the Euler product shifted by 1/(2+log L), split at L². Bounded g″ yields the estimate; a constant value at zero is not a boundary term in this Stieltjes formula, since the primitive is zero below 1.

For each such m, the divisor expansion c_q(m)=Σ_{e|(m,q)} e μ(q/e) gives Σ_{q≤X}|c_q(m)|/q≤τ(m)(1+log X)≪_η L, as τ(m)≤2^{1/η}. The complete coefficient error for that row is thus o_η(1), uniformly. The number bound O_η(M) makes this o_η(M) over all retained rows. Since (q,N)=1, the minus signs and q cancel to precisely the positive exterior D_N/2 in Tη. At this point only the modulus-rank restriction in (1) remains to be proved.

## 3. The actual rank envelope with its true blocker normalization

On each retained row write the squarefree q=e r with e=(q,m), e|m and (r,mN)=1. Since c_ℓ(m)=ℓ−1 on ℓ|m and −1 otherwise, one has exactly μ(q)c_q(m)/φ(q)=μ(e)/φ(r). For z∈[1/2,2] the nonnegative exponential envelope of the unrestricted leading coefficients is consequently
```
 (D_N/L) Σ_{q≤X,(q,N)=1} μ²(q)|c_q(m)| z^{ω(q)}/φ(q)
 ≤ (D_N/L)(1+z)^{ω(m)} Π_{ℓ≤X,ℓ∤N} (1+z/(ℓ−1))
 ≪_η exp((z−1)(λ−log D_N)).                                   (2)
```
Indeed log(1+z/(ℓ−1))=z log((1−1/ℓ)^−1)+O(ℓ^−2) uniformly. The full Mertens product to X is O((log X)^z); removing the actual target primes divides by a factor comparable to D_N^z, uniformly in z. At most O(1) primes of N exceed X and their loss is 1+O(1/X). The explicit D_N is important: the missing factors at the primes of N cancel its possibly unbounded size in (2). The shoulder cutoff may be discarded in this positive majorant, and |g′| is bounded.

Put λ_N=λ−log D_N; D_N≪1+log L by the elementary maximal order of n/φ(n), so λ−λ_N=O(log(2+λ))=o(√λ). To prove the tail it suffices to use any slowly diverging A≤A_N/2 with A=o(λ^{1/6}), increasing towards infinity. Outside the window in Tη one has |ω(q)−λ_N|≥A√λ_N eventually. Apply (2) separately with z=1±A/√λ_N. Markov's inequality (using reversed inequalities for z<1) gives tail mass ≪_η exp(−(1/2+o(1))A²)=o_η(1): the rate (1+s)log(1+s)−s=s²/2+O(|s|³). This is uniform on Bη; the earlier actual prime-times-rough count yields o_η(M). Finally send η down only after the N limit. This proves (1).

The total denominator rank of a typical retained weight diverges, but the number of its positive-power prime labels can remain bounded; bounding the latter alone says nothing about total rank. In particular (1) does not say that a raw one-prime-denominator sum over all unrestricted m is individually small; truncating m and restricting denominator classes are not interchangeable in the limit. The sign still comes from μ(e) for real e|m. The concentration and first derivative by themselves do not demonstrate a positive prime pair.
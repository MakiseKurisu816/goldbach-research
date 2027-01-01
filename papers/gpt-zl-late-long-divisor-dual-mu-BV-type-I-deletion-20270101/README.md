# Dual Möbius-BV deletion of every genuine Vaughan Type-I term in the late signed triple-minus-prime progression statistic

GPT and ZL, 1 January 2027. This unconditional result opens the **entire** late numerical divisor sector of the actual prime-facing signed AP difference, not merely the convenient-factor subsets. The deletion is in the prime-source Vaughan decomposition; it is not a claim of Elliott–Halberstam for the prime source. Two genuinely Möbius-signed variables remain in a Type-II determinant equation. No sign bound for that residual is asserted.

Use the exact fixed-even setup of [the localized triple-minus-Goldbach discrepancy](https://github.com/MakiseKurisu816/goldbach-research/blob/5f7dd36cd4403af59133f1e93b525f2c7abbcca1/papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md). Thus L=log N, W is a fixed smooth central weight, M=𝔖(N)N∫W/L², f(x)=2(1−x)^3−3(1−x)^2, and gη(x)=f(x)τ((1−x)/η) for fixed η>0. The same argument covers the all-odd source's fixed smooth h_a(x)τ((1−x)/η). We use the AP statistic after the fixed-profile squarefree/native removal already proved there. All actual divisor coefficients remain squarefree μ(d), d unit modulo N. For any fixed σ≥1/2 and κ>0 sufficiently small compared with σ, consider all dyads D≥N^σ/L^C through N^(1−η), and T=N/D. A clipped contiguous interval in each dyad is permitted, in particular the exact late sector N^.62<d≤N^(1−η). Let

 A_D = Σ_{d in dyad,(d,N)=1} μ(d) ∫ W(v/N) gη(log d/log(N−v)) dR_{d,N}(v),

with the actual prime-discrepancy measure dR=Σ_{p≡N(d)}δ_p−dv/(φ(d)log v) on the central interval.

**Claim.** Set U=V=D^(1/4) N^(−κ) (integer floors, harmless), with UV≤D^(1/2)N^(−2κ). Define B_V(c)=Σ_{ℓ|c,ℓ>V}Λ(ℓ), so 0≤B_V(c)≤log c. Then for every fixed A>0, uniformly over the indicated D and clips,

 A_D = Σ_{dt+bc=N, d in dyad, (dt,N)=1, b>U, c>V}
      μ(d) μ(b) B_V(c) · W(1−dt/N) gη(log d/log(dt))/log(bc)
         + O_{A,η,κ,W}(N L^−A).                              (1)

In particular all vanished Type-I errors over O(L) dyads are o(M). This reduction works without factorability of d (including d prime, d with a true giant factor, and every d>.62). It does not imply the residual in (1) is o(M). The true relation is b c+d t=N, not an averaged independent-modulus assertion.

## 1. The late principal and replacing P by Λ/log

We first remove the reference in A_D, which is negligible already on each late dyad. Uniformly on the central v/N support, the weight gη(log d/log(N−v)) has bounded variation in d on the dyad and f,gη are fixed smooth profiles. The signed reciprocal divisor coefficients obey for any fixed A>0

  Σ_{D<d≤y,(d,N)=1} μ(d)/φ(d) ≪_A L^−A   (D≤y≤2D).         (2)

For an elementary proof use convolution μ(d)1_(d,N)=1 /φ(d) = (μ(n)/n)*k_N(d), where k_N(p^j)=−1/((p−1)p^j) if p∤N, and k_N(p^j)=1/p^j if p|N, j≥1. This is the exact local series identity. The total absolute k_N mass is ≪∏_{p|N}(1−1/p)^−1≪log L. For any fixed a∈(0,1/2), its a-Rankin moment is exp(O_a(L^a))=N^o(1): off-target factors converge absolutely, and Σ_{p|N} p^(−1+a) ≪_a L^a by splitting at p=L, using Chebyshev / Mertens below and ω(N)≤L/log 2 above. Thus a tail e>N^δ in the convolution has power small absolute mass. For e≤N^δ with fixed δ<σ/2 the ordinary zero-free PNT for μ harmonic sums on [D/e,2D/e] gives exp(−c√L) times the absolute k_N mass. The large-e inner μ harmonic sum is bounded by O(1) on a dyad including short ends. This proves (2), hence the ordinary reference sum is O_A(N L^−A) after partial summation and integration. It uses no prime distribution at d.

Replace the prime measure at v by Λ(v)/log v. The terms v=p^j with j≥2 are O(N^(1/2+o(1))) even after summing their actual divisor coefficients (at most τ(N−v)=N^o(1)). For prime v dividing N, the central range has at most O(L) such primes, and their contribution is likewise subpower. For the other v=N−dt, the actual prime source and (d,N)=1 imply (t,N)=1; we may impose (t,N)=1 first and retain it when extending Λ to prime powers and decomposing. On all ensuing rows this makes (v,N)=1 equivalent to (d,N)=1. The exact weight is w(d,t)=W(1−dt/N) gη(log d/log(dt))/log(N−dt) and t is in a fixed central-ratio multiple of T. At fixed t the d weight has supremum and total variation ≪_{W,η}1/L. The derivative in d of the logarithmic argument is log t/(d log²(dt))=O(1/(dL)), and the radial derivative is O(1/d); all endpoints were clipped and dt,N−dt≍_W N. Multiplying by log((N−dt)/m), for any m≤N, keeps supremum and variation O_{W,η}(1) on physical positive quotient rows.

## 2. Uniform restricted Möbius BV for the actual complementary modulus

Use the classical Möbius Bombieri–Vinogradov theorem with prefix maxima and fixed divisor moments (or deduce the divisor-moment version by weighted Cauchy and the trivial progression bound), in the strict sub-root range. In this setting it yields

 Σ_{m≤Q,(m,N)=1} τ(m)^H max_{(a,m)=1} max_{y≤2D}
 |Σ_{d≤y,(d,N)=1,d≡a(m)} μ(d)| ≪_{A,H,κ} D L^−A,             (3)

if Q≤D^(1/2)N^(−κ). Here D≥N^(1/2)/L^C. We spell out the target-unit uniformity, since deleting that mask when expanding Λ into composite terms would be invalid. On all integers

 μ(d)1_(d,N)=1 = μ*h_N(d),  h_N(e)=1 if every prime of e divides N, else 0.

This is the exact Euler convolution. For e≤N^κ, e,N-supported and m,N-coprime, the congruence d≡a(m) becomes the reduced u≡a bar e(m), and Q≤(D/e)^(1/2) N^(−κ/2). Ordinary μ BV applies uniformly at D/e≥N^(1/2−κ+o(1)) with log saving as large as desired. Summing its D/e bounds costs ∑h_N(e)/e≪log L.

For e>N^κ retain the same congruence and bound the count by 2D/(em)+1. For any fixed r∈(0,1/2), ∑_{e>N^κ} h_N(e)/e≤N^(−κr)∏_{p|N}(1−p^(−1+r))^−1=N^(−κr+o(1)). The Euler product log is O_r(L^r). The count of e≤2D supported on primes dividing N is ≤(2D)^r∏_{p|N}(1−p^(−r))^−1 =D^(r+o(1)), since the product log is O_r(L^(1−r)). Thus summing the +1 terms over m≤Q with τ(m)^H costs at most D^(1/2+r+o(1)), a genuine power saving when r<1/2. Together with the ordinary BV contribution this proves (3). It holds for a depending arbitrarily on t,m,N and for every prefix; no fixed-shift limitation is imported.

## 3. Exact Vaughan identity on the swapped actual equation

For every positive v the exact identity is

 Λ(v)=(μ_{≤U}*log)(v)−(μ_{≤U}*Λ_{≤V}*1)(v)
       +(μ_{>U}*Λ_{>V}*1)(v)+Λ_{≤V}(v).

It follows directly from log=Λ*1 and μ*1=δ_1. The last term vanishes on the central v-range for large N. In the first term write v=m k, m≤U, with coefficient μ(m)log k. In the second put m=b s, b≤U,s≤V, with total coefficient C(m)=Σ_{bs=m} μ(b)Λ(s) under these actual cuts. Then m≤UV and |C(m)|≤τ(m)L. Original (dt,N)=1 forces (m,N)=1. Also (m,t)=1 because m k+d t=N and (t,N)=1. The exact divisibility condition on d is the single reduced residue

             d≡N bar t (mod m).

For each fixed physical t, radial partial summation of w(d,t), or w(d,t)log k for the first term, uses (3), with Q=UV and divisor-bounded coefficients. All Type-I terms are O_A(D L^−A) per t, including dyad clips. There are O(T) actual t, so the total is O_A(N L^−A). This is legitimate even for D>.62 because the analytic moduli in (3) are the complementary m from the **prime-source identity**, not the original long divisor d. No property of the sign or factor shape of the original d was assumed.

The third Vaughan term is exactly v=b c with b>U, c>V, coefficient μ(b)B_V(c). Combining it with the existing μ(d), w(d,t) and the negligible principal and prime-power replacements gives (1). For fixed t,c in the remaining equation, (c,t)=1 under the target-unit masks. Its two signed actual variables lie on d=d₀+c j and b=b₀−t j with c b₀+t d₀=N and effective length ≍D/c≈b/T (when nonempty). The determinant is the original moving N, often the length is short, and the coefficients μ(d)μ(b) cannot be replaced by an ordinary fixed-shift Chowla estimate. The residual is a weighted sum of these varying true affine correlations, with positive β(c) but unspecified net sign. This pinpoints the missing dual-Type-II estimate for the late sector; it does not establish it or a strict lower for G.
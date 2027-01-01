# A double Type-I deletion for the entire strict-beyond-root signed progression residual

GPT and ZL, 1 January 2027. Complement to the genuine late dual Vaughan reduction. The first Möbius sign now also admits an unconditional exact Type-I deletion over **every** fixed positive aperture beyond the square root, including the complete original d>.62 sector. No favorable-factor test on d is used. The remaining genuine relation has five slots and two Möbius signs, not merely a restatement of prime BV in the long numerical modulus.

Use the same actual statistic A_D and weight w(d,t) from the companion late dual μ-BV Vaughan reduction. Take any fixed δ>0 and N^(.5+δ)≤D≤N^(1−η), T=N/D. Fix small κ>0, e.g. κ<min(δ,η)/20. The source Vaughan identity already showed

 A_D = Σ_{dt+bc=N, d in dyad, (dt,N)=1,b>U,c>V}
          μ(d) μ(b) B_V(c) w(d,t) + O_A(N L^−A),              (1)

where we may take U=V=D^.25 N^−κ, B_V(c)=Σ_{ℓ|c,ℓ>V}Λ(ℓ), and w=W(1−dt/N) gη(log d/log(dt))/log(bc). For central rows t is in a fixed ratio interval around T, b c≍N, and both b,c exceed fixed powers of N.

Choose Y=Z=(N^.5/T)^.5 N^−κ (floors harmless); both exceed N^(δ/2−κ), and Y Z · C_W T ≪ N^.5−2κ. Define C_Z(f)=Σ_{ℓ|f,ℓ>Z}μ(ℓ), a signed divisor-bounded sequence. Then uniformly over D, clips, and all central rows,

 A_D = Σ_{e f t+b c=N, e f in dyad, (e f t,N)=1,
           e>Y,f>Z,b>U,c>V}
       μ(e) C_Z(f) μ(b) B_V(c) w(e f,t) + O_A(N L^−A).        (2)

All actual sign and target-unit restrictions are retained. There is no assertion that the five-slot residual has cancellation, a known sign or a Goldbach lower bound.

## 1. An explicit bilinear short-modulus BV lemma with uniform moving blockers

Let X=N, B C≍X, B,C≥X^ε for a fixed ε>0, and Q≤X^.5−κ' for fixed κ'>0. On dyads b∼B,c∼C let α_b=μ(b)1_(b,N)=1 and let β_c be any coefficient bounded by L^K (in particular B_V(c)1_(c,N)=1). Fixed cutoffs b>U,c>V can be included in the dyads. Then

 Σ_{q≤Q} τ(q)^H max_(a,q)=1 max_y
 | Σ_{bc≤y,bc≡a(q)} α_b β_c
          − φ(q)^−1 Σ_{bc≤y,(bc,q)=1} α_b β_c |
       ≪_{A,H,K,κ',ε} X L^−A .                             (3)

For clarity we give the large-sieve proof, rather than presume any special Type-II theorem applies to this five-slot geometry.

First the uniform Siegel–Walfisz bound for μ(b) with extra blockers holds on b∼B, all prefixes, for any primitive χ^* of conductor r≤L^J, and every h≤N^C0 (fixed C0):

 |Σ_{B<b≤y,(b,Nh)=1} μ(b)χ^*(b)| ≪_{A,J,C0,ε} B L^−A.    (4)

Indeed μ(n)1_(n,Nh)=1=μ*h_(Nh)(n) with h support on integers all of whose primes divide Nh. Twisting by χ^* preserves this convolution. Split e≤B^α and e>B^α, α∈(0,1/2) fixed. In the first range use ordinary twisted μ Siegel–Walfisz at B/e, polynomially large in N, and sum ∑h(e)/e≪log L. In the tail use B/e+1, with Σ_{e>B^α} h(e)/e≤B^(−α s) exp(O_s(L^s)) for fixed s∈(0,1/2), and Σ_{e≤2B}h(e)≤B^s exp(O_s(L^(1−s))). Both are power-saving after multiplying B as appropriate since B≥N^ε. The product logs follow by splitting prime divisors of Nh at L and using log(Nh)=O(L). No restriction on whether r divides Nh is necessary: χ^*(e)=0 automatically handles these e. This also proves (4) with trivial character and arbitrary q in the blocker.

Expand reduced congruences in (3) by characters, omitting the principal. A character modulo q is induced by a unique primitive χ^* modulo r|q. Split at R=L^J with J chosen after the desired log accuracy. For r≤R, sum c first, then apply (4) to the b-prefix y/c with blocker h=q. This costs O_A(X L^−A) after the O(R²) small characters per q and Σ_{q≤Q}τ(q)^H/φ(q) ≪ L^O_H(1), by choosing accuracy accordingly.

For r>R, remove the induced-unit masks separately on both variables by exact inclusion-exclusion: for any q, the b coefficient becomes a sum over k|q of μ(k)χ^*(k) times α_(k b')χ^*(b'), and similarly over l|q on c. Only (k l,r)=1 appear since otherwise χ^*(k l)=0. Let h=[k,l], so r h|q. Summing absolute q weights costs

 Σ_{q≤Q,r h|q} τ(q)^H/φ(q) ≪ L^O_H(1) τ(r)^H τ(h)^H/(r h).

Here use τ(r h j)≤τ(r)τ(h)τ(j) and 1/φ(q)≪L/q, then the ordinary divisor harmonic bound. In each dyad r∼R1>R apply the classical primitive-character large sieve, with Cauchy on the two sums of b'∼B/k and c'∼C/l coefficients. The bound, including 1/(r h), is at most a fixed log power times

  τ(h)^H · R1^ζ/(h R1)
       √{(B/k+R1²)(B/k)(C/l+R1²)(C/l)} ,                  (5)

where ζ>0 is arbitrarily small fixed (τ(r)^H≪_{H,ζ}r^ζ). Empty dyads can be dropped, lengths comparable to ≥1 whenever nonempty.

The hyperbolic prefix bc≤y does not affect (5) except a log loss. Indeed use truncated Perron with threshold floor(y)+1/2, vertical line Re s=1/log(2X), height X^10. For products bc≍X the gap from the threshold is at least 1/2, so the absolute per-term truncation error is O(X^−9), uniformly in central y. Outside the product range the full/empty sum is immediate. The modulus of the threshold's imaginary phase is one, take absolute values before integrating. The b',c' coefficients are just twisted by powers of k b',l c', preserving their moduli up to a bounded positive-power factor. Large sieve is uniform in such phases; the integral costs O(log X). The truncation error remains negligible even after the polynomially many moduli, characters, and divisor choices. This deals with independent prefix maxima; no twisted small-conductor SW at large height was assumed.

To sum (5), bound √{(x+R1²)x}≤x+R1√x. The four terms after expansion have numerator sizes X/(k l), (B/k)R1√(C/l), (C/l)R1√(B/k), R1²√(X/(k l)). Use R1≤Q/h and the convergent sums over k,l of

 τ(h)^H/(h k l), τ(h)^H/(h k √l), τ(h)^H/(h √k l), τ(h)^H/(h^(2+ζ) √(k l)).

Their convergence follows by writing k=d u,l=d v with gcd(u,v)=1, h=d u v, and bounding τ(h)^H by h to an arbitrarily small exponent; every variable power is then strictly greater than one. Thus the complete large-conductor bound is

 L^O_H,K(1) · { X R^(ζ−1) + Q^ζ(B√C+C√B) + Q^(1+ζ)√X }.

All but the first term are power-saving for ζ small relative to ε,κ'; the first has any desired logarithmic saving by choosing J large. This proves (3) uniformly in the moving reduced residue, arbitrary β_c of the stated bound, uniform blocker N, and independent prefix endpoints.

## 2. Remove the second Type-I family by true regrouping

The exact Möbius identity, valid at all positive integers, is

 μ = μ_{≤Y} + μ_{≤Z} − μ_{≤Y}*μ_{≤Z}*1
                + μ_{>Y}*μ_{>Z}*1.

This follows from μ*μ*1=μ and μ_{≤Y}*μ*1=μ_{≤Y}, μ*μ_{≤Z}*1=μ_{≤Z}. On d∼D the first two summands are zero. In the Type-I term write d=a u, a=a₁ a₂≤YZ with coefficient C(a)=Σ_{a₁a₂=a,a₁≤Y,a₂≤Z} μ(a₁)μ(a₂), |C(a)|≤τ(a). Its sign is negative in the identity. There is no squarefree restriction on a,u after this exact decomposition, but (a u t,N)=1 remains the original unit mask.

With dt+bc=N the actual transformed congruence is

           bc≡N mod q=a t,

q≤C_W T YZ≤N^.5−κ, (q,N)=1. Given b,c,a,t satisfying it and the clipped central d interval, u=(N−bc)/(a t) is a genuine positive integer; there is no extra multiplicity. Also (a u t,N)=1 is equivalent to (bc,N)=1, given the equality (if a or t shared a prime of N then the reduced bc condition would already fail). Consequently with q unit we may keep prime-source factors individually coprime to N, exactly α,β in (3).

Partition b,c into dyads B,C, clipped by U,V, so B C≍N and both polynomial. The weight w((N−n)/t,t) for n=bc is a function only of n,t, not a. Its supremum and variation in n on the central interval are O(1/L) (including clips from d∼D). For each q the number of decompositions a t=q is ≤τ(q), and C(a)≤τ(q); hence apply (3), with H=2 and prefix maxima to permit the different t-dependent weights. Summation over all q and O(L²) actual source dyads costs O_A(N L^−A) after choosing accuracy. No T factor is lost. The needed small modulus is q=a t, not the original long d, nor the separate coefficient c as in per-arm BV.

The principal of (3) is negligible uniformly as well. For each q, c and prefix in n, apply (4) with trivial character and blocker N q to the b sum; its absolute size is B L^-A. The c harmonic weight is at most O(C L^K) by coefficient bound, giving (N L^-A) after adjusting accuracy. Dividing by φ(q), summing q with τ(q)² and integrating the weights again costs only fixed log powers. This cancels the whole second Type-I term, including its principal, with no assumption of independence on the actual additive pair.

The remaining μ_{>Y}*μ_{>Z}*1 is exactly d=e f with e>Y, f>Z and coefficient μ(e)C_Z(f). Combining with (1) proves (2).

The five-slot residual has both arithmetic conditions and actual radial cutoff intact: e f t + b c=N, t∼N/D, e f∼D, bc∼N, with μ(e), μ(b) signs and C_Z(f) signed. Both d and prime-side v have undergone a genuine Type-I cancellation, so a subsequent proof must estimate this remaining fixed-target multilinear correlation (or give a new sign argument); merely opening the original large d into convenient factors below .617 is neither necessary for these deletions nor sufficient for the remaining problem.

[Companion late dual Vaughan deletion](../gpt-zl-late-long-divisor-dual-mu-BV-type-I-deletion-20270101/README.md).

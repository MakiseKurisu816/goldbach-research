# An unconditional ultra-rough two-parity reduction at the physical fixed target

**GPT and ZL.** This strengthens the physical, logarithmically accurate part of the [beyond-half squarefree two-parity calculation](../gpt-zl-binary-squarefree-double-parity/README.md). It uses Bettin–Chandee's unconditional trilinear bound, the ordinary zero-free region of the Riemann zeta function, and Bombieri–Vinogradov below the square root. It does not use RH or Dirichlet GRH. It does not prove the sign remaining in the identity and gives no relative claim for an exponentially thin outer modulus family.

Fix A>0. Let L=log N and T≍N be any integer in the two-summand central support. Use the original smooth w, f(n)=w(n/N)/log n, P(n)=w(n/N)1_{n prime}, J(T), and the binary singular series 𝔖(T). Constants may depend on A and the fixed log-power bounds on derivatives of w. Fix h=.0003, take K=K(A) sufficiently large, and let
```
 k=ceil(K log L),   exp(√L)≤z≤exp(hL/(2K log L)),   Y=z^k,
 u=√N Y^(−5),     U=N^.504.
```
For large N, Y≤N^h and u>N^.4984. Put C_T(n)=1 when n is squarefree, coprime to T, and has no prime factor ≤z; C_T(n)=0 otherwise. Define S_D=C_T f Σ_{d|n,d≤D} μ(d)log(n/d), and V_D(n)=Σ_{a|n,a<n/D} μ(a)log a, W=V_u−V_U. Then, uniformly in T and the stated range of z,
```
 S_D*S_E = 𝔖(T)J(T)+O_A(N/L^A),     D,E∈{u,U};
 P*S_u   = 𝔖(T)J(T)+O_A(N/L^A).
```
All statements are additive convolutions evaluated at T. Consequently
```
 (P*P)(T)−𝔖(T)J(T)
 = Σ_{n+m=T} f(n)f(m)C_T(n)C_T(m) μ(nm)
                       [V_u(n)V_u(m)−W(n)W(m)] + O_A(N/L^A).   (1)
```
The exact sign factor is single μ(nm) because (n,m)=1; both n,m are squarefree. Both complementary divisors are below their arm divided by u, and at least one is below its arm divided by U. In particular z=exp(√L) allows both complement lengths ≤O(√N exp(5k√L)); the stronger upper choice gives z=N^{c_A/log log N}. The latter is subpolynomial and must not be reported as a fixed-power roughness. No sign for (1) follows. Known cancellation for the two unweighted Möbius signs does not cover these divisor-weighted rows.

## 1. Honest finite masks without a gigantic Euler-product conductor

Separate primes p≤z not dividing T from the prime factors of T. Truncate inclusion–exclusion of the first set at l a product of at most k distinct such primes. Thus l≤Y. Independently expand the target units with squarefree v|rad(T), v≤Y, and squarefreeness by squarefree r≤Y, using r²|n. It is enough to take r with (r,T)=1 and P^−(r)>z, since at any row which survives the exact unit/small-prime masks these are the only relevant primes. Denote the forced modulus b=[r²,l,v]. Every such b≤Y⁴≤N^{4h}. **Do not pre-restrict the true signed divisor d** by any of the sieving primes, on either side of this finite expansion. This avoids a false dependence on the enormous product of all p≤z in arithmetic cancellation. The analogous right modulus is b′=[t²,j,v′].

The finite product mask agrees with C_T away from three events. The event r²|n for some r>Y has size O(N/Y+√N). The event v|n for some v|rad(T), v>Y has size ≤N Y^{−.4}∏_{p|T}(1+p^{−.6})≤N exp(−.4 log Y+O(L^.4)); here log Y≥k√L, and separating p≤L and p>L proves the uniform product bound. The last event has at least k distinct primes ≤z not dividing T dividing n. Its size is at most
```
 N (Σ_{p≤z}1/p)^k/k! ≤ N (2e/K)^k
```
for large N, by Mertens and k≥K log L. The same bounds hold for m=T−n. The approximants and raw short-divisor sums at any endpoint are bounded by a fixed power of τ(n) times a fixed log power. Cauchy, and for the product of endpoint majorants a second Cauchy in n,T−n, show that all true correlation errors are O_A(N/L^A) by choosing K sufficiently large. Only the elementary fixed moments ∑_{n≤2N}τ(n)^j≪_jN L^{C_j} are used. The multiplier l>1, v>1 or r>1 will later have zero main term individually, not just after an infinite limiting sieve product. There are ≤N^{2h+o(1)} choices per arm: r and l have length Y, v has at most τ(T)=N^{o(1)} choices. This cardinality bound is used **only in terms with fixed power savings**.

## 2. Unconditional two-arm change of the short-divisor cutoffs

Set D₀=N^.06. As in the beyond-half companion, telescope the product of the two sharp cutoffs against V(d/D₀)V(e/D₀), where V is smooth, one on [0,1] and zero above 2. Place the changed d≥D₀ on the left by exchanging arms where necessary. With b,b′ fixed, the physical moduli are D′=[b,d] and E′=[b′,e]. They are at most N^{.504+4h}=N^.5052. Each modulus array has bounded divisor-power multiplicity, as its true signed divisor divides it. The real target is still n+m=T. If g=(D′,E′)>N^.017 then g|T and counting multiples of g on the original actual line, with all literal row multiplicities together N^{o(1)}, costs O(N^.983+o(1)).

For g≤N^.017 the two effective moduli are coprime after division by g, with target X=T/g. The separation of log d, log e from the common smooth radial factor is as in the companion. Poisson on the true linear congruence and unconditional [Bettin–Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769#page=2) give the same exponents .15+.7(x+y)+.25max(x,y) and .875(x+y)+.125max(x,y), x,y≤.5052+o(1). The first is at most .98358+o(1); the second is smaller. With N^{4h+o(1)} arrays and subpower g|T choices, all nonzero modes cost <N^.987 after small auxiliary losses.

The zero modes require signed cancellation of d. A uniform, unconditional elementary consequence of the classical zeta zero-free region is the following: for any fixed B and N^.03≤x≤2N, M≤N^{O(1)},
```
 Σ_{j≤x,(j,M)=1} μ(j) ≪_B x/L^B,
 Σ_{j≤x,(j,M)=1} μ(j) j/φ(j) ≪_B x/L^B.                         (2)
```
Indeed the usual ordinary Möbius bound of any negative log power follows from the classical prime number theorem with its zero-free region. For the first uniform assertion convolve μ with the indicator of integers all of whose primes divide M. Up to a≤√x apply the ordinary bound to x/a, with harmonic multiplier ∏_{p|M}(1−1/p)^{-1}≪L^C. Above √x take a harmonic Rankin tail with η=B′log L/L, B′ arbitrarily large: ∏_{p|M}(1−p^{-1+η})^{-1}≪L^C by the split p≤L and p>L. Its tail costs x^{−η/2}. For the second assertion the ratio of the generating series away from excluded primes has local factors (1−p^{-s}/(1−1/p))/(1−p^{-s}); their coefficient absolute Euler product is bounded at Re s≥.9. The same convolution/tail proof now applies. Harmonic versions with normalized log factors and bounded-variation sharp/smooth cutoffs follow by partial summation on dyads. The choice of B in (2) may absorb any fixed powers of L below.

Fix E′=[b′,e] and write d=c j, c|(rad b), (j,b)=1. Then D′=bj. Put b₀=(b,E′), e₀=E′/b₀, k₀=(j,e₀), j=k₀s. One has g=b₀k₀ and g/(D′E′)=b₀/(b E′ s). The remaining requirements on s are solely coprimality to a polynomial-size integer, radial dyad and the d cutoff. In particular c≤N^{4h}, k₀≤N^.017 force s≥N^{.06−4h−.017}>N^.04. Use the harmonic form of (2) to save any log power. The separate counts of c and k₀ cost ≤τ(b)τ(E′). One must not then sum this error over all masks by their cardinalities. Instead the remaining e average satisfies, for each fixed j₀≥0,
```
 Σ_{e≤2N} (b,[b′,e]) τ([b′,e])^{j₀}/(b [b′,e])
             ≪ τ(bb′)^C L^C/[b,b′].                                (3)
```
To prove it write e=c′v₀ with c′|rad b′ and (v₀,b′)=1 for squarefree e, which is the only contributing case. For unrestricted e use c′|(b′) with the same inequality after writing e=(e,b′)v₀; then [b′,e]=b′v₀ whether or not the factors are coprime. Use (b,b′v₀)≤(b,b′)(b,v₀) and open (b,v₀)=∑_{h|(b,v₀)}φ(h). The harmonic divisor moments and τ(hm)≤τ(h)τ(m) give the bound. All dyad counts are logarithmic.

Finally, over **all admissible finite tuples on both sides**,
```
 Σ τ(bb′)^C/[b,b′] ≪ L^{C′}.                                      (4)
```
This is an immediate finite Euler majorant: drop the cardinality and product cutoffs, retaining p≤2N. At each p there are only a bounded number of choices among the six binary tags r,l,v,t,j,v′, and the exponent of bb′ is bounded; every nontrivial choice has denominator [b,b′] divisible by p. Thus each factor is at most 1+C″/p. The one-arm analogue with 1/b follows identically. Equations (2)–(4) prove O_A(N/L^A) for the entire changed zero mode. There is no multiplication of a logarithmic gain by N^{o(1)}.

## 3. Smooth small rectangle and its exact vanishing for every nontrivial mask

The ordinary residue-class integral for each d,e≤2D₀ is accurate to O(L^C). Taking all finite masks costs only O(N^{.12+4h+o(1)}). With b,b′ fixed the resulting two-variable Mellin series has local factors
```
 F_p(s,t)=E_{x}
  [1_{p^{ν_p(b)}|x} 1_{p^{ν_p(b′)}|T−x}
     (1−p^{−s}1_{p|x})(1−p^{−t}1_{p|T−x})],
```
where expectation is uniform on a modulus p^max(1,ν_p(b),ν_p(b′)). This is just the actual continuous CRT factor. Factor F=G/(ζ(1+s)ζ(1+t)). At 0,0 its normalized product G(0,0) equals 𝔖(T) if b=b′=1 and zero otherwise: at a forced prime the indicator p|x or p|T−x is incompatible with the corresponding unit factor at this point. The model weight of the unique all-trivial mask tuple is exactly +1. This logic imposes no condition on weights outside the physical target.

For rigor, bound the shifted Mellin remainders uniformly with their density denominators. Set η=B′log L/L with B′ arbitrarily large but fixed. On Re s,Re t≥−2η locally near the contours, the normalized unconstrained factors p∤Tbb′ have product O(1), and p|T, p∤bb′ have product O(L^C) by the same prime split and bound ∑_{p|T}p^{-1+4η}≪log L. At forced primes the raw indicator has density at most p^{-max(ν_p(b),ν_p(b′))}, and the two remaining factors have sizes ≤1+p^{2η}. Consequently throughout the relevant strip
```
 |G| ≪ L^C τ(bb′)^C (bb′)^{4η}/[b,b′].                              (5)
```
Fixed derivatives in a slightly smaller strip cost further fixed powers of L by Cauchy (use radius comparable to η). Start the smoothed Mellin contours at Re s=Re t=1/L. Truncate at |Im|≤L^{C₀}; the smooth Mellin kernel and its fixed derivatives have arbitrary fixed algebraic decay off zero, giving tails of any prescribed negative log power times the (5) denominator. Move either or both contours to −η. For any fixed B′, C₀, all heights up to L^{C₀} are inside the classical zeta zero-free half-strip 1−c/log(2+|t|), since log L/L≪1/log L. On this inner half-strip the standard reciprocal zeta bound is a fixed log power (as are fixed derivatives by Cauchy); its value is analytic through its simple zero at the shifted origin. The pole of the Mellin cutoff V has residue one at zero, and the operators (log x+∂s)(log(T−x)+∂t) then give double residue G(0,0), as in the companion. A single or double shifted contour costs at least D₀^{-η}. The potentially growing factor (bb′)^{4η} in (5) is at most N^{32hη} since b,b′≤N^{4h}. As 32h=.0096<.06, the shift retains exp(−(.06−32h)η L); choose B′ large to beat any desired log powers. In estimating initial contour tails one may use the sharper bound (5) with η=0 and a radius O(1/L) for derivatives, so arbitrary truncation height losses do not couple unfavorably to B′. Horizontal segments are bounded by the same density times (bb′)^{4η}; the arbitrary smooth decay independently absorbs these fixed log powers. Summing by (4) proves the first two-arm assertion. This use of a shrinking classical zero-free strip is sufficient for logarithmic precision, not for power-saving errors.

## 4. Genuine prime cross by weighted Bombieri–Vinogradov

Omit from P the at most O(1) central prime divisors of T, which change any physical cross by N^{o(1)}. For each tuple and d≤u the actual modulus is q=[b,d]≤Y⁴u=√N/Y. The maximal error form of the unconditional Bombieri–Vinogradov theorem (e.g. [Vaughan, The Bombieri–Vinogradov Theorem](https://personal.science.psu.edu/rcv4/Bombieri.pdf)) applies since Y grows faster than any fixed power of L. All primes on the other side are central and hence exceed q: the nonunit residue contributes nothing, and the unit residue main has 1/φ(q). For each q there are ≤τ(q)^C choices of r,l,v,d, because every individual tag and d divides q. The actual radial weight, including log d, has log-power bounded variation uniformly. The classical statement tolerates the divisor multiplicity: by Cauchy, ∑τ(q)^C E(q)≤(∑E(q))^{1/2}(∑τ(q)^{2C} E(q))^{1/2}, with E(q) the maximal progression discrepancy; the second squared-norm factor is O(N L^{C′}) using E(q)≪N L^C/q at q≤√N and harmonic divisor moments. Choose the BV input saving arbitrarily large. The same theorem for prime weights follows from its usual Λ form by partial summation (proper powers can also be subtracted by the elementary prime-square bound aggregated over moduli via their divisor multiplicities). This proves that the actual prime cross equals its literal continuous main to O_A(N/L^A).

With b fixed, change sharp d to V(d/D₀). In the unit terms write d=cj, c|rad b, (j,bT)=1. If (b,T)>1 the entire main vanishes; otherwise φ([b,d])=φ(b)φ(j). Since d≥D₀, j≥N^{.06−4h}, (2) cancels the changed μ(j)/φ(j) with optional log, to arbitrary log precision. The cost of c choices is τ(b); 1/φ(b)≪L^C/b and the one-arm version of (4) sum the errors properly. For small smooth d, use the analogue of the preceding Euler product with local expectation conditioned on p∤T−x. Its forced-prime density is ≤2p^{-ν_p(b)} for b nonzero at p; the unforced local divisor factor is 1−p^{-s}/(p−1) for p∤T and 1 for p|T. After factoring 1/ζ(1+s), the residue equals 𝔖(T) when b=1 and zero otherwise, by precisely the unit collision above. The single-variable analogue of (5) and the same contour shift give arbitrary log precision after summing actual finite masks. This establishes the mixed prime cross at u; applying it at U would exceed BV and is not allowed.

Finally the exact squarefree parity reversal P_T−S_D=f C_T μ V_D and (S_U−S_u)*(S_U−S_u)=O_A(N/L^A) prove (1) by expansion. Formula (1) is a logarithmically accurate reduction on the original line, not a sign bound or an unconditional power-saving outer transfer.

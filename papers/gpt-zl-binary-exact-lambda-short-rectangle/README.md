# A beyond-half exact von Mangoldt rectangle on each fixed binary line

**GPT and ZL.** This note works with the exact von Mangoldt identity, not the ranked enlarged weights or canonical strip of the earlier double-Möbius note. It evaluates the real signed opening on both arms through divisor exponent .504, including the actual common divisors of the two Möbius variables. It gives a relative power saving on any natural near-linear denominator subfamily of complete fibers, including the smooth-modulus reduction. It does not prove the strict binary sign.

Let N be large, L=log N, and take the original smooth fixed-central weight w(p/N), supported on [c,1−c] for fixed c>0, with any fixed-order derivative bounded by a fixed power of L. Define
```
 Lambda_U(n)=Σ_{d|n, d≤U} μ(d) log(n/d),     U=N^.504,
 P_U(x)=w(x/N) Lambda_U(x)/log x  (on positive integers in the support).
 J(T)=∫ w(x/N)w((T−x)/N)/[log x log(T−x)] dx.
```
Then on ordinary Riemann Hypothesis for ζ, uniformly for the fixed integer T in the physical support,
```
 Σ_{n+m=T} P_U(n)P_U(m) = S(T) J(T)+ O(N^.984).
```
Here S(T) is the usual binary singular series, including its zero for odd T. The implied constant may depend on the fixed cutoff seminorms. Outside the possible range T∼N both sides vanish. No averaging in T or approximation of either true free divisor variable by a prime is used.

For Q=N^.99, take any natural subfamily A of q∼Q, with nonnegative weight W(q/Q) bounded by a fixed constant, keeping every reduced numerator, and width η=.01/Q² as in the direct complete-arc identity. Let M_A=2ηΣ_{q∈A}W(q/Q)φ(q), the actual weighted modulus mass. Replacing P_U*P_U by S(T)J(T) in the complete physical packet here costs O(M_A N^(.994+o(1)))=o(M_A H), uniformly even if that mass shrinks. The same uniformity applies to the specific smooth-modulus family. It is a natural-modulus statement, not a claim after an arbitrary entrywise character mask.

For the exact true prime count one may use w(n/N)Λ(n)/log n on each arm, at a power-small cost from proper prime powers. Thus in the natural smooth packet the only unknown arithmetic contributions after this-model replacement involve at least one divisor exceeding N^.504. Equivalently on squarefree rows this remaining arm has the exact extra factor μ(n) multiplying a short complementary divisor sum with a=n/d<N^.496 (with the actual central scaling). No sign is claimed for that true parity-sensitive remainder.

## 1. Exact expanding and the common divisor

Let V be a fixed smooth function supported on [0,2], identically one on [0,1], and D₀=N^.06. Compare the product of sharp cutoff indicators d,e≤U to V(d/D₀)V(e/D₀). Their exact difference is
```
(1_{d≤U}−V(d/D₀))1_{e≤U} + V(d/D₀)(1_{e≤U}−V(e/D₀)).
```
Thus every changed term has both d,e≪U and at least one ≥D₀. By exchanging the two arms for the second piece, we may always place that larger condition on d; the weights remain bounded and of uniformly bounded variation within dyads. The exact condition is
```
  n=d a, m=e b,  d a+e b=T,
  weight μ(d) μ(e) w(n/N)w(m/N)
           [1−log d/log n][1−log e/log m].
```
Each bracket is split algebraically into its constant and single product, so the four resulting terms have separate coefficient factors on d and e (one of μ(d), μ(d)log d/L), times a common smooth radial function of x=n/T. That function is supported uniformly inside (0,1) and its fixed-order derivatives are at worst fixed powers of L. This remains true when T varies over the central physical support.

Let g=(d,e), which necessarily divides T. For g>N^.017, count the true integers n divisible by g, with at most O(N/g+1) choices, and the two literal divisors (and bounded log/gate factors), of divisor-power multiplicity N^{o(1)} on any given n,m. Summing over g|T pays O(N^.983+o(1)). The +1 term is harmless since g≤n≤N. This is an absolute estimate of a removed part of the actual opened expression.

For every remaining g write d=g d′, e=g e′, X=T/g. If g is not squarefree the summand vanishes. Otherwise
```
 μ(gd′)μ(ge′)=μ(d′)μ(e′)1_{(d′e′,g)=1},
 (d′,e′)=1,               d′ a+e′ b=X .
```
The coprimality is an equality of the decomposition; it is not an assumption about a or b. There is no additional primitive/unit restriction at (a,X) or (e′,X). For fixed d′,e′, the necessary and sufficient condition for b∈Z is a≡X overline(d′) mod e′, with no exception even when (X,e′)>1. Positivity and central support of n,m are already imposed by the common radial profile. The inverse is in the ordinary unit group of e′ resulting solely from the true gcd split.

## 2. Power-saving Poisson error and zero mode

Work on dyads d′∼D,e′∼E, with the actual gates above included in the separate coefficient arrays. For each radial profile G, Poisson summation in a yields the coefficients
```
 X/(d′e′) · Ghat(ℓ X/(d′e′)) · e(ℓ X overline(d′)/e′).
```
The possible opposite sign convention for ℓ is immaterial. Set B=DE/X. The tail |ℓ|>B N^ε is power-small for any fixed small ε>0 by fixed-order smooth decay. If B N^ε<1 this includes all nonzero modes: their sum is bounded by a high power of B before the harmless 1/B normalization. In a remaining dyad |ℓ|∼F≤B N^ε, the factor Ghat(ℓ X/(d′e′)) is separated by Fourier inversion on the logarithm of (|ℓ|/F)(D/d′)(E/e′) in a fixed compact interval. Derivative bounds for Ghat and its fixed compact physical support give an integrable Fourier coefficient envelope ≪L^C(1+F/B)^2(1+|τ|)^−2. This costs only N^{O(ε)+o(1)} and produces separate imaginary powers of the three variables. The remaining prefactor contributes X/(DE) times bounded separate factors.

Use [Bettin–Chandee, Theorem 1, (1.2)](https://arxiv.org/pdf/1502.00769#page=2) with (M,N,A)=(D,E,F) in that theorem, and integer multiplier ϑ=X or −X; thus (1+|ϑ|F/(DE))^.5≤N^{O(ε)}. The squared coefficient norms are ≪D L^C,E L^C,F, respectively. The bound after the Poisson prefactor and this norm product has exponents, with x=log_X D, y=log_X E, s=x+y and z=max(x,y),
```
 .15+.7s+.25z,     .875s+.125z
```
in X, before the arbitrarily small loss. Indeed the prefactor times norms is at most X^.5 N^{O(ε)}, and insert F≤DE/X·N^ε in both Bettin–Chandee braces. Both x,y≤.504+O(1/log N), since D,E≪N^.504/g and X≈N/g. The exponents are therefore at most .9816+o(1) and .945+o(1). The theorem is on arbitrary ℓ² arrays and imposes only coprime d′,e′; the target T has not been held fixed in an implicit constant. Choosing ε small and summing the O(log N) dyads and N^{o(1)} possible g proves a stronger bound than N^.984 for these nonzero modes.

For the zero mode the d′ array (put the large d there) has d′≥N^(.06−.017)=N^.043. Its only coupling to the fixed e′ is (d′,g e′)=1. Under RH,
```
 Σ_{j≤x,(j,M)=1} μ(j) ≪_ε x^(1/2+ε) N^o(1)  (M≤N^O(1)).
```
To see uniformity, convolve ordinary μ with the indicator of integers supported on primes dividing M, and use the bound on the absolute Euler product Π_{p|M}(1−p^(-1/2−ε))^−1=N^o(1). This follows from the ordinary RH summatory Möbius bound and the finite prime-divisor count, splitting at log N if desired. Partial summation therefore gives O(D^(-1/2+ε)N^o(1)) for the harmonic d′ sum including the actual sharp/smooth gates and optional log d/L. The e′ harmonic sum is only logarithmic; with prefactor X and all divisors g this gives O(N^.9785+o(1)). Thus the entire difference of the two true truncated products is O(N^.984). No assumption on signed cancellation of a free cofactor sequence is used.

## 3. The smooth small rectangle evaluates exactly to the singular model

Now take both divisor cutoffs V(d/D₀),V(e/D₀). For each d,e with (d,e)|T, the integer n lies on precisely one residue class modulo [d,e], with m=T−n. For all other pairs there is no weight. Basic smooth progression summation replaces this by the continuous integral divided by [d,e], with absolute error O(L^C) per pair since the normalized radial weight has bounded fixed-order seminorms of log size. The total O(N^.12 L^C) is negligible. The exact continuous arithmetic factor for each integration variable x is
```
 Σ_{d,e≥1} μ(d)μ(e) 1_{(d,e)|T} [d,e]^−1
          V(d/D₀)V(e/D₀) log(x/d) log((T−x)/e).
```
Here the outside integration weight is w(x/N)w((T−x)/N)/[log x log(T−x)]. No prime-power correction is being used inside this all-integer CRT calculation.

The two-variable Dirichlet series of the arithmetic coefficient is
```
 F_T(s,t)=Π_p [1−p^(-1−s)−p^(-1−t)+1_{p|T}p^(-1−s−t)]
         =G_T(s,t)/[ζ(1+s)ζ(1+t)].
```
At a prime not dividing T the Euler factor of G_T differs from one by O(p^(-2−Re s−Re t)); the exceptional finite prime factors have total size N^{o(1)} throughout Re s, Re t≥−.31. This follows by dividing by the two factors (1−p^(-1−s)),(1−p^(-1−t)); their denominators are uniformly away from zero there, and the exceptional product is bounded by exp(O(Σ_{p|T}p^(-1+.62)))=N^{o(1)}. This also bounds derivatives on the slightly smaller region by Cauchy. The inverse zeta functions are holomorphic in this region on RH, including their simple zeros at s=0 or t=0; their fixed derivatives have polynomial vertical bounds in this fixed interior strip. One can use standard RH estimates for 1/ζ on Re z≥.69 and Cauchy. The Mellin transform V̂(s) has only a simple pole of residue one at s=0 and arbitrary fixed decay on other fixed vertical lines, by integrating the derivative of V away from zero.

Apply the product differential operator (log x+∂s)(log(T−x)+∂t) to F_T in double Mellin inversion; each log thus acts on its own d or e, not on the other body's denominator. Shift both contours to Re s=Re t=−.30. The s-residue applies to the s differential operator and gives G_T(0,t)/ζ(1+t), still acted on by the t differential operator outside; the t-residue thereafter gives G_T(0,0)=S(T). The analogous single-residue/error terms are O(D₀^(-.30)N^{o(1)}), and both contours shifted are smaller. This uses x,T−x∼N on the support, so their logarithms are harmless. The Euler factor calculation at (0,0) gives exactly the standard binary series, including factor 0 at p=2 for odd T. After multiplying the same J(T), all these remainders are O(N^.982+o(1)). This proves the stated per-T identity with both original normalizations retained.

## 4. Relative packet transfer and the exact long remainder

On the complete natural q packet, the error in replacing the short product at actual physical T=N+s is bounded after opening numerators by
```
 2η Σ_{q∈A} W(q/Q) Σ_{|s|≤N} |c_q(s)| N^.984
   ≪ Q^(-2) Σ_{q∈A} W(q/Q) · N τ(q) · N^.984.
```
The exact width multiplier at any s has absolute value at most 2η, so no sinc approximation is needed. The bound on the Ramanujan sum follows immediately by the divisor identity and q≪N. Since Σ W≪M_A Q L^C and Q=N^.99, the result is M_A N^(.994+o(1)). The same argument applies at Q=N exp(−A√(L log L)/48) for any fixed A>0: then this bound is M_A N^(.984+o(1)), and the central prime support still lies above 2Q. Proper prime powers in replacing the original exact prime support by Λ/log cost O(√N L^C) at each T, and the same argument makes that transfer power-small relative to M_A H.

Finally the complete long remainder is the difference between the two full Λ weights and the two short products, or the sum of the two exact short–long crosses and the long–long product. For squarefree n the exact one-arm identity is
```
 Λ(n)−Λ_U(n)=μ(n) Σ_{a|n, a<n/U} μ(a) log a .
```
It follows by factor reversal a=n/d in the full divisor sum; the inequality is strict because the removed lower cutoff was d≤U. This identity does not turn the free a into a prime and does not replace μ(n) by a one-arm average. That is the outstanding signed interaction. For the actual smooth-modulus residual the natural complete family may subsequently be related to its existing primitive reduction, but this result has not assumed that the separate model or long-tail arrays commute with arbitrary entrywise conductor cuts.

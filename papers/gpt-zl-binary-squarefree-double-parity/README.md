# A true two-arm parity remainder on squarefree, presieved rows

**GPT and ZL.** Companion to the [exact beyond-half von Mangoldt rectangle](../gpt-zl-binary-exact-lambda-short-rectangle/README.md). This calculation uses ordinary zeta RH for harmonic Möbius cancellation and the one-variable progression estimate on primitive Dirichlet GRH only in the one true-prime cross. It gives no estimate of the sign of the final parity correlation.

Let N be the large ambient scale, L=log N, and let w be the smooth central weight of the companion note. For any integer T in the possible two-summand support T≍N set m=T−n and
```
 J(T)=∫ w(x/N)w((T−x)/N)/[log x log(T−x)] dx,
 u=N^.49, U=N^.504, h=.0003, R=∏_{p≤.0001L} p,
 C(n)=1_{n squarefree} 1_{(n,R)=1},   f(n)=w(n/N)/log n,
 P(n)=w(n/N)1_{n prime},
 S_D(n)=C(n)f(n) Σ_{d|n, d≤D} μ(d)log(n/d).
```
Weights and integrands vanish off their central support. For large N, R≤N^.0002 by the prime number theorem. Uniformly in T, for all D,E∈{u,U},
```
 (S_D*S_E)(T) = 𝔖(T)J(T) + O(N^{1−.00008}),
 (P*S_u)(T)   = 𝔖(T)J(T) + O(N^{1−.00008}).                 (1)
```
Here * is additive convolution, and 𝔖(T) is the binary singular series, zero for odd T. In particular the estimates are on the physical fixed target T itself. The prime cross in (1) is asserted only at u and must not be used at U.

Here is the resulting actual two-sign description. On C(n)=1 define
```
 V_D(n)=Σ_{a|n, a<n/D} μ(a)log a;
 W(n)=V_u(n)−V_U(n)=Σ_{a|n, n/U≤a<n/u} μ(a)log a.
```
The finite divisor identity for Λ, absence of central prime powers on squarefree support, and the upper size of R give exactly
```
 P−S_D = f C μ V_D,       S_U−S_u=f C μ W.
```
Because (S_U−S_u)*(S_U−S_u)=O(N^{1−.00008}) by (1), and P*S_u and S_u*S_u have the same main, the true fixed-target deviation is
```
 (P*P)(T)−𝔖(T)J(T)
  = Σ_{n+m=T} f(n)f(m)C(n)C(m)μ(n)μ(m)
        [V_u(n)V_u(m)−W(n)W(m)] + O(N^{1−.00008}).          (2)
```
Every surviving row is squarefree and has no prime factor ≤.0001L on either arm. In the bracket both complementary divisors satisfy a<n/u, b<m/u, with at least one strict improvement a<n/U or b<m/U. The subtraction removes exactly their shared boundary rectangle, not two overlapping physical sectors. Formula (2) has two literal Möbius parity signs at n,m; it is not a sign inequality or independent-randomness assertion. At the near-linear Q=N exp(−c√(L log L)), with any fixed positive c, (1) can also be transferred to any natural complete-denominator subset with error o(actual occupied mass × N/L²), by the absolute Ramanujan bound of the companion note.

## 1. Squarefree tails and coprimality

On C(n) the true divisor variable d is automatically coprime to R; impose this absolutely before opening the masks. Open the presieve by ∑_{l|R, l|n} μ(l), and on presieved integers squarefreeness by ∑_{r²|n,(r,R)=1}μ(r), similarly for m with j|R and t²|m. Terms with a prime of R in the integer are annihilated by the first mask. Truncate r,t≤N^h. A discrepancy is possible only if some r>N^h has r²|n, or analogously on m, a union of O(N^{1−h}+√N) integers by the elementary square-divisor count. Every expanded pointwise coefficient on the actual integer line is N^{o(1)} by divisor bounds, so the physical tail costs O(N^{1−h+o(1)}), on two opened arms or against one bounded true prime. The number of l,j choices is N^{o(1)}. Odd T is immaterial: p=2 belongs to R, so the exact physical correlations and 𝔖(T) vanish for odd T once N is large.

## 2. Both short divisor arms with the true masks

Write D_0=N^.06 and use the smooth divisor cutoff V equal to one below 1, supported in [0,2], from the companion proof. Compare both sharp cutoffs to V(d/D_0)V(e/D_0) by its exact telescoping formula. Relabeling arms only changes cutoff names and puts a changed d≥D_0 on the left. For fixed r,t,l,j, the actual congruences now read n≡0 mod D', m≡0 mod E', with
```
 D'=[r²,l,d],  E'=[t²,j,e],  D',E'≪N^{.504+2h+.0002}=N^.5048.
```
Bounded separate arrays result on D',E' after the four ordinary log/radial separations: for fixed D', all candidate d|D' have multiplicity N^{o(1)}, equally on E'. The common divisor g=(D',E') must divide T. Remove g>N^.017 directly on the physical integer line. For each such g|T, both endpoints are multiples of g, and all the actual divisor choices on either given endpoint together have multiplicity N^{o(1)} (including r,t,l,j). Thus this whole deletion costs O(N^.983+o(1)).

Take each remaining g separately. The exact coprime moduli D'/g,E'/g are ≤N^.5048/g; put X=T/g and apply the same Poisson expansion to n/D' with the same bounded radial map n/T. There is no extra coprimality of either modulus with X. The explicit Bettin–Chandee Theorem 1 bound from the companion gives nonzero modes ≪N^{.15+1.65·.5048+o(1)}=N^{.98292+o(1)} per choice of r,t,l,j,g (arbitrarily small fixed exponent loss permitted). Indeed the relevant two exponents are .15+.7(x+y)+.25max(x,y) and .875(x+y)+.125max(x,y), where x,y=log_X(dyad for D'/g,E'/g)≤.5048+o(1). Truncation/separation use the actual radial profiles only, not the arithmetic masks. Summing all r,t adds N^{2h}; the other counts are subpower. This is below N^.985 choosing the auxiliary small fixed exponent loss.

For completeness, control the Poisson zero mode with genuine signed weights; an absolute upper does not suffice here. Fix a modulus E', including the true right divisor data. Write b=r²l, d=c v, where c|r, (v,rR)=1, and the coefficient is μ(c)μ(v); d is squarefree and coprime to R. Then D'=bv. Let b_0=(b,E'), e_0=E'/b_0 and k=(v,e_0). Since (b/b_0,e_0)=1 one has g=(D',E')=b_0 k. Only these k with g|T and g≤N^.017 occur. Write v=k s; the remaining requirements on s are solely coprimality to rR k(e_0/k) and the original dyad and d cutoff. With c≤N^h, k≤N^.017 and d≥N^.06, one has s≥N^.0427. The continuous modulus factor is exactly g/(D'E')=b_0/(b E' s). On each dyad the harmonic sum of μ(s) with these gates and the optional factor log d/L is O(N^{−.02135+o(1)}), by partial summation, using the uniform RH bound ∑_{s≤x,(s,M)=1}μ(s)≪x^{1/2+ε}N^{o(1)}, M≤N^{O(1)} as in the companion. The arbitrary small fixed ε can be absorbed in the available margins. The remaining harmonic weights satisfy b_0/b≤1 and ∑_{e}1/E'≤∑_{e}1/e≪L; divisor choices c,k are subpower. Thus the full changed zero modes are ≪N^{.97865+2h+o(1)} up to an arbitrarily small fixed loss. This handles both changed products by swapping n and m for the second one.

On the small smooth rectangle, simply count each eligible residue class modulo [D',E']; normalized weighted integral divided by the modulus is accurate to O(L^C) per choice. There are O(N^{.12+2h+o(1)}) choices. In the resulting continuous density the r,t truncations may now be restored. To check this rigorously, for fixed squarefree r,t the absolute sum of the continuous CRT factors over d,e≤2D_0 is at most
```
                 L^C 4^{ω(rt)} / [r,t]^2 .
```
Indeed [r²l,d,t²j,e]≥[r²,t²,d,e], and one may drop all compatibility conditions for an upper: each prime dividing rt gives at most four possible d,e inclusion options with no added denominator, and the others give a product ≤∏_{p≤2D_0}(1+3/p)≪L^C. Log factors only cost fixed powers of L. The extra l,j sums cost N^{o(1)}. The moment ∑_{r,t sqfree}(rt)^{.4}4^{ω(rt)}/[r,t]^2 converges since each Euler factor is 1+O(p^{-1.2}). Thus extending either tail costs O(N^{1−.4h+o(1)}) after radial integration.

The two-Mellin arithmetic factor of this restored, exact small rectangle is
```
 F_T(s,t)= ∏_p E_{a mod p²}
   [ I_p(a)I_p(T−a)
     (1−p^(−s)1_{p|a})(1−p^(−t)1_{p|T−a}) ],
```
where I_p(a)=1_{p∤a} for p|R and I_p(a)=1_{p²∤a} otherwise. Haar expectation here just denotes a uniform average over p² residues. At p|R, the two divisor factors are identically one on the surviving residues, exactly matching the imposed (d e,R)=1. Divide F_T(s,t) by ζ(1+s)^{-1}ζ(1+t)^{-1}. For p∤RT the new factor differs from the ordinary unconstrained factor by O(p^{-2+.62}) throughout Re s,Re t≥−.31: the removed residue set has measure ≤2/p², and the two factors have magnitude O(p^.31) each. Ordinary unramified normalized factors already equal 1+O(p^{-2+.62}). For the finite exceptional primes p|T one has the usual bound exp(O(∑_{p|T}p^{−.38}))=N^{o(1)}; the primes p|R cost at most exp(O(∑_{p≤.0001L}p^{−.69}))=N^{o(1)}. Bounds persist for fixed derivatives on slightly smaller strips. At s=t=0 the two factors already force p∤a,T−a, hence the I_p have no effect and the normalized product is exactly 𝔖(T). The same two log derivatives, contour shift to −.30 and residues as in the companion give main 𝔖(T)J(T), and O(N^.982+o(1)) from shifted contours. This proves both-short assertions of (1), including the physical squarefree and two primorial gates.

## 3. One genuine prime with the shorter masked divisor arm

For fixed r≤N^h,l|R and d≤u the opened modulus is D'=[r²,l,d]≤N^.4908. A central prime p=T−n>N^.99 for all sufficiently large N, so it cannot divide D'. If (D',T)>1 there is no term. Otherwise GRH and partial summation yield the integral with factor 1/φ(D') and density dp/log p, with O(√N L^C) error per choice. The weights are the actual w(p/N), the centered w((T−p)/N), and the factor 1−log d/log(T−p) of bounded logarithmic seminorms. Summing over r,l,d costs O(N^{.9903+o(1)}). The central prime arm automatically satisfies every squarefree and presieve condition.

Compare the sharp d≤u to V(d/D_0). With b=r²l and d=c v as above, one has φ(D')=φ(b)φ(v), and the unit conditions amount to (b,T)=(v,T)=1. The change has v≥N^{.06−h}. On each dyad the coprime harmonic sum of μ(v)/φ(v), also with the optional normalized log, is O(N^{−(.06−h)/2+o(1)}) up to any arbitrarily small fixed loss. Indeed ∑_{v≤x,(v,M)=1}μ(v)v/φ(v)≪x^{1/2+ε}N^{o(1)} on ordinary RH. To verify, its series divided by 1/ζ(s) has absolutely summable coefficients with σ-weight for σ>1/2: at p∤M the ratio is 1+O(p^{-1−σ}/(1−p^{-σ})); the finite excluded-prime product has absolute σ-norm N^{o(1)}, for M≤N^{O(1)}. Convolve with the ordinary RH Möbius summatory bound. Sum the r,l,c choices (or retain the favorable φ(b) denominator); the error is ≪N^.972. Restoring r>N^h in the smooth continuous sum costs O(N^{1−.4h+o(1)}), using 1/φ(D')≪L^C/D' and the same one-arm absolutely convergent square-divisor moment.

Its one-variable Mellin factor is
```
 F_T(s)=∏_p E_{a mod p² | p∤T−a}
           [ I_p(a) (1−p^(−s)1_{p|a}) ].
```
The conditional expectation is over residue classes where the prime arm is a unit locally. For instance a modulus p^k in n contributes exactly 1/φ(p^k) if p∤T and zero if p|T. At p∤RT the underlying one-divisor factor without I_p is 1−p^{−s}/(p−1); the squarefree change is O(p^{-2+.31}). After factoring out 1/ζ(1+s), the remaining product has the same convergent Euler bounds in Re s≥−.31 and at exceptional p|RT as above. At s=0 its normalized density is again 𝔖(T), since
```
 Pr(p∤a | p∤T−a) / (1−1/p)
  = Pr(p∤a, p∤T−a) / (1−1/p)^2.
```
One log derivative and Mellin contour shift give 𝔖(T)J(T) plus O(N^.982+o(1)). This proves the prime cross with u; sharp u=U is not justified by this progression error. All intermediate errors, including the uniform square-divisor tails N^{1−.00012+o(1)}, give the stated per-target exponent with room. No signed lower bound on (2) is asserted.

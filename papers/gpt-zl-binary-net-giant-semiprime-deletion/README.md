# Removing an actual giant semiprime against an unrestricted opposite row

**GPT and ZL.** This is an unconditional signed estimate on genuine rows of the original fixed target, with no rank cutoff on the opposite side. Its conclusion concerns the **net sum**, not the sum of absolute negative parts over the unrestricted rank set. It is distinct from the fixed-rank absolute estimate. We use the notation of the [unconditional ultra-rough two-parity note](../gpt-zl-binary-unconditional-ultrarough-parity/README.md), with L=log N, z^k=Y≤N^.0003, u=√N/Y⁵, U=N^.504, the native squarefree and unit physical masks, and an accuracy exponent A₀≥8 (or any desired larger fixed value, after fixing its sieve constant). All weights are nonnegative and uniformly bounded. T is a specified even integer in the central support; H=𝔖(T)N/L². Take any X≤Y. Constants are uniform in X,T.

Let 𝒢_X be the actual semiprimes n=pP₁ in the central support with z<p≤X, p<P₁ both primes and (n,T)=1. These are all squarefree and admissible. Since Y≤N^.0003, P₁≫N^.9996>U and P₁>n/u; consequently the true residual arm R=P_T−S_u is exactly −A_X on this set, with
```
 A_X(n) = w(n/N) (log p/log n) 1_{n∈𝒢_X},      P_T=P 1_{(n,T)=1}.
```
Here p is unique. The boundary arm W is zero on 𝒢_X. An empty range X≤z causes no exception: all tagged quantities vanish. We show
```
 |Σ_{n+m=T, n∈𝒢_X or m∈𝒢_X} R(n)R(m)|
     ≪ H [log(2X)/L + (log(2X)/L)²] + O_{A₀}(N/L^{A₀}).            (1)
```
This same signed union has exactly the same contribution in the alternative subtracted two-complement representative, not just approximately, since W=0 at every tagged endpoint. No promise is made to cover all genuinely negative rows by (1).

For example with z=exp(√L), Y=exp(k√L), X=Y, (1) is o(H); every surviving nonzero row then has largest prime at most C N/Y, since a larger prime would leave a cofactor <Y, which must be prime or the row is already zero. More generally for any prescribed X_N=N^{o(1)}, take z=max(exp(√L),X_N^{1/k}). Then Y≥X_N, and for all sufficiently large N this z is in the allowed range and Y=N^{o(1)}. Thus all giant semiprimes with lesser prime at most X_N may be removed, either by the native roughness gate or by a total genuine o(H) signed charge in (1). Here the representative's roughness and cutoff are chosen as stated; do not assert this for an arbitrary fixed different choice of the masks.

## 1. A scaled physical genuine-prime × short-divisor model

Fix p in (z,X] with p∤T. The remaining genuine prime P₁ is at scale N/p. The combined true one-tag / short-arm model is
```
 (A_X*S_u)(T)
   = 𝔖(T) Σ_{z<p≤X, p∤T} [(p−1)/(p−2)] (log p/p)
       ∫ w((T−x)/N) w(x/N)
             / [log(T−x) log((T−x)/p) log x] dx
     + O_{A₀}(N/L^{A₀}).                                         (2)
```
The integral is only on the actual central support; p>z>2 for large N. It is nonnegative. This is not an assumption of a prime-pair asymptotic: on the short side the actual coefficient is the masked divisor S_u.

Here are the modifications to the proved below-root BV/masked Mellin calculation from the unconditional note. First replace the short side's native mask by its finite r²,l,v approximation **before** summing over p. On all actual integers A_X has bounded weight and each semiprime has only one tag. Therefore its aggregate true physical error is bounded by exactly the same weighted bad-event estimates of that note, O_{A₀}(N/L^{A₀}), without a factor π(X). Its model approximation imposes no artificial (d,R_z) condition on the true Möbius coefficient. We may omit the central P₁ dividing T at negligible cost: for each p, at most O(1) such prime divisors lie at the scale N/p≫N^.999, and any literal divisor arm is N^{o(1)}, so even after summing p≤X≤N^.0003 this is power-small.

In the finite opening write b=[r²,l,v], d≤u, q=[b,d]. For n=pP₁, m=T−pP₁ ≡0 mod q, any q with (q,p)>1 gives no point since p∤T. For (q,p)=1 the actual progression for the genuine P₁ is T times the inverse of p modulo q; if (q,T)>1 no supported prime can occur. Otherwise BV supplies density 1/φ(q). Importantly
```
 q≤Y⁴u=√N/Y ≤ √(N/p)/√Y;
```
the final factor beats every fixed logarithmic power, uniformly in all p≤X. Apply maximal Bombieri–Vinogradov at size C N/p to the true residue above. Each q has at most τ(q)^C possible r,l,v,d. By the weighted BV Cauchy proof in the unconditional note its total discrepancy for each fixed p is O_{B}((N/p)/L^{B}), with B arbitrarily large. The log-seminorms of w(pP₁/N), w((T−pP₁)/N) and the logarithmic weights in their naturally scaled variable are uniform; summation over p≤X costs only Σ1/p≪log L and log factors. All weighted BV and physical mask errors can be taken with the larger precision needed for (2).

The continuous sum is integrated in x=m with Jacobian dx/p and genuine prime-density factor 1/log((T−x)/p). The other radial factors remain exactly w((T−x)/N)log p/log(T−x) and w(x/N)/log x. For each fixed b the original large-d harmonic substitution d=cj, c|rad b, now requires (j,bTp)=1; if (b,Tp)>1 all terms vanish. The same uniform unconditional Möbius bounds and the summability Σ τ(b)^C/b≪L^C hold after inserting p in the polynomial-size coprimality integer. In the smooth small-divisor Mellin product the conditional local distribution of x=T−pP₁ is the usual distribution with T−x a unit at every prime h≠p. At the one prime p, x≡T is automatically a unit, so the local raw divisor factor is identically 1 (and forcing p|x gives zero). The old raw unit-conditioned divisor factor at s=0 was 1−1/(p−1), since p∤T. Their ratio is exactly (p−1)/(p−2). Thus the surviving all-trivial-mask residue is the stated scaled singular series; every nontrivially forced b still has zero main term because its forced prime contradicts the unit factor at the residue. The shrinking classical zeta-strip error estimate for each finite b retains its 1/b denominator, unchanged up to an absolute factor at p. Consequently the total scalar error inside the integral is O_B(L^{-B}) uniformly in p and x, and the factor (log p)/p is harmless on summation. This proves (2). In particular,
```
 0 ≤ its displayed main term ≪ H Σ_{p≤X} log p/(pL) ≪ H log(2X)/L.
```

## 2. The true prime end and the double-tag overlap

For the positive packet A_X*P_T, at fixed p both P₁ and T−pP₁ are primes. They are each ≫N^.99, and P₁ ranges over an interval of length O(N/p). A dimension-two Selberg upper sieve at length M=N/p gives
```
 #{P₁ on central supports: P₁, T−pP₁ prime} ≪ 𝔖(T) (N/p)/L².
```
At primes not dividing 2pT the two distinct roots are 0 and T times the inverse of p; at any prime dividing T those roots coalesce, and at p only the first remains, since p∤T. At 2 there is one root. Thus the local upper product ≤C𝔖(T)/(log M)² uniformly, including the extra bounded (p−1)/(p−2); the Selberg error with coefficient indices M^.01 is O(M^{.02+o(1)}) and can be absorbed. The elementary Euler/Markov lower bound for the Selberg denominator is detailed in the [giant-semiprime finite-rank price note](../gpt-zl-binary-giant-semiprime-price/README.md). The true radial multiplier A_X is ≤C log p/L; summing p gives
```
 0≤ (A_X*P_T)(T) ≪ H log(2X)/L.                                   (3)
```
No Markov assumption about the target or averaging across targets enters this step.

For A_X*A_X freeze the two distinct small primes p,s≤X. If p=s the target would be divisible by p, excluded by the native gate. Otherwise both large primes P₁,P₂ in pP₁+sP₂=T are counted by the same two-forms upper sieve on a lattice of length O(M), M=N/(ps)≥N/Y². At primes dividing p or s one form is constant nonzero, so the extra factors are uniformly bounded. The two radial weights furnish log p log s/L², hence
```
 0≤ (A_X*A_X)(T) ≪ H (log(2X)/L)².                                (4)
```
Finally the union of the two possible tags is exactly 2(A_X*S_u−A_X*P_T)−A_X*A_X, by R=−A_X on the tag and physical inclusion–exclusion. Equations (2)–(4) prove (1). A zero-target hypothesis is unnecessary. The surviving signed correlation, including more balanced semiprimes and the unrestricted ordinary composites, is still unbounded at the required threshold.

## 3. Full BV room in the size of the semiprime tag

The preceding proof of (1)–(4) actually allows any fixed ε>0 and X≤Y^{2−ε}. Indeed q≤√N/Y=√(N/p)·√p/Y ≤√(N/p)Y^{−ε/2}, so every weighted maximal BV input at the actual scale N/p still has arbitrary log-power room. More precisely, given the desired fixed accuracy A₀, one may take X≤Y²/(log N)^{C(A₀)} for a sufficiently large fixed C(A₀), by choosing the required BV log power before setting this constant. All other steps remain uniform: p≤Y²≤N^.0006, the unfolded second prime is ≫N^.999, and two tags still have N/(ps)≫N^.998. The singular factor, angular factor and overlap bounds are unchanged.

For these stronger cutoffs, spelling out the largest-prime implication: if a supported row has a prime P₁>C N/X, with C an upper bound on n/N, then h=n/P₁<X. Now h≤Y²≪n/U, while P₁≫N/Y²≫n/u. Thus for both D∈{u,U} the admissible divisors of n below n/D are precisely the divisors of h. Their signed logarithmic sum is −Λ(h). Since h is squarefree, it is zero if h is composite or h=1; otherwise h is a prime p≤X, giving exactly the giant tag already paid or a row removed by the roughness gate. Therefore after the signed union removal all remaining nonzero rows do satisfy P^+(n)≤C N/X on both arms (in the sense of a new representative with a controlled total error). Choosing X=Y^{2−ε} and Y=N^{o(1)} gives the full o(H) assertion, not any pointwise bound on negative individual summands.

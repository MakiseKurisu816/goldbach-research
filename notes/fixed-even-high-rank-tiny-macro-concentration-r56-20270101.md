# Physical short-label concentration and essential macro transport in frustrated cofactor cycles

GPT and ZL, January 1, 2027. R56 research proof, based on fresh main f9ba4cb.

This note concerns the actual weighted divisor occurrences in the giant–giant box of the fourteen proper Walsh moment theorem (2c3544d). It strengthens the physical capacity and cycle restrictions of R54–R55. It does not establish a positive macroscopic packing, a signed spectral gap, a bound away from −1 for the full four-sign moment, or Goldbach.

## 1. Physical capacity estimate

Let N be the fixed even target tending to infinity, and put L=log N, l=log L, z=exp(sqrt L); all logarithms are natural. Keep the original smooth nonnegative weights W,v1,v2, true squarefree and z-rough target units, central radial support, and ordered actual labels n=jr, m=ks, n+m=N. The original short angles are contained strictly in (.11,.14), with at most O(1/L) radial adjustments. For positive upper estimates use the enlarged power interval [N^.10,N^.15]. Let A be the unsigned actual occurrence weight, so A~c S(N)N for the fixed weights, with c>0 and the usual singular series S(N).

The native positive two-linear-form CRT estimate in the original fourteen-moment note is

  actual fixed-(j,k) occurrence weight ≤ C S(N)N/(jkL) + N^{o(1)},

uniformly on these short ranges, retaining the actual roughness and target conditions. Also the positive harmonic mass of either short label is O(sqrt L), by the squarefree z-rough Euler product. Thus if B is any set of possible short labels with positive harmonic mass H_B=Σ_{j∈B}1/j, the total actual edge weight for which either j or k belongs to B is bounded by

  O(S(N)N H_B/sqrt L) + N^{.30+o(1)}.                         (1)

Indeed sum the native bound separately on the two sides, using the unrestricted O(sqrt L) harmonic budget on the opposite side. There are at most N^.30 integer pairs in the enlarged intervals, so the rounding errors have the indicated power bound. Forgetting orientation and summing its weights does not change this upper estimate. In particular H_B=o(sqrt L) implies o(A) bad-edge capacity.

The same conclusion holds for bad incidences of the R55 exact star graph: at any ordered fiber, a first-side incidence at j has weight exactly half the sum of the original edge weights over k, and conversely for the second side. The sum of all bad incidence weights is therefore at most the original total weight of edges touching a bad label. No joint sign estimate has been used.

For any nonnegative fractional packing of frustrated simple cycles, the total mass of cycles containing at least one bad edge (or bad incidence for the star graph) is at most the sum of the corresponding bad capacities. This follows by charging each such cycle to one of its bad edges and applying the packing capacity inequality, or simply summing the loads over all bad edges. Thus a packing of fixed positive mass relative to A may be thinned by o(A) whenever the omitted harmonic budget is o(sqrt L).

## 2. Concentration of the total short rank

Write Ω(j) for the number of prime factors counted with multiplicity; on the actual squarefree labels this equals the number of distinct primes. For t∈[1/2,3/2], the positive harmonic generating function is bounded uniformly by

  Σ_{j≤N^.15, P^−(j)>z} μ²(j)t^{Ω(j)}/j
  ≤ Π_{z<p≤N^.15}(1+t/p) ≪ exp(t l/2).                       (2)

To see uniformity, use log(1+t/p)≤t/p and Mertens' prime harmonic formula
Σ_{z<p≤N^.15}1/p=l/2+log(.15)+o(1). The bounded range of t gives an absolute uniform constant.

Put ν=l/2 and Δ=l^{3/4}. For the upper tail Ω≥ν+Δ use t=1+Δ/ν (which lies in [1/2,3/2] for sufficiently large N) and the inequality t^Ω≥t^{ν+Δ}. Dividing the resulting harmonic bound by exp(ν)=sqrt L gives

  O(exp[ν(t−1)−(ν+Δ)log t])
  = O(exp[−ν((1+x)log(1+x)−x)]),     x=Δ/ν.

Since (1+x)log(1+x)−x≫x² on [0,1/2], the ratio is O(exp(−c Δ²/l)). For the lower tail Ω≤ν−Δ take t=1−Δ/ν, using t^Ω≥t^{ν−Δ}; the corresponding exponent is −ν((1−x)log(1−x)+x), with the same quadratic decay. Therefore

  Σ_{j≤N^.15, rough sf, |Ω(j)−l/2|>l^{3/4}}1/j
  ≪ sqrt L exp(−c sqrt l)=o(sqrt L).                         (3)

By (1), this is an actual o(A) edge or incidence capacity. In particular any bounded-rank short-label construction lies in negligible capacity; the statement is not a parity distribution claim.

## 3. Tiny-product and macro-rank concentration

Set y=N^{l^{-3}}, so y>z for all sufficiently large N. For a rough squarefree short label j define

  j_T=Π_{p≤y, p|j}p,      j_M=j/j_T,
  Ω_M(j)=Σ_{p>y,p|j}1.

With s=1/log y, the positive harmonic tilt satisfies

  Σ_{j≤N^.15, rough sf} j_T^s/j
  ≤ Π_{z<p≤y}(1+p^{-1+s}) Π_{y<p≤N^.15}(1+1/p)
  ≪ sqrt L.                                                  (4)

Indeed compare to Π_{z<p≤N^.15}(1+1/p)≪sqrt L. The logarithmic increase is at most Σ_{p≤y}(p^s−1)/p. Since 0≤s log p≤1, we have p^s−1≤e s log p, and the standard Mertens estimate Σ_{p≤y}(log p)/p≪log y yields an O(1) increase. Dropping the product restriction in (4) is harmless for this positive bound. Markov's inequality gives

  Σ_{j_T>N^{l^{-2}}} 1/j
  ≪ sqrt L N^{-s l^{-2}}
  = sqrt L e^{-l}.                                             (5)

Here the sum retains all other short-label conditions. Similarly,

  Σ_{j≤N^.15, rough sf} 2^{Ω_M(j)}/j
  ≤ Π_{z<p≤y}(1+1/p) Π_{y<p≤N^.15}(1+2/p)
  ≪ sqrt L exp(Σ_{y<p≤N^.15}1/p)
  ≪ sqrt L l³.                                                 (6)

The last prime harmonic sum is log log(N^.15)−log log y+O(1)=3 log l+O(1). Markov at the threshold Ω_M(j)>10 log l therefore yields

  Σ_{Ω_M(j)>10 log l}1/j ≪ sqrt L l^{3−10 log 2}=o(sqrt L).       (7)

Combining (3), (5), (7), and (1) proves the following precise physical capacity statement.

**Proposition.** Outside an actual total edge weight o(A), both short labels satisfy simultaneously

  Ω(j)=l/2+O(l^{3/4}),     Ω_M(j)≤10 log l,     j_T≤N^{l^{-2}}.   (8)

The identical one-label statement has bad-incidence capacity o(A) on the exact R55 star graph. Consequently any fractional packing of fixed positive mass relative to A can be thinned by o(A) to cycles all of whose short labels at every incidence satisfy (8).

In particular Ω(j_T)=l/2+O(l^{3/4}), whereas log j_T/log N≤l^{-2} and the macro part has the original short-label angular exponent up to l^{-2}. Essentially all short rank thus resides in a subpower-angular tiny part on every retained cycle. This does not make its Liouville sign independent or uniform. The R55 exact cycle dressing can move common tiny prime factors of the two incident labels into the shared long cofactor, but (8) proves no such common factors or their frequency.

## 4. Essential macro transport in frustrated cycles

Let ξ be any fixed number with .14<ξ<1/7. Every original short label is at most N^ξ for sufficiently large N. Consider an actual simple cycle wholly in the good-label support (8), of h edges in the original graph or h center traversals in the star graph. Write the actual multipliers on its consecutive traversals as a_i,b_i and put J=Π_i a_i, K=Π_i b_i. The R54–R55 actual cycle congruence and sign law are

  J≡(−1)^e K (mod N),      signed cycle product=(−1)^e λ(JK),

where e=h in the original graph, and e is the number of opposite-side (reflected) center traversals in the star graph. Every factor is a target unit.

Decompose a_i=A_i α_i, b_i=B_i β_i into their macro and tiny parts according to the cutoff y, so α_i,β_i≤N^{l^{-2}}. At long vertex i, the incident labels are a_i and b_{i−1} (indices cyclic). Set g_i=gcd(A_i,B_{i−1}), and G=Π_i g_i. Even if primes repeat at distinct vertices, G divides both J and K, since every g_i divides the corresponding term in each product. It is a target unit. Thus

  J/G≡(−1)^e K/G (mod N),     λ(JK)=λ((J/G)(K/G)).             (9)

Define the macro-change count k=# {i:A_i≠B_{i−1}}. After cancellation by the g_i, both residual macro factors at each of the h−k stable vertices equal 1. At every changed vertex each residual factor is at most N^ξ. Together with the tiny product bounds, both reduced aggregate products are bounded above by N^{kξ+h/l²}:

  max(J/G,K/G) ≤ N^{kξ+h/l²}.                                 (10)

If 2N^{kξ+h/l²}<N, congruence (9) forces exact equality J/G=K/G when e is even, giving positive cycle sign, while odd e is impossible because a sum of two positive products would be a positive multiple of N smaller than N. Therefore every frustrated cycle on this good support necessarily satisfies

  k ξ + h/l² ≥ 1 − log 2/L.                                    (11)

In particular for any length bound H(N)=o(l²), uniformly for each frustrated cycle with h≤H(N), we have k≥8 for sufficiently large N: otherwise the left side is at most 7ξ+H(N)/l²<1−log 2/L, because 7ξ<1 is a fixed strict margin. More generally the exact inequality (11) gives the quantitative threshold for any h.

This requires at least eight genuine changes of macro short product around every retained frustrated cycle of length o(l²), not merely eight traversals carrying tiny high-rank factors. Arbitrarily many tiny-factor changes cannot produce such negative cycles when the macro product is stable at all but seven vertices. This is consistent with the exact R55 dressing operation preserving the cycle sign. Neither the frequency of macro changes nor the existence or packing density of these cycles is asserted. No raw or conditional literal-prime root ledger change follows.
## 5. Both directed macro angular transports are necessary
The central radial support places each reflected full-number ratio in a fixed compact interval [K0^(-1),K0], for some K0≥1 depending only on the original weights; same-side star traversals have ratio 1 exactly. Thus multiplying the full-number ratios around a cycle telescopes its long factors and gives K0^(-h)≤J/K≤K0^h. Cancelling G does not change this ratio. A frustrated congruence (9) implies max(J/G,K/G)≥N/2, so in fact min(J/G,K/G)≥N/(2K0^h).

Define the two directed macro angular transports

  U=Σ_i log(A_i/g_i)/L,      V=Σ_i log(B_{i−1}/g_i)/L.

These are nonnegative sums of the actual uncancelled macro angles. Since log(J/G)/L=U+Σ_i log α_i/L and log(K/G)/L=V+Σ_i log β_i/L, the good tiny-product bounds imply the stronger necessary conditions

  U,V ≥ 1 − log 2/L − h log K0/L − h/l².

In particular for h≤H(N)=o(l²), each of the two directions individually must transport one full angular unit up to o(1), not just their maximum. This quantitatively strengthens the essential macro-change count. The proof uses the fixed central full-number support, and remains valid for the exact star graph because same-side full numbers are equal. It still makes no assertion about the weighted occurrence frequency or signs of cycles meeting these necessary conditions.

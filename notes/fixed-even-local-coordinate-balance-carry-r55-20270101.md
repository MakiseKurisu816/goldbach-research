# R55 deterministic signed graph obstruction to bounded-coordinate cycle construction

January 1, 2027. Independently cross-checked. Genuine fixed-even arithmetic graph of R54, all actual vertex/edge target-unit and sf flags, exact equation a u+b v=N, positive short labels a,b≤J=N^ξ for fixed ξ slightly above .14 and large N, long vertices ~N^.86–.89. Prescribed σ_e=−μ(a)μ(b). This note gives a new exact sign-consistency theorem on local coordinate charts, not a bound on the global frustration or Goldbach.

## 1. Integral chart about a genuine reference edge

Fix any actual reference edge j r+k s=N. Then gcd(r,s)=gcd(j,k)=1 by the actual target units and gcd(jr,ks)=1. Suppose a set of genuine long vertices admits integral representations
 u_i=α_i r+β_i s,  |α_i|,|β_i|≤L_0
with (2L_0+1)J<min(r,s). Representations unique within this bound: difference between two representations is (s c,−r c) for an integer c, impossible nonzero when 2L_0<min(r,s).

Write v_i=(α_i,β_i), w=(j,k). For an actual edge a u_i+b u_j=N, discrepancy vector Δ=a v_i+b v_j−w satisfies rΔ_1+sΔ_2=0, hence Δ=(s c,−r c), c integral. Since each coordinate absolute ≤(2L_0+1)J<min(r,s), c=0. Thus a v_i+b v_j=w is an exact vector equation, independently of the angular weights.

Set t_i=det(v_i,w)=α_i k−β_i j. It is nonzero: t_i=0 implies v_i=c' w with integer c' because w primitive; then u_i=c'N, contrary to positive genuine long u_i<N and target-unit. Take determinant with w in actual edge equation: a t_i+b t_j=0. The signs are opposite (a,b>0), and a|t_i|=b|t_j|. Since λ is completely multiplicative with λ(n)∈{±1}, λ(a)λ(b)=λ(|t_i|)λ(|t_j|). Actual a,b are squarefree, so λ(a)=μ(a). Define a spin purely in these coordinates:
 ε_i=sgn(t_i) λ(|t_i|).
For every actual edge in this chart, ε_i ε_j=−μ(a)μ(b)=σ_e. In particular graph is bipartite by sgn(t_i) and the signed graph is balanced: every cycle, of ANY length, has sign product +1. This does not say actual spin μ(u_i) equals ε_i. It says no frustration lower bound from any cycle confined to this particular chart. Bounded coordinate arithmetic constructions, e.g. finitely many small integer unimodular/Farey shears of a reference edge, cannot witness frustration unless they escape this chart; L_0 may grow as N^(1−2ξ−o), very large.

## 2. Rational coordinates and carry edges

More generally choose each genuine u_i representation
 u_i=(α_i r+β_i s)/q_i, α_i,β_i integral, q_i positive integers q_i≤Q_0<N, |α_i|,|β_i|≤L_0.
A sufficient all-edge no-carry condition is
 2 J L_0 Q_0 + J Q_0² < min(r,s).
Indeed multiply edge equation by q_i q_j. Discrepancy Δ=(a α_i q_j+b α_j q_i−j q_i q_j, a β_i q_j+b β_j q_i−k q_i q_j) satisfies rΔ_1+sΔ_2=0 ⇒Δ=(s c,−r c), c integral. The displayed bound forces c=0. If denominators common q, can instead multiply just q and replace bound by 2J L_0+qJ<min(r,s).

Even absent size bound this discrepancy defines exact integer carry c for each chosen edge. Let t_i=det((α_i,β_i),(j,k)), nonzero: a parallel integral vector equals c'(j,k) with integer c', then q_i u_i=c'N; since gcd(u_i,N)=1, N|q_i, impossible. When edge carry c=0, determinant equation a t_i q_j+b t_j q_i=0. Thus signs opposite and λ(a)λ(b)=λ(|t_i| q_i)λ(|t_j| q_j), even with overlapping primes. Define ε_i=sgn(t_i)λ(|t_i|q_i); this is exactly sign times rational Liouville of t_i/q_i (well-defined because λ(q)^−1=λ(q)). Every no-carry edge satisfied. If two rational coordinate representations obey 2L_0 Q_0<min(r,s) (implied by no-carry bound), cross multiplication of equality of u_i gives same rational coordinate vector, so ε_i independent of representation in chart. Without such uniqueness simply choose one fixed representation per vertex, enough for spin construction.

Consequences: every frustrated cycle for these chosen representations contains a nonzero carry edge; every fractional weight packing of frustrated cycles has total weight≤total actual weight of carry edges (since each closed cycle needs at least one, charge capacities). Minimum possible frustration index similarly ≤carry weight, from the constructed spin (not a lower bound on actual μ violations). Choosing rational representations by generic Dirichlet approximation of q_i u_i mod s only guarantees L_0 Q_0≈s and cannot cover all vertices while retaining stronger no-carry bound, which has extra factor J. No global sign-consistency claim. This is an exact obstruction to a class of local constructions, not a negative result on all arithmetic cycles.

## 3. Audit of parameterization and reduced product barrier

Parent R54 long-cycle formula follows by multiplying affine recurrences r_i=(N−b_i r_{i+1})/a_i: with A=Π a_i, B=Π b_i, D=A−(−1)^h B, one gets D r_i=N C_i, C_i alternating sum of h products of h−1 labels as parent note. If D≠0, unique rational cycle; actual D=tN by target units gives integral r_i=C_i/t only when t|all C_i. For frustrated cycle D≠0: even D=0 ⇒A=B⇒sign product +1, odd D=A+B>0. Cancel g=gcd(A,B), target unit g, so congruence A/g≡(−1)^h B/g mod N holds. λ(A B)=λ((A/g)(B/g)). Thus max reduced products≥N/2 (odd), ≥N (even frustrated). Shared short prime cancellation can forbid more long candidate cycles, but no converse.

For fixed h and dyadic product intervals A≈X,B≈Y, number of ordered short label tuples ≤N^o times min(X,Y)(1+max(X,Y)/N) by congruence and fixed-order divisor count, and D≠0 fixes all long vertices rationally, so same upper bound on true oriented nondegenerate cycles. Necessary only. This bound does not establish cycle occurrence, weight packing, or violation lower bound: integrality C_i/t, actual rough/squarefree and target unit flags on all long vertices, central weights, incident coprimality, and vertex distinctness remain essential.

A=Π ninth short labels around N^(1/9), B similar and A+B=N yields t=1 and integrality, but all-prime short labels occupy only O(1/L) of actual unsigned edge mass (both labels prime versus rough densities), so even many all-prime-label frustrated cycles cannot by themselves yield constant-A fractional packing. For this last upper, fix the genuine short prime pair a,b in the power interval. The native positive two-form rough CRT sieve gives O(𝔖(N)N/(ab log N)) on that actual progression, with the same central weight. The short-prime reciprocal sum over a fixed power interval is O(1) by Mertens, even before exclusions; multiply the two sums to get O(𝔖(N)N/log N), versus A∼c𝔖(N)N. For a fractional cycle packing consisting only of cycles with at least one edge of this type, charge each cycle to at least one such edge: the edge capacities bound total packing by this o(A) mass. This is a limitation of that subclass, not an all-cycle negative result. No finite witness or universal claim is asserted in this note.

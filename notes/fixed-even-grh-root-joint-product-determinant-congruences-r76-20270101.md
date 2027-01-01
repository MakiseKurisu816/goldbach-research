# R76 — joint actual product–determinant congruence and real-window localization

January 1, 2027. Distinct conditional compact D/O endpoint, with the same ordinary Dirichlet GRH source and principal transfer inputs as R55/R70/R73. No new signed physical-row estimate, numerical raw credit, ordinary reserve gain, or Goldbach proof.

Fix the literal heavy ordered distinct primes k1,k2 about K, R=k1 k2, H=N^t, T about KH, in the all-unit top-scale core. Let
n1 = h1 k2 − h2 k1, n2 = h1' k2 − h2' k1,
D = h1 h2' − h2 h1'.
All four signed h slots are nonzero and bounded by CH for fixed C. The Hecke product index is m=|n1 n2|. We keep the actual representation weights, each N^{o(1)}, and their actual flags, or replace them by their absolute upper bounds. The signed product may be used by separating at most two signs. As in R70/R73, the existing summed absolute off-kernel bound is N^{o(1)} T/R, and the largest bracket deficit needs a fixed power gain >11/384 in the norm cross-pair count. A mere localization on positive norm contributions does not prove cancellation among the remaining contributions.

## 1. Simultaneous product and inner determinant modulo a squarefree number

Let d be any polynomial-sized squarefree positive integer coprime to R, and fix arbitrary residues r,s modulo d, including nonunits. The actual number of four-slot representations satisfying BOTH
n1 n2 ≡ r (mod d), D ≡ s (mod d)
is at most

    N^{o(1)} H^4 (1/d + 1/H)^2.                         (1)

This is a joint bound: the single congruence bound from R73 does not alone imply it.

Proof. Fix signed A=h1 and B=h1'. The identities
A n2 − B n1 = −k1 D
and n1 n2 = signed m
give one linear and one quadratic constraint on the residue pair (n1,n2). At every prime p|d, if p∤AB both A and B are nonzero, so eliminating n2 gives a polynomial of degree two with nonzero leading coefficient and at most two roots, and each root determines n2. If p|AB, there are at most 2p residue pairs: with only one of A,B zero the line fixes one coordinate; with both zero the line is either inconsistent or automatic, and the hyperbola has at most 2p−1 points (even for r=0). CRT gives at most 2^{ω(d)} gcd(d,AB) pairs.

Because k1 is unit d, the residues of n1,n2 fix those of h2,h2' independently. The actual integer lifts in their intervals number O((H/d+1)^2) per pair. To average the bad factor, use
gcd(d,AB) = Σ_{e|d, e|AB} φ(e) ≤ Σ_{e|d,e|AB} e.
For each e|d, e|AB implies a split e=uv, u|A,v|B. The nonzero signed bounded slot ranges give O(H²/(uv)) such pairs for each split, with no +1: positive or negative nonzero multiples have cardinality at most O(H/u) and vanish when u>CH. Thus Σ_{A,B} gcd(d,AB) ≪ N^{o(1)} H². Multiplication gives (1).

All flags only reduce the absolute count. The argument is uniform in the residue choices; d,r,s may depend on the first actual norm representation, with at most N^{o(1)} selections for each. The count applies to the internal determinant of the second actual product representation, e.g. congruence to the first product representation's determinant. It does not infer such a condition for unrestricted pairs.

## 2. Arbitrary odd composite d≤H² with a unit product residue

The same bound (1) holds for every odd positive integer d≤H² coprime to R, without squarefreeness, provided gcd(r,d)=1. The determinant residue s remains arbitrary, and A,B need not be units. This is a useful higher-power extension rather than an assumption of independent residue densities.

Because r is unit, x=n1 is unit and n2=r x^{-1} modulo d. The line becomes

    B x² − k1 s x − A r ≡ 0 (mod d).

Let g=gcd(d,A,B,k1s), q=d/g, a=A/g, b=B/g, s0=s/g. This is valid because g|s (k1 and d coprime). The reduced polynomial modulo q is primitive at every prime dividing q: the gcd after removing g cannot contain that prime. Any solution modulo q lifts to at most g residue classes x modulo d. For odd p^ℓ exactly dividing q, if p∤b, complete the square (2b x−k1s0)^2≡Δ modulo p^ℓ, where Δ=(k1s0)^2+4ab r. The count of square roots is at most 2 gcd(p^ℓ,Δ)^{1/2}: when v_p(Δ)<ℓ is odd there are none, when this valuation is 2j the count is at most 2p^j, and when Δ≡0 it is p^{floor(ℓ/2)}. If p|b but p∤k1s0, the polynomial is linear modulo p and the derivative is a unit at every lift, giving at most one root. If p divides both leading and linear coefficients, primitivity makes the constant coefficient a unit, excluding roots. CRT therefore bounds the number of x by N^{o(1)}g sqrt(gcd(q,Δ)). We may include nonunit roots in this upper bound, though a valid x is unit.

It remains to average this number over A,B. Group by exact g and then drop all coprimality conditions on a,b for an upper bound. These are nonzero bounded by M=CH/g. For every e|q, e|Δ is precisely one product congruence ab≡c_e (mod e), because 4r is unit e. Uniformly in c_e, its number of nonzero signed pairs is ≪N^{o(1)}(M²/e+M): stratify by f=gcd(a,e), count at most O(M/f) nonzero multiples a, then if consistent one residue for b modulo e/f and at most O(Mf/e+1) lifts. Use
sqrt(gcd(q,Δ)) ≤ Σ_{e|q,e|Δ} sqrt(e).
For this content class, the sum over a,b of g sqrt(gcd(q,Δ)) is at most
N^{o(1)} g [M² + M sqrt(q)]
≤ N^{o(1)} [H²/g + H sqrt(d/g)].
Summing over divisors g of d gives N^{o(1)}[H²+H sqrt(d)]≪N^{o(1)}H² since d≤H². This bound also handles q=1. Each admissible x determines n2 and hence each h2 residue uniquely; their lifts cost O((H/d+1)^2) as above. This proves (1) for arbitrary odd composite modulus in the stated size range.

For d>H² the argument instead gives N^{o(1)} (H²+H sqrt(d))(H/d+1)^2, which need not improve the squarefree case. No arbitrary nonunit r extension for repeated primes is asserted.

## 3. Exact real-window + fixed-coordinate + modular product

A separate joint (not merely marginal) mask counts the actual second product in an interval I of length L≤T², its signed product in residue r modulo a polynomial-sized d coprime R, and its signed first-coordinate product A1=h1 h1' in a prescribed integer set of cardinality U. Keep the true top-scale subregion |n1 n2|≫T², so both |n1|,|n2|≫T. The count is

    N^{o(1)} min(H²,U) H² [ L/(T² d) + 1/H ].            (2)

Fix A1, hence h1,h1' up to N^{o(1)} nonzero factor representations. Stratify by f=gcd(n1,d). The congruence n1≡0 mod f fixes one residue of h2, at most O(H/f+1) choices. If the product congruence is consistent, n2 is constrained to one residue modulo d/f. For fixed n1, the real window forces n2 into an interval of length ≤L/|n1|≪L/T. Since n2 moves with step k1 as h2' varies, and k1 unit d/f, the simultaneous interval and congruence give O(L/(TK(d/f))+1) choices (using the independent step k1 d/f). Thus for fixed A1,
Σ_{f|d} N^{o(1)}(H/f+1)(L f/(TK d)+1)
≤N^{o(1)} H²[L/(T²d)+1/H],
where T≈HK, L≤T², and f≤d. Multiplying by min(H²,U) proves (2), with finite sign cases harmless. An interval fixed as a function of the first actual product, in particular a narrow real difference |m'−m|≤L, is allowed. This improves the mere minimum of separate real-window, residue and coordinate bounds, although only until its natural 1/H floor. It does not assert savings for an unconstrained real window or coordinate set.

## 4. Quantitative scope

For (1), summing over the first actual representation with weight N^{o(1)}H^4 bounds actual selected cross-pair mass by N^{o(1)}H^8(1/d+1/H)^2. Thus any squarefree auxiliary d, or unit-residue odd composite d≤H², with d>N^{11/768+epsilon}, fixed epsilon>0, pays the entire jointly constrained positive off-norm contribution under the prior bracket threshold. Here t>0.06 in the retained simplex, so the H ceiling does not obstruct this threshold. If d is tied to a separately summed geometric modulus, (1) is only a per-fixed-modulus count, and must not be multiplied by an already-summed kernel without a uniform compatible envelope. If r,s each range over lists, use their genuine joint number of choices (capped by the unrestricted count), not independent probabilistic assumptions.

The new joint threshold is half the previous single-congruence threshold 11/384. The fully generic actual pair sector without either simultaneous congruence or other genuine localization remains unpaid. There is no assertion that the entire weighted Bessel/Kloosterman off trace can be reduced to these masks. The all-target spectral deficit 11/1536 and the ordinary unconditional reserve are unchanged. No strong Goldbach proof.

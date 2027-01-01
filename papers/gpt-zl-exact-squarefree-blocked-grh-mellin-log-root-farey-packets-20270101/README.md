# Exact squarefree blocked GRH–Mellin norm on the literal prime and semiprime receiver

**GPT and ZL, January 1, 2027.** This is an independent route to removing the actual prime-minus-positive-rank-two rational packets up to a logarithmically small margin below the square-root denominator. It uses **Dirichlet GRH as an explicit input**: see the independent verification report for the precise all-modulus Mathlib statement in Andrew V. Sutherland's [original verification](https://math.mit.edu/~drew/grh/) and [shorter proof verification](https://math.mit.edu/~drew/shortgrh/), including its December 24, 2026 isolated-machine rechecks. We do not claim an independent local build of that formal proof or a proof of arbitrary automorphic GRH. The argument below only requires that every primitive Dirichlet L-function has no zero with real part greater than one half. It supplies no sign on the remaining square-root Farey collar or on the whole minor.

## 1. Genuine squarefree coefficients before any character expansion

Retain the exact original literal prime comparator [definition](https://github.com/MakiseKurisu816/goldbach-research/blob/4681ac89345586963f465fd9d4f58b0061d2d7e2/papers/gpt-zl-positive-prime-rank-two-spectral-subtraction-chen-minor-criterion-20270101/README.md). Thus `L=log N`, `Q=2^ceil(log₂N)`, central fixed smooth weights W_A,W_B, moving subpower rough floor z with log z = L/(log L)^{1+2ε}; exact target units and squarefree rows. The prime P has value one and B₂ has value one on primes, 2 log p log r/(log(pr))² on distinct genuine semiprimes pr, zero otherwise. In the absence of an exceptional family, as implied by Dirichlet GRH, K_N=a_N B₂ with a_N(x)=log(Nx)/(2 log(Nx)+2 c₁), where c₁ is the original blocked constant term, and R_P=W_B(P−K_N). The original central support and coefficient derivatives are fixed or uniformly bounded, respectively. Put A=W_A P and M=𝔖(N)N∫W_A/L².

For a Dirichlet character χ modulo q, use the prime Dirichlet series
\[
 C_χ(s)=\sum_{p>z,\ p\nmid Nq} χ(p)(\log p)p^{-s},
\qquad
 H_χ(s)=-C_χ'(s)+C_χ(s)^2-
             \sum_{p>z,\ p\nmid Nq}χ(p)^2(\log p)^2p^{-2s}.            \tag{1}
\]
Initially Re s>1. These give the **exact** literal prime and rank-two numerators before division by log n and log² n. Indeed −C′ inserts (log p)² at rank one; the subtraction from C² removes precisely the diagonal p=r, leaving the ordered double prime product. No q-dependent squarefree-restoration error is needed. For a principal character,
\[
 C_χ(s)=\frac1{s-1}+c_χ+O(s-1),\quad
 H_χ(s)=\frac2{(s-1)^2}+\frac{2c_χ}{s-1}+O(1).                    \tag{2}
\]
Relative to c₁ the constant c_χ differs only by omitted proper powers beyond z, additional primes dividing q above z, and, if not present in the original blocker list, target primes above z. More explicitly these differences are bounded by
\[
 \sum_{p>z}\frac{\log p}{p(p-1)}
   +\sum_{p\mid Nq,\ p>z}\frac{\log p}{p-1}
     \ll \frac{L^C}{z},\qquad q\le N.                           \tag{3}
\]
The sign of each omitted coefficient is irrelevant. The apparent distinction between the blocked log derivative and exact genuine prime series therefore changes its principal constant by a superlogarithmically small term, not a moving physical rank error.

## 2. Uniform log-sized nonprincipal Mellin integrand at the critical line

Use σ=1/2+1/L. For nonprincipal χ, uniformly q≤N and |t|≤N^C (each fixed C), (1) continues holomorphically through the strip Re s>1/2 and satisfies
\[
 |C_χ(σ+it)|+|C_χ'(σ+it)|+|H_χ(σ+it)|\ll_C L^{C'} .             \tag{4}
\]
Here and below a fixed exponent C′ suffices. Distinct from a trivial bound on ∑_{p≤z} p^{-σ}, **(4) loses no subpower z factor**.

Details: for the nonprincipal primitive inducing character χ*, the usual partial-fraction log derivative formula for L(s,χ*) and its differentiated version under GRH give O_C(L³) bounds on Re s≥1/2+1/(2L), Re s≤2, |Im s|≤N^{C+20}. The zeros within distance one in ordinate number O(log(2q(|t|+2))), their denominators have real distance at least 1/(2L), and the remaining regular log-derivative error is logarithmic; for the derivative the far zeros are absolutely summable with the same fixed log-power bound. For the original primitive series remove the prime powers k≥2; on Re s≥1/2+1/(2L) the absolutely convergent sums with one or two logarithms cost O(L^C). For example dominate by ∑_{n≥2} (log n)^j n^{-1-1/L}, using the geometric tail in k and j=1,2. The additional finitely many Euler omissions at p|Nq cost O(L^C), since the sum of their logarithms is O(L).

It remains to remove the initial primes p≤z. This can be done without a t-factor from partial summation. Put s₀=σ+it and Y=⌊z⌋+1/2 (the strict p>z convention chooses this same half-integer boundary). For the finite sum ∑_{n≤Y}Λ(n)χ*(n)n^{-s₀}, use truncated Perron of −L′/L(s₀+w) with integrand Y^w/w, starting at Re w=2−σ and height T₀=N^{C+20}. The standard half-integer Perron error is ≪ Y^3 L^C/T₀: split n near [Y/2,2Y], where |log(Y/n)|≫1/Y, from its complement, and bound the absolutely convergent series on Re(s₀+w)=2. Shifting to Re w=−1/(2L) crosses only the w=0 pole. There is no L-function pole or zero crossed because χ* is nonprincipal and Re(s₀+w)>1/2. The residue at w=0 is O(L^C). The new integral is bounded by
\[
 L^C Y^{-1/(2L)}\int_{-T_0}^{T_0}
                         \frac{dv}{|-1/(2L)+iv|}
       \ll L^{C+1}.
\]
The horizontal sides cost O(Y² L^C/T₀). Both error terms are negligible since Y=N^{o(1)}. Replacing −L′/L by its derivative proves the same assertion with an extra log n in the finite sum. Removing the proper powers in these finite sums costs the earlier absolute log bound. Consequently the truncated small-prime series, including its first derivative, is log-sized at s₀. This proves (4) directly under GRH, even for the moving z and arbitrary imprimitive χ. The final diagonal series in (1) converges absolutely throughout this strip with an O(L^C) bound.

For |t|>N^C one may instead use the crude blocked-prime bound z^{O(1)}(L+log(2+|t|))^{C'}, together with the same GRH log-derivative estimate on the fixed σ-line. For the principal χ this latter crude bound is valid throughout the contour after removal of the pole residues (2). These subpower principal losses will be harmless because there is only one principal Gauss coefficient for each numerical q.

## 3. The actual additive integrated bound, including the shifted grid

Let X be any length with N^c≤X≤N for fixed c>0, and v a smooth test supported in a fixed compact subset of (0,∞), with fixed derivatives uniformly bounded. The test may include the actual log denominator and the bounded radial coefficient a_N. Write
\[
  U_F(ξ)=\sum_n a_F(n)v(n/X)e(ξ n/X),
\]
where F is either C_χ or H_χ from (1), and a_F its genuine coefficients before the log denominator. For principal χ separate the complete residue term U_F^{pr}(ξ) from (2); for the others let this term be zero. For 1≤J≤N, uniformly in q and χ,
\[
 \int_{-J-1}^{J+1}
  \left(|U_F(ξ)-U_F^{pr}(ξ)|^2+
        |(U_F-U_F^{pr})'(ξ)|^2\right)dξ
 \ll X
 \begin{cases}
 L^{C_0}(J+1),&χ\text{ nonprincipal},\\
 N^{o(1)}(J+1),&χ\text{ principal}.
 \end{cases}                                                      \tag{5}
\]
The exponent C₀ depends only on the fixed support and a fixed finite derivative list, not on q,J,X. The principal o(1) is uniform in these parameters with X≥N^c.

Proof: Mellin inversion from Re s>1 and contour shift to σ from §2 leave exactly the residues (2). The radial test is v(x)e(ξ x); the t-integral on σ has the factor
\[
 F(σ+it) X^{σ+it}\int_0^∞ v(x)x^{σ-1} e^{it\log x}e(ξ x)\,dx .
\]
Cut |t|≤T=C_v(J+2). On this part, the additive Fourier transform is that of
\[
 X^σ v(x)x^{σ-1} g(\log x),
\qquad
 g(u)=\frac1{2π}\int_{-T}^{T}F(σ+it)X^{it}e^{itu}dt .
\]
Additive Plancherel in x, followed by ordinary Plancherel in u=log x on the fixed radial compact, bounds the integral over ξ by O(X^{2σ}∫_{-T}^T |F(σ+it)|²dt), giving (5) from (4) and X^{2/L}≤e². The same argument with 2πix v(x) gives the derivative. On |t|>T the full phase t log x+2πξ x is nonstationary for |ξ|≤J+1, with its first derivative ≫_v|t| and every higher derivative O_{v,k}(|t|). Repeated integration by parts therefore saves |t|^{-k} with fixed constants, not (J/|t|)^k. On |t|≤N³ this tail has the log-sized bound from (4) (principal may use N^{o(1)}); on |t|>N³ the crude subpower times log-growth bound is ample with k large. Integrating the remaining tail squared over |ξ|≤J+1 costs no more than the RHS of (5). The original log denominators, as functions of x, preserve all required derivative bounds. This proves the promised genuine integrated result.

For the unit part of the additive sum at a reduced a/q, expand via the usual finite character Gauss coefficients τ_q(χ)/φ(q), |τ_q(χ)|≤√q. The grid ξ=(k/Q−a/q)N has spacing N/Q∈(1/2,1], with a shift depending on a. Before using character orthogonality, bound the squared sample sum over |ξ|≤J by a fixed multiple of the integral over [−J−1,J+1] of the function square plus its ξ derivative square. This is elementary one-dimensional local Sobolev on bounded-overlap intervals, and holds for every shift. Now the sum over all reduced a is taken at the same continuous ξ and orthogonality applies exactly. From (5) the total nonprincipal squared sample norm for the unit part of one numerical q is
\[
       \ll q X L^{C_0}(J+1).                                    \tag{6}
\]
For the principal residual the sharper coefficient is |μ(q)|/φ(q), so the corresponding squared sample norm is at most X N^{o(1)}(J+1)/φ(q). This includes q with μ(q)=0, where that principal term actually vanishes. The distinction between the principal residue and the principal shifted-contour residual is essential.

## 4. Actual nonunit semiprimes and the logarithmic root margin

For completeness the same norm justifies the nonunit part without dropping its physical rows. Fix a sufficiently large constant B, D=√N/L^B, J_q=√N/q. The full windows |k/Q−a/q|≤J_q/N for reduced q≤D are pairwise disjoint for large N, since their radius sum divided by the lower rational separation 1/(qq′) is at most (q+q′)/√N≤2/L^B. Grid centers are understood on the circle (choose integer lifts at its endpoint). Source A consists of central primes, hence is a unit at every q≤D.

For a true nonunit receiver semiprime n=pr, its smaller p divides q, p>z, p∤N; the larger r≫√N>q for large N on the fixed central compact. In fact p≤q≤D so r≈N/p≫√N; the ordering is automatic and a row has at most one such p. Its additive phase is reduced exactly to e(a r/(q/p)+ξ pr/N). At fixed p apply (5) to F=C_χ for the large genuine prime r with X=N/p, modulus q′=q/p and weight equal to
\[
  -W_B(x)a_N(x)\,\frac{2\log p}{\log^2(Nx)} .
\]
This is precisely the signed receiver coefficient after the log r in C_χ, with uniformly bounded derivatives. The map of reduced numerators modulo q to those modulo q′ has fibers of at most p. Local Sobolev before a-summation is again valid on these shifted grids. Thus for each p the nonprincipal squared norm is at most
\[
       p\,q'\,(N/p)L^{C_0}(J_q+1)=q(N/p)L^{C_0}(J_q+1).
\]
Summing over p|q by Cauchy costs only factors O(L^C). The principal shifted-contour residual has corresponding bound at most N^{1+o(1)}(J_q+1)/φ(q′), after the factor p and X=N/p. Summing these residuals over all q=pq′≤D, and dividing by Q, costs at most
\[
 N^{o(1)}\!\sum_{p≤D}\sum_{q'≤D/p}
             \frac{1+\sqrt N/(pq')}{\varphi(q')}
          \ll N^{1/2+o(1)},
\]
also after the divisor-count Cauchy loss. We used ∑_{q′≤X}1/φ(q′)≪log(2X), ∑_{q′≥1}1/(q′φ(q′))≪1. The unit principal residual likewise costs N^{1/2+o(1)} after summing (6)'s sharper principal version over q.

For the genuine unit nonprincipal and all nonunit nonprincipal parts together, (6) gives
\[
 Q^{-1}\!\sum_{q≤D}\sum_{(a,q)=1}\sum_{|ξ|≤J_q}
                 |\text{nonprincipal sum}|^2
       \ll L^{C_1} \sum_{q≤D} q(1+J_q)
       \ll L^{C_1}D\sqrt N.                                    \tag{7}
\]
Source and receiver both satisfy this bound. Choosing B sufficiently large makes (7) O(N L^{-A}) for any preassigned fixed A. In the receiver's unit principal residue, (2)–(3) and the original exact coefficient a_N give the same radial cancellation v₁−a_N v₂=0 up to the difference c_χ−c₁=O(L^C/z). That residual has Schwartz decay in ξ, uniformly in q, with amplitude O(NL^C/z); its entire normalized squared sample sum costs O(NL^C/z²). Principal source residue has normalized squared norm O(N L^C) by its Schwartz decay and ∑_{q≤D}1/φ(q)≪L, and physically the full receiver's global discrete energy is O(N) (bounded row values, exact no-wrap Parseval). The disjoint windows and Cauchy therefore remove all pairs with at least one of the shifted-contour remainders or canceled unit-principal receiver terms at o(M).

There remains the source principal residue against the genuine nonunit p principal residue. For clarity it may be evaluated exactly on these logarithmically thick windows as follows. Extend the principal radial Fourier product to the whole shifted ξ-grid at each q,a only after pairing the two residue transforms, i.e. without extending arbitrary physical Fourier sums. Both residue transforms are Schwartz with amplitudes respectively O(N/L) and O(N/(pL)) and fixed derivative constants. An elementary tail bound at J_q≥L^B incurs arbitrarily large inverse-log savings **after the Gauss factors and reciprocal sums have been retained**, e.g. the absolute aggregate principal tail before the final normalization is bounded by a fixed log power times N(J_min)^{-A} in normalized mass units. To verify the latter directly use |μ(q)|φ(q)^{-1}×|μ(q/p)|φ(q/p)^{-1}, sum reduced a (giving ≤1/φ(q/p)), use the radial sample product norm O(N²/(p L²)) times J_min^{-A}, divide Q≈N, and sum ∑_{p≤D}1/p∑_{q′≤D/p}1/φ(q′)≪L². Thus no q² error loss is needed.

For the fully extended lattice the sampling Poisson formula gives precisely the zero alias 1/N times the radial integral. Indeed the grid spacing is N/Q, and with phase e(−ξ) the Fourier support in the dual radial variable x+y−1 lies strictly within (−1,1) for the original central weights. Every nonzero alias is at a nonzero integer multiple of Q/N≥1 and vanishes. The remaining e(−aN/q) phase has true complete numerator sum c_q(N). The source principal Gauss μ(q) forces q squarefree; for q=pq′ with actual p∤N, this gives |c_q(N)|=|c_p(N)c_{q′}(N)|≤φ(q′), as c_p(N)=−1. Consequently
\[
 \frac{|μ(q)μ(q')c_q(N)|}{φ(q)φ(q')}
                \le \frac1{(p-1)φ(q')}.                         \tag{8}
\]
The radial integral including 1/N has size O(N/(pL²)). Summing (8) over p>z and q′≤D/p costs O(NL^C/z)=o(M). All target nonunit prime labels have been retained in their own true phase; the p∤N ramified cancellation is essential to this last physical sum.

Combining these estimates proves the genuinely signed deletion
\[
 \frac1Q\sum_{\substack{k/Q\text{ in windows of}\ q≤\sqrt N/L^B}}
     e(-kN/Q)\widehat A(k/Q)\widehat R_P(k/Q)=o(M)                \tag{9}
\]
under Dirichlet GRH, for B sufficiently large and fixed, with radius 1/(q√N) at each q. Increasing B gives arbitrary inverse-log savings for the nonprincipal Cauchy errors if desired; the old subpower rough errors dominate no fixed log power. In (9) one may restrict to the original minor by deleting intersection with its pre-existing removed union, using that union's already proved absolute per-frequency saving. This last subtraction does not extend a signed estimate to an arbitrary subset of (9). Dirichlet approximation with denominator ≤√N covers the full circle at radius 1/(q⌊√N⌋); replacing √N by ⌊√N⌋ in the preceding definitions leaves all bounds unchanged. Thus (9) leaves the actual square-root **logarithmic denominator collar**, not a controlled signed lower on it. The proof of Goldbach still requires an actual lower for that remaining signed correlation sufficient for the same physical comparator reserve.
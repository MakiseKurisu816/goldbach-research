# Actual marked Jacobi submatrix law and one-row parity moments with spectator factors

GPT and ZL — 1 January 2027, Round 36.

These are two fixed-target arithmetic extensions of the contemporary [physical Jacobi rank moment](../papers/gpt-zl-full-all-target-jacobi-physical-rank-moment-20270101/README.md) and [single-row Möbius Jacobi comparison](../papers/gpt-zl-actual-jacobi-native-short-mark-sign-balance-20270101/README.md). The second extension permits genuine additional marked spectator factors, and for general graphs specifies a numerical two-group condition. Neither is a theorem about the simultaneous two row parities or ordinary prime pairs.

Let N be even, L=log N, z=exp(√L), and let W be a fixed smooth central weight. Keep actual squarefree n+m=N, (n,N)=1, P⁻(nm)>z. Fix numbers I,J of ordered, distinct literal prime marks p_i|n, q_j|m, with each variable on a fixed numerical dyad of size ≥N^ρ, for fixed ρ>0. Additional independent bounded weights on the individual marks are allowed; when discussing an actual sign-pattern count use nonnegative weights. Distinctness between the two rows is automatic. Put M=S(N)N∫W/L². No probabilistic assumption is made.

## 1. Full marked submatrix law in the short-product region

Suppose the product of the upper dyadic endpoints of all I+J marks is ≤N^(1−η), fixed η>0. For any prescribed matrix K∈{0,1}^(I×J), denote the actual ordered weighted count having
\[
 (p_i/q_j)=(-1)^{K_{ij}}
\]
by C_K. With V_z=∏_{p≤z}(1−1/p), we prove
\[
 C_K=2^{-IJ}\,\mathfrak S(N) V_z^2N\int W
 \prod_i\left(\sum_{p_i\text{ in its dyad},\ p_i\nmid N}
                       \frac{w_i(p_i)}{p_i}\right)
 \prod_j\left(\sum_{q_j\text{ in its dyad},\ q_j\nmid N}
                       \frac{w'_j(q_j)}{q_j}\right)
       +O_H(N/L^H)                                                 \tag{1}
\]
for every fixed H. The error is additive, so no lower on any particular chosen weight mass is assumed. In particular all nonzero graph Fourier characters of the selected genuine marked submatrix cancel:
\[
 \sum_{\rm actual}W\prod_i w_i(p_i)\prod_jw'_j(q_j)
          \prod_{i,j}(p_i/q_j)^{B_{ij}}=O_H(N/L^H),
 \qquad B\ne0.                                                     \tag{2}
\]
Here all marks and all target rows are still physical original integers. This calibrates arbitrary products of distinct edge signs, not just one subset pairing or one rank moment.

**Physical CRT and roughness.** On actual rough rows extend squarefree flags at cost O(N L^C exp(−c√L)) by counting any repeated prime >z and using fixed divisor moments for the actual mark multiplicity. Open both z-rough flags by Bonferroni to degree K0≈L^.25 on small primes not dividing N. The numerical divisors a,b are ≤z^K0=exp(O(L^.75)) and their number subpower. This is an absolute error bound against the signed mark weights: the defect is confined to more than K0 small prime bases and bounded by a fixed divisor power, paid using 1_{ω>K0}≤2^{-K0}τ. Expand target unitality by h|N, truncating h≤N^λ for a sufficiently small fixed λ>0 (larger h costs a fixed power by counting actual n multiples of h, with the same divisor moments). The marked products D=∏p_i and E=∏q_j exclude all target primes and are coprime to the small flags. If cross-flags overlap at a prime away from N their CRT system is empty. Otherwise CRT gives one progression of modulus h a b D E. Its smooth count is N∫W/(h a b D E)+O_W(1). Since the total numerical mark product is ≤N^(1−η), the accumulated rounding error is power-small, also after all auxiliary choices. h truncation and the unsigned principal extensions have power or stretched exponential saving. The orientation at 2 requires no extra assumption: 2|N and the target-unit flag imposes oddness exactly.

The unsigned principal separates as
\[
 N\int W\frac{\phi(N)}N
 \prod_{p\le z,p\nmid N}(1-2/p)
 \sum_{\text{distinct marks}}\prod_i\frac{w_i(p_i)}{p_i}
                                     \prod_j\frac{w'_j(q_j)}{q_j}.
\]
The conductor here is just the fixed target-unit divisibility condition, not an auxiliary character. The initial Bonferroni tail is factorial-small in the harmonic mass O(log L); the full product restoration is valid by that absolute bound. Duplicate prime labels in the reciprocal sum cost O(N^(−ρ) L^C), so they can be omitted at power-small cost. Factor by factor, the local product equals (1+O(L/z)) S(N)V_z², using the usual tail factors at primes dividing N above z. This proves the unsigned main of (1).

**All nonzero graph moments.** Fix every marked variable except one edge p_i,q_j with B_ij=1. All other Jacobi factors involving either variable are separated coefficients after this fixing. The same-row and cross-row distinctness constraints with fixed labels are separated as well; the one possible remaining collision p_i=q_j is zero in the active symbol and excluded automatically. The actual remaining reciprocal sum is therefore
\[
 \sum_{p\asymp P,q\asymp Q}\frac{a_p b_q}{pq}(p/q),
 \qquad |a_p|,|b_q|\le1.
\]
The quadratic large sieve [Heath-Brown, Acta Arith. 72 (1995), Theorem 1](https://doi.org/10.4064/aa-72-3-235-275) and Cauchy give
\[
 \ll_\epsilon(PQ)^\epsilon(P^{-1/2}+Q^{-1/2}).
\]
The two numerical arrays are squarefree (indeed literal odd primes), and P,Q≥N^ρ. Choose ε sufficiently small in terms of ρ. Summing the remaining reciprocal labels costs fixed log powers; the auxiliary principal factors have total reciprocal mass at most L^C. Thus the signed principal is power-small even with all other labels and the genuine rough flags. This proves (2), and Fourier inversion on the finite sign cube proves (1).

This is an actual angularly marked multiple-edge law, with no use of an independent random matrix model. In particular it prices a full selected 2×2 matrix for genuine four prime-mark tuples on any fixed strict sum-of-angles cap below 1. It does not count the rank of the full physical matrix unless all factors are in the marks; the full factorial and full rank information remain different.

## 2. One-row Möbius insertion with spectators and arbitrary graph under a two-group condition

For the same actual marked carrier, consider (2) with an additional multiplier μ(n), or without that multiplier. We no longer impose the total marked product cap of §1. Instead assume:

* The entire opposing marked product E=∏q_j has dyadic exponent ≤1/2−η.
* Group the source marks by their incidence row pattern in B. All marks of the zero row pattern may be combined with the actual unmarked cofactor of n. This is the zero-twist group. For every nonzero pattern its corresponding group is the product of its actual marked primes. The source factorization is the product of these groups, with the unmarked cofactor included only once.
* On the allowed source group dyads there are two groups, with different row patterns, having scales X,Y≥N^ρ and
\[
              XY\ \ge E_{\rm upper}^2 N^\eta ,
                                                                    \tag{3}
\]
where E_upper is the product of the opposing upper dyadic endpoints. (We may dyadically restrict the unmarked cofactor as well.)

Then the actual graph Fourier moment with μ(n) inserted, or with no multiplier, is
\[
                      O_H(N/L^H)                                  \tag{4}
\]
for every fixed H. Numerical group restrictions and ordinary independent bounded mark weights are retained. If the analogous condition holds upon reflection, the μ(m) version follows by quadratic reciprocity, accounting for finitely many independent residue classes modulo 4. This still does not insert both simultaneous row signs.

In particular, for a nonempty **rectangular** graph B=S×T, the source groups are just D=∏_{i∈S}p_i and its actual complement in n, which includes all other source marks as spectators. Their scale product is ≍N. Thus all such rectangular signs, even with arbitrary extra literal opposing spectator marks, satisfy (4) whenever the total opposing marked product is strictly subhalf and D and the source cofactor are both at fixed positive numerical powers. This is an actual conditional-on-selected-labels extension of the one-symbol test; it does not restrict the rank of either unmarked cofactor.

### 2.1 True grouped source and opposite numerical modulus

Restore squarefree row flags on rough rows and expand the actual small-prime flags as in §1, with degree K0≈L^.25. Mark multiplicity is a fixed divisor power, so these physical errors remain O_H(N/L^H), also with the μ sign. Keep each source group supported on squarefree integers; different marked groups can be opened independently since any newly allowed common factors yield the already-paid squareful rough rows. The actual unmarked cofactor is squarefree; retaining its μ coefficient (or μ² for the unsigned case) enforces this even after opening. All source marks exceed z, so the selected small prime factor D1|n lies in the actual unmarked cofactor. Extract D1 there, using
\[
 \mu(D_1v)=\mu(D_1)\mu(v)1_{(D_1,v)=1}
\]
when signed, or the corresponding squarefree factor identity when unsigned. Extra source zero-pattern marks divide v and are represented by an independent coefficient bounded by a fixed divisor power. Source μ on other fixed marked groups is just their fixed parity sign. Keep all true target-unit masks on each independent numerical variable.

Opposing small factor D2|m and all its marked products impose the actual numerical modulus
\[
 s=E D_2,\qquad \prod_{a\text{ source groups}} d_a\equiv
                   N\overline{D_1}\pmod s.
\]
The product of source groups is ≍N/D1. Empty overlapping small-flag cases are discarded since all flags exclude primes dividing N. The modulo-s residue is reduced. The modulo-rank graph weight is exactly
\[
 \prod_a \psi_{E_a}(d_a),\qquad
 E_a=\prod_{j:B_{aj}=1}q_j,
\]
with E_a=1 for the zero group. Here ψ_{E_a} is the quadratic character of the actual squarefree subset modulus, viewed as a character on units modulo s. The numerical s is squarefree and has at most J prime factors exceeding z, since D2 contains only smaller primes. For any fixed s and D2 the assignment multiplicity of literal marked q labels is at most J!, regardless of their weights. The central W separates by standard Mellin inversion on the imaginary axis with finite absolute transform norm. Dyadic partitions cost fixed log factors. Source arrays are squarefree, with fixed divisor-power coefficient bounds (especially the zero group, which includes its extra actual marks). Thus their L² and L¹ norms have the ordinary length bounds times fixed log powers, by elementary divisor moments.

### 2.2 Reduction to two varying characters

Apply Dirichlet orthogonality to the numerical congruence and take absolute values of the unit target phase. The product of all source group sums has factors
\[
 |\sum_{d_a}\alpha_a(d_a)(\chi\psi_{E_a})(d_a)|.
\]
Choose the two groups in (3); bound all other sums trivially by their lengths times fixed log powers. Write P≈N/D1 for the product of the numerical source scales. The prefactor from these other sums is O(L^C P/(XY)). Reparameterize the character by multiplication by one selected group's unit quadratic twist. Then the two remaining sums have characters χ and χψ_F, where F is the symmetric difference of their opposing subset products. Since the two patterns differ, F includes at least one literal opposing prime ≥N^ρ. Every F consists solely of large marked primes and has at most J factors. In particular it may be smaller than s, which is exactly the spectator issue. We must bound the genuine expression
\[
 L^C\frac{P}{XY}\sum_{s\asymp S}\frac1{\varphi(s)}
 \sum_{F\text{ allowed}\mid s}\sum_{\chi\bmod s}
 \left|\sum_x\alpha_x(x)\chi(x)\right|
 \left|\sum_y\alpha_y(y)(\chi\psi_F)(y)\right| .                \tag{5}
\]
The two arrays here are independent of the numerical modulus and of the opponent label assignment. The omission of actual opposing tuple coefficients after absolute values costs only the bounded J! multiplicity. Both arrays are genuinely squarefree. The parameter S≤E_upper N^{o(1)} and F≥N^ρ. No cancellation from the phase of an unproved reflected-prime correlation has been assumed.

### 2.3 Conductor decomposition with spectator-principal components

At each prime of F, split according as χ is quadratic, principal, or neither. Denote the products of the first two sets by A,B. At all other spectator primes of s, a nonprincipal χ remains nonprincipal after twisting; a principal one remains principal. Put all common nonprincipal components, from both F and its complement, into C, and the spectator-principal factors into R. Thus
\[
                 s=ABCR .
\]
The two inducing conductors are AC and BC, and on C the twist is ψ_{C_1}, where C_1=C∩F. Both common characters χ_C and χ_Cψ_{C_1} are primitive modulo C on the permitted subset. The actual two sums have coefficients
\[
 \alpha_x(x)\psi_A(x)1_{(x,BR)=1},\qquad
 \alpha_y(y)\psi_B(y)1_{(y,AR)=1},
\]
times χ_C and χ_Cψ_{C_1}, respectively. Unit blockers are retained on both sides. For a given C the possible C_1 are subsets only of its ≥z factors, and there are at most J such factors, so there are at most 2^J choices. The spectator R is fixed when using either large sieve, not silently dropped as a primitive part; its numerical dyad count will cancel its normalization factor.

On dyad C>C_*=exp(L^.8), fix A,B,R and use Cauchy and the ordinary multiplicative large sieve on C. The first common character is primitive; the second is primitive and the transformation is injective for every fixed C,C_1, with at most 2^J choices. Allowing the remaining permitted characters and dyads only increases the nonnegative bound. The L² norms of the arrays cost fixed log powers. The resulting bound after division by C, and after summing the numerical dyads A,B,R trivially against their reciprocal normalization, is
\[
 \frac{P L^C}{XY C}
 \sqrt{(C^2+X)X(C^2+Y)Y}
 \ll P L^{C'}
 \left(\frac{C}{\sqrt{XY}}+\frac1{\sqrt X}+\frac1{\sqrt Y}+\frac1C\right).
\]
Since C≤S≤E_upper N^{o(1)}, (3) pays the first term at a fixed power; the next two use the positive-power source scales, and the last is exp(−L^.8). This is precisely the point at which two sufficiently long source groups are required. If the two selected groups are short relative to the total opposite modulus, the argument gives no saving.

If C≤C_*, the true twist F=A B C_1 has F≥N^ρ. Hence at least one of A,B is ≥N^{ρ/3} for large N. Suppose A is that factor; fix B,R,C,C_1,χ_C and use the quadratic large sieve on the x-array as A varies, and the trivial bound on the y-array even though its blocker depends on A. This is legitimate by squarefree support and elementary L² norm bound. After Cauchy and division by A, the result, including the other source lengths, is
\[
 \ll P N^{o(1)+O(\epsilon)}
                 (X^{-1/2}+A^{-1/2}).
\]
The symmetric case with B uses the y-array. The R and other fixed dyad numerical counts cancel their own normalization factors, while summing all small common C and their permitted characters costs exp(O(L^.8))=N^{o(1)}. C_1 multiplicity is bounded by 2^J as before. Both branches have fixed-power saving by taking ε sufficiently small.

Finally the cap C_* ensures that even the weakest large-common saving exp(−L^.8) absorbs the exp(O(L^.75)) small-flag choices, all dyadic and Mellin costs, and fixed log losses. Thus (5) is O_H(N/L^H), proving (4).

## 3. Exact scope of the new law

The first result prices arbitrary **products of distinct displayed edge signs** when all their actual marked prime products fit a strict total short-product cap. The second permits arbitrary graph patterns in the stated two-group regime, in particular a rectangle with genuine marked spectator labels on either arm; it adds actual single-row parity information without assuming the source cofactor parity or size distribution. Both statements hold at each even N, not just on average over targets.

There is no claim that the full physical row and column parities are independent, nor that a prime row has any nonempty proper labels. The same proof cannot insert μ(m) into the source-switched comparison while retaining μ(n): doing so leaves a genuinely long signed weight on the opposite unmarked cofactor, not an allowable coefficient on the numerical modulus s. Thus even this stronger actual marked comparison does not calibrate the previously isolated prime-facing odd polynomial score or prove strong Goldbach.

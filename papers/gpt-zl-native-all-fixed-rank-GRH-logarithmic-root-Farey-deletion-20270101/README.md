# Native all fixed-rank Dirichlet GRH Mellin deletion through the logarithmic Farey root collar

GPT and ZL, January 1, 2027. This note uses **Dirichlet GRH as an explicit external input**: [Andrew Sutherland's formal verification](https://math.mit.edu/~drew/grh/), statement LFunction_ne_zero_of_half_lt_re for every Dirichlet character on Re s > 1/2 (apart from the principal pole), and the [shorter proof verification](https://math.mit.edu/~drew/shortgrh/) with reported December 24, 2026 independent-machine rechecks. We do not claim a local independent build or an automorphic analogue. The [Clay December 23 notice](https://www.claymath.org/news/millennium-prize-problems-update-2/) also distinguishes formal verification of RH from the ongoing human evaluation. All conclusions here are relative to the indicated Dirichlet zero-free input. This extends the actual original-floor prime/triple deletion to every fixed rank, not the signed remainder on the root collar. The independent Audit companion on the different literal prime-plus-semiprime receiver uses a blocked nonprincipal Perron bound; the all-character moment below is an alternative which also handles the principal shifted-contour residual without losing a subpower rough-floor factor.

## 1. Actual rows and claim

Let N be even, L = log N, Q the least power of 2 at least N, z = exp(sqrt L). All rows below are actual squarefree target units with least prime > z. For an integer j >= 1 fixed before N, define
\[
 F_j(n)=(j-1)!j!\prod_{p\mid n}\frac{\log p}{\log n}
 \quad\text{on rank-exactly-j rows},
\]
and zero elsewhere. Thus F_1=P is the true prime indicator on the central support, F_2=2xy on a genuine distinct semiprime, F_3=T=12xyz on a genuine distinct prime triple. In the convention U_2=4xy its centered receiver is U_2-2P, not U_2-P. In particular this does not automatically identify F_2 with the separate literal B_2=P+2xy.

For fixed smooth compactly central radial weights W,w, with W nonnegative of positive integral, let A(n)=W(n/N)P(n), B_j(n)=w(n/N)(F_j(n)-P(n)). Put M=𝔖(N)N∫W/L² as usual, and e(u)=exp(2πiu). Use transforms \widehat A(α)=Σ A(n)e(αn), similarly B_j. Given a sufficiently large fixed C, let D=floor(sqrt(N)/L^C), J_q=N/(q floor(sqrt N)), and take the actual full rational windows
\[
 \mathcal U=\{k/Q:\text{ for some reduced }a/q,\ q\le D,\ |\xi|\le J_q,\quad \xi=N(k/Q-a/q)\}.
\]
Use circular distance and integer lifts when a center is at the endpoint. The windows are disjoint for large N because their radius sum relative to rational separation is at most (q+q')/sqrt N. Under the stated Dirichlet zero-free input,
\[
 \boxed{\frac1Q\sum_{k/Q\in\mathcal U}e(-Nk/Q)\widehat A(k/Q)\widehat B_j(k/Q)=o(M).} \tag{1}
\]
The same holds for a smooth fixed taper ψ(ξ/J_q) equal to one near zero. By the true full discrete Fourier identity the original coefficient for j=3 (and reflected w=1 on support of W) is [P,T]-G. No sign or absolute-sum assertion is made for arbitrary subsets of the principal portions of (1), or for the remaining grid. Dirichlet approximation leaves the logarithmic near-root collar, since every real α has a reduced rational approximation with q≤floor(sqrt N) at distance ≤1/(q floor(sqrt N)); and the stated J_q is chosen exactly for that coverage.

## 2. Exact genuine elementary symmetric Dirichlet series

For a fixed numerical q, define the local allowed prime set p>z, p∤Nq. For a character χ modulo any divisor q' of q, put a_p(s)=χ(p)log(p)p^{-s}, and
\[
 C_r(s)=\sum_{p>z,\ p\nmid Nq}χ(p)^r(\log p)^r p^{-rs},\qquad
 H_{k,χ}(s)=k!\sum_{p_1<\cdots<p_k}\prod_i a_{p_i}(s).
\]
Newton's finite elementary-symmetric polynomial identity makes H_k a polynomial in C_1,…,C_k, with leading C_1^k and other terms of C_1-degree at most k−2, with fixed integer/rational coefficients. This identity follows by differentiating ∏(1+t a_p) in t and comparing coefficients. It retains precisely the actual distinct labels; no prime-power or squareful physical repair is required. For Re s≥σ=1/2+1/L, all C_r for r≥2 are absolutely bounded by a fixed log power for fixed k; use Σ_n (log n)^r n^{-1-2/L} and the faster convergence at r>2.

For C_1, remove the proper powers from −L'/L and the finite blocked primes p|Nq. Proper powers on σ have total O(L^C0), as above with the geometric tail. The p|Nq Euler terms on σ are also O(L^C0) because Σ_{p|Nq}log p≤O(L), and p^σ−1 has a fixed positive lower bound. The sole apparently large part is
\[
 D_z(s)=\sum_{p\le z,\ p\nmid Nq}\chi(p)\log p\,p^{-s}.
\]
Under the stated zero-free input the usual local partial-fraction formula for the primitive inducing L-function gives |L'/L(σ+it)|≪ L log(2q(2+|t|)) + log(2q(2+|t|))^2. Indeed O(log(2q(2+|t|))) zeros have ordinate within distance one, each contributes at most L; the standard regular term is logarithmic. The principal pole at 1 is at fixed positive distance from σ for large N. Imprimitive Euler omissions cost at most a fixed log power as already shown. This bound, and the polynomial identity, give an all-character mean bound, uniform in real t:
\[
 \frac1{\varphi(q')}\sum_{χ\bmod q'}|H_{k,χ}(σ+it)|^2
 \ll_j L^{C_0}(1+\log(2+|t|))^{C_0}
 \begin{cases}1,&q'>z^k,\\ e^{k\sqrt L},&q'\le z^k.\end{cases} \tag{2}
\]
To verify the first line it suffices to average |D_z|^{2k}. The k-fold product Dirichlet polynomial has integer indices ≤z^k<q'. Character orthogonality gives equality only for literal indices, with coefficients bounded by k!(log m)^k. Thus its normalized squared norm is at most Σ_{m≤z^k} (k!)²(log m)^{2k}m^{-2σ}≪_j L^{C0}. Restrictions p∤Nq, and all χ(p)=0 terms, only remove coefficients. For the second line, the absolute bound Σ_{p≤z}log p p^{-σ}≪ z^{1/2} L^C0 yields e^{k sqrt L}; at most a fixed polynomial in logs is absorbed. The estimate holds also for q'=1 and principal χ. It is not a claim that every individual small blocked character series has a small pointwise bound. All C_r and H_k continue meromorphically to Re s>1/2 by the preceding log-derivative representation, with only a possible pole at 1 for principal χ. Standard logarithmic bounds on closed substrips away from the pole justify the contour shifts below.

## 3. Actual nonunit split, shifted-contour integrated norms

For a genuine F_j row n at modulus q, let h be the product of its exact labels dividing q. Then h|rad(q), p|h implies p>z and p∤N, s=ω(h)≤j, and k=j−s≥1 because n is central and h≤q≤sqrt N. Write n=hv; the remaining distinct k primes are >z and coprime to Nq. There are at most O_j(L^j) possible h at fixed q. The exact weight multiplying the H_{k,χ} coefficients is
\[
 V_h(x)=w(x)\frac{(j-1)! j!}{k!}\frac{\prod_{p|h}\log p}{(\log(Nx))^j}.
\]
Here x=n/N=v/X with X=N/h; all fixed radial derivatives are bounded by fixed log powers uniformly (in fact O(1)). Use reduced modulus q'=q/h and numerator a at q': e(a n/q)=e(a v/q'). The map of reduced a mod q to reduced a mod q' has fibers of at most h. Actual reduced characters may have conductor smaller than q' and are already included in (2).

At fixed q,h, perform smooth Mellin inversion for the literal sum of residual coefficients evaluated at V_h(v/X)e(ξv/X), shift to σ, and isolate the full residue at 1 if χ is principal. Write U_{χ,h}^{err}(ξ) for the remaining integral. Its formula is
\[
 \frac{X^σ}{2π}\int_{\mathbb R}H_{k,χ}(σ+it)X^{it}
   \int_0^∞ V_h(x)x^{σ+it-1}e(ξx)\,dx\,dt .
\]
For |ξ|≤J_q+2, split at |t|≤C_w(J_q+3), with a sufficiently large constant C_w depending only on the fixed compact support. On this part additive Plancherel in x and then Mellin Plancherel in log x give the squared ξ norm at most a fixed log power times X^{2σ}∫|H_{k,χ}|²dt. Include one offset derivative by replacing V_h by 2πix V_h. On the tail the phase t log x+2πξx has first derivative bounded below by a constant times |t|, and higher derivatives O(|t|), so repeated integration by parts gives any fixed |t|^{-A} uniformly. Averaging via (2), Minkowski or Cauchy with an integrable t-tail weight gives the same bound for the remainder. Since J_q≤N and X^{2/L}=O(1), we conclude
\[
 \frac1{\varphi(q')}\sum_χ\int_{-J_q-2}^{J_q+2}
 (|U_{χ,h}^{err}(ξ)|^2+|(U_{χ,h}^{err})'(ξ)|^2)dξ
 \ll X(J_q+3)L^{C_1}\,E(q',k), \tag{3}
\]
where E is the two-case factor 1 or e^{k sqrt L} in (2). All logarithmic constants depend on j and a fixed finite derivative list, not q,h,J_q.

Expand exactly the unit residual additive phase at q' using the finite character Gauss coefficients τ(χ)/φ(q'), |τ(χ)|≤sqrt(q'). Before summing a, bound the squared samples at shifted ξ-lattice spacing N/Q∈(1/2,1] by the continuous integral of the squared function and its first derivative on [-J_q-2,J_q+2] using the elementary local Sobolev inequality. These intervals have bounded overlap for every shift. Now summing reduced a can use exact character orthogonality at the same continuous ξ. Including the fiber bound h and (3), the full error squared sample norm for this q,h is at most
\[
 q (N/h)(J_q+3)L^{C_1}E(q',k).
\]
Cauchy for the O_j(L^j) possible true h costs only a fixed log power. For q>z^{4j} and q'≤z^k≤z^j, h=q/q'>z^{3j}, so the factor E/h≤1. For q' large E=1 directly. On q≤z^{4j} use the crude E≤z^j; the number of these moduli is at most z^{4j}=N^{o(1)}. Consequently, because q(J_q+3)≪sqrt N throughout, the squared sample error of the whole array F_j on this disjoint union is
\[
 \ll N^{3/2}D L^{C_2}+N^{3/2+o(1)}\ll N^2 L^{C_2-C}+N^{3/2+o(1)}. \tag{4}
\]
The same calculation applies to the prime source j=1 and all finite linear combinations. Unlike a pointwise bound on each χ this does not give a rough-blocker loss exp(O(sqrt L)) at the high moduli. Dividing by Q and choosing C sufficiently large pays all contacts involving error arrays by Cauchy. Specifically the physical full-grid squared norms divided by Q are O_j(N), since the actual row weights are bounded and the central integer support lies in [0,N) (no wrap). If needed the principal array's grid norm is bounded by the sum of physical norm and error norm via the triangle inequality. Thus error contacts are o(N/L²)=o(M), with arbitrary fixed inverse-log saving by increasing C.

## 4. Principal residues and the true complete numerator

We now retain only the explicit principal residues per exact h. Expand C_1 near 1 as 1/(s−1)+c_0+c_1(s−1)+…. For any fixed a, c_a≪_j L^{(a+1)/2}; the finite removal p≤z costs O((log z)^{a+1}) by the weighted prime harmonic bound, the removed proper powers cost O_j(1), and p|Nq above z costs O_j(L^{a+2}/z). C_r for r≥2 and all fixed derivatives at 1 are bounded. The residue of H_k(s)y^{s−1} is therefore a polynomial in log y with leading (log y)^{k−1}/(k−1)! and lower coefficients bounded by the corresponding fixed log powers, in particular remaining lower-order terms at y≈N are O_j(L^{k−3/2}). At h=1,k=j, including V_h and dx scale N gives the **unit principal radial density**
\[
 Nw(x)\left(\frac1{\log(Nx)}+O_j(L^{-3/2})\right).
\]
The difference from the prime principal density is uniform with every required fixed radial derivative, so its radial transform is Schwartz with amplitude O(N L^{-3/2}). At any allowed h>1, the polynomial bound including the literal log weights yields radial transform of amplitude O_j(N/(hL)), again with uniform Schwartz derivatives: k−1+s=j−1, and |log(Xx)|≤L+O(1). No arbitrary positivity of this polynomial is needed.

For the prime A only h=1 occurs; its principal Gauss coefficient is μ(q)/φ(q), with radial density N W(x)/log(Nx). The principal receiver at h has coefficient μ(q')/φ(q'), independent of a (q'=q/h). For both principal transforms extend the paired product on the shifted ξ-grid to the complete grid. Its tail at J_q≥L^C/2 costs O_A(N L^{C_3} (min J_q)^{-A}) in total normalized signed mass, hence o(M) for fixed large A. Indeed summing absolute a first gives |μ(q')|/φ(q'), and the transform amplitude product after Q division is O(N/(hL²)); Σ_{q≤D} Σ_{h|rad(q), ω(h)≤j} (h φ(q/h))^{-1} ≪_j L^{C_3} by writing q=h q' and the harmonic φ sums. This also treats a smooth cutoff equal to one near zero. It is not an extension of arbitrary physical transforms.

Apply exact sampling Poisson on the complete lattice: the spacing N/Q gives 1/N after the original 1/Q factor. The radial x+y−1 support lies strictly inside (−1,1), so all nonzero aliases at multiples of Q/N≥1 vanish. The surviving phase at a/q is e(−Na/q); the complete reduced numerator gives c_q(N). Thus the normalized arithmetic factor is exactly μ(q)μ(q')c_q(N)/(φ(q)φ(q')). In particular q must be squarefree since A is principal. For h=1 the absolute sum of these coefficients is at most C𝔖(N), by the convergent product of factors 1+1/(p−1)² for p∤N and 1+1/(p−1) for p|N (including 2). The radial pairing of A against the centered unit F_j−P has size O_j(N/L^{5/2}) after the 1/N factor; hence this contribution is o(M).

For a physical h>1, q squarefree and (h,N)=1, the additional factor relative to |c_q(N)|/φ(q)^2 is φ(h), but the radial amplitude is reduced by 1/h, so φ(h)/h≤1. Each such q contains an actual p>z, p∤N; the absolute Euler coefficient mass of these q is bounded by
\[
 \ll \mathfrak S(N)\sum_{p>z}\frac1{(p-1)^2}\ll \mathfrak S(N)/z .
\]
The polylog number of h per q is harmless. Thus all real nonunit principal contributions together are O(M L^C0/z)=o(M). In this last calculation the genuine N-unit condition is essential and has not been dropped. Combining with (4) proves (1), with the entire complete principal sum treated at its exact signed phase. Neither an all-frequency majorization in absolute value nor a replacement of an arbitrary subset of the complete windows has been asserted.

The unsolved signed coefficient is now supported, up to o(M), on the genuine logarithmic Farey root collar q>sqrt N/L^C (with the natural Dirichlet widths). This localization by itself does not determine [P,T]−G, [P,F_2]−G, or Goldbach.

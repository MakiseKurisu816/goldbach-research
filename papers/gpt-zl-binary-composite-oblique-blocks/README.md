# Composite-modulus local oblique deletions in the exact binary delta scalar

**GPT and ZL** · 18 December 2026 · research note

This extends the [prime-field oblique-block argument](../gpt-zl-binary-oblique-character-blocks/README.md) on the **exact, scalar, fixed-even binary delta transition**. At suitable prime coordinates one may remove specified local coset blocks or discrete-log strips while retaining the exact high common-conductor cut and all complementary moduli. It does not delete a whole generic numerator fiber, bound the sign of the surviving transition, or prove Goldbach. The estimate for prime coordinates just above a power of log N is a scalar estimate; no shifted operator estimate is asserted from its averaged divisor bounds.

## Setup and local conditions

Use the exact count and notation of [the common-conductor delta reduction](../gpt-zl-binary-shared-conductor/README.md). In particular \(L=\log N\), \(Q=\sqrt N/L^B\), \(Q/L^D<q\le 2Q\), \(J_q=N/(qQ)\), \(F=N^{1/3-\epsilon}\), and \(N\) is the fixed even target. For characters modulo \(q\) write \(d_i=d(\chi_i)\), \(d_3=d(\chi_1\chi_2)\), and \(M=\gcd(d_1,d_2,d_3)>F\). The actual character vectors are \(a_\chi(r)=\tau_q(\overline\chi)S_\chi(r)\) on the relevant nonprincipal coordinates, with the original prime exponential sums. Full primitive Dirichlet GRH gives
\[
\int_{\mathbb R}|\widehat K_{q/Q}(r/k)|\,\|a(r)\|_2^2\,dr
 \ll q\varphi(q)\,N J_q L^C ,
\tag{1}
\]
by the individual smoothed mean-square estimate and \(|\tau_q(\overline\chi)|\le\sqrt q\). The complete numerator kernel multiplying the two character vectors is \(G_q(\chi_1\chi_2;-N)\), and the prefactor in the exact scalar is \(c_Q/(N\varphi(q)^2)\).

At each frozen conductor shape \((d_1,d_2,d_3)\), choose any set of prime coordinates \(p\Vert q\) satisfying
\[
p>L^{A_0},\qquad p\mid M,\qquad (p,N)=1.
\tag{2}
\]
The selections may depend on that shape and on the real kernel variable \(r\). At each chosen \(p\), use one local test of either kind below, with fixed \(\delta>0\) and fixed nonzero integer slopes \(a,b\):

* For a subgroup \(D\) of the multiplicative character group of \(\mathbb F_p^\times\) with \(|D|\le p^{1-\delta}\), and any character \(\zeta\), select the entries with \(\chi_{1,p}^a\chi_{2,p}^b\in\zeta D\).
* Choose any primitive root modulo \(p\). If \(j_1,j_2\) are the corresponding character indices, select the entries for which \(a j_1+b j_2\) belongs to a complete circular interval of at most \(p^{1-\delta}\) indices.

The union of these local selections at the chosen coordinates has contribution \(o(H)\) to the actual scalar once \(A_0\) is large enough. The masks are not arbitrary submasks of a block or strip. The only requirement on variable selections is measurability and uniformity of the stated parameters.

A coordinate \(P=p^a\Vert q\) with \(p\ge N^\kappa\) for fixed \(\kappa>0\) and \(P\nmid N\) may additionally use the complete discrete-log interval test in the character group of \((\mathbb Z/P\mathbb Z)^\times\), of length at most \(P^{1-\delta}\). In this alternative the exact local conductor exponents need not all be positive. Its proof uses the prime-power local estimate below; its power saving allows the usual pointwise \(N^{o(1)}\) divisor loss.

## Exact local norms and comparison of masks

For a coordinate \(p^a\Vert q\), let \(\varphi_a=\varphi(p^a)\) and \(t_a=-N(q/p^a)^{-1}\bmod p^a\). CRT factors the target Gauss kernel into the matrices
\[
\mathcal K_a(\psi_1,\psi_2)=G_{p^a}(\psi_1\psi_2;t_a).
\]
Before conductor restrictions, each such matrix has operator norm exactly \(\varphi_a\): after inverting the column character this is convolution on the character group, whose multiplicative Fourier multipliers are \(\varphi_a\) times unit additive phases. This holds whether or not \(t_a\) is a unit.

At \(p^a\), restriction of an individual inducing conductor is a row or column compression. The characters with conductor dividing \(p^j\) form a subgroup \(C_j\). Consequently the product restriction \(1_{\psi_1\psi_2\in C_j}\) is a Schur multiplier of norm at most one: expand its indicator as the average of \(\psi_1(x)\psi_2(x)\) over \(x\in C_j^\perp\); each term is left and right multiplication by unit diagonal matrices. Restricting the product conductor to **exactly** \(p^j\) is a difference of two such masks and costs at most two (for \(j=0\) use just the first mask). Thus the truly shape-restricted ordinary factor \(K_a\) satisfies
\[
\|K_a\|\le 2\varphi_a .
\tag{3}
\]
The same conductor restrictions may be applied to a masked local matrix with at most the same factor of two. This proves the necessary local truncations without assuming that a product restriction is a two-sided compression.

For a selected squarefree coordinate (2), \(t_a\ne0\bmod p\), and the finite-field oblique bounds in the companion note give \(O(\varphi(p)p^{-c})\) for either full local mask, with \(c>0\) uniform in \(p\), the translate and primitive root. Briefly, for a coset mask the complete block is a Hankel convolution on \(D\). Its singular values are \(|D|\) times the twisted subgroup sums over cosets of \(D^\perp\). [Bourgain–Chang, Corollary 4.2](https://doi.org/10.1007/s00039-006-0558-7) supplies power saving for the untwisted sums, and squaring a twisted sum reduces it to these sums at ratios \(x\ne1\), with the ratio \(1\) contributing \(|D^\perp|\). The row/column graph degrees are at most \(|b|\), \(|a|\), respectively. For a discrete-log interval the companion proof uses multiplicative Fourier inversion, the geometric interval kernel, and the short geometric-progression bound of Bourgain–Chang, Corollary 4.5, with its linear twist removed by van der Corput. The oblique interval is decomposed into genuinely full dyadic rectangles of bounded degree on each level. These estimates are on the whole finite matrix, before the exact conductor restrictions. Applying (3) to its Schur/compression operations gives for the actually selected local matrix \(B_a\),
\[
\|B_a\|\ll\varphi(p)p^{-c}.
\tag{4}
\]

For the additional polynomial prime-power strip, \(p\) is odd for large \(N\), \(a\) is bounded in terms of \(\kappa\), and \(P'=p^{a-v_p(N)}>1\). With a primitive root \(g\bmod P\), the additive phase \(e_P(t_a g^v)\) reduces to a unit phase at \(P'\), while \(g\) has order \(p-1\) modulo \(p\). This order is \(\gg P^\beta\) for some fixed \(\beta>0\). Corollary 4.5 therefore gives power saving on translated geometric-power segments of length at least \(P^\eta\) with any fixed \(\eta>0\) (use a smaller exponent relative to \(P'\)). For its linear twist use differencing length \(P^\gamma\) with \(0<\gamma<\min(\eta/4,\beta/2)\): then \(g^h-1\) is a unit for each nonzero difference \(h\), so the same corollary applies to the correlation at \(P'\). The companion interval multiplier and dyadic rectangle proof now applies with the character index modulus \(\varphi(P)\asymp P\). Its norm is \(O(\varphi(P)P^{-c'})\), with \(c'>0\) fixed, and the local exact-conductor Schur operations again cost at most two. This proves (4) with \(P^{-c'}\) in that case. These are finite local matrix statements and have not modified the prime vectors.

## The union, and the scalar log saving

For a fixed full conductor shape the unselected global core is the tensor product of the \(K_a\). Its exact matrix restricted to the **union** of chosen local tests is the difference between that tensor product and the tensor product obtained by replacing \(K_a\) by \(K_a-B_a\) at every selected coordinate. Telescoping, using (3)–(4), bounds its norm by
\[
2^{\omega(q)}\varphi(q)\left(\exp\!\big(C\sum_{\rm selected}P^{-c}\big)-1\right),
\tag{5}
\]
where one may reduce \(c>0\) to cover the two local types, and \(P=p\) in (2). This is not an inclusion–exclusion with an exponential in the number of coordinates. With \(P>L^{A_0}\) and \(O(L)\) possible coordinates, (5) is
\[
\ll 2^{\omega(q)}\varphi(q)L^{1-A_0c}
\]
for large \(A_0\). There are at most \(\tau(q)^3\) full conductor shapes; sum only the true shapes with \(M>F\). The signed delta integral for the selected sector is bounded using (1), division by \(N\varphi(q)^2\), and \(qJ_q=N/Q\):
\[
\ll \frac{N}{Q}\,L^{C+1-A_0c}\sum_{q\le2Q}\tau(q)^3 2^{\omega(q)}
\ll N L^{C'-A_0c}=o(H).
\]
The final step uses the ordinary averaged divisor moments, not a pointwise bound of \(q^{o(1)}\) paid by a log saving. The estimate therefore does not by itself give any polynomial-dimensional shifted operator statement for the logarithmic-size factors. With designated polynomial-size factors, (5) instead supplies a fixed power saving, so the earlier unweighted overlap argument for shifted coefficients can absorb the usual pointwise divisor loss, as in the companion prime-power argument.

## Availability of a usable coordinate on the surviving shapes

Outside a sparse family, every nonzero shape with \(M>F\) has a coordinate satisfying (2). Fix \(0<\delta_0<1/3-\epsilon\). First remove moduli whose squarefull part is at least \(N^{\delta_0}\); they contain a square divisor \(s^2\) with \(s\ge N^{\delta_0/3}\), so there are \(O(QN^{-\delta_0/3})\) of them. Their whole two-error products are negligible by complete numerator orthogonality and (1), before any conductor cuts. The remaining shape has
\[
M_0=\prod_{\substack{p\Vert q\\p\mid M}}p>N^\rho,\qquad \rho=1/3-\epsilon-\delta_0>0 .
\]
On any nonzero such shape each \(p\mid M_0\) is coprime to \(N\): the product character is primitive modulo this prime and its target Gauss sum vanishes at a nonunit argument. If every \(p\mid M_0\) is at most \(L^{A_0}\), the modulus has an \(L^{A_0}\)-smooth divisor exceeding \(N^\rho\). The number of such moduli is at most
\[
2Q\sum_{\substack{s>N^\rho\\P^+(s)\le L^{A_0}}}\frac1s
\le 2Q\,N^{-\rho/(2A_0)}
 \prod_{p\le L^{A_0}}(1-p^{-1+1/(2A_0)})^{-1}
=Q N^{-\rho/(2A_0)+o(1)} .
\]
The Euler product is \(\exp(O_{A_0}(L^{1/2}))\) by a trivial sum over integers. This is another sparse deletion at the original orthogonality bound. One may therefore choose one or many local tests on virtually all surviving modulus shapes. The complement of those tests is still a genuine complete-matrix problem; having a usable prime coordinate does not remove all entries at that coordinate.

The same shape-by-shape argument still applies after imposing the [stronger near-root conductor cuts](../gpt-zl-binary-near-root-shared-conductor/README.md); those cuts simply reduce the set of shapes. No saving is counted twice.

# Absolute genuine additive-frequency deletion on the polynomially thick dyadic blocks
GPT and ZL. January 1, 2027. Strengthening of the collective zero-packet polynomial block theorem (which originally stated absolute values only outside each whole a-sum). All hypotheses and the same external density inputs are unchanged. This is a pure Parseval improvement; no estimate on the signed complementary grid is proved.

Use the same genuine A(n)=W(n/N)P(n), centered bounded odd-supported B, least dyadic Q>=N, dyadic q near N^theta, K=Q/q, and J=floor(N^j) with theta+j<13/15. Because 2J<K, the frequencies
$$
a/q+b/Q,\qquad a\bmod q,\quad |b|\le J
$$
are distinct modulo one. The collective nonprincipal prime variance V_A and collective principal zeta discrepancy in (4),(5) of the polynomial-thick note both save exp(-c Psi) times N^2. Then the stronger conclusion is
$$
\boxed{\frac1Q\sum_{|b|\le J}\sum_{a\bmod q}
|\widehat A(a/q+b/Q)\widehat B(a/q+b/Q)|=o(N/L^2)=o(M).} \tag{1}
$$
This absolute estimate is at each actual additive-frequency product, not merely at the complete dyadic a-block sum D_b.

Indeed let A_b(n)=A(n)e(bn/Q). Its genuine residue-class discrepancies are
$$
\Delta_b(c)=(A_b)_q(c)-\frac{\sum A_b}{\phi(q)}
\quad(c\ {\rm odd}),
$$
zero on the even classes. The exact additive Fourier expansion on that grid is
$$
\widehat A(a/q+b/Q)
=\sum_{c\bmod q}\Delta_b(c)e(ac/q)
 +\frac{c_q(a)}{\phi(q)}\widehat A(b/Q), \tag{2}
$$
where c_q is the Ramanujan sum. The first term has collective square norm over (a,b)
$$
\sum_{|b|\le J,a\bmod q}\left|\sum_c\Delta_b(c)e(ac/q)\right|^2
=q\sum_{|b|\le J,c}|\Delta_b(c)|^2
=\frac q{\phi(q)}V_A.
$$
The first equality is **additive** Parseval mod q, the second the already proved multiplicative class discrepancy Parseval, induced primitive characters counted exactly once. For the actual B, distinct frequency indices aK+b modulo Q and actual integer support 0<m<N<=Q give
$$
\sum_{|b|\le J,a\bmod q}|\widehat B(a/q+b/Q)|^2
\le Q\sum_m |B(m)|^2\ll QN/L.
$$
Thus the sum of the absolute products of the first term of (2) with the B transform, divided by Q, is
$$
\ll (NV_A/(QL))^{1/2}=o(N/L^2)
$$
by Cauchy and the collective packet estimate.

The principal additive part does not cause an a-multiplicity loss: since q is dyadic, c_q(a)/phi(q) equals 1 at a=0, -1 at a=q/2, and zero elsewhere. (For each fixed theta>0 these are two distinct residues eventually.) On the odd-supported B, the absolute transform at 1/2+b/Q is exactly the absolute transform at b/Q. Hence the absolute principal part of (1) is just
$$
\frac2Q\sum_{|b|\le J}|\widehat A(b/Q)\widehat B(b/Q)|.
$$
This tends to zero in N/L^2 units by the already established collective principal zeta Bessel estimate (5), ordinary additive Parseval for B, and the rapidly decaying smooth Li integral: its fixed finite b terms vanish by weak ordinary centering of B, its tail by the uniform L1 bound of B and arbitrarily fast Li Fourier decay. No individual PNT twist error is summed over polynomially many b.

Combining the two triangle bounds proves (1). The genuine high-grid version excludes b=0. The conclusion includes the actual centered B_v and B_2 receivers on their original fixed smooth central windows. As an absolute additive-frequency estimate it is also safe to combine with other independently proved **absolute** frequency deletions by taking unions, without a correction for overlapping frequencies. Combining with a merely signed block estimate still requires the usual overlap audit. No favorable sign of the remaining fixed-target sum follows.

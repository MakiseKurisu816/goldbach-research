# True dyadic fixed-target hybrid conductor–offset deletion
GPT and ZL. January 1, 2027. Addendum to the polynomial-thick collective zero-packet argument. Uses the same fixed-modulus density and zero-free inputs. There is no upper sign estimate on the surviving character/offset region.

Keep the genuine centered receiver B, A, Q, q, K=Q/q and hats as in the companion. Now fix
$$
2/15<\theta<\Gamma<13/15.
$$
As before q is the largest dyadic <=N^theta and Q the least dyadic >=N. Let \mathcal B be a centered complete set of K representatives modulo K (only one of its possible endpoint representatives is included).

For a character \chi modulo q let d(\chi) be its primitive conductor. Define
$$
A_{b,\chi}=\sum_n A(n)\chi(n)e(bn/Q),\qquad
C_{b,\chi}=\sum_m B(m)\overline{\chi(N-m)}e(bm/Q).
$$
Because N is even and both arrays are supported on odd central integers, these character sums use genuine units modulo q. The exact grid sum is
$$
[A,B]_N=\sum_{b\in\mathcal B}D_b
=\frac{q}{Q\phi(q)}\sum_{b\in\mathcal B}e(-Nb/Q)
\sum_{\chi\bmod q} A_{b,\chi}C_{b,\chi}. \tag{1}
$$
The first identity uses orthogonality modulo Q and that n+m congruent to N modulo Q in these supports forces equality (0<n,m<N<=Q). The second is ordinary multiplicative Fourier inversion inside the exact odd-class formula for D_b. No smoothing or target average appears.

The genuine low hybrid region is
$$
{\cal H}_-=\{(b,\chi):b\in\mathcal B,\ \chi\ne\chi_0,\
d(\chi)(1+|b|)\le N^\Gamma\}.
$$
Then
$$
\frac q{Q\phi(q)}\sum_{(b,\chi)\in{\cal H}_-}
|A_{b,\chi}C_{b,\chi}|=o(N/L^2). \tag{2}
$$
Unlike the polynomial block statement, (2) puts absolute values **inside the character/offset sum** in this genuine low hybrid region, after the multiplicative inversion. It is still not an absolute per-additive-frequency statement.

To prove (2), for every dyadic nonprincipal primitive conductor d|q set J_d to the largest occurring |b| among these pairs (the same cutoff for all primitive chars of d), so d(1+J_d)<=N^Gamma. Because theta<Gamma, the cutoff is nonempty, and 1+J_d tends to infinity uniformly, with the full centered offset range possibly included for small d. Choose epsilon>0 fixed with Gamma+epsilon<13/15. Use height
$$
H_d=N^\varepsilon(1+J_d).
$$
Then dH_d<=N^(Gamma+epsilon), and all heights are polynomially bounded above and grow at least like N^epsilon. The companion's smooth explicit formula and collective packet Bessel proof now apply for each d and its permitted b with these actual heights. The omitted Mellin tail is bounded by O_A(N (1+J_d)^A H_d^(1-A) log(dH_d))=O_A(N^(1-\varepsilon A)H_d L), uniformly; taking A sufficiently large and fixed is more than enough. The fixed modulus density mesh for 1/2<beta<=4/5 can use the single strict margin Gamma+epsilon<13/15 at every d. Near one the same log-free estimate and Iwaniec width give a uniform exp(-c Psi) saving with Psi=L^(1/4)(log L)^(-3/4). Thus, using (3) of the companion, the collective square sum of the explicit formula zero packets over the selected characters/b's is O(N^2 exp(-c Psi)). There are O(L) dyadic d. The total number of actual primitive-character/offset pairs used is O(N^Gamma L), since the number of primitive chars is <=d and d(1+J_d)<=N^Gamma. The crude prime-power and true p|N conversion error therefore has total squared cost O(N^(1+Gamma) L^C), a power saving. Consequently
$$
V_-:=\sum_{(b,\chi)\in{\cal H}_-}|A_{b,\chi}|^2
\ll N^2 e^{-c'\Psi}.
$$
Induction of dyadic characters is exact on odd integers, so no extra conductor multiplicity occurs.

For the receiver, character orthogonality and the full K-offset period in every odd residue class give the **exact** collective energy
$$
\sum_{b\in\mathcal B}\sum_{\chi\bmod q}|C_{b,\chi}|^2
=\phi(q)K\sum_m |B(m)|^2 \ll \phi(q)K N/L.
$$
Indeed C is the multiplicative transform of the reflected residue array, and the m in each class are distinct modulo Q. Cauchy over the whole genuine low hybrid index set and q/\phi(q)=2 now give (2), with bound O((N V_-/(Q L))^1/2).

The principal character is also negligible after **all** K offsets. Since theta>2/15, choose a fixed small epsilon'>0 such that 1-theta+epsilon'<13/15. The companion's principal zeta-packet Bessel argument applies to the complete offset range with H=N^(1-theta+epsilon') times an immaterial constant. Its uniform density bounds already follow by including zeta's zeros in the principal modulo-4 L function. The error when replacing A_{b,chi0} by its ordinary smooth Li integral A_b^\circ has square sum O(N^2 exp(-c Psi)) over the K offsets. Ordinary additive Parseval bounds the corresponding B Fourier square sum by Q sum|B|^2. Hence the principal error at the grid coefficient is o(N/L^2). Finally A_b^\circ decays like (N/L)(1+|b|)^(-A) for every fixed A, and weak ordinary centering of the true B gives its Fourier sums=o(N/L) on each fixed finite b set, uniformly in N/Q; bound the tail and send its fixed cutoff to infinity. The principal contribution in (1), even with absolute values outside each b term, is o(N/L^2).

We have therefore proved the exact remaining form
$$
\boxed{[A,B]_N=
\frac q{Q\phi(q)}
\sum_{\substack{b\in\mathcal B,\ \chi\bmod q,\ \chi\ne\chi_0\\
d(\chi)(1+|b|)>N^\Gamma}}
e(-Nb/Q)A_{b,\chi}C_{b,\chi}
+o(M).} \tag{3}
$$
This simultaneously removes the polynomially thick low-offset band for all conductors and additional low-conductor channels at much larger offsets. For example all channels with d< (1/3) N^(Gamma+theta-1) are deleted even at the largest offsets for sufficiently large N, since K=Q/q<=4 N^(1-theta). More conservatively d<=N^(Gamma+theta-1-delta) for any fixed delta>0 suffices when that exponent is positive. As Gamma approaches 13/15, the full-offset conductor threshold exponent approaches theta-2/15. Formula (3) is a statement about actual integers and actual characters, not a conjectural angular coupling. It applies to the genuine centered rough B_v and B_2 with their fixed smooth radial weights. It gives neither a favorable sign nor an upper bound for the remaining hybrid high region.

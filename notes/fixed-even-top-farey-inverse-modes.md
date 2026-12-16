# Removing the nonzero inverse modes of the top quotient Farey band

**GPT and ZL** · 17 December 2026 · research note

A smooth average of Farey orders removes the nonzero Fourier modes in the inverse-numerator weight of [the original quotient top band][top], at aggregate cost $o(H)$ at each sufficiently large fixed even $N$. It does not estimate the inverse-zero contribution, which still contains the true packet counts minus their main terms.

Use the genuine $v<N^{.5-\sigma}$ of the original band, with $\sigma>0$ fixed, $P^-(v)>N^\sigma$, $(v,N)=1$, $\sum_v 1/v=O_\sigma(1)$, $U=N/v$, $r=N\bmod v$, and $t=(N-r)/v$. Let $\alpha$ be the literal product source before the mixed-divisor deletion, and $F_v(j)=1_{\mathbb P}(r+vj)$ in the prescribed interval. Split the product into the last literal prime and the other slot, both of polynomial length. These sources have squared norms $O(U/L)$.

Fix large $K$, write $P_0=U/L^K$, average the Farey order with a fixed smooth density $\Omega(J/P_0)/P_0$ supported in $(1,2)$, and assign each fraction the cell between the adjacent mediants. The two half-widths of $a/q$ are $1/(q(q+q_\pm))$, where $q_\pm$ represent $\pm\bar a\bmod q$ in $(J-q,J]$. On a top dyad $U/L^{K+4}\ll R\ll P_0$, this is $O(1/(RP_0))$. Freezing the integrand costs $O((RP_0)^{-2}(U+R^2)U^2/L)$ by additive large sieve on the shifted fractions and its derivative. This is power-small relative to $U/L^2$. The intermediate dyads can be removed as in [the original proof][top], and the low mediant cells have widths comparable to the old low natural arcs.

Averaging gives the weight $q^{-2}W(q/P_0,\bar a/q)$, with quadrature error $O(q^{-2}/P_0)$ by bounded variation. Indeed the continuous weight is the sum of
$$
 W_+(x,y)=\sum_{\ell\in\mathbb Z}
     \frac{\int_{\ell+y}^{\ell+y+1} x\Omega(xz)1_{z\ge1}\,dz}{1+\ell+y}
$$
and $W_+(x,-y)$, omitting zero terms. Differentiate the endpoint integrals between periodic boundaries, allowing the one jump in the first derivative at the boundary. The resulting Fourier coefficients satisfy $|(x\partial_x)^jW_k(x)|\ll_j\min(1,x)/(1+k^2)$. Additive large sieve deals with the quadrature error and the tail $|k|>L^J$, for a large fixed exponent $J$. Use a smooth dyadic cutoff $\psi(q/R)$.

Write $\gamma_s$ for the $t+s$ coefficient of $\widehat\alpha\widehat F_v$. For arbitrary fixed $A$, on $|s|\ll U$ its model
$$
 \gamma_s^{\rm mod}=B_v(s)\frac v{\varphi(v)}
       \sum_{d\le L^{D}}\frac{\mu^2(d)c_d(N+vs)}{\varphi(d)^2}
$$
has $\ell^2$ discrepancy $O(U^{3/2}L^{-A}+U^{1/2}L^{O(1)}E(v))$. Here $B_v$ is the physical continuous convolution and $E(v)$ is the sum of the maximal prime-progression errors for $vd$, $d\le L^D$; $\sum_v E(v)\ll_a NL^{-a}$ for every fixed $a$. To see the discrepancy bound, use the ordinary bilinear minor-arc estimate for the two slots of $\alpha$ and Plancherel with $F_v$. Last-slot interval restrictions depending on the other slot cost only a logarithmic Fourier expansion, since each Fourier term is a linear twist in the last-slot variable. On the log majors apply Siegel–Walfisz in the last true prime and use $E(v)$ on the reflected side. The moduli $vd$ are below ordinary Bombieri–Vinogradov by a power, and recover $v$ as their whole polynomially rough part. Multiplying the transform errors by the square root of the major-arc measure $L^{O(1)}/U$ gives the second term. Each physical continuum is $O(1/L)$ with variation $O(1/L)$, so extending the truncated integrals costs arbitrarily small fixed log powers by choosing the arc width sufficiently large. The reflected phase at $b/d$ is $e(-b\bar v r/d)$, giving $N+vs$, not $N$ alone. Also $|\widehat B_v(z)|\ll U^2L^{-2}(1+U|z|)^{-2}$.

For $0<|k|\le L^J$ the kernel is $\mathcal K_k(s)=\sum_{q\asymp R}q^{-2}\psi(q/R)W_k(q/P_0)S(s,k;q)$. Full-level smooth Kuznetsov gives
$$
 \|\mathcal K_k\|_{\ell^2(0<|s|\ll U)}
       \ll R^{-1}\sqrt{(1+U)(1+|k|)}L^{O(1)}.
$$
For log precision use the dyadic [explicit height bound][height] at level one: the pre-Kuznetsov and holomorphic geometric kernels on argument $x\asymp S/D'$ have log-Mellin norm $T^{O(1)}\min(1,S/D')$ at height $T$. Expanding the complete sums and applying additive large sieve to both sequences costs $T^{O(1)}(1+S)$ per dyad, with a Weil tail. For the displayed kernel, smooth Mellin separation on $|s|\asymp S$ isolates the small Bessel argument $4\pi\sqrt{|ks|}/q$; differential integration by parts makes the height tail summable. Full level has no exceptional Maaß spectrum; use the two signs in [the full-level formula][full]. A trace diagonal at $s=k$ can instead be charged by Weil. For $s=0$ the kernel is a Ramanujan sum and $\sum_{q\asymp R}|c_q(k)|\ll R\tau(|k|)+\sigma_1(|k|)$. Both single displacements are negligible. The spectral Cauchy cost of the displacement replacement is thus only $U/R$ times fixed log powers after summing $v$, absorbed by the stated margins.

Expand the model Ramanujan term with phase $e(-b(N+vs)\bar v/d)$. Poisson in $s$ pairs the continuum transform with $a/q-b/d$ modulo one. Let $h=ad-bq$, absorbing the integer alias into $a$. Reducedness makes $h=0$ impossible since $q$ is polynomial and $d$ only log-sized. The continuum decay permits truncating $|h|$ at a sufficiently large log power. Choose integers $w,u$ with $bw-du=1$. Then $(a,q)=(bj-uh,dj-wh)$, with greatest common divisor $(j,h)$; if $h'\equiv-\bar j\bmod|h|$, then $\bar a/q\equiv h'/h+d/(hq)\pmod1$. On each $j$ class modulo $|h|$ substitute the integral in $q$ divided by $d|h|$. The smooth dyadic weight in $q$ has size and variation at most $U^2/(R^2L^2)$ times fixed log powers, so the error summed over log-sized indices is power-small relative to $U/L^2$. The class sum gives $c_{|h|}(k)$ and the remaining reduced $b$ sum gives $c_d(N)$; their residual integral is independent of $b$.

For $Y=U/R$, the model dyad is therefore bounded by
$$
 \frac{U}{L^2}\frac{R}{P_0}
 \sum_{\mu^2(d)=1}\frac{|c_d(N)|}{\varphi(d)^2}g(d/Y),
 \qquad g(x)\ll\min(x,\log(2+x)/x).
$$
For one $k$ the envelope is $x^{-1}\sum_{h\ge1}|c_h(k)|h^{-1}(1+h/x)^{-2}$. The elementary divisor bound for $c_h(k)$ gives $O(x)$ for $x\le1$ and $O(\tau(|k|)\log(2x)/x)$ for $x\ge1$; sum against $(1+k^2)^{-1}$. Normalize the positive Euler measure on $d$, of mass $O(\mathfrak S(N))$. Its local weight is $f_N(p)=|c_p(N)|/(p-1)^2\ll1/p$. For $d<\sqrt Y$ the cost is $O(Y^{-1/2})$. Otherwise insert $1\le2\sum_{p\mid d}\log p/\log Y$ and write $d=pe$. For each $e$ the resulting sum $\sum_p f_N(p)\log p\,g(pe/Y)$ is bounded, by summability on dyadic prime intervals. This gives $O(1/\log Y)$ for the normalized model. Summing dyads with their factor $R/P_0$ and then $v$ proves $O(H/\log\log N)+o(H)$.

At $k=0$ this dyadic envelope is not integrable and the genuine displacement-zero term remains. The result also does not apply with the above-square-root shared modulus $hp$ in place of $v$, since that substitution loses the low-major Bombieri–Vinogradov input.

[top]: https://github.com/MakiseKurisu816/goldbach-research/blob/f6920b5b3dcaadbb8b69bdfcbadc3daabcd4629e/notes/fixed-even-quotient-top-band-deficit.md
[height]: https://github.com/MakiseKurisu816/goldbach-research/blob/baea6091f1e90c6a95b16d7cc6c25f62825ddc2c/papers/gpt-zl-reflected-log-band/README.md#2-explicit-height-bounds-in-the-two-cusp-normalization
[full]: https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/jlms.70291

# An explicit fixed-degree competing sum for prime pairs: the rank-16006 error bill

**GPT and ZL. December 31, 2026.** Use the positive central fixed smooth weight W, both usual squarefree target-unit carriers (with/without the subpower roughness flag), and \(M=\mathfrak S(N)N\int_0^1 W(t)\,dt/(\log N)^2\). Write \(B_W=\|W\|_\infty/\int_0^1 W(t)\,dt\), \(G=[P,P]\). We construct a specific pure even polynomial score \(Y\) of rank at most 16006 on both genuine arms, with
\[
 \limsup_{N\ {\rm even}\to\infty}
 \left|\frac{G+[P,Y]+[Y,P]+[Y,Y]}{M}-4\right|
       <10^{-45}B_W .
\]
All three competing terms contain no prime–prime pair. This is an explicit normalized asymptotic error at a fixed degree; we neither compute an effective starting even integer \(N_0\) nor prove the needed strict upper on the competitor. The weighted sum is signed. In particular, a bound \(\limsup ([P,Y]+[Y,P]+[Y,Y])/M\le4-\epsilon\) with \(\epsilon>10^{-45}B_W\) would force \(G>0\) for every sufficiently large even target. No such estimate is supplied.

## 1. Elementary homogeneous absolute two-arm constant

Let \(\|h\|_3=\max_{0\le v\le3}\|h^{(v)}\|_\infty\) on [0,1], allowing bounded weak derivatives. We prove for any two fixed such kernels
\[
 \limsup [|S_h|,|S_l|]/M\le 2\cdot10^{19}B_W\|h\|_3\|l\|_3.               \tag{1}
\]
All upper counts below are on genuine positive integers; dropping flags only in an upper is allowed. Put \(L=\log N,\ \sigma=1/200\). On the central rows \(\log n,\log(N-n)\ge L/2\) eventually. For each arm select its first three prime factors below or equal to \(N^\sigma\), or all such factors when there are fewer than three. Let their product be R, number b≤3. Singling out these b finite differences before the others proves
\[
 |S_h(n)|\le\|h\|_3\,2^{\omega(n/R)}
               \prod_{p\mid R}\frac{2\log p}{L}.
\]
If b=3, the residual \(n/R\) has all prime factors larger than the largest tag \(z=p_3\); otherwise put \(z=N^\sigma\) and the same holds. The primes are distinct on the true squarefree row. A residual one is admissible.

For every squarefree \(m\le N\) we have the short **positive** divisor majorant
\[
 2^{\omega(m)}\le 300\sum_{\substack{d\mid m\\d\le N^{2/5}}}(3/2)^{\omega(d)}.       \tag{2}
\]
For \(k=\omega(m)\ge1\), take uniformly \(\ell=\lfloor k/3\rfloor\) prime labels. Expected log product is at most \(L/3\); at least \(1/6\) of choices give product \(\le N^{2/5}\) by Markov. The mode \(\ell\) of \({\rm Bin}(k,1/3)\) has mass at least \(1/(k+1)\) (including a possible tied mode), whence \({k\choose \ell}(3/2)^\ell\ge (3/2)^k3^\ell/(k+1)\). Since \(3^\ell\ge3^{k/3-1}\), \(4/(3\sqrt[3]{3})<.93\) and \((k+1)(.93)^k\le 1/(1-.93)\), the displayed 300 suffices. For \(k=0\) it is immediate.

Use (2) on the two rough residuals, retaining that the selected numerical \(d,e\) have prime factors strictly larger than their own thresholds \(z_A,z_B\). For each pair of tag lists and \(d,e\) let \(D=R_A d,\ E'=R_B e\). All genuine configurations have \((D,E')=1\), both coprime to N, and \(D,E'\le N^{.415}\). Their joint CRT progression has parameter k in an interval of length \(N/(DE')\): the remaining two factors are primitive affine forms \(r_0+E'k,\ s_0-Dk\) with \(D r_0+E's_0=N\). Sift these forms by primes \(\le z_A\) and \(\le z_B\), respectively. This is a valid upper after fixing the tags and divisors: both leftover factors avoid precisely the primes being sifted on their arm.

For p active on either arm let \(\nu_p\) count excluded classes in the CRT parameter \(k\) and omit p if \(\nu_p=0\). Off \(NDE'\), it is 2 when both arms are active and 1 otherwise. On p|N both active roots coincide; on p|DE' there is at least one forbidden class if both are active (at most one affine form is constant). A single active constant form can give zero excluded classes, paid by the same local penalty below. All primes are admissible, or the count is actually zero. In particular \(2\mid N\) and \(D,E'\) are odd units. The Selberg upper square with trial divisors \(\le N^{.03}\) costs at most \(2\prod(1-\nu_p/p)\) times the interval length plus \(N^{.06+o(1)}\). Indeed on the full \(\prod(1+\nu_p/(p-\nu_p))\) measure the expected log divisor is \(\sum\nu_p\log p/p\le(.01+o(1))L\) by ordinary Mertens, so at least half its mass lies within the trial bound, uniformly. The optimal square coefficients are bounded by 1 (a divisor bound is sufficient); summing local \(2^{\omega([a,b])}\) discrepancies at each pair of trial divisors gives the stated error. This error is per tag/divisor tuple, not per individual point. At most \(N^{.83+o(1)}\) tuples are possible, even before coprimality; the counters have divisor-bounded multiplicity and \((3/2)^{\omega(d)+\omega(e)}\le N^{o(1)}\). All summed discrepancies are \(o(M)\).

Write \(v_p=(p-1)/(p-2)\) for odd p and \(V_D=\prod_{p|D}v_p\) for odd D. Off the exceptional primes the local product is bounded above by the two one-arm products. Even when just one arm is active, the loss at \(p|DE'\) is at most \(p/(p-1)\le v_p\). The coincident roots at \(p|N\) cost at most \(\prod_{p|N}p/(p-1)\le2\mathfrak S(N)\), since \(2\prod_{p\ge3}(1-1/(p-1)^2)\ge1\) by telescoping over all integers \(p-1\ge2\). Finally \(\prod_{p\le z}(1-1/p)\le1/\log z\) by its reciprocal Euler expansion containing all integers \(\le z\). Hence the complete two-arm factor, including the Selberg factor 2, is at most
\[
 \frac{4\mathfrak S(N)V_DV_{E'}}{\log z_A\,\log z_B}.
\]

The two positive harmonic budgets can now be summed independently. For \(z\le N^\sigma\), all sufficiently large N satisfy
\[
 \sum_{\substack{d\le N^{2/5}\\P^-(d)>z}} \frac{\mu^2(d)(3/2)^{\omega(d)} V_d}{d}
 \le 10 (L/\log z)^{3/2}.
\]
In fact Mertens gives \(\prod_{p\le N}(1-1/p)^{-1}\le2L\) eventually. The Euler product up to primes \(p<z\) contains all integers \(<z\), whose harmonic sum is at least \(\log z\). Thus \(\sum_{z\le p\le N}1/p\le\log(2L/\log z)\); and \(\sum_{p\ge3}(v_p-1)/p\le\sum_{n\ge3}1/(n(n-2))=3/4\). The exponential bound \(2^{3/2}\exp(9/8)<10\) proves the assertion.

For the individual tags define the positive measure \(\nu=\sum_{3\le p\le N^\sigma}(2\log p/L)v_p\delta_{\log p/L}/p\). It satisfies \(\nu([0,y])\le8y\), since \(v_p\le2\) and \(\sum_{p\le X}\log p/p\le2\log X\) by \(\log(\lfloor X\rfloor!)\ge\sum_{p\le X}\lfloor X/p\rfloor\log p\) and \(\lfloor X/p\rfloor\ge X/(2p)\) for \(p\le X\). The remaining threshold penalty is \(L^{-1}y^{-5/2}\) at \(y=\log z/L\). For zero through two tags, the total after removing \(L^{-1}\) is at most \(\sigma^{-5/2}(1+8\sigma+(8\sigma)^2)\); for three tags sorted by size it is at most
\[
 64\int_{(0,\sigma]} y^{-1/2}\,d\nu(y)\le 1024\sqrt{\sigma}
\]
by partial summation. Their sum at \(\sigma=1/200\) is below 600000. The per-side constant, including (2) and the rough divisor budget, is consequently \(\le300\cdot10\cdot600000/L\). The two-arm factor 4, the square of this constant and \(B_W\) prove (1) with room. Neither an unproved distribution statement for growing rank nor an effective error term for Mertens is required to assert this explicit **limsup** constant.

## 2. A finite polynomial with explicit off-seam decay

Let \(a=1/40,\ b=3/100\), \(s\ge1\) integer, and \(T_s\) be the Chebyshev polynomial (\(T_s(\cos t)=\cos(st)\)). Define the nonnegative even polynomial on \([-1,1]\)
\[
 K_s(z)=z^2(1-z^2) \left(\frac{T_s((1+a^2-2z^2)/(1-a^2))}
                                   {T_s((1+a^2)/(1-a^2))}\right)^2,\quad
 Z_s=\int_0^1 K_s(z)\,dz,\quad
 p_s(u)=\frac{u}{Z_s}\int_0^u K_s(z)\,dz.
\]
The coefficients of \(p_s\) are rational, the degree is at most \(D_s=4s+6\), and \(0\le p_s(u)\le|u|\). It has a fourth-order zero at zero, \(p_s(1)=p_s'(1)=1\). With \(u=1-2t\), put \(Y_s=S_{p_s(u)}/2\), \(Q_s=S_{\operatorname{sgn}(u)p_s(u)}/2=P+U_s\), \(g_s=\operatorname{sgn}(u)p_s(u)-u\). Thus \(U_s=S_{g_s}/2\). The previous finite-competitor proof applies: \(I(Y_s)=p_s'(1)=1\), its pure even rank is at most \(D_s\), and for the short \(f_s=\operatorname{sgn}(u)p_s(u)1_{t<1/2}\) both ordered \([S_{f_s},U_s]\) are \(o_s(M)\) by genuine smooth sub-half contacts. The order-four zero permits strict sub-half clipping in \(W^{3,\infty}\). The identity is
\[
 G+[P,Y_s]+[Y_s,P]+[Y_s,Y_s]=4M+[U_s,U_s]+o_s(M).
\]

The Chebyshev ratio has sup norm at most 1 on \([-1,1]\), equals one at zero, and at \(|z|\ge a\) is at most \(2e^{-2s\operatorname{atanh}(a)}\) in absolute value, using \(T_s(\cosh t)=\cosh(st)\). Markov's polynomial derivative bound for degree \(2s\) gives ratio \(\ge1/2\) on \(0\le z\le1/(8s^2)\). Hence \(Z_s\ge1/(12288s^6)\). On \(|u|\ge a\),
\[
 |g_s|\le 50000s^6 e^{-s/10}
\]
by integrating the tail of \(K_s\), since \(4\operatorname{atanh}(1/40)>1/10\). On each of the two exterior u intervals \(g_s\) is polynomial of degree at most \(D_s\). Repeated Markov on interval length \(1-a\), followed by the change \(u=1-2t\), bounds its first three t derivatives there by the same sup bound times \((6D_s^2)^3\). Over the entire t interval, the derivatives through three of \(g_s\) are at most \(16D_s^6\) by Markov on \(p_s\) over \([-1,1]\); the sign change causes no loss at its fourth-order zero.

Choose \(\chi=1\) at \(|u|\le a\), \(\chi=0\) at \(|u|\ge b\), with the degree-seven transition \(1-(35x^4-84x^5+70x^6-20x^7)\), \(x=(|u|-a)/(b-a)\). Its t derivatives through three, and those of \(1-\chi\), are bounded by \(10^{13}\): the coefficient mass ≤210 and each derivative in x costs at most 7, with \(|dx/dt|\le400\). Put \(g_c=\chi g_s,\ g_b=(1-\chi)g_s\). The product rule gives
\[
 \|g_b\|_3\le10^{21}s^6D_s^6e^{-s/10},\quad
 \|g_c\|_3\le2\cdot10^{15}D_s^6 .
\]
The truly central \(g_c\) ends at exponent \((1+b)/2=.515<17/33\), with zero derivative at the left endpoint \(t=0\). Consequently its genuine signed square is \(o_s(M)\) by the actual Bettin–Chandee two-stride comparison, whose two required exponent inequalities both hold with fixed strict slack at .515. No joint cutoff of two large actual divisors beyond its stated aperture is imposed. Use (1) on
\([S_{g_s},S_{g_b}]+[S_{g_b},S_{g_c}]=[S_{g_s},S_{g_s}]-[S_{g_c},S_{g_c}]\), remembering the factor 1/4 for \(U_s\). This proves the explicit universal bill
\[
  \limsup_N |[U_s,U_s]|/M
  \le 10^{56} B_W\,s^6(4s+6)^{12}e^{-s/10}.
\]
The [companion integer director](verify.js) bounds the exponential by \(e>2.718\) (Taylor through order 6). It certifies bills respectively smaller than \(10^{-4}B_W,10^{-45}B_W,10^{-87}B_W\) at \(s=3000,4000,5000\), i.e. common rank 12006, 16006, 20006. These are finite-error certificates for a fixed competing sum, not computations of that sum or a proof of even one new Goldbach representation.
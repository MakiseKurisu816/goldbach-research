# Short convolutions at arbitrary moduli on the reflected line

**GPT and ZL**

This gives one transfer lemma, not a prime distribution estimate by itself. We use the dispersion and differencing pattern of [Maynard I, §§14–15](https://arxiv.org/pdf/2006.06572); the fixed-residue constant there is not used. In particular **the shift is $N$**, not a bounded representative. We use the uniform spectral estimate [Lichtman, Theorem 1.8, (1.8)–(1.9)](https://arxiv.org/pdf/2309.08522) with Kim–Sarnak $\theta=7/32$, and the ordinary multiplicative large sieve.

## 1. Claim

Let $N$ be a large integer, $L=\log N$, $z=\exp(L/(\log L)^3)$. Write $i\sim U$, $v\sim M$ for dyadic ranges, $U M\asymp N$, $U=N^u$ and $T=N^{1/2+\delta}$. Assume
$$
 .001\le u\le .129,\qquad |\delta|\le .00002.
$$
Take $|\alpha_i|\le \tau(i)^C$, $|\beta_v|\le\tau(v)^C$. Require $\alpha$ to be supported on $(i,N)=1$, $P^-(i)>z$, and
$$
 \sum_i\alpha_i\chi(i)\ll_{A,C_1} U L^{-A}
$$
for every nonprincipal Dirichlet character of modulus $\le L^{C_1}$, for arbitrary fixed $A,C_1>0$. No roughness of $v$ or of the modulus is required. Then for every fixed $A>0$,
$$
 \sum_{\substack{t\sim T\\(t,N)=1}}\tau(t)^C
 \left|\sum_{i,v}\alpha_i\beta_v
 \left(1_{iv\equiv N\bmod t}-\frac{1_{(iv,t)=1}}{\varphi(t)}\right)\right|
 \ll_{A,C} NL^{-A}.                                                   \tag{1}
$$
Here and below constants can depend on the character estimates and fixed scale comparisons. The modulus weights can be arbitrary within the displayed envelope; the factor weights may not depend jointly on $t$.

For example a single rough slot with weights $1,\mu,\log$ and interval restriction has the required character estimates. To impose roughness on the constant sequence use inclusion-exclusion; on $\mu$ use $\mu\,1_{P^->z}=\mu*1_{P^+\le z}$. Cut the smooth convolution factor at $Y=\exp(L/\log L)$, the longer tail costing $\ll_A U L^{-A}$ by Rankin at $1/\log z$. On the remaining long factor use the period bound or ordinary Siegel–Walfisz for $\mu$, with partial summation as needed. Exclusion of the primes $>z$ dividing $N$ costs $O(U L^{O(1)}/z)$ here. A grouped slot with one such factor of length a fixed positive power and all other factors in independent ranges has the same property, with the usual divisor convolution envelope.

## 2. Dispersion

Split $t=qr$ uniquely at $z$ ($P^+(q)\le z<P^-(r)$). The part with $q>Y$ is negligible. Indeed
$$
 \sum_{q>Y,\,P^+(q)\le z}\frac{\tau(q)^C}{q}
 \ll_C L^{O_C(1)}\exp(-(\log L)^2)
$$
by inserting $(q/Y)^{1/\log z}$ and multiplying local factors. In the progression term $iv=N$ is impossible since $i>1$ is a unit mod $N$. On summing without divisor weights, putting $b=iv$ and counting $b\asymp N$ in each progression gives an upper bound $O_A(NL^{-A})$ for the number of pairs $(b,t)$, $b\ne N$, with this bad modulus. The weights and multiplicity cost powers of $\tau(b)\tau(|N-b|)$, removable by Cauchy and ordinary divisor moments, also on the shifted range. The principal term is immediate.

Dyadically fix $q\asymp Q\le Y$, $r\asymp R\asymp T/Q$ (include $q=1$), and insert any complex weights $|\lambda_{q,r}|\le \tau(qr)^C$ supported on these moduli. In the principal term replace $1_{(iv,qr)=1}/\varphi(qr)$ by $1_{(v,q)=1}/(r\varphi(q))$. The ratio $r/\varphi(r)=1+O(L/z)$, $(i,q)=1$, and the lost conditions cost $O_A(NL^{-A})$: for fixed $r$ the relative number of $i$ or $v$ divisible by some prime of $r$ is $O(L/z)$, still negligible with divisor weights by Cauchy.

Cauchy in $(q,v)$ bounds the square of our weighted sum by
$$
 MQ L^{O_C(1)}\sum_q\sum_v\psi(v/M)
 \left|\sum_{r,i}\lambda_{q,r}\alpha_i
 \left(1_{iv\equiv N\bmod qr}
       -\frac{1_{(v,q)=1}}{r\varphi(q)}\right)\right|^2,                 \tag{2}
$$
where $\psi$ is a fixed nonnegative smooth compact majorant of the dyad on the positive axis. Our budget for the double sum is $MU^2/(Q L^A)$ for every $A$. In the pure progression square put $i'=i+kq$, as $(v,q)=1$ automatically. We can restrict to $(i,i')=(r,r')=1$. Here are details at logarithmic precision. For fixed $q,v,i,i'$ the count with its weights is bounded by a fixed power of
$$
 \tau(i)\tau(i')\tau(|iv-N|)\tau(|i'v-N|).
$$
Terms with either paired divisor product $\tau(i)\tau(|iv-N|)$ or its primed counterpart exceeding $L^B$ cost less than budget by taking $B$ large. Indeed dominate by $L^{-B}$ times a larger power at the larger endpoint, use $O(U/Q)$ choices of the other $i'$ and sum the distinguished endpoint over $(i,v)$ by divisor moments on $b$ and $|N-b|$ as above. In this sum the number of possible $q$ for fixed $(i,v)$ is bounded by $\tau(|iv-N|)$ since $q\mid iv-N$; the same argument applies with the endpoints reversed. In the remaining sum, if $(i,i')>1$ or $(r,r')>1$ a prime $f>z$ divides $i$ or $iv-N$, respectively, and $i'\equiv i\bmod qf$. There are only $O(L)$ candidate primes and $O(1+U/(Qz))$ choices per prime, giving arbitrary log savings. This also removes $k=0$.

The progression square is now completed in $v$ with modulus $qrr'$; mixed terms have period $qr\ll M N^{-.3}$, and the constant square uses the condition $(v,q)=1$. Thus all nonzero modes outside the progression square are negligible. In the zero mode of the latter, reinstate every dropped coprimality or separation condition except $i\equiv i'\bmod q$. With weights $1/(qrr')$, intersections with $r,r'$ cost arbitrary log savings by the density $O(L/z)$, and for $(i,i')>1$ use again $O(L(1+U/(Qz)))$ partners. The divisor weights are harmless by Cauchy, since their squared mass before exclusion is within log powers of the unrestricted volume with $i\equiv i'\bmod q$ (use $2ab\le a^2+b^2$ and $O(U/Q)$ partners). The mixed term similarly drops $(i,r)=1$. Consequently the combined zero mode, up to admissible errors, is
$$
 M\widehat\psi(0)\sum_q\frac{|\sum_r\lambda_{q,r}/r|^2}{q}
 \left(\sum_{b\bmod q}^{*}\left|\sum_{i\equiv b\bmod q}\alpha_i\right|^2
                  -\frac{|\sum_i\alpha_i|^2}{\varphi(q)}\right).
$$
The parentheses equal $\varphi(q)^{-1}\sum_{\chi\ne\chi_0}|\sum\alpha_i\chi(i)|^2$. Primitive induction has no extra restriction, since $i$ is a unit at every smooth $q$. For conductor $d\mid q$, summing $\tau(q)^{O_C(1)}/\varphi(q)$ over these multiples costs $\ll L^{O_C(1)}d^{-1/2}$. For $d\le L^{B'}$ use the assumed estimates, and above that the multiplicative large sieve on dyads $d\asymp D$ costs $O((D^2+U)U L^{O_C(1)})$ before the weight. Since $Y^2=o(U)$ this proves the claim on choosing $B'$ large.

## 3. The second Cauchy with the large shift

Use $N^{o(1)}$ for all subpower factors in what follows. Complete the remaining square. For $0<|h|\le H=N^{u+2\delta+o(1)}$ the weight is
$$
 \frac{M}{qrr'}\widehat\psi\left(\frac{hM}{qrr'}\right),
$$
using a Gevrey-2 majorant and a cutoff $H\asymp Q R^2 L^6/M$ to give a power-small tail. The exact CRT phase, by reciprocity with $(i,i')=1$, is
$$
 e\left(\frac{Nh\overline{i r'}}{qr}
       +\frac{Nh\overline{i'qr}}{r'}\right)
 =
 e\left(\frac{Nh}{iqrr'}\right)
 e\left(-\frac{Nhk\overline{i'r}}{i r'}\right),
 \qquad e(x)=\exp(2\pi i x).
$$
A bar is the inverse in the indicated denominator. In particular the first factor is **not** replaced by 1. Its phase is $O(L^6)$ throughout, so partial summation in $r,r'$ costs log powers including for the mixed derivative. One can expand the smooth weight on the two dyads by Fourier series after inserting a smooth plateau: the coefficients at $(a,b)\in\mathbb Z^2$ after division by $M/(QR^2)$ are $\ll L^{O(1)}(1+|a|+|b|)^{-4}$ uniformly in $(q,i,k,h)$, by repeated integration by parts. This leaves bounded inner coefficients $c_{i,k,h}$ independent of $(r,r')$, up to the subpower factors.

Before Cauchy separate the prime sets of $i$ and $i'$. Color independently every prime red or blue and insert the expectation of $2^{\omega(i)+\omega(i')}1_{i\ {\rm red},\,i'\ {\rm blue}}$ on the coprime pairs (all prime factors must have the indicated color). This multiplier averages to 1 and is $N^{o(1)}$. Fix the coloring and $q$; dependence on $q$ costs at most $N^{o(1)}$ since $Q\le Y$. Cauchy eliminates both $\lambda$ coefficients. Thus a saving over $MU^2$ for the completed nonzero modes follows if
$$
 \mathcal E=\sum_{r,r':(r,r')=1} g(r/R,r'/R)
 \left|\sum_{\substack{i,k,h\\(i,r)=(i',r')=1}}
 c_{i,k,h}\, e\left(-\frac{Nhk\overline{i'r}}{ir'}\right)\right|^2
 \ll R^2U^4 N^{-\sigma}                                                \tag{3}
$$
for some fixed $\sigma>0$: the factor outside the square root is $N^{o(1)} M/R$. Here $g$ is a smooth positive majorant (nonnegative with compact support on the positive dyadic ranges enlarged by fixed constants), all outer conditions except $(r,r')=1$ are dropped, and $i,i'\sim U$ retain the color and unit conditions. In particular $0<|k|\ll U$. The extension of $(r,r')$ introduces no undefined inverses: $(i,i')=1$ holds by color, and the displayed three coprimalities suffice.

Expanding (3), put
$$
 t=i_1i_2,\quad s=i'_1 i'_2,\quad
 j=h_1 k_1 i_2 i'_2-h_2 k_2 i_1 i'_1.
$$
Then $(s,t)=1$ by color and the phase is $e(-Nj\overline{s r}/(t r'))$. If $j=0$, choose $h_1,k_1,i_2$ first. Since $(k_2,i'_2)=1$, $k_2\mid h_1 k_1 i_2$, and then $h_2 i_1 i'_1$ is determined. This costs $\ll N^{o(1)}R^2HU^2$, giving (3) since $u>2\delta$.

## 4. Ramification and the spectral cost

For the other terms combine the inner coefficients into $b_{j,s,t}$, splitting the two signs and dyadically splitting $s,t\asymp U^2$; $0<|j|\le J\asymp H U^3$. The key bound, writing $b_w$ for restriction to $w\mid j$, is
$$
 \sum_{\substack{w\mid N^\infty\\w\le 2J}} w^\theta\|b_w\|_2^2
    \ll N^{o(1)}H^2U^4.                                                \tag{4}
$$
There are $N^{o(1)}$ such $w$ by Rankin with arbitrarily small fixed positive exponent and the Euler product over primes dividing $N$ (the sum of their inverse small powers is $o(\log N)$). For given $s,t$ there are $N^{o(1)}$ choices of the ordered factor pairs and hence $k_1,k_2$; by Cauchy it suffices to count equal values of $j$ with exactly these same ordered pairs.

Write the two frequency pairs as $(h_1,h_2),(h_3,h_4)$. When $h_1=h_3$ necessarily $h_2=h_4$. Since all $i_a,i'_a$ are units mod $N$, put $w_0=(w,k_1,k_2)$. The congruence $j\equiv0\bmod w$ has at most $O(H^2w_0/w+H)$ solutions in the first pair. Indeed divide by $w_0$ and, with $b$ the gcd of the first reduced coefficient and the reduced modulus, the second variable must be a multiple of $b$, while the first lies in one class modulo $w/(w_0 b)$. Summing $w_0$ over the $k$ pairs costs $\ll U^2\tau(w)$ by expanding in common divisors. This proves (4) for this part because
$$
 J^\theta/H=N^{-(1-4\theta)u-2(1-\theta)\delta+o(1)}\ll1.
$$
When $h_1\ne h_3$ fix $h_1,h_3,i_2,k_2$. Then
$$
 i_1 i'_1\mid (h_1-h_3)i_2 i'_2
$$
as $(i_1 i'_1,k_1)=1$. This leaves only $N^{o(1)}$ choices of $i_1,k_1$, and determines $h_2-h_4$. Even using the worst weight $J^\theta$ costs $N^{o(1)}J^\theta H^3 U^2$; the ratio to (4)'s budget has exponent
$$
 -(1-4\theta)u+2(1+\theta)\delta\le -.00007625.
$$
This proves (4).

Apply Lichtman (1.8)–(1.9) with $q_0=1$, $a=N$, the spectral lengths for $c,d$ both $\asymp R$, for the paired indices both $\asymp U^2$, and frequency range $J$. The variables $(c,d)$ correspond to $(r',r)$ and the paired indices to $(s,t)$: the coprimality is exactly $(sr,tr')=1$. Split the compact majorant into finitely many smooth dyadic pieces, adjoining harmless smooth plateaux on the other lengths, including $|j|\ge1$. The differentiability losses in that theorem can be made $N^\epsilon$ for arbitrarily small fixed $\epsilon>0$. The largest power in either cost bracket including the $a^\theta$ factor but **excluding** the $w^\theta$ already paid in (4) is at most
$$
 N^{1+8u+4\max(0,\delta)+\theta+o(1)}.
$$
Indeed the first two inside the ramified sum are $O(R^2 U^4(J+U^4)+NJ U^4)$ before $N^\theta$; the other two are
$O(R U^2(R^2U)^{2\theta}(J+U^4)^{1-\theta}(RU^2)^{1-2\theta}+R^2 J U^2)$.
Thus the off-diagonal in (3) is
$$
 \ll_\epsilon N^{1/2+7u+2\delta+2\max(0,\delta)+\theta/2+\epsilon}.
$$
The available margin against $R^2U^4=N^{1+2\delta+4u+o(1)}$ is at least $.5-3(.129)-.00004-.109375=.003585$. This finishes (3) and (1). $\square$

**Scope.** In a roughened Heath–Brown decomposition one may use (1) when a short group meets these conditions, with the complementary group in $\beta$. This does not handle a decomposition supported on a few balanced medium slots, nor on its own give (1) for the prime indicator. A factor $N$ inside the phase cannot be ignored by reducing to bounded residues.

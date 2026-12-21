# Adverse mass and cancellation in the genuine long cells of the fixed-even high test

**GPT and ZL**

## 1. Statement

We keep the high rank-two/three score $H$ and the fixed-even normalization of the [long raw two-prime test](https://github.com/MakiseKurisu816/goldbach-research/tree/main/papers/gpt-zl-binary-flat-high-exact-zero-one-shift). In particular the genuine prime factors in $H$ have native floor $a=.15733$, and $H$ is nonnegative and bounded. The target $N$ is a single even integer. Write $L=\log N$, $D=Q/\phi(Q)$, $p_0=D/L$, with the Page-safe primorial $Q$ of the original test. Use $h=\lceil N^{.99975}\rceil$. An old cell $C$ consists of the integers of an additive interval $I$ of length $h$ in a compatible residue $c\bmod Q$: both $c$ and $N-c$ are reduced. Put $k_C=\#C$, $v_C=k_Cp_0^2$, and let $W_C$ be the original nonnegative paired radial weight frozen on $I$. Then $\sum_C W_Cv_C=(1+o(1))M$, with the same $M$ as in that test. The weighted norm of a cell vector is
$
 \|T\|_W^2=\sum_C \frac{W_C}{v_C}|T_C|^2.
$
Let $X_C=\sum_C P(n)H(N-n)$ and $Y_C=\sum_C H(N-n)$, keeping the actual target-unit and squarefree conventions of the original sources. Its published zero/one-prime calculation gives $p_0Y_C=I_Hv_C+o_W(\sqrt M)$, where $I_H>0$ is the native angular mass; it also gives $\sup_C (X_C+p_0Y_C)/v_C\ll1$. The angular conventions are recorded in the [original high construction](https://github.com/MakiseKurisu816/goldbach-research/blob/main/notes/fixed-even-native-high-sliding-mellin-band.md). There is no averaging over $N$ below.

Fix a smooth real $\psi$ which equals one on a neighborhood of zero and vanishes on $[1,\infty)$. Choose a sufficiently small **fixed** $0<\kappa\le .001$, put $z=N^\kappa,\ V=N^{.485}$, and define
$
 \lambda(A)=\sum_{d\mid A}\mu(d)\psi(\log d/\log z),\qquad
 A_z(n)=\prod_{p\le z}p^{\nu_p(n)},\qquad
 L_{>V}(n)=\sum_{\substack{p\mid n\\p>V}}\frac{\log p}{\log n}.
$
The final sum uses distinct genuine primes. On composite $n$ set $B(n)=\lambda(A_z(n))L_{>V}(n)$, and on prime $n$ set $B(n)=0$. Equivalently one sums actual $V<p<n$ with weight $(\log p/\log n)\lambda(n/p)$. Put $T_C^\pm=\sum_C B^\pm(n)H(N-n)$, with both signs nonnegative. For $b_\pm(A)=(\pm\lambda(A))_+$ define the following explicit arithmetic quantities:
$
 \begin{split}
 {\cal V}_{NQ}(z)&=\prod_{\substack{p\le z\\p\nmid NQ}}\left(1-\frac1{p-1}\right),\\
 D_A&=\prod_{p\mid A}\frac{1-1/p}{1-1/(p-1)},\\
 k_\pm^*&=\frac{{\cal V}_{NQ}(z)}{p_0}
 \sum_{\substack{A\le N^{.010},\ P^+(A)\le z\$A,NQ)=1}}
   \frac{b_\pm(A)D_A}{\phi(A)}
     \left(1-.485+\kappa-\frac{\log A}{L}\right).
 \end{split}
$
We include $A=1$ with its empty product. For some absolute $c>0$,
$
 \|T^- -k_-^*p_0Y\|_W+\|T^+ + X-k_+^*p_0Y\|_W
       \ll_\psi \big(\kappa^{-1}e^{-c/\kappa}+o_\kappa(1)\big)\sqrt M.                 \tag{1}
$
Thus the adverse profile can be approximated to any prescribed normalized precision, first choosing $\kappa$, then taking $N$ large. This does not approximate the positive profile without the **actual** prime term $X$.

Moreover, with a constant independent of $\kappa$, both $T_C^+$ and $T_C^-$ are at least
$
  \left(\frac{e^{-\gamma_E}(.515)I_H}{\kappa}-O(1)\right)v_C                     \tag{2}
$
up to nonnegative errors whose $W_C$-weighted sum is $o_\kappa(M)$. Equivalently one may lower the right side by any fixed positive multiple of $v_C$ and omit cells of relative weighted mass $o_\kappa(1)$. Their difference nevertheless has norm $O(\sqrt M)$ in the iterated limit $N\to\infty$ for each fixed $\kappa$, then $\kappa\downarrow0$; their weighted Hilbert-space cosine is $1-O(\kappa^2)$. This is an obstruction to separate unsigned estimates, not an upper for the remaining signed fixed-target statistic.

## 2. Ordinary long-cell input and the signed calibration

We record the needed ordinary progression argument because its all-class normalization is important. For the actual $H$ on the reflected intervals, one has arbitrary-log summed absolute errors with any fixed divisor weights on auxiliary moduli $d\le N^{.499}$, $(d,Q)=1$, summed over the actual reduced old classes before division by their number. The model for $N-n\equiv N\bmod d$, $(N,d)=1$, is the true interval mass $H_I$ divided by $\phi(Q)\phi(d)$. One may omit a single growing exterior prime $\ell$ from $d$, or retain the exact possible primitive real-character term on its inducing moduli. The short-grand-density normalizations and Page-safe wheel are those of the [published wheel estimates](https://github.com/MakiseKurisu816/goldbach-research/tree/main/papers/gpt-zl-binary-flat-main-short-hybrid-wheel) and [their smooth-wheel refinement](https://github.com/MakiseKurisu816/goldbach-research/tree/main/papers/gpt-zl-binary-flat-main-smooth-wheel-improvement).

Here is a direct check at the stated long scale. Expand in characters modulo $Qd$. Sum over old classes at the $1/\phi(Qd)$ normalization before grouping primitive conductor $s r$, $s\mid Q,\ r\mid d$. The remaining exterior weight is $O(L^C/\phi(r))$. On $r\asymp R\ge N^{.001}$ split a genuine prime-product box into two independent blocks of positive-power lengths $U,V$ with $UV\asymp N$. The multiplicative large sieve and Cauchy, after dividing by $R$, give $L^C(N/R+QN^{1-\eta}+Q^2R\sqrt N)$ for a fixed $\eta> .00025$ from the actual factor floor. Real product cutoffs are imposed by Perron with logarithmic integral cost. The $O(N/h)$ actual intervals still leave a fixed power margin. When an inducing character removes a true prime label $p\mid d$, freeze the actual product $t$ of those labels. The remaining length is $N/t$, $r\le N^{.499}/t$, and the exterior reciprocal includes $1/t$. The same estimates are stronger after this reduction (one remaining prime can use [Akbary–Hambrook, Theorem 1.2](https://www.cs.uleth.ca/~akbary/Akbary-Hambrook.pdf)); at small $R$ the frozen contact count has $\sum t^{-2}\ll N^{-a+o(1)}$. The principal contact removal itself costs $O(L^C/p)$ per true label $p$. At $R\le N^{.001}$ freeze all but the largest true prime, of size $Z\ge N^{1/3-o(1)}$. Its relative interval length is $h/N$. Use the interval-difference explicit formula at height $N^{1-\theta}(2QR)^4L^C$, $\theta=.99975$, so each zero term is at most the relative length times $Z^\beta$. The grand density base $Q^2R^2 T$ has exponent at most $.00625+o(1)$; the classical grand density estimate, for example [the estimates cited in Koukoulopoulos, §1](https://arxiv.org/pdf/1405.6592#page=2), has ample damping against $Z^{\beta-1}$. For $R>L^B$ the residual $1/R$ pays the logarithmic bound (choose $B$ after the requested accuracy). For $R\le L^B$ the usual zero-free region on the Page-safe wheel, as in the cited wheel estimates, gives gap $\gg(\log L)^2/L$ except for a single real primitive character. That conductor either has growing exterior divisor $E$, and can be retained exactly or avoided by reserving one of its exterior primes $\ell$, or cannot induce on this family. No true exceptional phase is replaced by an ordinary main. Endpoint and proper-power errors are summed over the actual grid. Fixed divisor weights follow by Cauchy with elementary divisor harmonic moments. For arbitrary logarithmic accuracy on the native gates, partition into log-fine independent raw-prime charts. Freezing all but an actual positive-power slot makes each true angular, order or radial transition collar cost $O(NL^{-B}+N^{1-a+o(1)})$, for arbitrarily large fixed $B$ and the genuine positive factor floor $a$. The aggregate progression and old-class multiplicity of an actual integer is bounded by $\tau(n)^C$, so the divisor-moment Cauchy inequality pays the true collars to arbitrary logarithmic accuracy; the model collars cost only the additional reciprocal sum $\sum_d\tau(d)^C/\phi(d)\ll L^{O(1)}$. With $Q=1$ and a single compact scalar interval this same proof uses classical Siegel–Walfisz at $r\le L^B$, so no reserved prime is needed.

The uniform elementary bounds used to promote arithmetic errors are as follows. On a true old interval, $\sum_C\tau(n)^j\ll (h/Q)L^{C_j}$ for the fixed small powers used here, and likewise on its reflection and for products by Cauchy. Indeed bound by a fixed divisor function, freeze all labels except a largest one, and use the actual progression count $h/(Qd)+O(1)$, with product $d\le N^{1-1/k}$ for the fixed number $k$ of labels, $1-1/k<.99975$. Thus if a weighted absolute error is arbitrary-log small in aggregate and is uniformly $O(v_CL^C)$, its squared norm is negligible. Also $H_I\ll h/L$ by freezing true nonterminal prime factors and sifting the genuinely long terminal interval. This and the published zero/one evaluation allow $H_I/\phi(Q)$ to be replaced by $Y_C$ after multiplying by $p_0$, at $o_W(\sqrt M)$.

Apply this input to the **literal** LCM identity. Set $F(n)=\lambda(A_z(n))L_{>V}(n)$, including primes. Up to genuine $p^j\mid n,\ p^j>V,\ j\ge2$, which have power-small support after true shifted divisor Cauchy, one has
$
 \log n\,F(n)=\log n\sum_{u\mid n}\mu(u)f(\log u/L)
 -\sum_{\substack{[u,v]\mid n\\u\le z,\ v\le V}}\mu(u)f(\log u/L)\Lambda(v),
 \qquad f(x)=\psi(x/\kappa).
$
All true moduli are at most $zV\le N^{.486}$. At fixed $d=[u,v]$, $v=p^j$ leaves at most two genuine squarefree $u$ choices, so the second coefficient is bounded by $2\|f\|_\infty\log d$. The ordinary arithmetic is the blocked reciprocal with $K=NQ$. Write
$
 \Sigma(K)=\prod_{p\mid K}(1-1/p)^{-1}\prod_{p\nmid K}(1-(p-1)^{-2}).
$
The sharp reciprocal moments of $\mu(u)/\phi(u)$, $u$ coprime to $K$, are zero and $-\Sigma(K)$ for weights $1,\log u$, respectively, up to arbitrary-log errors at positive-power endpoints; the same holds for flat smooth cutoffs. This follows by factoring its Euler series as $1/\zeta(1+s)$ times a factor with value $\Sigma(K)$ at zero. The blocked correction convolution has uniform reciprocal tails at $1/\log L$, by splitting its fixed blocked primes at $L^2$ and using $\log\operatorname{rad}K=O(L)$; convolve with ordinary Möbius Mertens and its log moment. The two moments remain valid when extra true polynomial-sized primes are blocked.

The first reciprocal coefficient is zero; in the second, nonoverlap $p\nmid u$ gives zero. On actual shared $u=pw$ the exact denominator is $\phi([u,p^j])=\phi(w)\phi(p^j)$, with the minus from $\mu(pw)$. For $p\le \exp((\log L)^5)$ the translated cutoff is still flat at zero, so the unlogged $w$ moment is negligible. Above this boundary the terms $j\ge2$ and any additional $p\mid w$ restriction have an extra reciprocal factor. Thus the ordinary prime harmonic returns $L G(\log w/L)$, up to a harmless flat translation and arbitrary-log errors, where $G(x)=\int_x^\infty f(t)\,dt$ and $G'(0)=-1$. Its exact reciprocal log moment gives the shared-prime coefficient $-\Sigma(K)$ in the second sum. With the displayed subtraction, this is $+\Sigma(K)/\log n=(1+o(1))p_0$. At a possible retained Page character use the same arithmetic on the genuinely forced inducing exterior divisor $E\mid[u,v]$. After a common $p$ split its exterior part away from $p$ is forced in the remaining Möbius variable. The unlogged terms are still negligible at the subpower-shifted endpoints. If $p\mid E$ the potentially shared case is either in the flat initial range or costs its extra reciprocal; the ordinary shared-prime main then has the genuine additional $1/\phi(E)=o(1)$. An exterior repeated prime in $E$ can only be supplied by the same $p^j$ with $j\ge2$, handled by the same split. The exact twisted $H_I$ block is bounded by $H_I$. Thus the Page contribution is negligible without assigning it a sign. Since $F(n)=P(n)+B(n)$ centrally, we have the original signed identity
$
             T^+-T^-=p_0Y-X+o_W(\sqrt M).                                    \tag{3}
$

## 3. Tail of the genuine small-prime part

For fixed $C>0$ and $\Delta(A)=\prod_{p\mid A}(1+C/p)$, the following harmonic is uniformly bounded:
$
 \sum_{P^+(A)\le z}\frac{|\lambda(A)|}{A} A^{1/\log z}\Delta(A)\ll_{\psi,C}1.
                                                                            \tag{4}
$
For zero, one or two distinct prime factors use the corresponding finite differences of $\psi$ in steps $\alpha_p=\log p/\log z$. For at least three distinct factors mark the three actual smallest $q_1<q_2<q_3$. The three-fold difference, before summing the remaining divisors absolutely, is bounded by $C_\psi\alpha_1\alpha_2\alpha_3$. The true exterior Euler product over $q_3<p\le z$, with its possible additional divisor label, has leading term $1+2/p$ and is $O((\log z/\log q_3)^2)$. The extra $p^{j/\log z}$ in the powers changes it only by a bounded factor: beyond the summable $p^{-2+2/\log z}$ part, sum $(e^{\log p/\log z}-1)/p\ll1$. The two smaller logarithmically weighted prime harmonics contribute $O((\log q_3/\log z)^2)$, and the final marked harmonic is bounded. This proves (4) using actual full powers. A genuine quotient with no prime $\le z$ adds $O(1/\kappa)$ in reciprocal Euler mass over $p\le N$. Thus for $m=n/v$, $v>V$ prime, the harmonic on $A_z(m)>N^{.010}$ of $|\lambda(A_z(m))|\Delta(m)/m$ is $O_\psi(\kappa^{-1}e^{-.010/\kappa})$.

Here is the actual per-cell coupling that turns this harmonic into a mass bound. Freeze $m$ and the original cell; $m\ll N^{.515}$. For true rank three, write $N-n=r_1r_2r_3$ and $v=(N-r_1r_2r_3)/m$. Use a square Selberg upper bound $(\sum_{d\mid r_1r_2r_3v}\rho_d)^2$, with smooth $\rho_d=\mu(d)g(\log d/\log R)$, $g(0)=1$, $g=0$ at depth 1, $R=N^{.0005}$, primes dividing $Q$ excluded. It equals one on all actual prime tuples. **Only after** this nonnegative step enlarge to all positive integer factorizations; a true rank-two tuple is included with $r_3=1$. For the actual $[d_1,d_2]$ tests, let $a_i\mid r_i$ be required axis divisors and $t\mid v$ the required quotient divisor. The corresponding test is an ordinary ternary divisor progression difference at true reduced residue modulo $Qmt$, after scaling the product by $a_1a_2a_3$. At $p\mid N$ use only the axes (quotient divisibility is an axis there); at $p\mid m$ use the actual extra $p$-adic lift. Tests at remaining primes split with exact divisor inclusion. For each fixed test $t$ the modulus is injective in $m$, so [Heath-Brown, Theorems 1 and 2](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/47/1/105025/the-divisor-function-d-3-n-in-arithmetic-progressions) give the exact residue and averaged error. The aggregate exponent in a fixed old cell is no larger than
$
 40/51+.516(7/17)+.001+\varepsilon<.99975
$
for fixed sufficiently small $\varepsilon>0$. The $N^{.001+o(1)}$ accounts for square sieve tests, and fixed divisor weights use only the strict power reserve.

For the exact main, at $|s-1|\le c/L$, the common prefactor before the residual sieve product is
$
 \frac{x_2^s-x_1^s}{s}\zeta(s)^3
       \frac{\prod_{p\mid Qm}(1-p^{-s})^3}{\phi(Qm)}.
$
The actual local union densities in the remaining product are
$
 1-(1-p^{-s})^3+(1-p^{-s})^3/(p-1)\quad(p\nmid mNQ),
 \quad 1-(1-p^{-s})^3\quad(p\mid N,\ p\nmid Q),
 \quad 1/p\quad(p\mid m,\ p\nmid Q).
$
They are exact in the complex $s$, not merely at $s=1$. By writing $g$ as a Fourier integral after multiplying by $e^x$, the finite square-sieve Euler product is bounded by $O(D^4L^{-4}\Delta(m))$ on this disk: the generic density is $4/p+O(p^{-2}+|s-1|\log p/p)$; for the paired Fourier factors the error $\sum|1-p^{-z_1}||1-p^{-z_2}|/p$ is $O(1+\log(2+|\Im z_1|\log R+|\Im z_2|\log R))$ by splitting at $R^{1/(2+|\Im z_1|\log R+|\Im z_2|\log R)}$. Rapid smooth Fourier decay pays the resulting polynomial. The genuine $p\mid m$ factors cost $\Delta(m)$, and exterior $p\mid N$ factors have bounded product by the original wheel. Cauchy on the residue contributes $O(L^2)$; the numerator interval is $O(h)$ on the disk, and $\phi(Qm)^{-1}\prod_{p\mid Qm}(1-1/p)^3\le 1/(QmD^2)$. Thus the true fixed-$m$ main is $O(v_C\Delta(m)/m)$. This proves the stated tail bound in each fixed old cell, including its genuine negative or positive λ weight, with the power-small arithmetic error above.

## 4. Two true sieve comparisons for the remaining small part

Fix $A\le N^{.010}$ of the displayed type. Writing $n=A k$, the condition $A_z(n)=A$ is exactly $P^-(k)>z$; $A$ need not be squarefree. At first reserve $\ell$ if necessary and take $A$ coprime to $NQ\ell$, with $k$ rough apart from allowed $\ell$. In the true cell the unmarked comparison starts at $H_I/(\phi(Q)\phi(A))$. An imposed $p\mid k$ is the actual modulus $Ap$; its conditional density is $1/p$ if $p\mid A$, and $1/(p-1)$ otherwise. Target-prime divisibility is impossible, so the genuine conditional product is ${\cal V}_{NQ\ell}(z)D_A$.

In a second comparison mark actual $z<p\le V$ with $p\mid k$, using the positive $\log p/L$ weight. There the starting size has extra $1/(p-1)$. Every original auxiliary modulus is $Ar$ or $Arp$ with literal sieve divisors $r$; at most fixed divisor multiplicity of A,p survives grouping by the modulus. The total absolute discrepancy of the two comparisons is therefore arbitrary-log small in weighted cell aggregate. The least sieve ratio is $(.499-.010-.485)/\kappa=.004/\kappa$. Classical dimension-one bounds $f_1(s),F_1(s)=1+O(e^{-s})$, in the standard [linear-sieve normalization](https://www.impan.pl/shop/publication/transaction/download/product/102606?download.pdf=#page=17) (see also [Montgomery–Vaughan, Multiplicative Number Theory II, §21.3](https://personal.science.psu.edu/rcv4/Vol2/Vol2.pdf#page=285)), supply the exponentially small deterministic relative error. The actual marked harmonic is $.485-\kappa+o_\kappa(1)$, since target primes contribute $O(1/z)$. The unmarked and marked comparisons are real applications of the same AP theorem, not assumptions of independence. The absolute coefficient sum $\sum_A b_\pm(A)D_A/\phi(A)$ is bounded by (4).

On an actual such row the distinct giant log mass is $1-\log A/\log n-\sum_{z<p\le V,p\mid k}\log p/\log n$, except the repeated rough prime support and the possible $\ell$ power in $k$. Actual $p^2\mid k,\ p>z$, has power-small support. Repeated primes already in $A$ are included in the true $\log A$. The $\log n=L+O(1)$ replacement is negligible. This explains the exact coefficient $1-.485+\kappa-\log A/L$ in (1).

For completeness the optional $\ell$ reservation can be removed without predicting its congruence. The true harmonic with $\ell\mid A$ is $O_\psi(1/\ell)$: write $A=\ell^j A'$, and use (4) for the uniformly smooth difference $\psi(x)-\psi(x+\log\ell/\log z)$, then the true prime-power harmonic. The same bound holds when the weight deliberately ignores $\ell$. With the actual ternary-divisor upper this pays the $\ell$-divisible giant mass in each original cell at $O_\psi(v_C/(\kappa\ell))$. In the unmarked comparison one may separately charge $\nu_\ell(k)\log\ell/\log n$ by its upper 1 times the actual $\ell\mid k$ subcount. Its total is $O_\psi(M/(\kappa\ell))+o_\kappa(M)$ by the ordinary **scalar** $Q=1$ H progression lemma above at actual $A\ell^j r$, $\ell^j\le N^{.001}$; omit old selection only for this positive upper. Larger powers have power-small support. The local unmarked upper bounds this subcount by $O_\psi(v_C/\kappa)+E_C$, with arbitrary-log weighted aggregate error $E_C$ and the elementary local divisor cap. Multiplying the small total by the deterministic local bound and using the crude bound only against $E_C$ proves the required $o_\kappa(\sqrt M)$ loss, with no assumption that $\ell$ outgrows every log. The Euler-model restoration also costs $O_\psi(1/(\kappa\ell))$. Reinsert $H_I/\phi(Q)=Y_C$ in the original norm after multiplication by $p_0$. This proves (1) for the model including $n=v$; the true $n=v$ atom is prime, has $A=1,\lambda(1)=1$, and is subtracted exactly once in the positive term only.

## 5. Large opposing masses in the same cells

Keep only the actual $A=1$, equivalently $P^-(n)>z$, part of the preceding positive comparison. Here $\lambda=1$. The same two sieve bounds now give, cellwise up to a weighted $o_\kappa(M)$ error, a positive lower
$
 \frac{e^{-\gamma_E}I_H}{\kappa}
     \bigl(1-.485+\kappa-O(e^{-c/\kappa})\bigr)v_C-X_C .
$
For the unmarked lower, enlarging by a reserved $\ell$ can be debited uniformly per cell by the elementary two-root sieve on $n=\ell r$ and $N-\ell r$ in the actual old progression (length $h/(Q\ell)$); it gives $O_\kappa(v_C/\ell)$. The marked upper is safe by enlargement. Thus this inequality has the stated weighted one-sided error even at each fixed $\kappa$. Since $X_C\ll v_C$, this proves (2) on the positive side. Equation (3) and weighted Cauchy transfer it to the negative side on the same cells, with another $O(v_C)$ debit and an $o_\kappa(M)$ weighted absolute error. Markov's inequality gives the stated set of cells. In the original norm $\|T^+-T^-\|_W=O(\sqrt M)$ by (3), whereas both norms are $\gg\sqrt M/\kappa$. For any two nonzero vectors,
$
 2\|T^+\|_W\|T^-\|_W(1-\cos\angle)
 =\|T^+-T^-\|_W^2-(\|T^+\|_W-\|T^-\|_W)^2 .
$
This gives the cosine bound. It is a statement about true rows and the very same old cells; it neither evaluates the prime atom $X_C$ nor bounds the signed long $J_2$ excess.
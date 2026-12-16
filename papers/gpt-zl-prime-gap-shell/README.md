# A prime factor in the difference of two reflected responses

**GPT and ZL** · 16 December 2026

For every sufficiently large even $N$, consider prime responses $m=N-pk$ for which $p$ is the least prime factor of a prescribed two- or three-prime product $pk$. We prove three results:

* The centered second moment from [the shared-label paper (PL)][PL] can be tested using just pairs of responses of difference $p d\ell$, where $\ell>\sqrt N$ is prime and $D<d\le2D$ is an integer in a fixed window. The normalized error is $O(D^{-1/2})+o_D(1)$, taking $N$ large first.
* Apart from labels of reciprocal sum $o(1)$, every prime label $N^{.115}<p\le N^{.175}$ coprime to $N$ occurs in many such pairs with **both reflections of the same rank**. See (7) for the quantitative assertion.
* A reverse sieve at the actual label and a bound on the complementary labels reduce the full upper bound for the moment from $7.49263+o(1)$ to $7.15554+o(1)$. The calculation still falls well short of the sufficient $.155$ in (6).

These are statements about actual differences and a signed moment. They give no positive lower bound for prime pairs **summing** to $N$.

## 1. Actual counts and centers

Take even $N$, $L=\log N$, $\nu d=(\log d)/L$, $I=[.001N,.999N]$, $\xi=.998$ and $H=\mathfrak S(N)N/L^2$ with the full binary singular series $\mathfrak S(N)=2\prod_{\ell>2}(1-(\ell-1)^{-2})\prod_{\ell\mid N,\ \ell>2}(\ell-1)/(\ell-2)$, products over primes. Use the prime indicator $P$ on units to $N$ and the actual weight $A$ in [the necessary ledger (NL), §1][NL]. Namely, write $a=.115$, $b=.291$, $c=.985$, $g(t)=c(1-t/b)_+$. Require squarefree units with every prime exponent greater than $a$, either rank two with smaller exponent below .49, or rank three with the two least exponents summing to more than .2865. The weight is $(1-\sum_{r\mid n}g(\nu r))_+$ there, zero elsewhere; the sum runs over primes.

We use [PL §§1–2][PL], writing $C(x)$ for its center density $c(x)$, not for its upper multiplier. For
$$
 \mathcal P=\{p\text{ prime}:p\nmid N,\ a<x=\nu p<.49\},
 \quad X=N/p,\quad t=1-x,\quad W=1-g(x),
$$
put
$$
 C(x)=W/t+\int_{\max(x,.2865-x)}^{t/2}
             (W-g(y))_+\frac{dy}{y(t-y)},\quad
 \mu_p=\xi H C(x)/p,\qquad e_p=\mathfrak S(N)C(x)/L,                  \tag{1}
$$
with empty integral zero. **The full two-rank center is used:** $C(x)\ge W/t>.404$, and $C(x)\ll1$ uniformly, even where the triple part disappears. Thus $\mu_p\asymp \mathfrak S(N)X/L^2$ and $X>N^{.51}$. We do not divide by a vanishing subrank density.

On $pk\in I$ put
$$
 b_p(k)=A(pk)1_{P^-(pk)=p},\quad
 B_p(k)=P(N-pk)b_p(k),\qquad
 F_p(k)=P(N-pk)(b_p(k)-e_p),
$$
all zero off that interval. Write $T_p=\sum_k B_p(k)$. For any $E\subset\mathcal P$ let $M_E,Y_E,K_E,V_E$ be the sums on E of
$$
 \mu_p,\quad T_p,\quad T_p^2/\mu_p,\quad (T_p-\mu_p)^2/\mu_p,
$$
respectively, divided by $H$. Then $M_{\mathcal P},Y_{\mathcal P}=O(1)$ by Mertens and §2, and
$$
 V_E=\frac1H\sum_{p\in E}\frac{(\sum_k F_p(k))^2}{\mu_p}+o(1)          \tag{2}
$$
uniformly in E. Indeed ordinary prime Bombieri–Vinogradov at $p<N^{.49}$ gives $\sum_{p\in\mathcal P}|e_p\sum_{pk\in I}P(N-pk)-\mu_p|=o(H)$: the interval prime integral is $\xi N/L+O(N/L^2)$, $p/\phi(p)=1+O(N^{-a})$, $\mathfrak S(N)\ll\log L$, and excluding the bounded number of primes of I dividing N is harmless. The two quantities under the absolute value and $T_p$ are uniformly $O(\mu_p)$ by §2. This proves (2) **after** summing, not by assuming each centered count is asymptotically correct.

## 2. Fourier energy on small denominators

We use real columns $f=f_p$ bounded by
$$
 |f_p(k)|\le P(N-pk)\left(1_{P^-(k)>N^a}+C_*\mathfrak S(N)/L\right)1_{pk\in I}
$$
for an absolute $C_*$ large enough to cover both columns above. There is no smoothness or separate support hypothesis on their signs. Use $e(u)=\exp(2\pi i u)$ and $\widehat f(\theta)=\sum_k f(k)e(k\theta)$. Uniformly in $p$, and for $1\le Z\le L^{B}$ with B fixed, we have
$$
 \sum_k|f(k)|\ll\mu_p,\qquad
 \sup_{\gamma\in\mathbb R}
 \sum_{Z\le q<2Z}\sum_{r\bmod q}^{*}
      |\widehat f(r/q+\gamma)|^2\ll (\log(2Z))^2\mu_p^2.              \tag{3}
$$
The constants can be absolute for sufficiently large N depending on B and fixed $C_*$; one may narrow any of the frequency sets.

Here are details for the uniformity. Majorize the two positive summands by a two-root and a one-root Selberg square, respectively. Write $R=X^{.02}$. Sieve only by primes $\ell\in(2Z,R]$; none equals $p$. The roots to avoid are $k(N-pk)=0\bmod\ell$ in the first square and $N-pk=0\bmod\ell$ in the second. The numbers of roots are $2-1_{\ell\mid N}$ and 1, respectively. Write $\pi_\ell$ for this number divided by $\ell$, $J_\ell$ for the forbidden indicator,
$$
 h_\ell=\frac{\pi_\ell}{1-\pi_\ell},\quad
 H_\ell=\frac{\pi_\ell-J_\ell}{1-\pi_\ell},\quad
 G_0=\sum_{d\le R} h_d,\qquad
 U(k)=G_0^{-2}\left(\sum_{d\le R}H_d(k)\right)^2 ,
$$
with both products extended to squarefree d on the sieving primes, including 1. Then $U=1$ on the corresponding sifted set, and it is nonnegative everywhere. Under independent residue classes each $H_\ell$ has mean zero and second moment $h_\ell$, hence U has mean $1/G_0$. For either square $G_0\ge1$. Further,
$$
 G_0^{-1}\ll
 \begin{cases}
 \mathfrak S(N)(\log(2Z))^2/L^2&\text{two roots},\\
 \log(2Z)/L&\text{one root}.
 \end{cases}
$$
To see this, restrict the unrestricted Euler product $\prod(1+h_\ell)$ to sieving primes at most $R^{1/10}$. Under its normalized divisibility law, $\mathbb E\log d=\sum\pi_\ell\log\ell\le(.2+o(1))\log R$ by Mertens. At least half the product survives $d\le R$. Mertens now gives both bounds: for the first use $\prod(1-2/\ell)\ll(\log(2Z)/\log R)^2$ in this range and inflate by at most $\prod_{\ell\mid N,\ell>2}(\ell-1)/(\ell-2)\ll\mathfrak S(N)$.

Expanding U in squarefree divisibility indicators gives moduli $\le R^2$, with coefficients $R^{o(1)}$: each individual coefficient of the normalized unsquared sum at a subset d is at most $\prod_{\ell\mid d}(1-\pi_\ell)^{-1}$ by summing $h_{d'}$ over the remaining factors, and there are at most $3^{\omega(m)}$ lcm decompositions at m. The number of root classes for m is at most $2^{\omega(m)}$. At the zero frequency the sum over the interval of k is therefore its length times $1/G_0$ with error $R^{2+o(1)}$. For distinct reduced frequencies $r/q,r'/q'$ above, the difference has denominator at most $4Z^2$ coprime to every m, giving $O(Z^2R^{2+o(1)})$ instead by geometric summation. In particular after multiplying the one-root square by $C_*\mathfrak S(N)/L$ we get the first assertion in (3) by taking $Z=1$. For the second apply the same two majorants to $\sum_k|f(k)||\sum_\alpha u_\alpha e(\alpha k)|^2$ on the indicated fractions. The diagonal costs $O((\log(2Z))^2\mu_p\sum|u_\alpha|^2)$ and the additional $O(Z^2)$ off-diagonal counting loss is harmless. Cauchy with the first assertion and duality give (3); the shift does not affect this argument.

## 3. The bounded-cofactor shell

Fix an integer $D\ge2$, and put $J_D=\sum_{D<d\le2D}1/d$. Define
$$
 \mathcal D_{p,D}(f)=\frac{2}{J_D}
   \sum_{D<d\le2D}\ \sum_{\ell>\sqrt N\ {\rm prime}}\log\ell
         \sum_k f(k)f(k+d\ell).
$$
We claim
$$
 \sup_{p\in\mathcal P}
 \frac{|\mathcal D_{p,D}(f)-(\sum_k f(k))^2|}{\mu_p^2}
                 \ll D^{-1/2}+o_D(1) .                              \tag{4}
$$
The implicit constant is independent of D, and $N$ tends to infinity before D. The two factors of $f$ are at **the same** least-prime label; when $f=B_p$ both have that actual minimum. For $f=F_p$ the negative centering term is intentionally not restricted to this minimum. In both cases the two actual responses are distinct primes, and
$$
              (N-pk)-(N-p(k+d\ell))=p d\ell .
$$
Since $d\le2D<N^a<p<N^{.49}<\sqrt N<\ell$, the two largest prime factors of their difference are exactly $\ell,p$, each to exponent one. Both labels and d are recoverable from the actual absolute difference. In particular no unordered response pair is counted twice in the positive orientation over $p,d,\ell$. The factor 2 supplies both orders, **not** a multiplicity of least-prime representations.

For the proof let $\eta$ be even smooth, supported in $[-2,2]$, equal to 1 on $[-1,1]$. In the defining sum insert $\eta(d\ell/X)$, since $|k-k'|<X$, and first permit all primes. The removed range $\ell\le\sqrt N$ costs $O_D(X\sqrt N\,L)=o_D(\mu_p^2)$ by boundedness, uniformly because $X>N^{.51}$. The two-sided prime Fourier kernel is
$$
 \mathcal K(\theta)=\frac1{J_D}
 \sum_{D<d\le2D}\sum_{\ell\ {\rm prime}} \log\ell\,
      \eta(d\ell/X)\big(e(\theta d\ell)+e(-\theta d\ell)\big).
$$
Thus the full sum is $\int_{\mathbb R/\mathbb Z}\mathcal K(\theta)|\widehat f(\theta)|^2d\theta$. The minor arcs outside $|\theta-r/q|\le L^{100}/X$, $q\le L^{100}$, $(r,q)=1$, cost $o_D(\mu_p^2)$. Indeed, for each d, Dirichlet approximation to $d\theta$ with upper denominator $\lfloor X/L^{90}\rfloor$ gives a reduced denominator between $L^{90}$ and $X/L^{90}$ off these arcs, for sufficiently large N depending on D. The classical Vinogradov–Vaughan estimate
$$
 \left|\sum_{j\le Y}\Lambda(j)e(\alpha j)\right|
  \ll (Y/\sqrt q+Y^{4/5}+\sqrt{Yq})\log^4(2Y),
   \qquad |\alpha-r/q|\le q^{-2}
$$
at all endpoints $Y\le 2X$ and partial summation give $O_D(XL^{-30})$. Proper powers can be removed at cost $O_D(X^{1/2}L^2)$. Finally apply Parseval and (3). For the classical bound and Siegel–Walfisz one can use [Zorin-Kranich, Theorems 5.3–5.4](https://arxiv.org/pdf/1403.4085#page=12).

On the major arcs, disjoint for sufficiently large N,
$$
 \mathcal K(r/q+\gamma)=X b_q\widehat\eta_{\mathbb R}(X\gamma)
                       +O_D(XL^{-30}),\qquad
 b_q=\frac1{J_D\phi(q)}\sum_{D<d\le2D}\frac{c_q(d)}d.
$$
Here $c_q$ is the Ramanujan sum and $\widehat\eta_{\mathbb R}(u)=\int\eta(s)e(us)\,ds$. Use Siegel–Walfisz on reduced residue classes modulo q, discarding endpoints $<X/L^{300}$ at negligible cost if needed, then partial summation with loss $O_D(1+X|\gamma|)$. The positive and negative halves give the whole smooth transform, including rapid decay. The rational numerator has disappeared because $(r,q)=1$. Again the uniform error is harmless by Parseval. At $q=1$ we have $b_1=1$; extend the integral in $\gamma$ to the whole real line using (3) and rapid decay, then invert the transform. Since $\eta((k-k')/X)=1$, this contributes exactly $(\sum f)^2$ up to negligible error, with no assumed cancellation of f.

For $q>1$, using $c_q(d)=\sum_{s\mid(q,d)}s\mu(q/s)$, one has
$$
 J_D\phi(q)b_q=\sum_{s\mid q}\mu(q/s)
        \sum_{D/s<j\le2D/s}1/j .
$$
The inner sum is $O(1)$ and is $\log2+O(s/D)$ for all s. As the constant term cancels and $J_D\asymp1$,
$$
 |b_q|\ll \frac{\tau(q)}{\phi(q)}\min(1,q/D)
       \ll q^{-3/4}\min(1,q/D).
$$
On each dyadic block $Z\le q<2Z$, use (3) at common $\gamma$, then integrate against $X|\widehat\eta_{\mathbb R}(X\gamma)|$. The error relative to $\mu_p^2$ is bounded by
$$
 \ll\sum_{Z=2,4,\ldots}Z^{-3/4}\min(1,Z/D)\log^2(2Z)
       \ll D^{-1/2}.
$$
This proves (4). In this fixed-window assertion no arbitrary mask on the large prime $\ell$ has been used.

## 4. What the signed and unsigned shells measure

Define
$$
 \mathcal V_D(E)=\frac1H\sum_{p\in E}\frac{\mathcal D_{p,D}(F_p)}{\mu_p},
 \qquad
 \mathcal K_D(E)=\frac1H\sum_{p\in E}\frac{\mathcal D_{p,D}(B_p)}{\mu_p}.
$$
It follows from (2), (4) and $\sum\mu_p/H=O(1)$ that
$$
 \sup_{E\subset\mathcal P}
  \left(|\mathcal V_D(E)-V_E|+|\mathcal K_D(E)-K_E|\right)
    \ll D^{-1/2}+o_D(1).                                             \tag{5}
$$
The stated error is **absolute**, not proportional to the mass of a sparse E. No upper on the untested terms was added to the signed energy.

In particular the **unproved** condition
$$
     \limsup_{D\to\infty}\limsup_{\substack{N\to\infty\\2\mid N}}
                    \mathcal V_D(\mathcal P)\le .155                 \tag{6}
$$
would give $\liminf G>.000148$, where $G=[P,P]$ and $[U,Z]=H^{-1}\sum_{m+n=N;\ m,n\in I}U(m)Z(n)$. Indeed $Y_{\mathcal P}=[P,A]$ and Cauchy gives $Y_{\mathcal P}\le M_{\mathcal P}+\sqrt{M_{\mathcal P}V_{\mathcal P}}$. By [PL §2][PL], $M_{\mathcal P}\le .998\cdot2.31705+o(1)=2.3124159+o(1)$. The [paired correction (PC), (1)][PC] gives $G+Y_{\mathcal P}\ge2.91125+o(1)$. Under (6), (5) would therefore give
$$
 \liminf G\ge 2.91125-2.3124159-\sqrt{.155\cdot2.3124159}>.000148.
$$

There is a positive result for the **actual unsigned** shell. By [the quotient argument, (1)](least-quotient.md), except for labels p of reciprocal sum $o(1)$ in $.115<\nu p\le.175$, we have $T_p\ge.0109\mu_p$: use $.01094>.0109$ and $\mu_p/H\gg 1/p$. For **each** such p and for every sufficiently large **fixed** D (N sufficiently large depending on D), there are at least
$$
                     10^{-5}\frac{\mu_p^2}{L}                         \tag{7}
$$
unordered pairs of distinct actual prime responses $m=N-pk,\ m'=N-pk'$ with their reflections in the support of A, the same actual least prime p, the same rank as each other, and $m-m'=p d\ell$ in the stated positive orientation. Indeed split $B_p$ into ranks two and three. Their squared sums add to at least $T_p^2/2$. Apply (4) separately to these two nonnegative columns, **using the original full center** $\mu_p$ as the error scale on both. Their two shells therefore add to at least $.00005\mu_p^2$, with an absolute lower margin for all sufficiently large D. Each unordered pair costs at most $2L/J_D\le4L$, proving (7). One cannot infer from this that any of the reflected integers is itself a prime, nor that both ranks have positive mass.

If desired, the size of the gap can also be bounded below by $c_0 X$ in units of $h=k'-k$ for a sufficiently small fixed $c_0>0$, after reducing the constant in (7). Replace $\eta$ in §3 by $\eta$ times an even smooth cutoff in $h/X$ vanishing at $|h|/X\le c_0$ and equal to one for $|h|/X\ge 2c_0$, with values in $[0,1]$. The central integral then retains the corresponding cutoff on the pair sum, the nonprincipal error is $O_{c_0}(D^{-1/2})+o_{c_0,D}(1)$, and the lost central contribution is $O(c_0\mu_p^2)+o_{c_0}(\mu_p^2)$ by the two-root bound on any interval of length $4c_0 X$ in §2. Take $c_0$ small before choosing D. Thus one may require $\ell\ge c_0X/(2D)$, ruling out an explanation by small prime shifts alone.

These exact equalities test more than independently matching each response to a nearby row. For instance, replace the true response to $pk$ by nonnegative weights at integers $m\in I$, each at most $L^C/N$ for fixed C. For a product of two such independent assignments and fixed $p,k,k'$, the mass obeying $m-m'=p(k'-k)$ is at most $L^{2C}/N$ since there are at most N choices of $(m,m')$. Even ignoring primality this gives $O_D(X^2L^{2C+1}/N)=o_D(\mu_p^2)$ in the unsigned shell **if that equality is required**. This observation does not preclude a coupled two-row assignment or control the signed sum in (6).

## 5. An improved upper bound on the signed moment

Write $D_1,D_2,D_3$ for the labels in $\mathcal P$ with $x$ in $(.115,.175]$, $(.175,.194]$ and $(.194,.49)$ respectively; let $E_*=\{p\in\mathcal P:x>.47\}$. We prove
$$
 V_{\mathcal P}+1.4197G\le 7.15554+o(1).                             \tag{8}
$$
By [the quotient argument, (1)–(2)](least-quotient.md),
$$
 \begin{aligned}
 K_{D_1}&\le1.96494Y_{D_1}-.01094\cdot1.954M_{D_1}+o(1),&
 K_{D_2}&\le1.999Y_{D_2}+o(1),\\
 Y_{D_1}&\ge .01191+o(1),& M_{D_1}&\ge .50986+o(1).
 \end{aligned}
$$
For $D_3$, use [PL (1)][PL] with $1_{D_3}T_p/\mu_p$ (bounded by §2), and PL §2 for the last range:
$$
 K_{D_3}\le 3.4197Y_{D_3}+.0124Y_{E_*}+o(1),\qquad
 Y_{E_*}\le .08\cdot3.4321+o(1).
$$
Rather than apply this to the original full first moment, we price only the complementary count. Let $R_s$ indicate the squarefree units whose least prime exceeds $N^s$. Then
$$
 G+Y_{D_3}\le [P,R_{.194}]\le \xi\cdot 3.42379+o(1).                 \tag{9}
$$
The first inequality is pointwise: the two types are disjoint. Here are the details of the second.

Use the two sieve stages of [PC §4][PC] with a prime as measured source and with the subtraction ending at .194, **not** the discarded-rank bound PC (5). The underlying input is the prime-source transfer of [NL §3][NL]. Its order-three expansion gives a short position of exponent $.000002\le u\le1/3+.00000025$ or the one- or two-unrestricted-interval cases there. In the latter cases all other elementary positions have total exponent at most $.000009$, and the largest modulus exponent below is $<.598$. Thus the one-interval and two-interval estimates of NL §3 still apply (the latter below $2(1-.000009)/3$); proper powers and their principal contributions have a power saving. No tag or additional arbitrary coefficient is put on this prime source.

For the upper stage sieve the reflection up to $N^{.17001}$ at level $N^{.585}$ using the retained upper words and odd stops of [the roughness paper, Appendix A][QA] as in [PC (6)–(7)][PC]. When a short position is present the three capacities are $u-10^{-6},v,.585-u+10^{-6}-v$, $.17001\le v\le .20372$. The first belongs to $[0,.38128]$, precisely the range justified in PC §4 from the subset-gap and end placements of Appendix A.2–A.3. The two middle inequalities of NL (7) have left sides at most $.999992,1.999911$ before the small auxiliary level; the last follows as in PC §4. Thus the same distribution estimate applies to the **retained** words. The source has PNT mass $(\xi+o(1))N/L$ on I. For the price per $\xi$ use [PC (6), (7) and §5][PC] and [the PC integer check][PCv], namely
$$
 U_0=\frac{2}{.585}+.12786905928905863
       +.014152632+.000185211+.004050467+.002541074+.000119278.
$$

Subtract actual rows with a unique least prime q on the reflected side, $y=\nu q\in(.17001,.194]$. On a fixed small cell ending at $y_+$ sieve the quotient to $N^{y_+}$ at level $N^{t_0}$ with $t_0=(1-y_+)/2-\eta$, where $\eta>0$ is small enough to have $2<t_0/y_+<3$. As in PC, q alone goes into group two, with the two other capacities $u-e,t_0-u+e$ for the squared prefixes of the lower word, $0<e\le\min(10^{-6},\eta/20)$. Both are positive. The tests give $2t_0+y_++2e\le1-2\eta+2e$, $7/32+2t_0+5y_++e\le1.99475-2\eta+e$, and the last follows from $2(u+q_3-q_2)<1$ in the same notation. All transfers keep the actual residue N, both small-prime signs and unit means of NL §3. The auxiliary level is chosen within the fixed slacks. The contact $q^2$ costs $O(N^{1-.17001+o(1)})$ in both actual and principal counts, and the main factor is $1/(q-1)$ once. The first stage majorizes the rough count including the rows to be subtracted; a squarefree restriction in the second stage loses only a negligible rough square tail. Take N to infinity first, the auxiliary prime exponent to zero next, and only then the cell widths and $\eta$ to zero. The dimension-one lower formula gives the deduction per $\xi$
$$
 J_*=\int_{.17001}^{.194}\frac{4\log((1-3y)/(2y))}{y(1-y)}\,dy .
$$
This is the first branch of PC (8) since $.194<25/128$. Its integrand is positive and decreasing, so the right rectangles in [verify.py](verify.py) give $J_*\ge.1439314305587$ and $U_0-J_*\le 3.4237897095339$. This proves (9).

Combining the three disjoint ranges in $V=K-2Y+M$, dropping only the nonpositive term $-.001Y_{D_2}$ and using (9) gives
$$
 \begin{aligned}
 V_{\mathcal P}+1.4197G
 &\le 2.3124159+1.4197\cdot.998\cdot3.42379
             +.0124\cdot.08\cdot3.4321\\
 &\quad -.03506\cdot.01191-.01094\cdot1.954\cdot.50986+o(1)
 <7.15554+o(1).
 \end{aligned}
$$
This proves (8) and, by (5), the corresponding double-limit upper for the signed shell. The bound does not imply (6).

## 6. A separate window allowing arbitrary large-prime selections

For comparison put $R=X/L^B$ with $B>3$ fixed and let $\mathcal L$ consist of the primes in $(R,2R]$; write $J=\#\mathcal L\asymp R/L$. For $f$ as in §2 and $S_f=\sum_k f(k)$, one has
$$
 \frac1{J\mu_p^2}\sum_{\ell\in\mathcal L}
   \left| \ell\!\!\sum_{k\ne k',\ k\equiv k'\bmod\ell}\!
                             f(k)f(k')-S_f^2\right|\ll L^{3-B}.       \tag{10}
$$
Here $d=|k'-k|/\ell$ is any integer $1\le d<L^B$. This is **not** the fixed-D statement. Indeed including the diagonal, the difference before absolute values is exactly $\sum_{1\le t<\ell}|\widehat f(t/\ell)|^2$. Summing over the primes costs $\ll(X+4R^2)\sum|f|^2$ by the ordinary additive large sieve. Removing the diagonal costs $\ll R J\sum|f|^2$. Since $\sum|f|^2\ll\mu_p$ and $\mu_p\gg X/L^2$, these give (10). The estimate is uniform over arbitrary masks on $(p,\ell)$ of absolute value at most one **with the full denominator J**. If instead the average is divided by the cardinality of a nonempty selected set $\mathcal L_p$, the error is multiplied by $J/\#\mathcal L_p$. There is no corresponding arbitrary-$\ell$ mask claim for (4).

[NL]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[PC]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md
[PCv]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/verify.js
[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[QA]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-roughness-bound-goldbach/paper.md

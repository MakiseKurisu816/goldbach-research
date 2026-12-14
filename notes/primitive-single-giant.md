# The single-large-prime branch of the unweighted primitive sum

This note treats **one signed branch of the sum of all nonempty labels**, not the sum of absolute values in those labels. The estimate is unconditional given the ordinary sieve and low-conductor results in [HC](single-primitive-band.md). It concerns the two actual prime columns and the actual restricted triple column at the same even N. The bounds are wide; in particular they do not decide even this branch's sign.

## 1. Exact branch, normalization and limiting bounds

Use HC §§1–3. Thus \(L=\log N,\ l=\log L,\ J=[N/L^8,N-N/L^8]\) with strict halves \(J_\pm\), \(\nu=\log_N\),
\[
 H=\mathfrak S(N)N/(2L^2),\quad
 \sigma=\eta^{.9995},\quad \delta=\eta^{.999},\quad\rho=\eta^{.9988},
 \quad B=\sqrt N/L^A,\quad D=B/N^\delta,\quad Y=N^\sigma,\quad Z=N^\rho .
\]
Here \(A\ge10^6\) is fixed; take N to infinity first at fixed small \(\eta\), then \(\eta\downarrow0\). "Rapid" means a quantity whose absolute limsup in N is \(O_j(\eta^j)\) for every fixed j. We use \(R=\log^2(1/\eta), K=2\lceil R\rceil,\ \xi=(2K+4)\sigma,\ F_0=N^{\rho R}\). Write \(\varrho\) for Dickman's function, \(E=e^\gamma\) with Euler's constant \(\gamma\), and \(R_X(m)=\mu^2(m)1_{P^-m>X}\). Throughout \(m=N-r\). Use the nonnegative columns \(G=P1_{J_\pm}\) or \(F_{\rm last}1_{J_-}\) exactly as in HC; the latter's angular gates, including their actual \(\tau_*=\eta^{.9986}\), are unchanged.

In HC (5), where \(\mathcal K\) is HC (1), restrict to **b prime** in the forced decomposition \(k=ab,\ a\) supported in \((Y,Z]\), \(P^-b>Z\). Denote this part, including the minus sign, by
\[
    {\cal C}_1(G)=-\frac{\sigma}{\rho}
           \sum_{\substack{k=ab\in\mathcal K\\ b\ {\rm prime}}}
                 \mu(k)\varrho(t_b)\Theta_G(k),
       \qquad t_b=\log_Z(D/b).
\]
The actual primitive data are
\[
 \partial_k(r)=\prod_{p\mid k}\left(1_{p\mid N-r}-\frac{1_{p\nmid r}}{p-1}\right),
 \qquad
 \Theta_G(k)=H^{-1}\sum_{r\in J}G(r)R_Y(N-r)\partial_k(r).
\]
Define \(\mathcal B_1=\{b\text{ prime}:b\nmid N,\ 0\le t_b<R\}\). For every b in this set \(b>N^{.49}\) eventually at small \(\eta\). Put
\[
  X_G(b)=H^{-1}\sum_{r\in J}G(r)R_Z(N-r)1_{b\mid N-r},\qquad
  A_G=\sum_{b\in\mathcal B_1}\varrho(t_b)X_G(b),\qquad
  V_G=H^{-1}\sum_{r\in J}G(r)R_Z(N-r).
\]
We prove the exact normalization up to rapid errors
\[
 \boxed{\displaystyle
   {\cal C}_1(G)=A_G-V_G\sum_{b\in\mathcal B_1}
                         \frac{\varrho(t_b)}{\varphi(b)}
                        +{\rm rapid}.}                               \tag{1}
\]
The second term tends to \(2c_G\), not necessarily with a rapid rate. Here \(c_P=1\) on **each** half, and
\[
 c_F=\int_{5/26}^{1/3}\frac{\log(w/(1-u-w))}{u(1-u)}\,du,
 \qquad w=\min(1-2u,\ 7/64+49u/32),
 \qquad .24781<c_F<.24782 .                                          \tag{2}
\]
For the double lower and upper limits (first in N, then in \(\eta\)) we have
\[
 \begin{split}
    \liminf A_G &\ \ge c_G\cdot
            4\int_2^4 \varrho(t)\frac{\log(t-1)}{t}\,dt
                                                  > .084\, c_G,\\
    \limsup A_P &\ \le \frac{2}{E}\int_0^\infty\varrho(t)
                 \min\left(4,\frac{2E}{\min(t,3)}\right)\,dt <6.56 .
 \end{split}                                                         \tag{3}
\]
At zero the minimum is 4. Consequently \(\liminf {\cal C}_1(G)>-1.916c_G\) and
\(\limsup {\cal C}_1(P)<4.56\). In HC the prime columns occur with **negative** sign, so it is the weaker 4.56 bound that controls their negative cost. No upper cap of 4 is asserted for a triple column.

## 2. Restoring the whole small-prime product

Every \(k\) in this branch has \(b\in\mathcal B_1\), because
\(b>B/N^{\xi+\rho R}\) and \(\delta>\xi\). Conversely at any such b the only other restrictions on a are squarefreeness, \((a,N)=1\), prime support in \((Y,Z]\), \(a\le F_0\) and \(ab>B/N^\xi\). First restore the excluded low conductors \(ab\le B/N^\xi\) at rapid cost by HC (8): the coefficient is bounded by 1, each k has only its forced split and k is above 1. There is no extension of (8) to higher conductors in this step. In particular the restriction on b by \(t_b\) and the true angular column in \(\Theta_G\) are unchanged.

Since \(-\mu(ab)=\mu(a)\), we want the full product in a. The tail beyond \(F_0\) has a rowwise bound, **not** an invocation of (8) or HC (7) on arbitrary ab. Indeed
\[
 \sum_{b\in\mathcal B_1}|\partial_b(r)|\ll1,\qquad
 \sum_{a>F_0}|\partial_a(r)|
 \le e^{-R}\prod_{\substack{Y<p\le Z\\p\nmid N}}(1+e|\partial_p(r)|)
 \ll e^{-R}(\rho/\sigma)^{O(1)}4^{\omega(m)}
\]
with the stated conditions on a. The first inequality uses \(b>N^{.49}\) and the reciprocal prime bound; the second uses the Rankin multiplier \(\exp(\nu a/\rho-R)\). On squarefree m,
\(4^{\omega(m)}\le 2^{20}\sum_{u\mid m,\ u\le N^{.1}}2^{20\omega(u)}\), by the product of the smallest \(\lfloor\omega(m)/10\rfloor\) primes. Common prime exceptions with N cost \(o_\eta(1)\) since every prime of r exceeds \(N^{.19}\). For other u, the two-root estimate in HC (7) gives \(O(H/(\sigma u))\) for the count with \(u\mid m,\ R_Y(m)=1\) on the hard column. The u Euler product above Y costs a fixed power of \(1/\sigma\), so the tail is rapid even after absolute summation.

All p in the a-product are below the smallest prime of r. For \(p\nmid N\) this gives \(1-\partial_p(r)=1/(p-1)\) when \(p\mid m\), \(p/(p-1)\) otherwise. Also \(p\mid N,\ p\le Z\) cannot divide m on the column. Thus with HC's actual small label s,
\[
 \frac{\sigma}{\rho}\prod_{\substack{Y<p\le Z\\p\nmid N}}(1-\partial_p(r))
             =\frac{1+o_\eta(1)}{s(m)}\qquad\text{on } R_Y(m)=1 .
\]
The error uses Mertens and \(O(L/Y)\) omitted prime reciprocals. Nontrivial s cost \(O(1/Y)\) here; the bound on the b-sum and HC (7) at k=1 justify this replacement inside the measured sum. This is why it works for the **unweighted** sum of labels. Finally \(b\nmid r\): this is plain for P, and for the triple its largest factor is below \(N^{.5-100\tau_*}\) whereas \(\delta+\rho R=o(\tau_*)\). So \(\partial_b=1_{b\mid m}-1/\varphi(b)\), proving (1).

## 3. Normalizing the principal term

Write \(c_{G,\eta}\) for the limiting count in units \(N/(2L)\) at fixed \(\eta\). For P it is 1. For the triple product with \(u=\nu p_1,\ v=\nu p_2,\ w=\nu p_3\) use \(w=1-u-v\) in the limiting gates. The density is \(du\,dv/(uvw)\) on \(u<v<w\); no factorial is inserted. To see this first sum the final prime by the prime number theorem on the half interval at fixed first two primes, then use the reciprocal prime theorem on those two slots. All three exponents are above .19 and \(u+v+w=1+O(l/L)\); the discarded boundary slabs have vanishing mass by the same prime estimates. Equivalently use upper and lower fixed log-coordinate boxes before refining. When \(\eta\downarrow0\), the last gate is \(w<7/64+49u/32\); the sorting gate is \(w<1-2u\), and \(w>(1-u)/2\). The minimum of the upper bounds is below .5. Feasibility is exactly \(5/26<u<1/3\). Integrating in w gives (2) and \(c_{G,\eta}\to c_G\).

The small-prime sieve through Z gives
\[
             V_G=\frac{c_{G,\eta}}{E\rho}
                       +{\rm rapid}+o_\eta(1).                      \tag{4}
\]
For detail use the same even brackets of orders \(K+2i\) in successive logarithm-halved bands as HC §2, now with Z replacing Y. Their levels are \(N^{(2K+4)\rho}<B\); the corresponding lower bracket can be obtained by subtracting each band's order \(K+2i+1\) binomial times the other upper brackets. For nonnegative factors this bounds the product error by telescoping, with total level at most \(N^{(2K+6)\rho}\). Each divisor pattern has multiplicity \(O(1+l)\) at most. HC §3 pays the absolute discrepancies by low-level BV. At primes dividing N through Z no root is needed, and none of the hard r are divisible by a sieving prime. The principal survival is
\[
              \prod_{\substack{p\le Z\\p\nmid N}}(1-1/(p-1))
                =(1+o_\eta(1))\mathfrak S(N)/(E\rho L).
\]
Band rates have uniformly bounded sums and survival bounded below; the summed relative bracket error is \(O(\exp(-K\log K/2))\). Repeated factors above Z cost \(O(N/Z)\) before normalization. These facts prove (4).

The reciprocal prime theorem on the b-interval gives at fixed \(\eta\)
\[
      \sum_{b\in\mathcal B_1}\frac{\varrho(t_b)}{\varphi(b)}
       \longrightarrow \rho\int_0^R
                  \frac{\varrho(t)}{.5-\delta-\rho t}\,dt .          \tag{5}
\]
The removed primes of N cost \(o_\eta(1)\). Since \(\int_0^\infty\varrho=E\), (4)–(5) prove the \(2c_G\) normalization. One verification of the integral identity: the Laplace transform at \(s>0\) of \(\varrho\) is \(s^{-1}\exp(-\int_s^\infty e^{-u}du/u)\), by the convolution exponential in HC §5. At \(s\downarrow0\) the integral in the exponential is \(-\log s-\gamma+o(1)\).

## 4. BV with the unused level, on bins of the *same* variable

For any fixed bin \([\alpha,\beta)\subset[0,R)\) write
\(A_G[\alpha,\beta)=\sum_{\alpha\le t_b<\beta}\varrho(t_b)X_G(b)\) and
\[
             M[\alpha,\beta)
              =\frac1{E\rho}\sum_{\alpha\le t_b<\beta}
                                \frac{\varrho(t_b)}{\varphi(b)} .
\]
All b sums here and below are in \(\mathcal B_1\). Main terms on the bin are in units \(c_{G,\eta} M[\alpha,\beta)\).

Suppose first \(\alpha>0\). In the sieve for \(b\mid N-r\), restrict the extra sieve divisors d to support through \(Z^u\), \(0<u\le1\), \(p\nmid N\), and level \(Z^{us}\) with \(us\le\alpha\). Then \(bd\le D\), and each such modulus has only one b because its remaining prime factors are through Z. Its reduced residue is the actual N. No factor of r meets b or the support through Z, as checked above. Thus HC §3 pays the total error for both P and the original triple restrictions, including after inserting the bounded \(\varrho(t_b)\). The only repeated-prime correction in passing to \(R_Z\) has summed cost \(O(N/Z)\) as the number of b per row is bounded. The local rates at small primes are \(g(p)=1/(p-1)\) for \(p\nmid N\) and zero otherwise. They satisfy the dimension-one upper condition uniformly: the product of \((1-g(p))^{-1}\) on any interval of primes starting at \(w\ge 3\) is at most the endpoint log ratio times \(1+O(1/\log w)\), by Mertens and the \(O(p^{-2})\) perturbation. The prime 2 is omitted.

We use the classical linear sieve (Friedlander–Iwaniec, *Opera de Cribro*, Ch. 11; see also [Lichtman, p. 30](https://arxiv.org/pdf/2309.08522#page=30) for the functions), with bounded Rosser weights, on each fixed bin. Its main factor is \(F(s)=2E/s\) for \(1\le s\le3\) above and \(f(s)=2E\log(s-1)/s\) for \(2\le s\le4\) below. The survival through \(Z^u\) gives the additional factor \(1/u\) relative to (4). If \(0<\alpha\le2\), use \(s=2,\ u=\alpha/2\) for an **upper** bound, since omitting primes from the roughness condition is allowed that way. If \(\alpha>2\), take \(s=\min(\alpha,3),\ u=1\). This proves
\[
     A_G[\alpha,\beta)
       \ \le\left(\frac{2E}{\min(\alpha,3)}+o_\eta(1)\right)
                c_{G,\eta} M[\alpha,\beta)+o_\eta(1).              \tag{6}
\]
On \(2\le\alpha\le4\), take \(u=1,\ s=\alpha\) in the lower bound:
\[
     A_G[\alpha,\beta)
       \ \ge\left(\frac{2E\log(\alpha-1)}{\alpha}+o_\eta(1)\right)
                  c_{G,\eta} M[\alpha,\beta)+o_\eta(1).            \tag{7}
\]
The errors here can depend on the fixed bin. The formulas do not require a pointwise BV remainder at each b.

## 5. A second majorant for the actual prime, including \(t_b=0\)

We show
\[
        A_P[\alpha,\beta)\le(4+o_{\eta\to0}(1)+o_\eta(1))
                                  M[\alpha,\beta)+o_\eta(1)         \tag{8}
\]
also for a bin starting at zero. This uses the same \(\varrho(t_b)\), prime normalization and actual m interval as (6). The outer small error in \(\eta\) is uniform in b. We give details because applying two sieve bounds as if their events were independent would not justify the constant.

Fix b and write \(m=bv\). The interval of v has real length
\(X_b=(N/2-N/L^8)/b\). Impose the upper bracket \(B^+(v)\) of orders \(K+2i\) on the small prime hits of v through Z in exponent-halved bands. Put \(z_0=N^{1/4-\sqrt\rho}\). Impose a Selberg square \((\sum_{d\mid N-bv}\lambda_d)^2\) supported on squarefree \(d\le z_0\), with \(\lambda_1=1\). The product is nonnegative and at least 1 on the counted rows, since the actual prime \(r=N-bv\) exceeds \(z_0\). In the CRT main term, the residues of v at different primes are independent uniform classes; this statement is about interval counting **after expansion only**. When v avoids all primes through Z, the conditional hit probabilities for \(N-bv\) are
\[
 g(p)=
  \begin{cases}
    0,&p\le Z,\ p\mid N,\\
    1/(p-1),&p\le Z,\ p\nmid N,\\
    1/p,&Z<p\le z_0 .
  \end{cases}
\]
In particular no sieve divisor d uses a zero-rate prime. We have \(b>z_0\), and a prime of N above Z has the ordinary \(1/p\) rate. Define \(h(p)=g(p)/(1-g(p))\) extended multiplicatively on squarefree integers, zero off squarefrees, and \(J_0=\sum_{q\le z_0}h(q)\). With \(h(d)>0,\ d\le z_0\), use
\[
     \lambda_d=\frac{\mu(d)}{J_0}\prod_{p\mid d}(1-g(p))^{-1}
                           \sum_{\substack{q\le z_0/d\\(q,d)=1}}h(q).
\]
All other weights are zero. Under the displayed rates, the square's expectation is \(1/J_0\): for squarefree q of positive h,
\(\sum_{q\mid d}\lambda_d g(d)=\mu(q)h(q)/J_0\) up to \(z_0\), by subset inversion. The expectation is the sum of the squares of these inner sums divided by \(h(q)\), using \(1/g((d,e))=\sum_{q\mid(d,e)}1/h(q)\) on the support.

Here \(J_0=(1+o_\eta(1))\log z_0/\mathfrak S(N)\) uniformly for even N. In fact \(h=(1/n)*c\) as a Dirichlet convolution with \(c(p)=h(p)-1/p,\ c(p^2)=-h(p)/p\) and higher local terms zero; extend \(g(p)=1/p\) above \(z_0\) for this computation. Off the primes dividing N through Z both local terms are \(O(p^{-2})\), up to absolute small-prime constants. At the exceptional primes the only nonzero term is \(-1/p\). Thus \(\sum |c(d)|(1+\log d)\ll l^{O(1)}\), by splitting these primes at L and using \(\sum_{p\mid N}\log p\le L\). Also \(\sum c(d)=\prod_p(1-1/p)(1+h(p))=(1+o_\eta(1))/\mathfrak S(N)\). Summing \(1/n\) and using the log moment proves the evaluation, since \(\mathfrak S(N)\ll l\).

Now condition on **which** primes through Z divide v, not just on no hits. For a hit prime with \(p\nmid N\), the event \(p\mid N-bv\) becomes impossible. The joint law for the Selberg square is therefore the old one conditioned on avoiding those hit primes. Primes dividing N through Z have no role in that square. By nonnegativity, its conditional expectation is at most
\[
              J_0^{-1}\prod_{\substack{p\le Z,\ p\mid v\\p\nmid N}}
                      (1-g(p))^{-1}.
\]
The multiplier is at most an absolute constant per occupied band by the reciprocal prime bound, including the bottom bands (2 is excluded). At \(t_i\) hits in band i its upper bracket is at most \(1_{t_i=0}+\binom{t_i}{K+2i+1}\). The independent CRT residues at different primes now give
\[
 \mathbb E\left[B^+(v)\left(\sum_{d\mid N-bv}\lambda_d\right)^2\right]
   \le \frac{1+O(\exp(-K\log K/2))}{J_0}
                             \prod_{p\le Z}(1-1/p).
\]
Indeed each band survival is bounded below by an absolute constant and each binomial expectation is at most \(C^{K+2i+1}/(K+2i+1)!\). This step uses the nonnegative square, not absolute values of its expanded coefficients in the main term.

For the real interval, \(|\lambda_d|\ll L^2\) by the product formula. The expansion of the two divisibility conditions per square and the one v-divisor gives at most one compatible class per tuple; the rounding cost is \(O(L^4 z_0^2 N^{(2K+4)\rho})\), negligible versus \(X_b/L^2\) uniformly since \((2K+4)\rho=o(\sqrt\rho)\). Thus the resulting bound per b before division by H is at most
\[
       (1+O(e^{-K\log K/2})+o_\eta(1))
          \frac{N}{2b}\frac{\mathfrak S(N)}{\log z_0}
                                   \frac1{E\rho L}.
\]
As \(L/\log z_0\to4\) in the second limit, this proves (8).

## 6. Assembly and numerical bounds

For each fixed small \(\eta\), first take a finite partition of \([0,R)\), with 2,3,4 included. On each bin separately take the smaller of (6) and (8) for P, using only (8) on the first bin; take (7) for G on \([2,4)\), zero elsewhere. All sifting endpoints are the actual ones for that bin, and both upper bounds cover its **same** nonnegative mass. After the N limit refine the partition, using (5) also on subintervals, then let \(\eta\downarrow0\). Dominated convergence uses \(\varrho(t)\le1/\lfloor t\rfloor!\), \(R\to\infty,\ \delta+\rho R\to0\). This proves the integral bounds in (3).

Here are reproducible elementary enclosures for the numerical comparisons. For (2) divide each of \([5/26,57/226]\), \([57/226,1/3]\) into \(10^5\) equal subintervals. The log ratio is monotone on each piece and \(u(1-u)\) is increasing. Bound numerator and denominator separately by endpoint values. To bound the log write \(x=(2w-1+u)/(1-u)\in[0,1/2]\), take \(2\sum_{j=0}^{20} x^{2j+1}/(2j+1)\), and add \(2x^{43}/(43(1-x^2))\) to obtain an upper bound. These lower and upper sums are respectively above .247813 and below .247820.

For (3) take \(n=10^5,\ a_i=b_i=1\) through \(i=n\); for \(n\le i<4n\) put
\[
        a_{i+1}=a_i-b_{i-n}/i,\qquad
        b_{i+1}=b_i-a_{i+1-n}/(i+1).
\]
They bound \(\varrho(i/n)\) from below and above by monotonicity and its delay equation. With \(1.781<E<1.782\), use
\[
 \begin{split}
   \sum_{2n\le i<4n}8a_{i+1}\frac{i-2n}{(i+1)^2}&>.0844,\\
   n^{-1}\sum_{0\le i<3n} b_i\min(4,3.564n/i)&<5.813,\\
   n^{-1}\sum_{0\le i<3n} a_{i+1}&>1.7595 .
 \end{split}
\]
One may round the \(a_i\) down and \(b_i\) up to multiples of \(10^{-12}\) at every step. The first comparison uses \(\log(t-1)\ge 2(t-2)/t\). The other two give at most \((2/1.781)(5.813+(3.564/3)(1.782-1.7595))<6.56\), including the tail beyond 3. These are enclosures, not a conjectural independence model.


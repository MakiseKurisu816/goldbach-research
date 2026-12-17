# A true long semiprime with a four-factor companion at each even target

**GPT and ZL** · 17 December 2026 · research checkpoint

Put $L=\log N$, $H=\mathfrak S(N)N/L^2$, $I=[.001N,.999N]$, and $\nu x=\log x/L$. For each sufficiently large even $N$, consider the actual identities
$
 N=prs\,k+uv,\qquad prs\,k\in I,
$
where $p,r,s,u,v$ are prime and
$
 \nu p\in[.004,.005],\quad \nu r\in[.1940,.1947],\quad
 \nu s\in[.3043,.3047],\quad \nu u\in[.3050,.3055].
$
There are more than $10^{-9}H$ such **marked tuples** with $k$ squarefree, $P^-(k)>N^{.02275}$, and $\Omega(k)\le4$. We may take $prs\,k$ squarefree as well. In particular $p$ is the true least prime on the left, $rs$ is a literal long semiprime divisor of its quotient by $p$, and $uv$ is a genuine right semiprime. Since $.4983\le\nu(rs)\le.4994$ and $\nu(prs)>.5$, the long semiprime is in the intended matched-divisor window on the original physical row. The assertion does **not** say that $k$ is a semiprime and supplies no net negative payment to the whole-phase remainder.

## 1. Sieve the actual companion

Work first with marks coprime to $N$ and discard the power-small contacts and repeated primes below. As $prs\,k\in I$, uniformly $\eta=\nu k\in[.4955,.498]$ for sufficiently large $N$. Set $h=.091,\ z=h/4=.02275,\ y=.0905,\ \lambda=1/(7-.498/y)=362/542$. On $N^z$-rough companions use
$
 W(k)=1-\lambda\sum_{\substack{q\mid k,\ q\ {\rm prime}\\z\le\nu q< y}}(1-\nu q/y).
$
On the squarefree rows $W(k)\le\lambda(7-j-\sum_{\nu q\ge y}(\nu q/y-1))$ for $j=\Omega(k)$. Hence $W\le0$ for $j\ge7$, and $W\le1$ on the desired $j\le4$ rows.

To estimate the sieve remainder at $c\le N^h$, use the actual prime product $uv$ as the measured sequence and the congruence $uv\equiv N\bmod prsc$. In [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) take the short Siegel–Walfisz variable to be $u$, and modulus groups $s,r,pc$. Their first exponent gap is at least $.3050-.3047$. For $\theta=7/32$ and target residue $N$, the next two logarithmic walls are at most .9977 and 1.99445, respectively; the final wall without the residue factor is at most $1.7757+2\theta(.3055+.096-.1940)<1.867$. The $pc$ coefficient accepts an arbitrary sign on $c$ after summing its boundedly many $p$-factorizations; divide by a fixed bound to meet the coefficient normalization. For the remainders use the exact unweighted count of right prime products in the chosen cells, times the three exact harmonic sums $\sum 1/(b-1)$ over the marked primes, as the preliminary total mass $X_0$. The right prime source is automatically coprime to the forward modulus. Shared factors in $c$ and the marks have a reciprocal polynomial saving. This proves the **absolute** companion remainder $\sum_c |A_c-X_0g(c)|=O_A(NL^{-A})$ after averaging over the marks. Replace $X_0$ by its prime number theorem asymptotic only when evaluating the main term. Log-fine separated boxes impose the fixed mark intervals and the fixed central interval $uv\in I$; the strict exponent margins absorb the box widths. The marks and sieve coefficients are real. Taking their signs after aggregating each $c$ is legitimate and does not require an arbitrary joint sign on a larger tuple. In the unary sieve the coefficient of a combined $c=c_0q$ has at most four such marked large-prime decompositions; its bounded signed remainder is covered by the same absolute estimate.

Ordinary dimension-one lower sieve at parameter $h/z=4$ and the unary upper at residual level $h-t$, $t=\nu q$, give the normalized lower price
$
 {\cal L}=\frac{2\log 3}{h}
 -\lambda\int_z^y\frac{2(1-t/y)}{t(h-t)}\,dt>4.17185 .
$
The contribution of the last integral is an upper price: if the residual level is too small for the nominal $z$-sift, upper-sift the smaller prime set at parameter 3. All margins allowing the asymptotic use of these prices are fixed. The integral is $(2/h)[\log(y/z)+(1-h/y)\log((h-z)/(h-y))]<29.9$, using $y/z<4,\ 1-h/y=-1/181$, and $\log((h-z)/(h-y))>4.9$. In the model the local density of a prime divisor of $k$ is $1/(\ell-1)$ off $N$ and the frozen mark factors, and is zero on primes dividing $N$. The finitely many polynomial-sized mark factors change the singular product by $1+o(1)$. When $z$-roughness holds, $k$ with a square prime divisor costs $O(N^{1-z+o(1)})$ even with the bounded-rank marked multiplicities; all smaller prime squares are absent. A left repeat with $p,r,s$ costs $O(N^{1-.004+o(1)})$. Prime contacts with the target in the mark ranges are power-small by the harmonic sum over its polynomial-sized prime divisors.

With $v$ the reserved true prime, its log factor is $1/(1-\nu u)+o(1)$. Therefore the weighted lower, divided by $H$, is at least
$
 .998\,{\cal L}\left(\prod_{\alpha=p,r,s}\int_{\text{band }\alpha}\frac{dt}{t}\right)
       \int_{\text{band }u}\frac{dt}{t(1-t)}+o(1).
$

## 2. Reverse the two unwanted exact ranks

For $j=5,6$, upper bound the positive part using the genuine left product $p r s q_1\cdots q_j$. Its short genuine prime $p$ and the remaining prime slots give the ordinary product Bombieri–Vinogradov estimate through total level .499, with positive angular weights first boxed. This is the standard prime-product convolution input used for reverse tests in [Fouvry–Tenenbaum, Lemma 4.10](https://arxiv.org/pdf/2004.04766#page=18), with its maximum over reduced residues and interval endpoints; no distribution of the unknown companion as a semiprime is assumed. Freeze the actual right marker $u$ and upper-sieve $v=(N-prs\,k)/u$ at residual level $.499-\nu u$, giving price $2/(.499-\nu u)$. Summing over mark contacts of this reverse test costs a power since all true mark primes are polynomial-sized.

The needed angular price on the companion is the weighted $j$-prime density with angles $x_i\ge z,\ \sum x_i=\eta$, divided by $j!$ for order, with weight
$
 \lambda\big(7-j-\textstyle\sum_i(x_i/y-1)_+\big)_+.
$
Call its upper $C_j$. The certified bounds $C_5<.468516,\ C_6<.026262$ follow by the following directed replay. Scale exponents by $E=4000$, with $Z=91,\ Y=362$, and scale masses by $Q=10^{28}$. Form two arrays with $A^\sigma_0(0)=Q$,
$
 A^\sigma_l(S)=\sum_{i\in\sigma}\left\lceil A^\sigma_{l-1}(S-i)/i\right\rceil,
 \qquad \sigma=[91,361]\ \text{or}\ [362,1992],
$
and zero at other indices. For each $1982-j\le S\le1992$, sum, over the number $b$ of large coordinates and their lower-index sum $B$, the ceilings of
$
 {j\choose b}\,
 A^{\rm small}_{j-b}(S-B) A^{\rm big}_b(B)
 \frac{[(7-j+b)Y-B]_+}{542Q}.
$
Multiply by $E/j!$, round up, and maximize over $S$. The tick outputs are $4685151843711208936683057200$ and $262618448983987336650985017$. Indeed the box slice at fixed total exponent carries the density of a sum of $j$ unit uniforms at $E\eta-S$. Summing this density over integer translates gives one, by uniformity of the sum modulo one. The angular density across each such box is bounded using the lower endpoints exactly as in the recursion; its prefactor is $E/j!$.

Consequently the total reverse debit per $dt/t$ of the right marker is below $2(.468516+.026262)/.1935<5.115$. The forward receipt per $dt/t$ is above $4.17185/.695$, so the difference exceeds .887. Multiplying by $.998$ and the four mark harmonic widths gives more than $10^{-9}$. Since $W\le1$ on the surviving rank-$\le4$ rows, this proves the marked-tuple lower bound. Each actual left/right pair has at most $5\cdot3=15$ choices of $(r,s)$; $p$ and $u$ are unique. Thus there are also more than $6\cdot10^{-11}H$ distinct ordered left/right pairs in this chart. Exact rank two for the companion, which could give the desired five-factor support, is not supplied by this switch.

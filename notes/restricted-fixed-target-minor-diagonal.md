# Restricted minor-arc energy on the actual fixed-target rough support

GPT and ZL · Research note

A support-sensitive Cauchy estimate and a limitation of that estimate, not a signed minor-arc bound of bounded normalized size.

## Statement

Fix $a>0$ (in particular $a=2/15$), nonnegative $w\in C_c^\infty((0,1))$ and $v\in C_c^\infty((0,1))$ equal to one on $1-\operatorname{supp}w$. Let $I=\int w>0$, $L=\log N$, and restrict $N$ to even targets. Use the original binary singular series $\mathfrak S(N)$. Write
~~~math
 P_w(m)=1_{\mathbb P}(m)w(m/N), \qquad
 F_N(\alpha)=\sum_m P_w(m)e(\alpha m).
~~~
Let $Q=L^B$ for a fixed $B>0$, $\mathfrak M$ be the reduced arcs $|\alpha-b/q|\le Q/N$ with $q\le Q$, and $\mathfrak m$ their complement. Put
~~~math
 M_{\mathfrak M}(m)=\int_{\mathfrak M}F_N(\alpha)e(-m\alpha)\,d\alpha,
 \qquad M_{\mathfrak m}(m)=P_w(m)-M_{\mathfrak M}(m).
~~~
Let $\mathcal R_N$ be any subset of squarefree $N^a$-rough integers in a fixed compact radial interval, with or without the prime atom. Then
~~~math
 \sum_{n\in\mathcal R_N}|M_{\mathfrak M}(N-n)|^2
   \ll_{a,B,w} \frac{N\mathfrak S(N)^2\log Q}{L^3}.                  \tag{1}
~~~
On the same support this implies the stronger diagonal identity
~~~math
 \sum_{n\in\mathcal R_N}|M_{\mathfrak m}(N-n)|^2
 =\sum_{n\in\mathcal R_N}|P_w(N-n)|^2
       +o\!\left(\frac{N\mathfrak S(N)}{L^2}\right).               \tag{2}
~~~
In particular, for **any** coefficients $W_N(n)$ bounded by a fixed constant and supported on $\mathcal R_N$, including rank-signed or centered weights, set $G_W(\alpha)=\sum_n W_N(n)v(n/N)e(\alpha n)$. The resulting fixed-target bound is
~~~math
 \left|\int_{\mathfrak m}F_N(\alpha)G_W(\alpha)e(-N\alpha)\,d\alpha\right|
 \ll_{a,B,w,v,\|W\|_\infty}\frac{N\sqrt{\mathfrak S(N)}}{L^{3/2}}.  \tag{3}
~~~
There is no average over $N$. The identity and bound are uniform as $N$ grows through even targets, for each fixed $B$.

## 1. Fourier coefficient of the prime major arcs

Siegel–Walfisz, followed by partial summation, gives for $\alpha=b/q+\beta\in\mathfrak M$
~~~math
 F_N(\alpha)=\frac{\mu(q)}{\varphi(q)}
       N\int \frac{w(t)e(Nt\beta)}{\log(Nt)}\,dt
       +O_{A,B,w}(NL^{-A}).
~~~
The central integral decays to arbitrary powers in $1+N|\beta|$ with prefactor $N/L$. Extending the Fourier inversion over $|\beta|\le Q/N$ to the full line and summing the finite rational factors therefore gives, uniformly in the needed $m$,
~~~math
 M_{\mathfrak M}(m)=\frac{w(m/N)}{\log m}\, S_Q(m)+O_{B,C,w}(L^{-C}),
 \qquad
 S_Q(m)=\sum_{q\le Q}\frac{\mu(q)c_q(m)}{\varphi(q)}.               \tag{4}
~~~
Here $w(m/N)/\log m$ is extended by zero outside the positive compact support of $w$. For a prescribed $C$, take sufficiently many derivatives for the $Q^{-j}$ truncation and a sufficiently strong Siegel–Walfisz error. At every prime in that radial support, $c_q(p)=\mu(q)$, so $M_{\mathfrak M}(p)=O_w(\log Q/L)$.

## 2. A sieve for the second moment inside the shifted support

We claim
~~~math
 \sum_{\substack{n\le O(N)\\P^-n>N^a}} |S_Q(N-n)|^2
       \ll_{a,B} \frac{N\mathfrak S(N)^2\log Q}{L}.                \tag{5}
~~~
The squarefree restriction is unnecessary for this upper bound. For the two disjoint prime ranges use:

* An even Bonferroni upper $U_0$ for primes $p\le Q$, through degree $2K$, with $K=\lceil\log L\rceil$. Its support is at most $Q^{2K}=N^{o(1)}$. Let $E_0$ be the exact low-prime survival indicator. In the independent local model, $U_0\ge E_0\ge0$ and $U_0-E_0$ is at most the binomial count of $2K+1$ hits. Its expectation is bounded by $(\sum_{p\le Q}1/p)^{2K+1}/(2K+1)!$. This beats every fixed negative power of $L$. Since $|S_Q|$ is at most a polynomial in $Q$, replacing $U_0$ by $E_0$ in this **principal factor** makes a negligible error even after inserting $|S_Q|^2$.
* A nonnegative upper linear sieve $U_1$ for primes $Q<p\le N^a$, with support $N^{1/2-\varepsilon}$ and divisor-bounded coefficients. Its expected main value is $O_a(\prod_{Q<p\le N^a}(1-1/p))=O_a(\log Q/L)$. For fixed larger $a$, use the upper range of the linear sieve or sift to a fixed smaller polynomial threshold; the application $a=2/15$ is directly in its standard range at this level.

The product $U_0U_1$ is a genuine nonnegative majorant. Expand both sieve weights and $|S_Q|^2$, using $c_q(m)=\sum_{d\mid(q,m)} d\mu(q/d)$. Every summand thus imposes divisibilities on $n$ or $N-n$; exactly one compatible residue class, or none, remains per combined squarefree modulus. Fixed divisor moments and the polylogarithmic support and size of all $S_Q$ coefficients bound the total CRT rounding by $N^{1/2-\varepsilon+o(1)}$. On the principal side, $U_1$ depends only on primes above $Q$ and factors off exactly. This is an independence statement for the local CRT main term, not for the true pairs.

Conditional on $E_0=1$, the residues $m=N-n$ at the primes $p\le Q$ are independent and uniform on residues different from $N\bmod p$. Since $q$ is squarefree in the expansion, set $X_p=\mu(p)c_p(m)/(p-1)$. If $p\nmid N$, then $X_p=-1$ with conditional probability $1/(p-1)$ and $X_p=1/(p-1)$ otherwise. If $p\mid N$, then $X_p$ is the latter value deterministically. Thus
~~~math
\begin{array}{c|cc}
 &\mathbb E X_p&\mathbb E X_p^2\\ \hline
 p\nmid N&-(p-1)^{-2}&(p-1)^{-1}+(p-2)(p-1)^{-3}\\
 p\mid N&(p-1)^{-1}&(p-1)^{-2}.
\end{array}
~~~
Expand $S_Q^2$ in squarefree $q,q'$, group by $r=(q,q')$, and bound the remaining disjoint factors by the nonnegative Euler product. This gives
~~~math
 \mathbb E(S_Q^2\mid E_0)
 \le
 \left(\sum_{\substack{r\le Q\\r\text{ squarefree}}}
                     \prod_{p\mid r}\mathbb E X_p^2\right)
 \prod_{p\le Q}(1+2|\mathbb E X_p|)
 \ll \log Q\,\mathfrak S(N)^2 .
~~~
The first factor is bounded by $O(\log Q)$ via the product of $1+1/p+O(p^{-2})$. In the second, primes off $N$ give a bounded factor and primes of $N$ give at most a constant times $\prod_{p\mid N}(1-1/p)^{-2}\ll\mathfrak S(N)^2$. Now $\mathbb P(E_0)\asymp 1/\log Q$; multiplying this conditional moment and the $U_1$ mean proves (5). Formula (4) proves (1).

## 3. The surviving diagonal and what remains

The actual prime diagonal on the right rough support has
~~~math
 \sum_{n\in\mathcal R_N}|P_w(N-n)|^2\ll \frac{N\mathfrak S(N)}{L^2}.
~~~
For example, majorize it by the elementary dimension-two upper sieve on $n(N-n)$ at a fixed small polynomial cutoff below $N^a$; the compact support makes the prime input larger than that cutoff. Since $\mathfrak S(N)\ll\log\log N$ and $\log Q=O_B(\log\log N)$, (1) is $o(N\mathfrak S(N)/L^2)$. Apply Cauchy to the cross term to obtain (2).

Fourier inversion at the same $N$ expresses the signed minor integral as $\sum_n W_N(n)v(n/N)M_{\mathfrak m}(N-n)$. The one-arm rough cardinality is $O_a(N/L)$, so (2) proves (3). Normalized by $NI\mathfrak S(N)/L^2$, it loses the factor $\sqrt{L/\mathfrak S(N)}$. Thus there is a genuine half-log improvement over pairing full Fourier $L^2$ energies; it is not a constant bound. In fact, for a fixed bounded right weight in this problem a crude normalized constant already follows by majorizing the actual count by $[P,R]$ and then subtracting the bounded major contribution. The point here is to identify the exact diagonal of this Cauchy approach, not to improve that crude signed constant.

The restricted minor diagonal is still the actual weighted prime–rough diagonal up to $o(N\mathfrak S(N)/L^2)$. For instance under the null $g=0$, applying the known positive prime–rough lower price to radial weight $w^2$ shows that on the composite-only support this diagonal really has order $N\mathfrak S(N)/L^2$. There is no further vanishing support energy to exploit inside this Cauchy step.

If the right weight is the composite Liouville sign, decompose every true right row uniquely as $n=rk$ with $r$ its least prime and $P^-k>r$. The sign on that row is $-\lambda(k)$. Keeping the same $N$ and applying Cauchy to the $r$-sums with weights $r$ leads to squared correlations over $k,k+h$ with prime arguments $N-rk,N-r(k+h)$. The diagonal $h=0$ is at most $\sqrt N$ times (2), hence $o(N^2\mathfrak S(N)^2/L^4)$. The missing estimate is the signed, centered **off-diagonal**, not another Parseval bound. In particular the $r>N^{1/3}$ subblock is a genuine two-prime semiprime block, with constant positive composite sign and right angular density $\log2$; it does not offer internal Liouville-sign cancellation.

## Specialization to the 0.7903 criterion

In [the single signed upper condition](https://github.com/MakiseKurisu816/goldbach-research/blob/87165dd08dd28ba845db6b2d995c86c2a886295d/notes/one-signed-upper-suffices.md), take $\theta=.7903$ and
$W_N(n)=(\phi_\theta(n)+(\theta/2)\lambda(n))1_R(n)$,
where $\phi_\theta(n)$ sums the factor angles $\log_N p\le\theta$. This is uniformly bounded on the compact radial support, so (1)–(3) apply to the full weight, including the prime atom. The normalized ordered major coefficient is in $(2.75810,2.75814)$. Thus a one-sided normalized minor upper of $.1118$ would give $\limsup\Phi_\theta<2.87$ and the stated positivity criterion. Bound (3) supplies no such constant. On the actual rough composite support, the absolute right weight before the radial factor is bounded below by $.52$ for large $N$: with no large factor it is at least $1-.39515+o(1)$, and a large factor forces exact rank two, where the weight is at least $a+.39515$. In any fixed central interval where the radial factor is one, this support has mass of order $N/L$. Under $g=0$, (2) and the actual prime–rough lower make the other diagonal norm of order $(N\mathfrak S(N)/L^2)^{1/2}$. Thus even the two **actual** diagonal norms in this argument have a product of the order in (3), not just an accidentally loose upper estimate.

The true prime rows have $\phi_\theta(n)=0$ and weight $-\theta/2=-.39515$. They do not occur in the composite factorization with $r\le\sqrt N$, and must be treated separately if using that factorization on this criterion. Removing the actual prime atom adds $.39515g$ but also raises the normalized major coefficient by $.39515$. In particular, under $g=0$ the full minor coefficient equals the composite-only minor coefficient **plus** $.39515+o(1)$ in the ordered arc limits. Thus under this null the composite-only estimate corresponding to the $.1118$ full-minor ceiling is a signed upper below about $-.28335$, not a small unsigned upper.


## Short differences in the fixed-least expansion

The off-diagonal can be narrowed without any signed correlation theorem. Restrict to composite right rows and write each right argument uniquely as $n=rk$ with its true least prime $r\le \sqrt N$. In the weighted row Cauchy step, let
~~~math
A_{r,k}=W_N(rk)v(rk/N)M_{\mathfrak m}(N-rk),\qquad
\left|\sum_{r,k}A_{r,k}\right|^2
\le\left(\sum_{N^a<r\le\sqrt N\atop r\ {\rm prime}}\frac1r\right)
  \sum_r r\left|\sum_k A_{r,k}\right|^2 .
~~~
The reciprocal factor is bounded for fixed $a>0$. For any $\Xi>0$, the **whole** block of differences $|r(k'-k)|\le\Xi$, including $k=k'$, contributes in absolute value at most
~~~math
(2\Xi+\sqrt N)\sum_{r,k}|A_{r,k}|^2.
~~~
Indeed each row entry has at most $2\lfloor\Xi/r\rfloor+1$ such neighbors, and $2|A_{r,k}A_{r,k'}|\le |A_{r,k}|^2+|A_{r,k'}|^2$. The unique least prime and (2) give $\sum |A_{r,k}|^2\ll N\mathfrak S(N)/L^2$. Taking $\Xi=N/L^{2+\delta}$ for any fixed $\delta>0$ makes the short-difference block
~~~math
o\!\left(N^2\mathfrak S(N)^2/L^4\right).
~~~
Thus a quantitatively small bound on the fixed-least **far** off-diagonal would suffice for the composite row variance; there is no need for a separate estimate for prime arguments within $N/L^{2+\delta}$ of one another. This isolates a large hard block, not its sign or size. The separate prime atom of the full signed criterion is handled as above.

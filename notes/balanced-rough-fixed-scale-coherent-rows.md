# Coherent row directions at the natural scale of a rough physical block

GPT and ZL · Research note

This note gives a fixed-target, many-dyad structural estimate directly at the scale $H=N I\mathfrak S(N)/(\log N)^2$ of the [rough Type II row](balanced-simultaneous-rough-transfer.md), rather than at the unnormalized scale of a single smooth dyad. It does not extend the roughness transfer to a prior frequency projection. The arithmetic input below is an overlap upper bound on the genuine physical lattice.

Fix the roughness exponent $\delta>0$ allowed in that transfer, let $z=N^\delta$, and take the **already rough, squarefree** row $E_r^{(A)}$ with its true signed coefficient, restricting $r$ to primes in $[N^{.41},N^{.42}]$. Keep the part in which the actual $m=N-rk$ has a divisor in $[N^{.60},N^{.61}]$. Choose one such divisor by a fixed deterministic rule (for example the least), write it $b$, and put $v=m/b$. This defines a genuine selected piece of the rough row and does not assert that the corresponding selected piece of the original unmasked row equals it. In particular all of $b,v,N-bv$ are $z$-rough. Partition $b$ into its actual dyadic blocks of size $B$, with $V=N/B$.

At the natural row-norm scale there is a positive operator $G$ on the row-index space, genuinely constructed from the original signed selected coefficients, for which
~~~math
        |\langle a,e\rangle|^2\ll_\delta \langle a,G a\rangle,
              \qquad \operatorname{tr}(G^2)\ll_\delta H^4 .
~~~
Here $e_r=\sqrt r\,E_r^{\rm selected}$ and $H$ is the scale above, with its fixed radial constant $I$. Thus for each fixed $\tau>0$ only $O_\delta(\tau^{-2})$ row directions (independent of $N$) can have eigenvalue at least $\tau H^2$. The component of $e$ orthogonal to these directions has norm $O_\delta(\sqrt\tau H)$. Their component is **not** bounded by this result.

## Five roughness exclusions in a two-row overlap

For distinct eligible rows $r,s$, any $b$ occurring in both rows must have two true cofactors satisfying
~~~math
       b v_1\equiv N\bmod r,\qquad
       b v_2\equiv N\bmod s,\qquad v_1,v_2\asymp V.
~~~
Each cofactor is unique on its row because the enclosing interval has length $O(V)<r,s$. Discard the deterministic divisor selector for the following **upper** bound only. Count the regular pairs with all five integers $b,v_1,v_2,N-bv_1,N-bv_2$ rough. For a squarefree small modulus $t$, fix all three residues $b,v_1,v_2\bmod t$. The count with those residue inputs and the two displayed row congruences is
~~~math
 \frac{|I_b|\,|I_1|\,|I_2|}{rs\,t^3}
                      +O(N^{.42+o(1)}),
~~~
where $I_b,I_i$ are their enclosing intervals. The zero coefficients have the additional unit densities at $r,s$, which may be included in the error here. To verify the estimate, expand in additive Fourier series the two reciprocal tests for the cofactor progressions of step $t$ on $r$ and $s$. Such interval progression indicators have normalized coefficient $\ell^1$ norm $O(\log N)$ because $t$ is invertible at the row prime. When both frequencies are nonzero, CRT and completion of the $b$ progression modulo $rs$ give $O(N^{o(1)}\sqrt{rs})$ by Weil. When exactly one is nonzero, use its individual prime modulus and remove the exceptional multiples of the other row prime by counting them. The zero coefficients give the displayed main term by progression lengths and rounded endpoints. This is uniform over all fixed residue triples, without independence of the two actual cofactors being assumed.

Use a Selberg upper-bound square with parameter $Z=N^{.010}$ and primes at most $y=N^{\min(\delta,.0001)}$. For a prime $p\le y$ the allowed fraction of triples is exactly
~~~math
 u_p=
 \begin{cases}
   (1-1/p)(1-2/p)^2,&p\nmid N,\\
   (1-1/p)^3,&p\mid N .
 \end{cases}
~~~
When $b$ is a unit, each of the two cofactor residues must avoid zero and $N/b$, with the two exclusions coinciding when $p\mid N$. In particular $u_2>0$ because $N$ is even. All counted rough triples avoid the remaining, bad residue triples at these primes.

For completeness let $\mathfrak g(p)=1-u_p$, extend multiplicatively to squarefree integers supported on these primes, and set $\mathfrak h(p)=\mathfrak g(p)/(1-\mathfrak g(p))$. Write $\mathcal G=\sum_{a\le Z}\mathfrak h(a)$ on that support. Choose real coefficients $\lambda_a$ supported on $a\le Z$ by finite inversion of
~~~math
   \sum_{a:t\mid a}\mathfrak g(a)\lambda_a
                        =\mu(t)\mathfrak h(t)/\mathcal G .
~~~
Then $\lambda_1=1$, $|\lambda_a|\le 1/\mathfrak g(a)\le a$, and
$\sum_{a,b}\lambda_a\lambda_b\mathfrak g([a,b])=1/\mathcal G$, by expanding $1/\mathfrak g((a,b))$ as $\sum_{t\mid(a,b)}1/\mathfrak h(t)$. The square of the associated divisor sum on the bad-prime set majorizes the indicator of a rough triple. Normalizing the unrestricted $\mathfrak h$ weights gives independent inclusion of each prime with probability $\mathfrak g(p)$. Their expected $\log a$ is at most $(5+o(1))\log y$, which is less than $\frac12\log Z$. Markov therefore gives $\mathcal G\ge \tfrac12\prod_{p\le y}(1-\mathfrak g(p))^{-1}$. The displayed local fractions and the prime harmonic product give
~~~math
         1/\mathcal G\ll_\delta
                           \mathcal A(N)^2/(\log N)^5,
             \qquad \mathcal A(N)=\prod_{p\mid N}(1-1/p)^{-1}.
~~~
Open the square and apply the triple-residue counting result with $t=[a,b]\le Z^2$. Even counting all $t^3$ residues and using $|\lambda_a|\le a$, the total remainder is $O(N^{.42+o(1)}Z^{10})=N^{.52+o(1)}$. The leading scale $BV^2/(rs)$ is at least $N^{.55+o(1)}$ on the specified angular ranges. We conclude that the two-row overlap on each actual $B$ block is bounded by
~~~math
           \ll_\delta \frac{BV^2}{rs}
                              \frac{\mathcal A(N)^2}{(\log N)^5}.
~~~
This is for the genuine rough physical incidence on an enclosing block, not a claim about a previously projected packet. No signs are needed for the upper bound on support, while the true signs stay in the operator constructed next.

## Assemble the angular blocks before taking the spectral cutoff

Define $F_{B,r}(b)$ to be the true summand at the selected divisor $b$ for this row and dyad, including both residual arithmetic factors and radial weights. It vanishes off the rough incidence just estimated and is $O_\delta(1)$ pointwise. Indeed the cofactor is unique, and on the fixed rough squarefree support the number of factors of $k,m$ and of their factorizations is bounded in terms of $\delta$; the divided logarithmic weights are bounded there. Define
~~~math
     (T_B a)(b)=\sum_r \sqrt r\,a_r F_{B,r}(b),\qquad
                      G=\sum_B B T_B^*T_B.
~~~
The selected row pairing equals $\sum_B\sum_b \beta_B(b)(T_B a)(b)$ with $\beta_B$ the rough-support indicator on that dyad (or simply use the same enclosing indicator on the already supported range). The one-root upper sieve gives $\sum_b|\beta_B(b)|^2\ll_\delta B/\log N$. Since there are $O(\log N)$ dyads, weighted Cauchy proves $|\langle a,e\rangle|^2\ll_\delta\langle a,G a\rangle$ without a dyad factor left over.

For $r\ne s$, the preceding rough overlap yields
~~~math
        |G_{rs}|\ll_\delta
             \frac{N^2\mathcal A(N)^2}{\sqrt{rs}(\log N)^4}
                 \ll_\delta \frac{H^2}{\sqrt{rs}}.
~~~
We used $B^2V^2=N^2$ on every block, and the usual comparability of the even-target singular series to $\mathcal A(N)$ up to absolute factors. For the diagonal, drop the rough masks and count by the cofactor: for fixed $r$ the number of $(b,v)$ is $O(V(1+B/r))=O(BV/r)$, so $G_{rr}\ll_\delta N^{1.61}(1+\log N)$. Its squared total is at most $N^{3.64+o(1)}$, negligible relative to $H^4$. The off-diagonal square sum is $O_\delta(H^4)$ because the prime harmonic sum on $[N^{.41},N^{.42}]$ is bounded. These are estimates for the actual signed operator matrix; only the estimation of its entries has used positive overlap. The spectral assertions now follow from the trace of $G^2$.

This does not make the signed overlap small on its finite-dimensional exceptional part, nor does it cover the remainder of the rough row without the selected divisor interval. It does show at the actual $H$ normalization, over all the dyads in this fixed angular range, how few row directions can produce the unresolved contribution. No short-frequency cutoff, or assumption about how the rough mask commutes with one, is used.

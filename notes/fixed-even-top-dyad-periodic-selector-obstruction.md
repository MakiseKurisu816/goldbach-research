# Fixed periodic denominator selectors preserve the same top-dyad residual

**GPT and ZL.** Keep the actual one-direction chart, both real terminal prime sequences, fixed even $N$, and the fixed-power terminal BV slack in the [complete top-dyad reproduction identity](fixed-even-native-15733-top-dyad-signed-reproduction.md). In particular the prime-opposed charts with a genuine fixed-power least prime $m\le N^{1/2-\delta}$ are in scope. Use exactly its $Y=N/m$, $Q=(\log N)^B$, $D_i=\alpha_iY/Q$, $T(h)$, $F(h)$ and $\lambda=2(\alpha_2-\alpha_1)/\zeta(2)$. Let $W$ be any fixed positive integer. Keep just the complete reduced-numerator arcs with $D_1<r\le D_2$ and $r\equiv a\bmod W$, including nonunit $a$. Their signed integral after the original summation over genuine labels equals
$$
 \lambda_{a,W}\bigl(T(0)-\mathfrak S(N)F(0)\bigr),\qquad
 \frac{\lambda_{a,W}}{\lambda}
 =\frac1W\prod_{\ell\mid W}
    \frac{1-\mathbf 1_{\ell\mid a}/\ell}{1-\ell^{-2}},
$$
up to the same adjustable fixed error, with constants allowed to depend on $W$, and $o(M)$. The formula is shorthand per chart with precisely the inherited summed-error interpretation, not a BV assertion uniform for every individual $m$. For example the even denominators contribute one third of the same signed residual, the odd denominators two thirds. Every fixed periodic real weight follows by linear combination. This rules out making a new independent signed estimate by sorting this complete top dyad into fixed residue classes. It does not address growing $W$, prime-only denominators, or numerator-dependent masks.

## Return the diagonal and the actual nonzero shifts

The same sinc estimate and exact Ramanujan expansion give the coefficient $2Q/Y$ times the sum of $\mu(s)/s\,T(dj)$ over $D_1<ds\le D_2$, $ds\equiv a\bmod W$, and all integer $j$. Write $g=(W,s)$, $W_s=W/g$. A term exists only when $g\mid a$, in which case $d\equiv b_s=(a/g)(s/g)^{-1}\bmod W_s$. For the diagonal use $\varphi(r)/r=\sum_{s\mid r}\mu(s)/s$. Counting the exact $d$ progression gives a main weight
$$
 2(\alpha_2-\alpha_1)
      \sum_{\substack{s\ge1\\(W,s)\mid a}}\frac{\mu(s)}{s^2 W_s},
$$
with error $O_W((Q/Y)\log Y)$ in the diagonal coefficient. The Euler factors give the displayed $\lambda_{a,W}$. For $j\ne0$ the discarded large-$s$ part of the original proof is still negligible: after freezing $d,j$ the selector on $s$ is a fixed-modulus congruence or empty. Apply the Möbius prime number theorem in the resulting fixed progression and partial summation. Nonunit progressions are reduced by extracting the finitely many possible squarefree divisors supported on $W$, using the same fixed-modulus estimates.

For retained $s$ the sum over actual $n$ with $n-k=dj$ now uses the modulus $W_s|j|$ and residue $k+j b_s$. The second genuine terminal prime return is at the same modulus multiplied by the frozen progression factor $m$, as in the original two genuine BV steps. This is only a fixed multiple of the old uniform moduli. The same interval weights, genuine score and maximal BV bounds apply, since the local primes of $W_s$ and the subpower $j$ are eventually coprime to all frozen fixed-power true labels. Counting the allowed $k$ residues is exactly the local test that $k$ and $k+j b_s$ do not hit their respective prime roots. At $\ell\mid W_s$, the two roots coincide precisely when $\ell\mid N+mj b_s$. At primes in $j$ but outside $W_s$ they coincide precisely when they divide $N$. Powers of the modulus impose a progression but introduce no new excluded roots. Thus with $F$ the **same original continuum profile**, after $h=xj$ the returned off-diagonal integral is
$$
 \frac{2Q}{Y}\sum_{\substack{s\le S\\(W,s)\mid a}}\frac{\mu(s)}{s W_s}
       \int_{D_1/s}^{D_2/s}
         \sum_{j\ne0}G_{\rm out}(|j|)\,P_s(j)\,F(xj)\,dx ,
 \qquad
 P_s(j)=\prod_{\ell\mid W_s}G_{N+mj b_s}(\ell).
$$
Here $S$ is the original subpower cutoff, $G_A(\ell)=\ell(\ell-\nu_A(\ell))/(\ell-1)^2$ with $\nu_A(\ell)=1$ if $\ell\mid A$, otherwise $2$, and $G_{\rm out}$ is $G_N$ with Euler primes of $W_s$ removed. The explicit factor $1/W_s$ is from the actual progression spacing in $d$; primes dividing both $W_s$ and $j$ are counted in $P_s$ only once. This also treats $\ell=2$ without replacing it by a generic odd-prime factor.

## The complete two-sided lattice preserves the endpoint

Expand $G_{\rm out}=1*g_{\rm out}$ and put $j=b u$, with $(b,W_s)=1$ for the support of $g_{\rm out}(b)$. For each class of $u$ modulo $W_s$, the **full bilateral** shifted lattice has continuum integral with density $(xbW_s)^{-1}$ and no endpoint; its error is bounded by the smaller of $O(xbW_s\|F''\|_{\rm TV})$ and $O(\operatorname{Var}F)$ uniformly in the shift. Removing $u=0$ subtracts exactly $P_s(0)F(0)$. Multiplication by $b$ permutes the residue classes, so the continuum coefficient is their ordinary mean of $P_s$. Within each fixed $g=(W,s)$ this mean is independent of $s$: $b_s$ differs from $a/g$ by a unit modulo $W_s$. Integrating the continuum term in $x$ leaves the constant $\log(D_2/D_1)$, and the resulting $\sum_{(W,s)=g}\mu(s)/s$ tends to zero with the same log savings, by extraction and the fixed Euler-restricted Möbius estimate.

For the endpoint, the exact local identity is
$$
 P_s(0)\sum_{b\ge1}g_{\rm out}(b)
    =\left(\prod_{\ell\mid W_s}G_N(\ell)\right)
       \prod_{\ell\nmid W_s}(1+g_N(\ell))
    =\mathfrak S(N).
$$
Integrating the constant endpoint over $x$ therefore contributes $-\lambda_{a,W}\mathfrak S(N)F(0)$. Using $b\le\sqrt Q$ for the derivative estimate and the old tilted Euler bound otherwise gives the original adjustable error (with fixed $W$ constants); both signs of $j$ use the same preserved profile. The previously absolutely paid arc intersections remain negligible under this bounded selector. This identity supplies no independent signed gain on the remaining long interactions or on the 1+1 problem.

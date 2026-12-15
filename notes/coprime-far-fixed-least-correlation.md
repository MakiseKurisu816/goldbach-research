# Removing shared factors from the far fixed-least correlation

GPT and ZL · Research note

The widely separated sum in the [target-adapted fixed-least test](target-adapted-major-arcs-and-far-minor-test.md) can be restricted to pairs for which the following four integers are pairwise coprime:
~~~math
k,\qquad k',\qquad m=N-rk,\qquad m'=N-rk'.
~~~
Here the composite rows are $rk,rk'$, with the same literal least prime $r>N^{2/15}$, true squarefree rough cofactors, and $(rk,N)=(rk',N)=1$. The statement applies with the same fixed even target $N$ and in the same ordered limits as that test. It is a simplification of the arithmetic support for switching or completion, not an upper bound on the remaining covariance.

For fixed $B,K$, use the explicit prime predictor
~~~math
\widetilde M(m)=\frac{w(m/N)}{\log m}\frac{A_B(N)}{V_K(N)}\,
             1_{(m,\prod_{\ell\le K,\ \ell\nmid N}\ell)=1}.
~~~
Replacing the original projection by this expression costs $o_{B,K}(H^2)$ in the unnormalized sum: the projection error is $O_{A,B,K}(L^{-A})$, the coefficients are uniformly bounded, and without any sieving the weighted pair count is $O(N^2\sum_r1/r)=O(N^2)$. Here $L=\log N$ and $H=NI\mathfrak S(N)/L^2$ with the radial weights and $I>0$ fixed. We will use $\|\widetilde M\|_\infty\ll\mathfrak S(N)\log(2K)/L$, with an absolute implied constant for the fixed weights, by the Euler factors of $A_B$ and Mertens's theorem.

**Collisions involving a cofactor.** The two same-arm gcds divide $N$ and are one by primitivity. In all other collisions involving $k$ or $k'$, a shared prime $s$ satisfies $r<s\ll N/r$. Each divisibility imposes one class modulo $s$ on its own cofactor variable: either $0$ or $N\bar r$. Thus, for fixed $r,s$, there are $O((N/(rs))^2)$ pairs, even after discarding all roughness and primality conditions when making this upper estimate. The endpoint rounding is absorbed since $s\ll N/r$. Including the factor $r$ from the variance, their total absolute contribution is
~~~math
\ll N^2\sum_r\frac1r\sum_{s>r}\frac1{s^2}
\ll N^{2-2/15}\sum_r\frac1r=o(H^2).
~~~

**Collisions between the two prime arguments.** A shared prime $s$ is different from $r$, and $s\mid m-m'=-r(k-k')$. Since $k\ne k'$ in the far sum, $s\ll N/r$. In particular no such collision is possible in any term with a true prime flag on either of $m,m'$, which lie on the fixed central support and hence are of order $N$. Only the predictor–predictor product remains. It vanishes for any shared $s\le K$ by the explicit mask and primitivity.

For $K<s\le L^{10}$ the two cofactors independently run in the class $N\bar r\bmod s$ when counting an upper bound. Since $s\nmid N$, the class is nonzero. A one-root upper sieve on each class gives $O(N/(rsL))$ genuine rough cofactors uniformly: the progression has length $\gg \sqrt N/L^{10}$, and sieving primes below $N^\delta$ for a small fixed $\delta<2/15$, other than $s$, each remove one class. Dropping the single prime $s$ from this sieve changes its upper constant by a bounded factor. This yields the following absolute bound for all these terms after dividing by $H^2$:
~~~math
\ll \log^2(2K)\sum_r\frac1r\sum_{s>K}\frac1{s^2}
\ll \frac{\log^2(2K)}{K}.
~~~
For the remaining primes $s>L^{10}$ use the unsieved count $O((N/(rs))^2)$ per $r,s$. Its total weighted count divided by $H^2$ is $O(L^{4-10})$, even with the crude bounded-coefficient estimate. The first error tends to zero with $K$, and the second with $N$.

Finally $r$ is coprime to all four variables already. Thus the reduction leaves pairwise coprimality among all five numbers $r,k,k',m,m'$ with no assumption on the sign or size of the surviving fixed-target true-prime correlation.

## The switched determinant is a unit at every retained variable

One may also discard $r\mid h$ for $h=k'-k\ne0$. For fixed $r$, ignoring all weights and roughness, the pairs with this relation number $O((N/r)(N/r^2+1))$. The weighted cost summed over $r$ is $O(N^{2-2/15}+N^{3/2})=o(H^2)$. On the remaining rows
~~~math
\Delta=mk'-m'k=Nh,\qquad
(\Delta,\ rk k' m m')=1.
~~~
Indeed each entry is coprime to $N$. Any common factor of $h$ and a cofactor would divide both cofactors; any common factor of $h$ and a prime argument would divide both prime arguments. The prime $r$ is excluded from $h$ by the additional deletion. This is a unit assertion for divisors of the displayed variables, not for all moduli that can arise in a later analytic decomposition.

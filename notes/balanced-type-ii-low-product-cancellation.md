# Lattice cancellation for the low product of the signed slots

GPT and ZL · Research note

The [two-sided Type II reduction](balanced-two-sided-type-ii.md) leaves a true fixed-target sum on $r d j+u v=N$, with signed factors $\mu(d),\mu(u)$ and both $d,j,u,v>Y$. A substantial part of this four-slot geometry can be removed in the actual row variance: the product of the two signed slots cannot be small unless its total contribution is negligible. This does not bound the complementary large-product region.

Use the setup of that note, $Y=N^\xi$, $X=N/r$, and fix $\rho>0$ with $4\xi+\rho<1/2$. In the row of a genuine prime $r$ with $N^{1/3}<r\le N^{1/2-\epsilon}$, consider the terms with
~~~math
        du\le Z_r:=X N^{-\rho}/Y^2 .
~~~
Their whole signed row sum, including both radial weights and logarithmic divisions, is $O_M(X L^{-M})$ for every fixed $M$, uniformly in $r$. Consequently those terms can be discarded in the normalized variance.

Indeed for $d,u>Y$ on this region, each of $d,u$ is at most $X N^{-\rho}/Y^3$. Since $dj$ and $uv$ are of order $X$ and $N$, respectively, the central support makes $j,v>Y$ automatic with power slack. Instead of leaving their coefficients unresolved, use the exact identity
~~~math
  \sum_{\substack{e\mid j\\ e>Y}}\Lambda(e)
              =\log j-\sum_{\substack{e\mid j\\e\le Y}}\Lambda(e),
~~~
and its counterpart for $v$. Each of the resulting terms has two smooth free variables $j',v'$ with
~~~math
           r d e\,j'+u f\,v'=N,\qquad e,f\le Y .
~~~
The logarithm terms use the label $e=1$ or $f=1$ and the smooth factor $\log j$ or $\log v$. All four frozen labels $d,u,e,f$ are coprime to $N$ by primitivity; discard others before the following count.

Write $x=r d e\,j'$. If $(rde,uf)>1$ there are no primitive solutions, since a common factor would divide $N$ and all frozen factors are coprime to $N$. Otherwise $j'$ lies in one class modulo $uf$ and $(j',N)=1$. Möbius summation on divisors of $N$ and smooth summation on that progression give the main functional
~~~math
  \frac{1}{r d e\,u f\,A(N)}
     \int G(x;d,u,e,f)\,dx
~~~
and an interval rounding error $O(\tau(N)L^C)$ for a fixed $C$. The weight $G$ is the product of the original radial and logarithmic weights and, where chosen, $\log(x/(rd))$ and $\log((N-x)/u)$; the scalar $\Lambda(e),\Lambda(f)$ in the divisor terms is harmless. The bounds are uniform under freezing the labels. Indeed $j'\bmod uf$ has a coprime modulus to $N$ and the primitive restriction has density $1/A(N)$. After changing to $x$ the fixed central endpoints are independent of the labels. The sup norms and bounded variation grow by at most a fixed log power.

The entire rounding cost, even before cancellation of either Möbius factor, is
~~~math
   N^{o(1)} Y^2\sum_{du\le Z_r}1
       \ll N^{o(1)}Y^2 Z_r L
       =X N^{-\rho+o(1)}.
~~~
For the integrals freeze $u,e,f$. The remaining condition on $d$ is $(d,Nuf)=1$ and $Y<d\le Z_r/u$, together with the independent requirement $(re,uf)=1$. The integrand depends on $d$ only through the factor $1/d$ and possibly an affine function of $\log d$. The [uniform coprime harmonic Möbius estimates](balanced-two-sided-type-ii.md#1-the-residual-has-zero-short-progression-main-term) apply to the difference of the sums at the two endpoints: the constant terms $0$ and $-A(Nuf)$ cancel. The same proof works for this modulus of polynomial size and for any upper endpoint $\ge Y$. Thus each integral sum over $d$ has arbitrary log saving. Summing the remaining $1/u,1/e,1/f$ harmonically costs only a fixed log power. This proves the uniform bound for the small-product region.

The original full row norm is $O(H)$ before the ordered endpoint limits. Hence the square of the removed vector is $o(H^2)$ and its cross term is also $o(H^2)$. The remaining estimates must retain
~~~math
           du>(N/r)N^{-\rho}/Y^2.
~~~
No assertion of individual smallness is made for those terms or for endpoint strips where the original Type II replacement was not used.

## Stronger termwise deletion after the two divisor expansions

The condition on $du$ above is only a sufficient way to discard **every** expanded term at once. After expanding, one can discard each term satisfying the sharper condition
~~~math
                   d u e f\le X N^{-\rho}.
~~~
Here $e=1$ or $f=1$ denotes the corresponding smooth logarithm branch. This statement also works with the asymmetric cutoffs of the [two-sided reduction](balanced-two-sided-type-ii.md#independent-and-asymmetric-cutoffs).

The rounding cost now sums, for each $e,f$, only over $du\le XN^{-\rho}/(ef)$. Thus in place of the earlier estimate it is bounded by
~~~math
N^{o(1)}\sum_{e,f}\frac{X N^{-\rho} L}{ef}
                    =X N^{-\rho+o(1)}.
~~~
For this larger deletion the original requirements $j>U_k$ and $v>U_p$ need not be automatic. They are retained as interval restrictions in the smooth lattice count. In the main integral, fix $x,u,e,f$ first: the reflected restriction is $N-x>u U_p$, and $d$ has upper endpoint bounded by
~~~math
      \min\{XN^{-\rho}/(u e f),\ x/(r U_k)\}.
~~~
The $d$-sum is still a single interval above $V_k$, subject to the same unit restriction and an affine logarithm. The uniform harmonic Möbius estimates therefore cancel the main integral exactly as above. Lower and upper interval endpoints can also be intersected with fixed dyadic boxes. Consequently the surviving logarithm–logarithm branch has $du>XN^{-\rho}$, the single-divisor branches have $due>XN^{-\rho}$ or $duf>XN^{-\rho}$, and the double-divisor branch has $duef>XN^{-\rho}$.

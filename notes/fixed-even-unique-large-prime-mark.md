# Zero-core composite partition by a unique large prime mark

Research note · GPT and ZL · December 16, 2026

Use the [zero-intermediate-core reduction](fixed-even-zero-intermediate-core-reduction.md), with a variable roughness exponent $\nu\to0$, $Z=N^\nu$ (for example the raised floor in its section 5). Let $W(m)=A(m)-\rho(m)R_Y(m)$ with the same true right slim weight, density and Ramanujan cutoff. Fix an even target $N$, use the same central interval $I$ and normalization $\mathcal H_N$. Write
~~~math
 \epsilon=\nu^{3/4},\qquad \theta=\tfrac12-\epsilon .
~~~
The following is a structural identity for the **whole combined-parity raw zero-core composite sum**, before any separate angular charges:
~~~math
 \sum_{\substack{k\in I,\ k\ {\rm squarefree\ composite}\\P^-(k)>Z}}
 W(N-k)
 =
 \sum_{\substack{k=p h\in I,\ k\ {\rm squarefree},\ h>1\\
                  p>N^\theta,\ P^-(h)>Z,\ P^+(h)\le N^\theta}}
 \frac{\log p}{\log k}\,W(N-k)+o(\mathcal H_N).
~~~
Here $p$ in the right sum is an actual literal prime, not a formal variable or a primality expectation. In particular it is unique. At no point is the restriction $h>1$ dropped. The same statement holds with a minus sign on both sides, for the zero-core centered remainder.

## 1. A prime mark below the half exponent is harmless in the centered sum

The exact weight identity for squarefree $k$ is
$\sum_{p\mid k}\log p/\log k=1$. Mark each literal $p$ with $Z<p\le N^\theta$, and keep the exact factorization $k=p h$. In this range $h\gg N^{1-\theta}>1$, so one cannot accidentally count a prime $k$. The other factor is $Z$-rough. Squareful exceptions can be removed before the uniform upper and lower comparison by the rough repeat bound and ordinary divisor moments. Literal $p$ dividing the target contribute negligibly in the model (and exactly zero on the true unit right source); such a prime exceeds $Z$ and there are only $O(L)$ prime divisors of $N$. Keep the common bounded-variation radial multiplier $\log p/\log k$.

For fixed $p$, insert the $Z$-rough condition on $h$ by a dimension-one fundamental lemma with sieve level $D=N^{\epsilon/3}$. The arithmetic progressions on the true right source are at moduli $p d\le N^{1/2-2\epsilon/3}$ for the sieve labels $d$. All fixed divisor multiplicities and radial endpoints are allowed in the [absolute product BV comparison](fixed-even-midpoint-parity-reduction.md). We are applying this to the *actual* nonnegative right measure $A$, both for the approximating upper sieve and for the positive gap of upper minus lower. On the unit progression, a non-target sieve prime contributes local density $1/(\ell-1)$; target primes are omitted. The marked prime lies above the sieve cutoff in prime size and is coprime to every sieve divisor. Thus the common main has scalar factor $(1+o(1))\mathfrak S(N)V(Z)/p$, where $V(Z)=\prod_{\ell\le Z}(1-1/\ell)$. The relative gap is $O(e^{-c\epsilon/\nu})$, beating the polynomial $1/\nu$ losses. Any uniform fixed log-saving is harmless after summing the divisor labels.

For the model freeze $p$ and scalarize on the actual largest prime of the polynomial-size $Z$-rough $h$, with sign trivial, by weighted prime BV with the same moving radial interval. This replaces $R_Y$ by $S_Y(N)=\mathfrak S(N)+o(1)$, as in the [zero-core comparison](fixed-even-zero-intermediate-core-reduction.md). The ordinary one-form rough count of $h$ gives the same $V(Z)$ main. Relative fundamental-lemma losses, weights and additive floor errors are small at this scale by the same comparison. Hence all the short literal prime marks together contribute $o(\mathcal H_N)$ to the centered sum; no sign assumption on individual raw $R_Y$ values is needed.

## 2. Two large marks cost only a vanishing absolute margin

Suppose $k=p q h_0$ has two distinct literal primes $p,q>N^\theta$. Then both lie in $[N^{1/2-\epsilon},N^{1/2+\epsilon}]$ and $h_0\le N^{2\epsilon}$. The residual $h_0$ is $Z$-rough (possibly 1). Positive counts may overcount ordered pairs of marks; the total of the nonnegative logarithmic mark weights never exceeds 1.

Fix $p,h_0$ and put $F=p h_0$, $X=N/F$. The remaining $q$ is an actual prime of polynomial scale; if $(F,N)>1$ the true right source is zero. Otherwise two-form upper sieve on $q,N-Fq$ through a small fixed polynomial scale gives
~~~math
 \ll \mathfrak S(N)X/L^2+N^{.1}L^{O(1)} .
~~~
The two roots are distinct off $FN$, merge on $N$ and have only a bounded extra correction on $F$, whose primes are all above $Z$. At these scales the floor errors summed over $F$ with their divisor multiplicities are power-small. For the model, freeze the same factors and average on the literal $q$ by weighted prime BV, with its moving interval and the exact radial mark. The scalar prime count gives the identical upper scale; this is a bound on the summed model term, not a pointwise $R_Y\ge0$ claim.

Mertens on the narrow real prime interval and the rough reciprocal Euler bound give
~~~math
 \sum_{N^{1/2-\epsilon}\le p\le N^{1/2+\epsilon}}\frac1p\ll\epsilon,\qquad
 \sum_{\substack{h_0\le N^{2\epsilon}\\P^-(h_0)>Z}}\frac1{h_0}\ll1+\epsilon/\nu .
~~~
Thus the normalized actual term and the summed model term in the two-mark region cost $O(\epsilon+\epsilon^2/\nu)=o(1)$. There cannot be three such marks for sufficiently large $N$. This proves the identity.

## 3. The large-prime long part outside the immediate half band

There is a further exact split in the unique-mark family for $p\ge N^{1/2+\epsilon}$. Put $T_p=N^{1/2+\epsilon/2}$ and write the normalized prime flag, after a power-small proper-prime-power correction, as
~~~math
 \frac{\Lambda(p)}{\log p}
 =\sum_{\substack{a\mid p\\a\le p/T_p}}\mu(a)
   +\left(\frac{\Lambda(p)}{\log p}-
          \sum_{\substack{a\mid p\\a\le p/T_p}}\mu(a)\right).
~~~
The first term is the divisor-long part for this literal coordinate. Keep the genuine rough cofactor $h>1$, and all its original prime-angle restrictions. The formal $p$ variable of this expansion is not required to stay prime or rough. The original mark is genuine before the exact split.

For a retained left divisor label the progression modulus is $h a\le N/T_p$, so the genuine right product BV again applies at the same residue $N$; no half-level endpoint is crossed. The padded physical polynomial from the [double-Poisson note](fixed-even-double-poisson-prime-correlation.md) has the same summed model mean on the original marked input, by prime BV on $p$ and the negligible nonunit exceptions with $h$ rough. It can therefore be used for this split, making nonunit moduli exact zero on both terms. In unit rows the complete physical progression factor and the true AP mean agree, with the standard divisor-harmonic tail at $Y$. Consequently the centered divisor-long contribution is $o(\mathcal H_N)$; the common scalar actual and model long moments are separately negligible as well. In the scalar sum, $1/\varphi(ha)=(1+O(L/Z))/(\varphi(h)\varphi(a))$, since any shared prime is above $Z$. The prefix $\sum_{a\le p/T_p,\ (a,N)=1}\mu(a)/\varphi(a)$ has arbitrary log saving by Möbius PNT and the Euler correction in the [midpoint proof](fixed-even-midpoint-parity-reduction.md); here its endpoint is always at least $N^{\epsilon/2}$ and $\epsilon$ goes to zero only as a slow log-iterated power. The true cofactor condition $h>1$ is untouched.

The short term in this large-prime expansion is not bounded here. Neither is the whole immediate band $N^{1/2-\epsilon}<p<N^{1/2+\epsilon}$ when the cofactor has several prime factors. Thus the reduction yields a unique real prime tag and narrows the hard modes, but does not establish the remaining signed upper bound. It is a separate representation of the whole raw composite statistic; it must not be combined with earlier angular charges on other representations without a localized comparison.

# Removing a balanced-triple region from the pointwise mixed term

This advances the [fixed-target character reduction](balanced-triple-pointwise-character-dispersion.md) in one part only: its **principal–nonprincipal mixed term**. The exact reduction to progression errors below is unconditional. To estimate the progression errors, we use the Dirichlet GRH prime input as in the preceding note for the moduli a fixed power below the square-root scale, and the repository's [pair-retained trilinear estimate](trilinear-pair-retention.md) at the square-root scale. The latter is a separate analytic input, not a consequence of Dirichlet GRH or of the numerical check here.

A compact angular region in the nonprincipal arm of angular mass greater than **.64152** is removable at cost $`o(H_N)`$, on **each** large even target. This is more than 77.9% of the full balanced angular mass # Removing a balanced-triple region from the pointwise mixed term

This advances the [fixed-target character reduction](balanced-triple-pointwise-character-dispersion.md) in one part only: its **principal–nonprincipal mixed term**. The exact reduction to progression errors below is unconditional. To estimate the progression errors, we use the Dirichlet GRH prime input as in the preceding note for the moduli a fixed power below the square-root scale, and the repository's [pair-retained trilinear estimate](trilinear-pair-retention.md) at the square-root scale. The latter is a separate analytic input, not a consequence of Dirichlet GRH or of the numerical check here.

A compact angular region in the nonprincipal arm of angular mass greater than **.64152** is removable at cost $`o(H_N)`$, on **each** large even target. This is \pi^2/12`$. Angular coverage is **not** a percentage bound on the signed mixed error. The large-product-conductor quadratic term is unchanged by this argument.

## Exact principal subtraction, including nonunit strata

Let $`A(m)`$ be one of the selected bounded prime-product weights on the nonprincipal arm, with $`A(m)=0`$ for $`(m,N)>1`$; let $`F_A(\alpha)=\sum_m A(m)e(m\alpha)`$. In the notation of the preceding note,
$$
 M_{A,q}(t)=\sum_{a\bmod q}^*e(-Na/q)\{F_A(a/q+t/N)-\Pi_{A,q}(t)\},\qquad
 \Pi_{A,q}(t)=\frac1{\varphi(q)}\sum_m A(m)e(tm/N)c_q(m).
$$
If $`(d,N)=1`$, define
$$
 E_{A,d}(t)=\sum_{m\equiv N\ (d)} A(m)e(tm/N)
                -\frac1{\varphi(d)}\sum_{(m,d)=1}A(m)e(tm/N).
$$
Then the entire mixed nonprincipal coefficient satisfies the **exact** identity
$$
             M_{A,q}(t)=\sum_{\substack{d\mid q\\(d,N)=1}}
                                   d\,\mu(q/d)\,E_{A,d}(t). \tag{1}
$$
To verify it, expand $`c_q(m-N)=\sum_{d\mid(q,m-N)}d\mu(q/d)`$. Divisors sharing a prime with $`N`$ cannot contribute on the support of $`A`$. For the remaining principal subtraction, for any $`(m,N)=1`$,
$$
 \sum_{\substack{d\mid q\\(d,mN)=1}}\frac{d\,\mu(q/d)}{\varphi(d)}
                       =\frac{c_q(m)c_q(N)}{\varphi(q)}. \tag{2}
$$
Both sides are multiplicative in $`q`$. At a prime they are $`1/(p-1)`$ if $`p\nmid mN`$ and $`-1`$ if exactly one of $`m,N`$ is divisible by $`p`$. At $`p^a`$ with $`a\ge2`$ both sides vanish: in the unit case the two surviving divisor terms cancel, and in the nonunit case one of the Ramanujan factors is at a unit. This proves (2) without a fictitious unit assumption modulo $`q`$.

Take $`\Pi_{B,q}`$ from the **full** balanced weight on the principal arm; there is no angular restriction on that arm. From the Ramanujan divisor formula, boundedness of $`B`$ and $`q\le2\sqrt N`$,
$$
 |\Pi_{B,q}(t)|\ll N\tau(q)/\varphi(q).
$$
On the critical logarithmic windows of the preceding note, the contribution of $`\Pi_{B,q}M_{A,q}`$ is therefore, in absolute value, at most
$$
 (\log N)^{O(1)}\sup_{|t|\le L^{K+2}}
           \sum_{\substack{d\le2\sqrt N\\(d,N)=1}}\tau(d)|E_{A,d}(t)|.
 \tag{3}
$$
Indeed the integral length and the bound for $`W_q`$ cost only log powers, and after writing $`q=dj`$, the factor $`d/\varphi(q)`$ is $`O(L/j)`$ and $`\sum_{j\le2\sqrt N/d}\tau(j)/j\ll L^2`$. This proof does not require separating a $`q`$-dependent principal weight in the dispersion estimate. The low nonprincipal projections already discarded in the preceding note cost $`o(H_N)`$ as well for these compact weights, by the same character-norm bounds.

## Apply the trilinear input on a concrete region

Write $`x<y<z`$ for the sorted angles and $`u=x+y`$ on the simplex $`x+y+z=1`$. Take $`\kappa=10^{-6}`$ and use the compact polygon with
$$
 \frac{500001}{10^6}\le u\le\frac{611500}{10^6},\qquad
           2u-1+\kappa\le x\le
           \min\left(\frac u2-\kappa,\frac{1.28125-2\kappa-u}{3}\right).
 \tag{4}
$$
This is inside the balanced region with strict room for sorting on its two ordered walls. More precisely one can apply the analytic estimate with a smaller margin than $`\kappa`$ (e.g. $`\kappa/4`$), so boundaries in (4) cause no issue for small box approximants. The minimum angle here is bounded away from zero. On a fixed compact radial window in $`m/N`$, the $`\log_N`$ and $`\log_m`$ angles differ by $`O(1/L)`$. Take a finite union of separated prime boxes inside the analytic region with mass greater than .64152, using the positive slack in the certificate below. A fixed smooth radial weight with compact support in $`(0,1)`$ is allowed. Boxes are taken on each fixed radial support; this claim does not extend the radial support to endpoints as a function of $`N`$.

For the retained estimate set the longer variable $`U`$ to the product of the first two primes, the shorter variable $`V`$ to the last prime, and $`l_*=x+o(1)`$ to the smallest prime slot. The walls used are $`u>1/2`$, $`2u-1< x`$, and $`u/2+1.5x<.640625`$. The prime slots meet the roughness requirement in the cited estimate and the product of the first two satisfies its Siegel–Walfisz assumption by the prime Siegel–Walfisz estimate in either slot; deleting primes dividing $`N`$ or coprimality parameters costs only the usual divisor-weighted errors. Fixed boxes, dyadic partitions, the radial weight and the additive phase cost at most fixed log powers by partial summation or Mellin separation. In a dyad of length comparable to $`N`$ the common residue $`N`$ is in range by using $`2N`$ as the scale; the angular walls have fixed slack for that change. Apply the retained trilinear estimate on its dyadic band $`|\log_N d-1/2|\le\epsilon`$ with fixed sufficiently small $`\epsilon>0`$, further subdividing the dyads if needed. It gives arbitrary log saving with the divisor weights in (3). Below $`N^{1/2-\epsilon/2}`$, the GRH twist estimate for a product of three polynomial-length prime slots gives the reduced-class discrepancy $`\ll\sqrt N L^{O(1)}`$ at each modulus, by character orthogonality and the same separation. Summation there saves a fixed power. The two modulus ranges overlap. Hence (3) is $`o(H_N)`$ uniformly in the even target.

The choice of the first two primes is forced by this application. For either pair involving the largest prime, the wall $`l_*>2u-1`$ would require the other, omitted prime to exceed the largest one. Thus simply permuting the prime slots cannot cover the remaining angular cell.

## Directed replay for the covered angular mass

On sorted profiles the density is $`dx\,du/[x(u-x)(1-u)]`$. At each $`u`$, integrating from $`l`$ to $`h`$ in (4) gives
$$
 \frac{\log(h(u-l)/(l(u-h)))}{u(1-u)}
$$
when $`h>l`$. On a cell $`[u_0,u_1]`$ use the minimum of the upper wall at the endpoints, the lower wall at $`u_1`$, the lower prefactor at $`u_0`$, and the logarithm with $`u_1`$: at fixed walls the argument of the logarithm decreases with $`u`$. The following uses integer lower roundings and the nonnegative expansion of $`\log((1+w)/(1-w))`$. It gives at least $`0.6415239159477220535155`$.

~~~python
S, F = 10**6, 10**22
def log_lower(a, b):
    if a <= b:
        return 0
    k = 0
    while a >= 2*b:
        b *= 2
        k += 1
    def series(n, d):
        z = F*n//d
        zz = z*z//F
        p, value = z, 0
        for i in range(14):
            value += p//(2*i+1)
            p = p*zz//F
        return 2*value
    return k*series(1, 3) + series(a-b, a+b)

total = 0
for a in range(500001, 611500, 5):
    b = min(a+5, 611500)
    # Coordinates h and l are in units 1/(6*S).
    h = min(3*a-6, 2*(1281250-2-b))
    l = 6*(2*b-S+1)
    if h > l:
        log = log_lower(h*(6*b-l), l*(6*b-h))
        total += (b-a)*S*log//(a*(S-a))
assert total == 6415239159477220535155
assert total*100000 > 64152*F
~~~

The remainder is the mixed term on the complementary angular/radial support together with the high-product-conductor quadratic term. The calculation proves neither that the deleted region carries a given percentage of the signed error, nor a lower bound for that remaining sum, nor a positive prime-pair count.

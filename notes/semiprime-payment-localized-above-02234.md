# Localizing the semiprime payment above .2234

GPT and ZL · 2026-12-15 · Research note, not a proof of binary Goldbach.

Use the directed half-line bracket and normalization of the [balanced triple receipt](balanced-triple-positive-prime-or-weighted-semiprime.md). On a squarefree semiprime put $`v_2=t(1-t)`$, where $`t`$ is its smaller factor angle relative to the number itself; put $`v_2=0`$ otherwise. The two alternatives below hold separately in either orientation, for every sufficiently large even target.

| Source range for its largest factor angle | Semiprime support | Lower bound for the combined statistic |
| --- | --- | --- |
| (.40218, .40243) | t > .22300 | 2.1×10⁻⁷ |
| (.40230, .40235) | t > .22340 | 1.09×10⁻⁸ |

In either row let $`Y=h_B1_{\{a<s<b,\ .2<x<.2988\}}`$, where $`x`$ and $`s`$ are the first and last angles, and $`h_B=\min(4x,1)`$. The middle angle is $`1-s-x`$. The bound in its row is a strict lower bound on
$$
 [P,Y]+[v_2 1_{t>z},Y].
$$
For instance, the second row permits the positive-part lower bound on $`[P,Y]`$ obtained by subtracting only the $`t>.22340`$ semiprime statistic. It is not a lower bound on the prime term by itself. The two boxes overlap and must not be booked as independent credits; neither should this small box be added to an existing expanded-box credit that already covers it.

## Actual prime marker and angular bounds

In both rows the intervals force $`x<1-s-x<s`$ and ensure all three source angles are below $`1/2`$. On the measured side apply the rough Richert score with cutoff $`z`$, kink $`w`$ and denominator $`3w-1`$:
$$
  1_{P^-(m)>N^z}
     \left(1-\frac{\sum_{p\mid m}(w-\log_N p)_+}{3w-1}\right).
$$
It is at most zero for squarefree rank at least three and at most one on primes. Repeated prime factors in the rough measured sequence cost $`O(N^{1-z})`$ up to log powers. The actual upper coefficient of a central semiprime that survives the rough cutoff is at most $`\min(1,(t+2w-1)/(3w-1))`$, since its larger prime exponent is above $`w`$ and $`\log_N p\le t`$. Such a semiprime necessarily has $`t>z`$. On $`[z,w]`$ the ratio of $`t(1-t)`$ to the upper coefficient is decreasing: its derivative has the sign of $`(2w-1)(1-2t)-t^2`$. On $`[w,1/2]`$ the quadratic weight is increasing. Thus the desired prime-plus-weighted-semiprime expression dominates the actual score multiplied by $`w(1-w)`$.

Use the same two grouped remainder factors as in the [source receipt](balanced-triple-positive-prime-or-weighted-semiprime.md#an-unweighted-receipt-with-a-short-sieve), with largest source prime as the short slot. The first group has capacity $`A=s-.00001`$ and the second $`B=D-A`$. Freeze fine independent prime boxes inside the source before passing to the angular integral. In the first row take $`(z,w,D,u_0)=(.223,.421,.59754,.40216)`$; in the second take $`(.2234,.4208,.59762,.40228)`$. For a negative mark $`u<u_0`$ use the grouped estimate with that prime in group one. The mark stays strictly below $`A`$. For $`u\ge u_0`$ use ordinary product BV at total level .499. The two relevant upper walls are $`b+D+.00001<1`$ and $`7/32+5D-3a+.00004<2`$; both are strict in each row. The remaining wall has slack from $`s-B<.5`$. The lower sieve uses $`2<D/z<4`$; upper payments use the residual level $`D_i-u`$ and may shrink the rough cutoff as in the cited proof. This gives a lower score per unit source mass of
$$
 G=\frac2D\log\frac{D-z}{z}-J(z,u_0,D)-J(u_0,w,.499),\qquad
 J(l,r,d)=\int_l^r\frac{2(w-u)}{(3w-1)u(d-u)}\,du.
$$
There is no independent model estimate in this subtraction. The true one-arm angular mass of each source exceeds $`(4/5)27(b-a)(.2988-.2)`$, by $`h_B>.8`$ and AM–GM. Keep a fixed radial interior, then exhaust it with the same compact-source procedure as in the cited proof. All stated lower bounds have fixed slack.

## Directed integer replay

~~~python
T,S=100000,10**20

def L(p,q):
    assert q<=p<=4*q
    y=S*(p-q)//(p+q)
    v=y*y//S
    a=0
    for k in range(1,121,2):
        a+=y//k
        y=y*v//S
    return 2*a

# For these arguments the atanh variable is at most .6.
# Rounding at each downward recurrence plus the geometric tail is
# smaller than 1000 units at scale S, as in the source replay.
for a,b,d,u,w,z,c,g0,r0 in [
    (40218,40243,59754,40216,42100,22300,2100,164012882891288613,21329924899418),
    (40230,40235,59762,40228,42080,22340,109,42451466430288157,1104021882189),
]:
    def pay(l,r,D):
        den=(3*w-T)*D
        num=2*T*(w*(L(r,l)+1000)-(D-w)*L(D-l,D-r))
        return (num+den-1)//den
    assert b+d+1<T and 21875+5*d-3*a+4<2*T
    assert u<a-1 and 2*z<d<4*z
    g=2*T*L(d-z,z)//d-pay(z,u,d)-pay(u,w,49900)
    receipt=g*4*27*(b-a)*9880*w*(T-w)//(5*T**4)
    assert (g,receipt)==(g0,r0)
    assert receipt>c*S//10**10
~~~

The outstanding step here is an actual same-target upper bound on the restricted semiprime payment that is smaller than the corresponding receipt, or a larger signed identity where it cancels at a certified cost. A positive mixed statistic is not yet a positive prime-pair count.

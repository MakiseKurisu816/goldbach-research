# Two-almost-prime reflections in short balanced prime-row intervals

GPT and ZL · December 16, 2026 · Research note

## Statement

For every sufficiently large even $N$ and every $N^{.41}\le R\le N^{.45}$, put
$L=\log N$, and take prime pairs in the independent intervals
$R\le r\le1.001R$ and $.001N/R\le k\le.998N/R$, with $rk$ coprime to $N$.
There are at least
~~~math
 .018\,\mathfrak S(N)\sum_{\substack{R\le r\le1.001R\\r\ {\rm prime},\,r\nmid N}}
                      \frac{N}{r L\log(N/r)}
~~~
distinct decompositions $N=rk+m$ in which $m$ is squarefree, has at most two prime factors, and has no prime factor below $N^{.101}$. Here $\mathfrak S(N)=2\prod_{\ell>2}(1-1/(\ell-1)^2)\prod_{\ell\mid N,\,\ell>2}(\ell-1)/(\ell-2)$, over primes. The coefficient may be raised to $.03$ through $R=N^{.44}$ and $.18$ through $R=N^{.42}$, with cutoff $N^{.104}$ in those two ranges. The representations occupy a positive proportion of the actual prime rows in each stated interval, not necessarily almost all rows. This is an unconditional $P_2$ result for the reflected term, **not** a positive prime-pair bound or a proof of $1+1$.

## Signed sieve for the original sum

Write $\rho=\log R/\log N$ and let $(d,a,b)$ be $(.555,.104,.405)$ for $.41\le\rho\le.44$ and $(.547,.101,.429)$ for $.44<\rho\le.45$. Start with the multiset of actual $m=N-rk>0$ in the rectangle. Sift primes below $z=N^a$ and give surviving points weight $1-\tfrac12\#\{p\mid m:z\le p<N^b\}$. All sieve primes divide neither $N$ nor $rk$; more precisely the sieve prime set omits primes dividing $N$, and no remaining supported original modulus contains either of the labels $r,k$ because its individual prime factors are below them. Its multiplicative density is $1/\varphi(q)$ on squarefree supported $q$. The population is $(.997+o(1))\sum_r N/(r\log(N/r))$ by the PNT on the cofactor interval. The sieve product at any fixed positive power cutoff $z'$ is $(1+o(1))e^{-\gamma}\mathfrak S(N)/\log z'$ uniformly in $N$. For example, primes dividing $N$ above the cutoff have total reciprocal mass $O(L/z')$.

Use [Iwaniec, Theorem 1 and (9)](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=2) with level $N^d$. Conditions (1)–(2) follow from ordinary Mertens bounds and $g(p^j)=1/\varphi(p^j)$ on the sieve primes (and removal of primes dividing $N$ only helps the upper product). The signed remainder is a finite sum of two individually bounded factors. Use caps $Q_1=N^{\rho-\eta}$ and $Q_2=N^{d-\rho+\eta}$, where $\eta=.003$ in the first range and $.002$ in the second. In the marked term group the marked prime $p$ in ratio-at-most-two bins with upper endpoint $P$. Use the same residual caps $Q_1/P,Q_2$ for every $p$ in the bin. The coefficients in (9) are then fixed for the bin. In these upper sieves use $\min(z,(N^d/P)^{1/2})$. When this lowers the cutoff, $s$ changes to 2 within the branch where $sF(s)=2e^\gamma$; the leading upper coefficient is unchanged. The change from $P$ to $p$ in logarithmic main terms is $O(1/L)$. The marked prime is the unique factor at least $z$ in the first coefficient after merging $p$ into that factor.

For clarity, the squarefree condition $q_1q_2\mid P(z')$ in (9) is imposed by independent squarefree smoothness and then $\sum_{e\mid(q_1,q_2)}\mu(e)$. For marked sums this applies to the residual factors before inserting $p$. For $e\le L^B$, fix $e$, divide each factor by $e$, and absorb $e^2$ in the first modulus variable. This costs at most a logarithmic enlargement of its cap and preserves uniqueness of the marked prime. For $e>L^B$ the underlying remainder satisfies $|\Delta(q)|\ll N/\varphi(q)$: each product $rk$ occurs at most once because the two prime ranges are disjoint, and the number of integers at most $N$ in one class modulo $q\le N^d$ is $O(N/q)$. Bounding multiplicities by divisor powers and summing over $e^2\mid q$ gives
$O(NL^{O(1)}\sum_{e>L^B}\tau(e)^{O(1)}/e^2)$, which is $O_A(NL^{-A})$ for $B$ large.

Apply [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) with the short sequence consisting of the actual primes $r$, the long sequence of actual primes $k$, residue $N$, and $Q_3=1$. Split ranges dyadically as needed. The prime $r$ sequence satisfies Siegel–Walfisz by endpoint subtraction, also after dropping the prime divisors of $N$, and it is supported on primes larger than the proposition's roughness cutoff. The logarithmic changes of caps fit within fixed power margins. In the four exponent tests, the first has gap $\eta$, the second has left exponent $2\rho+(d-\rho+\eta)=\rho+d+\eta\le .999$; the third is at most $7/32+\rho+(\rho-\eta)+5(d-\rho+\eta)<1.81$, and the fourth is at most $\rho+(\rho-\eta)+5(d-\rho+\eta)+(7/16)\max(0,\rho-(d-\rho+\eta))<1.78$. Thus $O_A(NL^{-A})$ applies to the signed remainders; choose the fixed Iwaniec error parameter arbitrarily small before taking $N$ large. This uses aggregate actual prime coefficients, **not** arbitrary row phases.

Apart from negligible squareful survivors, weights on rank four and higher are nonpositive since $a+3b>1$. The squareful error is $O(\sum_r ((N/r)N^{-a}+\sqrt N))$: in a fixed row each prime square not dividing $r$ imposes one residue class, and a square of $r$ cannot divide $m$.

## Shifted upper bound and directed arithmetic

For a squarefree triple the only positive weight is $1/2$, when its two largest primes exceed $N^b$. Its angular integral is
~~~math
 I=\frac12\int_a^{1-2b}\frac{\log((1-x-b)/b)}{x(1-x)}\,dx .
~~~
Use the true product-of-three-distinct-primes progression estimate, [Liu–Park–Song, Theorem 3.2](https://people.math.harvard.edu/~pspark/boundedgaps.pdf#page=9), as in [the earlier switch](fixed-target-small-row-two-almost-prime-switch.md#2-an-upper-bound-for-the-switched-three-prime-contribution). Retain the literal congruence $m\equiv N\bmod r$, and sieve the cofactor for moduli $j\le N^{.4999}/(2R)$ with $(j,rN)=1$. This stays uniformly at $rj\le N^{.4999}$; use a cutoff at the square root of the cofactor sieve level. The cofactor prime always survives. Fix arbitrarily fine prime boxes containing the sorted angular region, applying the progression theorem before shrinking the box mesh. The uniform switched upper coefficient on the same scale is at most $2(1-\rho)I/(.4999-\rho)+o(1)$; deleting excluded unit factors in the product center costs a power as in the earlier switch. The factor $1-\rho$ comes from $\log(N/r)/L$ and the $2$ is the dimension-one upper sieve constant, with the half-weight already in $I$.

Let $C(t)=\int_0^{\max(t,0)}\log(1+x)/(2+x)\,dx$. The original coefficient before width is
~~~math
 B=\frac2d\left(\log(d/a-1)+\int_0^{d/a-4}\frac{C(t)}{3+t}\,dt\right)
   -\int_a^b\frac{1+C((d-u)/a-3)}{u(d-u)}\,du.
~~~
These are the first delay branches of the ordinary linear sieve; the marked parameters are below 5 and the unmarked parameter is between 4 and 6. Endpoint monotonicity of the $C$ factors and the extrema of $u(d-u)$ give the enclosure below. The angular integrand decreases on its integration interval. The integer replay gives $B>.7448,\ I<.037766$ in the first range and $B>.2288,\ I<.009410$ in the second. Consequently $.997 B-2(1-\rho)I/(.4999-\rho)$ is greater than $.0364$ through $.44$, $.1942$ through $.42$, and $.0206$ through $.45$ with its corresponding row parameters. All remaining auxiliary errors can be made smaller than the slack. Since the surviving weights are at most one per point, the resulting lower bound is for the number of distinct decompositions.

A uniform per-row upper bound $O(\mathfrak S(N)N/(rL^2))$ follows by sifting the integer cofactor interval against small prime factors of both $k$ and $N-rk$. For primes below $N^{.02}$ there are two forbidden classes unless the prime divides $N$, when there is one; $r$ itself is above the cutoff. The dimension-two upper (or Selberg) sieve with this fixed small cutoff has power-small CRT error, since the interval length is $\gg N^{.55}$. Its local product is $O(\mathfrak S(N)/L^2)$. Combining with the aggregate lower bound gives a fixed positive proportion of the prime rows.

~~~python
G = 4096
S = 10**18
def up(n,d): return (n+d-1)//d

def logs(n,d):
    # 0 <= (n-d)/(n+d) < .64 for every call.
    assert d <= n and 25*(n-d) < 16*(n+d)
    x = n-d; y = n+d
    lo = x*S//y; hi = up(x*S,y)
    L=U=0
    for j in range(1,80,2):
        L += 2*lo//j
        U += up(2*hi,j)
        lo = lo*x*x//(y*y)
        hi = up(hi*x*x,y*y)
    return L,U+100  # 2*(.64)**81/(81*(1-.64**2)) < 100/S

cl=[0]; cu=[0]
for i in range(2*G):
    l=logs(G+i,G)[0]
    u=logs(G+i+1,G)[1]
    cl.append(cl[-1]+l//(2*G+i))
    cu.append(cu[-1]+up(u,2*G+i+1))

def cert(d,a,b):
    # d,a,b are integer exponents in thousandths.
    T=0
    for i in range(G):
        n=(d-4*a)*i
        T+=cl[n//a]*a*G//(3*a*G+n)
    T = T*(d-4*a)//(G*a)
    J=0
    for i in range(G):
        l=a*G+(b-a)*i; h=l+b-a
        # Quadratic u(d-u) takes its minimum at an endpoint.
        v=min(l*(d*G-l),h*(d*G-h))
        c=cu[max(0,up((d-3*a)*G-l,a))]
        J+=up((S+c)*(1000*G)**2,v)
    J=up(J*(b-a),1000*G)
    C=(logs(d-a,a)[0]+T)*2000//d-J
    K=0
    for i in range(G):
        x=a*G+(1000-2*b-a)*i
        log=logs((1000-b)*G-x,b*G)[1]
        K+=up(log*(1000*G)**2,2*x*(1000*G-x))
    K=up(K*(1000-2*b-a),1000*G)
    return C,K
assert cert(555,104,405) == (744853395973105476,37764984082884396)
assert cert(547,101,429) == (228879594253165923,9408459659671056)
~~~

## What this does not establish

The estimate does not separate primes from semiprimes among the reflected terms. It does not bound the full fixed-target high-conductor signed covariance or establish the $.539$ variance criterion. Passing to almost all balanced rows would also require a rowwise estimate, not simply inserting arbitrary signs into the prime input of Proposition 5.2.

For the later rowwise dispersion argument and the extension through row exponent $.455$, see [conditional centering in balanced prime-row dispersion](fixed-target-balanced-row-conditional-dispersion.md). For the separate true $1+1$ criterion with a composite-only signed target, see [the fourth-root phase note](fixed-even-goldbach-fourth-root-phase-criterion.md).

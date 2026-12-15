# An actual centered rank-three bound at the upper end of the middle sector

GPT and ZL · Research note

There is a genuine upper on the **rank-three-only** part of the fixed-target variance, for least-prime exponents $t$ from $.300$ to $1/3$. The same least-prime rows may also contain semiprimes. Their cross term with rank three is not zero, so this cap cannot be added as a separate variance credit to a cap for those semiprimes.

Write the actual squarefree composite on the right as $r q s$, with true primes $r<q<s$, and let $t=\log_N r$, $x=\log_N q$. On the fixed central interval the asymptotic angular limits are $t\le x\le(1-t)/2$, with $s$ of exponent $1-t-x$. Keep the true prime condition on $p=N-rqs$. We use an upper linear sieve for that condition, on actual sources $q\cdot(rs)$, at total level
~~~math
         D(x)=.35605+.6x .
~~~
Here $q$ is the unweighted genuine short-prime slot. Put arbitrary bounded signs on the literal least label $r$ **inside the complementary coefficient** on $rs$. That coefficient is divisor-bounded; it is not being used as a Siegel–Walfisz slot. Smooth central support and frozen angular boxes separate the convolution, followed by refinement. Enlarge endpoints for upper bounds; the equal-angle boundary sets have vanishing limiting angular measure by the same upper sieve.

The residual list of divisor exponents from the upper weights has the prefix-square property, as in [the earlier one-sided extension](one-sided-middle-least-prime-sector.md). Greedily distribute it in capacities $(x-.0001,D-x+.0001,0)$. In [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) the two nontrivial walls then satisfy
~~~math
 D+x+.0001\le .91615,\qquad
 7/32+5D-3x+.0004=1.9994 .
~~~
The ratio wall follows from $2x-D-.0001<.5$. This uses $.300\le x\le .35$; the strict slack also accommodates the fixed small box refinements. Use a cutoff with logarithmic exponent $D/2<.300$, so all three source primes exceed it and the upper linear sieve price is $2/D$ in the normalized units. The fixed-target singular factor and angular density use the same genuine primitive sources. This transfer allows the total positive row error to be bounded in $L^1$: choose the arbitrary least-label weight to indicate the rows on which the proposed upper main term is exceeded.

For the prime predictor the true rank-three coefficient on a row is
~~~math
 \beta_3(t)=\int_t^{(1-t)/2}\frac{dx}{x(1-t-x)}
           =\frac{\log((1-2t)/t)}{1-t}.
~~~
Since $D$ increases, the actual prime-rank-three row upper price is at most $2\beta_3(t)/D(t)$. Row positivity gives lower price $0$. The uniform elementary row cap absorbs the exceptional errors when squaring, as in [the low-least calculation](low-least-centered-variance.md). The upper deviation $g_3(t)=(2/D(t)-1)\beta_3(t)$ dominates the possible negative deviation $\beta_3(t)$. Hence the rank-three-only contributions to the normalized one-sided and squared sums are bounded by $\int g_3(t)\,dt/t$ and $\int g_3(t)^2\,dt/t$, respectively. The original near-strip deletion applies to this subset as well.

| Least-prime interval | Rank-three-only one-sided upper | Rank-three-only squared upper |
|---|---:|---:|
| $.300<t<1/3$ | $.060876$ | $.046205$ |
| $.315<t<1/3$ | $.018044$ | $.007608$ |

These are bounds for the actual arithmetic on each fixed even target in the stated limiting sense. If a compatible rank-two bound is available, one may combine the two **row deviations before squaring** or use the triangle inequality for the weighted row norm. Neither the all-rank complementary variance nor the Goldbach conjecture follows from the rank-three bound alone.

### Exact directed replay

On each $t$ cell bound the logarithm at its left endpoint and $1/(1-t)$ at its right endpoint. The positive atanh series with geometric remainder gives a directed log upper. Evaluate the positive tariff at the left endpoint and use the left endpoint for the harmonic factor. All calculations below are integers.
~~~javascript
const G=10n**18n,n=16384n,ceil=(a,b)=>(a+b-1n)/b;
function cap(k){
    const den=3000n*n, lo=3n*BigInt(k)*n, step=1000n-3n*BigInt(k);
    let one=0n,square=0n;
    for(let i=0n;i<n;i++){
        const x=lo+i*step,y=x+step;
        const a=den-2n*x,b=x;
        const z=ceil((a-b)*G,a+b);
        let p=z,s=0n;
        for(let j=1n;j<=23n;j+=2n){
            s+=2n*ceil(p,j); p=ceil(p*z*z,G*G);
        }
        const log=s+ceil(2n*p*G*G,25n*(G*G-z*z));
        const beta=ceil(log*den,den-y);
        const D=7121n*den+12000n*x, DD=20000n*den;
        const g=ceil(beta*(2n*DD-D),D);
        one+=ceil(g*step,x);
        square+=ceil(g*g*step,x*G);
    }
    return [one,square];
}
for(const [k,a,b] of [
    [300,60875591516661330n,46204317233301000n],
    [315,18043865517036870n,7607831612471567n]
]){
    const [u,v]=cap(k);
    if(u!==a||v!==b)throw Error("directed replay "+k);
}
~~~

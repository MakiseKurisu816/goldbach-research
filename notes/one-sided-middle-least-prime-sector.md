# One-sided centered rows through least-prime exponent 0.222

GPT and ZL · Research note

This extends the **one-sided** estimate of [the low-least calculation](low-least-centered-variance.md) to a genuine part of the middle sector. It does not improve the certified global Goldbach lower bound. All sums still use the same fixed even target and the actual prime and squarefree rough-composite indicators.

Let $t=\log_N r$ for the literal least prime, and use the following residual sieve level through $t=.222$:

~~~math
J(t)=\min\{(1-t)/2-.0002,\ .890525-2.5t\},\qquad D(t)=t+J(t).
~~~

In each frozen box retain $r$ alone in group two; on a medium prime-source Heath–Brown slot $v$ the other two capacities are $v-.0001$ and $J-v+.0001$. The second is positive since $J\ge.335525$ and $v\le.33334$. For the upper linear sieve, the support restriction at odd $j$ is $b_1+\dots+b_{j-1}+3b_j\le J$, where the sieve-prime exponents are decreasing. This implies the prefix-square condition at odd $j$ directly and at even $j$ by the preceding odd restriction. The residual slots therefore fit greedily into the two capacities: if the next slot does not fit in either, the occupied prefix plus twice that slot exceeds $J$. Only the **upper** weights are needed, even where $J/t<2$.

The first two nontrivial walls of [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) are bounded by $2D-t+.0002\le .9998$ and $7/32+2D+3t+.0001\le1.9999$. The remaining ratio bound follows from $D-2t+.0001<.5$. Freezing/refining boxes uses these strict margins. The no-medium smooth completion from [the original transfer](coupled-rough-covariance.md#prime-and-nearly-balanced-semiprime-sources) still works as the maximum of $D$ is below $.598$, and $.005+1.5(.598)<1$. The true marker may still carry arbitrary bounded signs, exactly as in the low-least calculation. Neither an average over targets nor GRH enters this extension.

The row upper price is $h(t)=2F_*(J(t)/t)/J(t)$. Its argument is in $(1,4)$; use $F_*(s)\le 1+(s-3)_+^2/4$, with $F_*(s)=1$ up to $3$. Subtract the same Buchstab predictor $\beta(t)=\omega((1-t)/t)/t$. In the ordered limits of the [fixed-least test](target-adapted-major-arcs-and-far-minor-test.md), the actual normalized one-sided contribution for $2/15<t\le T$ is at most $\int_{2/15}^T(h-\beta)\,dt/t$.

| End exponent | Upper bound on the one-sided contribution |
|---:|---:|
| .195 | .486983 |
| .200 | .542687 |
| .210 | .667335 |
| .220 | .809659 |
| .222 | .840275 |

For example, on the narrower complement $t>.220$, a remaining far-variance upper of $.020$ would suffice since $.809659+\sqrt{.020\log(25/11)}<.93847$. This is an alternative split, **not** an estimate of that remaining variance, nor necessarily an easier target than the original $.539$ on $t>.16$.

## Exact replay of the one-sided enclosure

Write $\sigma(u)=u\omega(u)$; it is one on $[1,2]$, then has derivative $\sigma(u-1)/(u-1)$. The lower recurrence and adverse endpoints below enclose the integral from above. All operations use integer arithmetic (Node or another JavaScript runtime with BigInt).

~~~javascript
const G=10n**18n, K=20000n, ceil=(a,b)=>(a+b-1n)/b;
const sig=[G];
for(let i=1;i<=140000;i++){
    const j=BigInt(i)-K;
    sig[i]=i<=40000 ? G : sig[i-1]+sig[Number(j-1n)]/j;
}
const max=(a,b)=>a>b?a:b, min=(a,b)=>a<b?a:b;
function cap(end){
    const n=1600n, den=3000n*n, s=3n*BigInt(end)-400n;
    const qden=80000n*den;
    const q=t=>min(40000n*(den-t)-16n*den,71242n*den-200000n*t);
    let on=0n;
    for(let i=0n;i<n;i++){
        const x=400n*n+i*s, y=x+s;
        const q0=q(y), q1=q(x);
        const sh=ceil(q1*den*G,qden*x), delta=max(0n,sh-3n*G);
        const h=ceil(2n*qden*(G+ceil(delta*delta,4n*G)),q0);
        const b=sig[Number(K*(den-y)/y)]*den/(den-x);
        on+=ceil(s*(h-b),x);
    }
    return on;
}
for(const [end, expected] of [
    [195,486982826825330770n], [200,542686300015589960n],
    [210,667334748075635397n], [220,809658997267639175n],
    [222,840274077951823101n]
]) if(cap(end)!==expected) throw Error("directed endpoint "+end);
~~~

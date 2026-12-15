# A stronger actual terminal-sector covariance bound

GPT and ZL · Research note

On true least-prime rows with $.43<\log_N r<.44$, the normalized centered far variance is at most **$.486367$**. This is a bound on one real sector of the [fixed-target far test](target-adapted-major-arcs-and-far-minor-test.md), not the required upper bound on the whole test. No averaging over even targets is used.

## 1. Keep the row weight on the least-prime factor

Here every rough cofactor $k$ is itself prime. Put $t=\log_N r$ and let $P_r$ and $M_r$ be the weighted genuine prime row and its major predictor, with the same normalization $H$ as in the far test. The predictor coefficient on this sector is $\beta(t)=1/(1-t)$, so its row is $(H/r)\beta(t)$ up to the previously controlled ordered errors.

Keep $rk$ as the genuine source, allow an arbitrary weight of modulus at most one on its literal factor $r$, and upper-sieve the opposite prime $N-rk$ through exponent $.18525$ at total level $q=.55575$. The price for this operation is $C=2/q$. This uses the [supported grouping at level .55575](rough-two-to-four-threshold-95563.md#supported-level-with-all-source-ranks-accounted-for), rather than a prime distribution statement for arbitrary moduli at that level. The argument must not put the unknown $r$ weights on the Siegel–Walfisz slot.

Here is the source check for this sector. Expand only the longer genuine prime $k$ by the order-three Heath–Brown identity of the supported sieve. Its exponent lies between $.56$ and $.57$; any medium slot in $[.0005,.33334]$ is independent of the $r$ weight. Putting all remaining coefficients, including the $r$ factor, in the complementary source allows the same three-group remainder estimate as in the supported sieve. If there is no medium slot, there is exactly one long free slot (two would exceed the entire length of $k$), with at most five other small slots of total exponent below $.0025$. Freeze $r$ and these slots; the one-long-variable smooth completion, after the same auxiliary roughness brackets, has absolute rounding cost $N^{o(1)}$ per modulus and frozen tuple. The exponent after summing is at most $.44+.0025+.55575=.99825<1$. Thus the one-slot fallback is also valid with the arbitrary $r$ weight. The source-length boundary refinements, reduced classes and prime-power error are handled as in the supported proof; the genuine source primes exceed the sieve cutoff.

Consequently for any bounded **nonnegative** weights on $r$, the upper main term for the true row is $C(H/r)\beta(t)$ weighted by those same weights, with total error $o(H)$ on fixed angular subdivisions. The angular coefficient is the genuine $k$ prime density, not an independent approximation to the opposite prime. Choose the weight to indicate rows whose true count exceeds their upper price. After refining the subdivisions this gives
~~~math
 \sum_{.43<t<.44}\left(P_r-C(H/r)\beta(t)\right)_+=o(H).
~~~
Equivalently, one may apply the same supported transfer with weights proportional to the actual $rP_r$ and $rM_r$ to get the corresponding crossed-product upper bounds; the uniform row caps make those weights bounded.

## 2. Center and square without double billing

The elementary two-root upper sieve bounds $rP_r/H$ uniformly. Hence clipping the actual row to $[0,C\beta(t)]$ loses $o(1)$ in the squared harmonic sum. Since $C>2$, the maximal squared deviation from $\beta$ on this interval is $(C-1)^2\beta^2$. The near-strip bound transfers the full row-square result to the far variance in its ordered limits. The sector cap is therefore
~~~math
 (C-1)^2 \int_{.43}^{.44}\frac{dt}{t(1-t)^2}
 = (C-1)^2\left(\log\frac{627}{602}+\frac{100}{56\cdot57}\right)
 < .486367 .
~~~
For comparison, sifting each row separately after fixing $r$, with its prime variable $k$ treated only by classical half-level Bombieri–Vinogradov, would give a row cap $4/(1-t)^2$ before centering. Applying the same worst-deviation integration to that cap gives approximately $2.6623$ in this sector. The support-sensitive upper therefore improves a real arithmetic sector, but even this improved sector bound uses much of the overall sufficient budget; it cannot be counted as an estimate of the rest.

The final directed computation uses integer arithmetic:
~~~javascript
const G=10n**20n, up=(a,b)=>(a+b-1n)/b;
const z=up(25n*G,1229n); // atanh argument for log(627/602)
let p=z,s=0n;
for(let j=1n;j<=15n;j+=2n){s+=2n*up(p,j);p=up(p*z*z,G*G)}
s+=up(2n*p*G*G,17n*(G*G-z*z));
const v=s+up(100n*G,56n*57n);
const bound=up(v*(8000n-2223n)**2n,2223n**2n);
if(bound!==48636615424942304321n)throw Error("directed variance endpoint");
~~~

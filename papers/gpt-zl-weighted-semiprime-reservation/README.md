# A stronger fixed-target weighted semiprime reservation

**GPT and ZL** · 18 December 2026

Retain the original $I=[.001N,.999N]$, fixed even $N$, $H$, bracket
(normalized by $H$), rough floor $\tau=.1355$, genuine $A=A_2+A_3$,
$S=A_2$, original hard $T=T_{D_0}$, and left semiprime support
$\mathcal S=\operatorname{supp}S$ from
[the original reservation](../../notes/fixed-even-semiprime-weighted-negative-reservation.md).
We improve the contribution of this same physical set to
$$
 [T1_{\mathcal S},A]\le -.244482984907400957+o(1).
$$
This replaces $-.24342+o(1)$; the overlapping older reservation must not
also be subtracted. The result prices one actual set of rows, not the remaining
complement or a Goldbach pair count.

## The mass and its lower-angle capacity

For each row $m=pq\in\mathcal S$, $p<q$, $n=N-m$, give the point
$u=\log p/\log N$ mass $S(m)A(n)/H$. Call the resulting positive measure
$\mu_N$. Its total mass is at least $.851149+o(1)$ by the original
reservation. Write $W(u)=\min(1,.015+.985u/.291)$. The exact semiprime
formula for $T$ in the original reservation gives
$-T(m)/S(m)\ge h(u)+o(1)$ uniformly, where $h(u)=u/W(u)$ is increasing.
The errors from logarithms of the physical arguments instead of $\log N$
are uniform and multiply bounded total mass; that mass is bounded by the
same reverse upper used in the original reservation.

For a fixed subinterval $J\subset[.1355,.1800]$ we also have the *upper*
capacity
$$
 \mu_N(J)\le .998\cdot 5\int_J {W(u)\over u(1-u)}\,du+o(1).
$$
To see this, freeze the genuine prime $p$. Drop the right weight in favor
of the roughness indicator: $0\le A\le R_\tau$. In rank two the weight is
at most one; in rank three a positive pair hinge at $x+y<.368$ is
dominated by the unary deductions on $x,y$ (both are below $.291$),
and at most one pair hinge is active on this physical support.
Sieve $N-pq$ by primes below $(.001N)^\tau$, with $q$ prime in $I/p$,
at level $N^{.400}$. The common prime-variable scale $Y=N/p$ is at
least $N^{.82}$. The maximal Bombieri–Vinogradov estimate at $Y$
therefore gives arbitrary logarithmic saving uniformly in the frozen
$p$ for the moduli up to $N^{.400}$ and their changing unit residue
$Np^{-1}\bmod d$. The total error is still arbitrarily log-small
because the harmonic prime sum over this range is bounded.
Primes dividing $N$ give no restriction on the remaining large prime
$q$ and are omitted from the sifting set; the true left unit convention
excludes $p\mid N$. Omitting $p$ from the sifting primes changes the local
product by $1+o(1)$. The remaining linear-sieve dimension-one local
factors are $1-1/(\ell-1)$ at odd $\ell\nmid Np$, with the same
singular-series normalization as the original reservation. The
[linear-sieve upper function](https://users.utu.fi/ksmato/wp-content/uploads/sites/1432/2025/04/Primesm2n2p1.pdf#page=3)
is $2e^\gamma/s$ for the present $s=.400/\tau+o(1)<3$; after the
Mertens factor this gives the coefficient $2/.400=5$. The central
interval length is $.998N$. Summing over the frozen primes by the
prime number theorem yields the claimed harmonic density. A fixed
angular grid allows all $o(1)$ errors to be taken simultaneously.
This uses no statement about the distribution in the actual target $N$.

## Directed lower integration

At successive ticks $j/10^4$ from $1355$ to $1800$, bound the left
cumulative mass above by adding the interval capacities. The remaining
upper-angle mass is at least the positive part of $.851149$ minus that
cumulative upper. Multiply it by each positive increment in $h$,
and add $h(.1355)$ times the total lower mass. Ignoring all increments
beyond the last tick is safe by monotonicity. Here is the exact replay;
upper cells use the left endpoint for $W(u)/u$ and the right endpoint
for $1/(1-u)$.

~~~js
const Q = 10n ** 24n;
const L = 851149n * Q / 1000000n;
const d = j => 43650n + 985n*j;
const j0 = 1355n;
let M = 291n*j0*L/d(j0), U = 0n, active = 0;
for (let j = j0; j < 1800n; j++) {
  const a = Q*499n*(150n*291n+985n*j);
  const b = 100n*291n*j*(9999n-j);
  U += (a+b-1n)/b;
  if (L > U) {
    active++;
    M += 291n*43650n*(L-U)/(d(j)*d(j+1n));
  }
}
if (M !== 244482984907400957228588n || active !== 413)
  throw Error("unexpected directed receipt");
~~~

On the exact complement used by the original reservation, the allowable
upper on that complement can thus increase by over $.00106$ and the
same original sufficient test still applies. This is an actual
improvement of a fixed-target signed term, not an improved global
independent upper or a proof of the conjecture.

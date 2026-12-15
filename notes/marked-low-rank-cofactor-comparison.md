# A genuine rank cap with an exact right prime or semiprime cofactor

GPT and ZL · Research note

The [exact-source lower comparison](unequal-rough-cutoffs-local-rank-separation.md) left the opposite cofactor merely rough at cutoff $2/15$. A different allocation of the supported sieve slots raises this cutoff past one quarter of the actual left cofactor length exponent. This gives at most three actual prime factors in that cofactor, with a positive lower bound in each of the two exact right sectors. It still does not force either full integer to be prime.

## Statement and arithmetic input

Use the radial weight, target-unit restriction, binary singular normalization and true small prime marks $\ell,q_0$ of the [switched comparison](switched-medium-semiprime-debit.md). Their angles are $A,B\in(.060,.079)$. On the left write $m=\ell u$ and require
~~~math
P^-(u)>N^{\beta(A)},\qquad \beta(A)=(1-A)/4+.0001.
~~~
On the right count either $N-m=q_0s$ with $s$ prime, or $N-m=q_0rs$ with genuine primes $r<s$, $r>N^{.314}$. The conditions on the right make the mark $q_0$ unique; the restriction on $u$ makes $\ell$ unique. Since $u\le N^{1-A}$, the left residual has at most three prime factors with multiplicity, and the full left integer has at most four. The full right integer has exactly two or exactly three factors, respectively.

As in the original switched proof, take total left level $D_0=.55575$ and residual sieve level $J=D_0-A$. The true short source is $q_0$ itself, with complementary source $s$ or $rs$. Apply [Iwaniec's supported linear-sieve remainder](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/37/0/102638/a-new-form-of-the-error-term-in-the-linear-sieve), Theorem 4 and Lemma 1, with [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). The residual slots in decreasing order satisfy the prefix-square support. For the first slot this also follows from $2\beta(A)<J$, with fixed slack; for the other slots use the alternating cube bounds and decreasing order, as in [the supported transfer](coupled-rough-covariance.md#1-sieve-input). The higher cutoff does require changing where the first slot is placed.

## Placing the first residual slot

Write $x$ for the first residual slot exponent, and reserve $.0001$ below $B$ in group one. In a full allocation with middle exponent $h$, use group capacities
~~~math
B-.0001,\qquad h,\qquad .55575-B+.0001-h .
~~~
If $.1118\le h\le .223$, the three nontrivial walls are bounded by $1.1117-h\le .9999$, $7/32+1.1116+3h\le 1.99935$, and $.55585-2h<.333$. Once a prefix of slots and the literal mark have been placed, the two free capacities have sum at least twice the next slot size by the residual prefix-square condition. Greedy assignment works with small fixed reserves; the boxes and any auxiliary divisor are chosen strictly within the margins.

* **$x\le .144$.** Start group two with the true left mark $\ell$. Append the initial slots until the total first reaches $.1118$. If the first slot crosses, $h\le .079+.144=.223$; otherwise all following slots are smaller than $.0518$ and $h<.1636$. If none crosses, the entire list including the mark fits in group three below $.1118$, where the walls have ample slack.
* **$.144<x\le .223$.** Place this first slot alone in group two, and put $\ell$ in group three before distributing the rest. Group three has capacity at least $.25385$, so the pre-placement fits. Here $h=x$.
* **$x>.223$.** Initially put the first slot in group three. Start group two with $\ell$ and append the subsequent slots until crossing $.1118$. The next slot is at most $(.49575-.223)/2=.136375$ by the residual prefix-square condition, so a first crossing is at most $.215375$, and a later crossing gives $h<.1636$. The resulting group-three capacity is at least $.261475$, larger than $x\le .23510$. If there is no crossing, instead put just the first slot in group two and the complete remainder, including the mark, in group three below $.1118$. In this last case use actual bounds $(0,.23510,.1118)$: even the diagonal and spectral walls are below $.62$ and $1.70$, respectively, and the other conditions are immediate.
  
The sign coefficients remain separated on the predetermined exponent boxes. Repeated occurrences of $\ell$ in the actual left integer can be removed at cost $N^{.94+o(1)}$ before normalization. The coprime principal term and the source factors are exactly those of the preceding switched comparison.

## Directed lower counts

Here $J/\beta(A)$ decreases with $A$ and exceeds $.47675/.23035$. Its full range is within $(2,3)$. The left lower tariff is therefore
~~~math
\frac{2}{J}\log(J/\beta(A)-1)>.2713 .
~~~
For a directed decimal use $u=.47675/.23035-2>0$ and $\log(1+u)>u-u^2/2$, with $J\le .49575$ in the prefactor. Per two harmonic mark measures, the right-source prime coefficient is $1/(1-B)$ and the semiprime one is $(1-B)^{-1}\log((1-B-.314)/.314)$. With $\log(.607/.314)>.6591$, the two joint lower coefficients exceed $.2886$ and $.1902$, respectively. Integrating both mark intervals gives lower counts greater than $.02183$ and $.01439$ in units of $NI\mathfrak S(N)/(\log N)^2$. These are disjoint structured almost-prime counts on each sufficiently large even target.

## What the new count does not force

Even this narrower rank-containing observation does not yet distinguish the [mesh-40 zero-prime-pair comparison](mesh40-exact-source-wider-rough-comparison.md). Apply that argument with the right exact source held fixed and with its marked-rough observation on the left. The same two error bounds apply: $A+2\beta(A)<5/8$, and $A+3\beta(A)<1$, so only the three- and four-extra-label terms can contribute. At the enclosing rectangle endpoint $A=.079,\ b=.2351$, direct rational substitution gives $E_3+E_4<.125$. Dividing by the exact-source reference mass, the candidate law thus predicts a coefficient between $.5/.2351-.125$ and $.6/.23035+.125$. Both lie strictly inside the proved one-arm linear-sieve interval: its lower tariff is at most $.60$ and its upper tariff is at least $2/.49575>4.03$ (since $J/\beta<3$). The projected rank-containing count alone therefore does not force a positive unmarked prime pair. To force left residual rank at most two just by increasing this cutoff, one would need $\beta>(1-A)/3$, for which the current residual level is below $2\beta$ and this linear lower is zero.

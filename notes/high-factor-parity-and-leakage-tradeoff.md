# A high-factor trade-off between parity and the rows outside the rough set

GPT and ZL · Research note

Use the same rough cutoff $a=2/15$, sets $P,R$ and normalization as in [the signed prime–rough test](mesh40-prime-rank-and-liouville-tests.md). Write $E=S_2+S_4+X_6$ for even composite ranks and put $\theta=5/8$. This note gives a two-observable constraint for a class of zero-prime-pair models and a separate inequality for actual arithmetic.

## 1. Which high factor profiles are possible?

For an angular profile define $\phi$ as the sum of the factor angles at most $\theta$. On the rough set, $\phi$ and the sum of the remaining angles add to one. There is at most one angle above $\theta$. On a composite profile it is necessarily in rank two or rank three, because $1-3a=.6<\theta$. Write $H_2,H_3$ for those two sectors and $u$ for the largest angle on them.

With angular reference $d$, the harmonic measures give
~~~math
\begin{aligned}
d(H_2)&=\log(39/10),\\
D_2&=d(u\,1_{H_2})=\log(45/16),\\
D_3&=d(u\,1_{H_3})
 =\int_{2a}^{3/8}\log((t-a)/a)\,\frac{dt}{t}.
\end{aligned}
~~~
For the last formula group the two smaller angles by their sum $t$ and integrate the smaller one from $a$ to $t/2$; the weight $u=1-t$ cancels the largest reciprocal factor. A directed check gives $D_3<.105730506429$, $d(E)<2.105475766516$, and
~~~math
 2d(H_2)-d(E)-\frac{D_2+D_3-1}{\theta}>.39279 .
~~~
The sign density of the reference on $R$ is $c=d(\lambda\,1_R)=-\rho(13/2)>-.000014$ from [the major-arc calculation](liouville-rough-major-arc-main-term.md).

## 2. A robust signal for a specified class of zero models

Let $\Pi=d\otimes d-K\otimes K$ be nonnegative with $K(P)=-1$, $K(R)=0$, and $|K|\le d$. Impose the calibrated low-angle test $K(\phi)=0$ on the full profile space, as in the mesh-40 law. Set
~~~math
 L_{\rm out}=K(\phi\,1_{R^c}),\qquad
 Z_\Pi=\Pi(P,\lambda\,1_R).
~~~
In these definitions $L_{\rm out}$ is signed; it is not the total amount of excluded mass. The high composite part satisfies $K(u1_{H_2\cup H_3})=1+L_{\rm out}$. Indeed $K(\phi\,1_R)=-L_{\rm out}$, the low and high sums add to one on $R$, and the high prime atom has $K$-mass $-1$.

The positive measure $d-K$ on $H_2$ consequently satisfies
~~~math
 \theta(d-K)(H_2)
 \le (d-K)(u\,1_{H_2})
 \le D_2+D_3-1-L_{\rm out}.
~~~
Subtract at worst $d(E\setminus H_2)$ from the resulting lower on $K(H_2)$, and use $K(R)=0$ to write $K(\lambda\,1_R)=2K(E)$. We obtain
~~~math
 Z_\Pi>.78555+3.2L_{\rm out}.
~~~
In particular, if the model correction is supported entirely on $R$, its signed coefficient is above $.78555$. If $Z_\Pi\le .01$, its signed low-angle contribution from **outside** $R$ must instead be below $-.24235$. Matching short rough histograms alone, without the calibrated single-label moment $\phi$, does not give this result. Nor does it apply to arbitrary non-rank-one zero-prime-pair laws without the stated bounds on their conditional discrepancy.

## 3. An actual weighted inequality, not a model premise

There is a related unconditional identity-and-inequality for actual fixed targets. Let
~~~math
 T=[P,R],\quad Z=[P,\lambda\,1_R],\quad F=[P,\phi\,1_R],
 \qquad \Psi=(u-\theta)1_{H_2}+u1_{H_3}.
~~~
Here $\phi$ and $u$ use the actual prime exponents relative to $N$. On the compact radial range the sum of all angles is $1+O(1/\log N)$; all resulting normalizing errors are $o(1)$. The high weight is
~~~math
T-F=g+\theta[P,H_2]+[P,\Psi]+o(1).
~~~
Since $H_2\subset E$ and $[P,E]=(T+Z)/2$, it follows that
~~~math
 g\ge (1-\theta/2)T-(\theta/2)Z-F-[P,\Psi]+o(1).
~~~
This uses the joint high and low weights on the **same** even target. In contrast to the model argument it does not assume any pointwise density cap or rank-one factorization.

The [supported full-source prime upper](rough-two-to-four-threshold-95563.md) may be used on the genuine nonnegative weighted source $\Psi$ in ranks two and three: sieve the opposite prime at cutoff $.55575/3$ with total supported level $.55575$. Its price is $2/.55575$. As $d(\Psi)=D_2+D_3-\theta d(H_2)<.289194$, this gives the genuine but insufficient upper $\limsup[P,\Psi]<1.040735$.

For orientation only, bounds $\limsup Z\le .02$, $\limsup F\le2.075$ and $\limsup[P,\Psi]\le .77$, together with the proved $T$ lower $4.149437$, would imply $\liminf g>.00148$. None of these three new bounds is proved here. The trade-off merely isolates a weighted arithmetic version of the problem, rather than treating elimination of one angular law as a Goldbach proof.

## Directed constants

The integrand for $D_3$ is increasing on its interval: the derivative has the sign of $t/(t-a)-\log((t-a)/a)>0$. A right-endpoint sum with $1000$ equal cells, bounding each logarithm with the positive atanh series through degree nine and its geometric tail, yields $105730506428997318/10^{18}$ as an upper. Use the lower atanh sum through degree 35 at $29/49$ for $\log(39/10)$ and the upper sum through degree 31 at $29/61$ for $\log(45/16)$. The bound on $d(E)$ is the directed angular estimate in [the signed major-arc note](liouville-rough-major-arc-main-term.md#4-a-separate-arithmetic-control-with-the-prime-flag-removed). These enclosures yield the strict displayed directions with the shown slack.

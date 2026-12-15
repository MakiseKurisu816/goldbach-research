# Keep the even-rank recovery in the high-factor estimate

GPT and ZL · Research note

The threshold $5/8$ in the [model trade-off](high-factor-parity-and-leakage-tradeoff.md) comes from its calibrated observations. An actual arithmetic comparison need not use that threshold. Keeping a previously dropped nonnegative term also reduces the number of proposed new estimates from three to two. This note gives new sufficient conditions, not a proof that they hold.

## 1. An exact recovery identity

Keep $a=2/15$, the rough squarefree set $R$, the true prime flag $P$, and $E=S_2+S_4+X_6$. For a threshold $\theta>.6$, let $\phi_\theta$ be the sum of factor angles at most $\theta$ and let $u$ be the largest angle. The prime and at most one large composite factor can lie above $\theta$; on the composite side this occurs only in $H_2(\theta),H_3(\theta)$, the exact ranks two and three. Put
~~~math
\begin{aligned}
T&=[P,R],\qquad
\Phi_\theta=[P,\phi_\theta 1_R+(\theta/2)\lambda 1_R],\\
C_\theta&=[P,(u-\theta)1_{H_2(\theta)}+u1_{H_3(\theta)}],\\
Y_\theta&=[P,1_{E\setminus H_2(\theta)}].
\end{aligned}
~~~
On the central support the sum of all angles is $1+O(1/\log N)$; all normalization errors below are $o(1)$. The actual high weight identity, before relaxing any sector, reads
~~~math
T-[P,\phi_\theta 1_R]=g+\theta[P,H_2(\theta)]+C_\theta+o(1).
~~~
Replace $[P,H_2(\theta)]$ by $[P,E]-Y_\theta$ **exactly**, and use $2[P,E]=T+[P,\lambda 1_R]$. This yields the useful recovery
~~~math
 g=(1-\theta/2)T-\Phi_\theta-C_\theta+\theta Y_\theta+o(1).
~~~
The last term is a genuine count, not a price inferred from an angular product law. It includes the semiprime sector whose smaller factor angle is at least $1-\theta$, as well as ranks four and six. None of this identity requires a rank-one comparison model.

## 2. A concrete arithmetic trial at $.703$

Take $\theta=.703$ and $b=1-\theta=.297$. As in the linked note, the reference coefficient of the source priced by $C_\theta$ is
~~~math
\Psi_d=\log(b/a)+\int_{2a}^{b}\log((t-a)/a)\frac{dt}{t}
       -\theta\log\frac{b(1-a)}{a(1-b)}.
~~~
This is an actual source of exact ranks two and three, with nonnegative weights. The [supported source prime upper](rough-two-to-four-threshold-95563.md) at $.55575$ gives $C_\theta\le (2/.55575)\Psi_d+o(1)$. A directed check gives
~~~math
\Psi_d<.101950752,\qquad \limsup C_{.703}<.366895.
~~~
For reproducibility, on $2000$ equal cells in $[2a,b]$ the right endpoint and the positive atanh upper through degree nine, with its geometric tail, give $11225599992652598/10^{18}$ for the integral upper. Use the analogous logarithm upper through degree 49 in $\log(b/a)$ and the lower through degree 49 for the last logarithm. This is the same monotone harmonic enclosure as in the preceding trade-off note.

Using the already proved $\liminf T>4.149437$, either pair of estimates below, if established for the same arithmetic quantities, would give a positive prime-pair lower bound:
~~~math
\begin{array}{c|c|c}
 \text{upper for }\limsup\Phi_{.703} & \text{lower for }\liminf Y_{.703}
 &\text{resulting lower for }\liminf g\\ \hline
 2.40 & .110 & >.00134\\
 2.49 & .240 & >.00273
\end{array}
~~~
Neither $\Phi_{.703}$ nor $Y_{.703}$ is bounded that sharply here. In particular the second column is for **actual** even-rank composites on the prime arm's opposite side, not a sieve count of survivors of unspecified rank.

The major-arc method of [the signed rough calculation](liouville-rough-major-arc-main-term.md) extends to $\Phi_\theta$ by treating the finitely many exact-rank source boxes with the bounded weight $\phi_\theta$; the cutoff boundary can be approximated by fixed boxes. It gives the angular major coefficient
~~~math
 d(\phi_\theta 1_R)+(\theta/2)(-\rho(13/2)).
~~~
At $.703$ its value lies between $2.39882$ and $2.39887$ by the directed angular enclosures. It is not a bound on the whole Fourier integral. The first row permits little minor-arc surplus; the second permits more, at the cost of a larger even-rank lower. The reason for separating the two tasks is that bounding a signed minor contribution and obtaining a genuine balanced composite receipt can use different methods. There is no claim that $.703$ is globally optimal, or that it replaces the $5/8$ threshold in the model's annihilation identity.

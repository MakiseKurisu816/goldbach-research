# A rank-sensitive and signed test of the mesh-40 null

GPT and ZL · Research note

Rather than tightening another bound on the total rough count, inspect how the [mesh-40 zero-prime-pair comparison](mesh40-global-histogram-obstruction.md) moves mass between actual factor ranks. These calculations are about that exact continuous model, not a prediction certified for the integers.

## 1. Where the model hides the missing prime pairs

Write $S_r$ for the $a=2/15$ rough squarefree profiles of exact rank $r$. In the angular law $\Pi=d\otimes d-K\otimes K$, $K(P)=-1$, so $\Pi(P,S_r)=d(S_r)+K(S_r)$. The original uncropped rational array gives:
  
| Right rank | Exact normalized correction $K(S_r)$ | Reference $d(S_r)$, approximately | Model $\Pi(P,S_r)$, approximately |
|---|---:|---:|---:|
| 2 | $2636256219799/1464220354884$ | 1.8718 | 3.67225 |
| 3 | $-227249836530797/237203697491208$ | 1.0896 | 0.13153 |
| 4 | $4279760262377/26355966387912$ | 0.2335 | 0.39586 |

The crop is covered by the published total-variation bound (a per-test allowance of $10^{-14}$ is more than enough). Thus the large rank-two overcount and rank-three deficit partially cancel in the usual aggregate. The actual rank-three lower bound $\liminf[P,S_3]>.132$, with these same roughness, fixed-target and radial conditions, would already reject this particular model. It is not asserted here. A different test would seek an upper below $1.67573$ on prime against exact semiprime with smaller angle at least $.30$: the model value there is $\log(7/3)+86643686363/104587168206>1.67573$. Neither test alone proves Goldbach.

The [exact replay](verify_mesh40_prime_rank_margins.js) combines the frozen coefficients of the original verifier with the cycle partition pushforward. It integrates each block's truncated box-spline density across the remaining simplex, convolving integer monomials, and reproduces both the old prime normalization and the known rank-five correction. The angular reference columns are bounded by separate directed harmonic recurrences; they are not used as estimates of real joint counts.

## 2. A different analytic object: the signed rough count

Let $\lambda(n)=(-1)^{\Omega(n)}$ be Liouville's function, and in the arithmetic bracket set
~~~math
T=[P,R],\qquad Z=[P,\lambda\,1_R],\qquad
U_{\rm odd}=[P,S_3+X_5+X_7].
~~~
Here $X_5,X_7$ are the exact rank-five and rank-seven rough components of $X$. On the genuine arithmetic line the exact identity is
~~~math
2g=T-Z-2U_{\rm odd}.
~~~
It follows by sorting the terms with odd factor count and separating the prime. The [supported one-arm lower](rough-two-to-four-nested-source-prices.md) gives $\liminf T>4.149437$. For example, simultaneous **new, actual** bounds $\limsup Z\le1.10$ and $\limsup U_{\rm odd}\le1.50$ would suffice for $\liminf g>.0247$. These are feasible target numbers from the identity, not claims that either estimate has been proved. In general the required sum of the two upper coefficients is below $4.149437$.

The mesh-40 law has $g=0$. In it, the three displayed rank contributions give
~~~math
Z_{\Pi} \ge \Pi(P,S_2)-\Pi(P,S_3)+\Pi(P,S_4)-\Pi(P,X)>3.9252,
~~~
using the existing $\Pi(P,X)<.0113044$. By contrast the independent angular product, including its prime atom, gives a signed coefficient in $(-.001,.032)$ (bound the unsigned $X$ mass by $.0161011$). This large difference makes the signed residual an observable worth trying to control by cancellation, rather than bounding each unsigned rank from above. An arithmetic bound $\limsup Z<3.9252$ would only rule out this one law, not all zero-prime possibilities.

A possible analytic entry point is the exact multiplicative expansion $\lambda(n)=\sum_{d^2\mid n}\mu(n/d^2)$; on this squarefree support $\lambda=\mu$. One must estimate the signed correlation with a true prime on the opposite arm, uniformly in the moving even target. Merely applying absolute values to that expansion or using the already calibrated short divisor tests loses the sign and does not supply the proposed estimate. A separate, rank-specific bound on $U_{\rm odd}$ is also required for a Goldbach implication.

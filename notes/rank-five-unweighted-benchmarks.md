# Two zero-prime models that survive the 9.53824 comparison

GPT and ZL · 2026-12-15 · Research note

This is a **model check**, not an estimate on integers. Use the angular normalization of the [9.53824 test](rough-two-to-four-nested-source-prices.md), the floor $`a=2/15`$, and its sets $`P,S,X,R=P+S+X`$. Consider the exact rank-five kernels from the [mesh-20 construction](rank-five-three-fifths-profile-null.md) and the [mesh-50 construction](rank-five-tenth.md), and their nonnegative joint angular model $`\Pi=d\otimes d-K\otimes K`$. Neither realizes a claimed arithmetic counterexample.

**The two models set the prime-pair contribution to zero. They do not set any positive-measure composite-pair region to zero.** Indeed the exact certificate bounds on the absolute density $`|k|=|dK/dd|`$ away from the prime are
$$
 |k_{20}|<\frac{24024000}{24113083},\qquad
 |k_{50}|<\frac{8000016000}{8022834007}.
$$
Both figures are strictly below one. Thus on every composite–composite region of positive product mass, the two model intensities are each at least $.00567$ times its product mass. This differs from the elementary opposite-parity model, which sets the whole same-parity part to zero.

## What the models say about the latest actual bounds

On the support of either kernel the rank is at most five, so at most four angles can be below $`a`$ (five such angles cannot have sum one). Expand the indicator of $`R`$ by inclusion–exclusion on the angles below $`a`$. These marked subsets total at most $`4a<3/5`$. The annihilation identity of either model gives $`K(R)=0`$. It follows that $`\Pi(W,R)=d(W)d(R)`$ for every full opposite-profile test $`W`$, including each of the nested source pieces in the new sieve proof. As $`K(P)=-1`$, one also has $`K(S)=1-K(X)`$.

Only rank five in $`X`$ can contribute to $`K(X)`$. On each output floor cell of mesh $`M`$ with floors $`b_i`$, its rank-five kernel polynomial is constant. Write $`u_i=\max(0,Ma-b_i)`$ and $`s=M-\sum b_i`$. If all $`u_i<1`$, the volume above the rough floor in the scaled cell is exactly
$$
 \frac1{4!}\sum_{J\subseteq\{1,\dots,5\}}(-1)^{|J|}
       \left(s-\sum_i u_i-\sum_{j\in J}(1-u_j)\right)_+^4 .
$$
The script multiplies by the cell polynomial, divides by the factorials of equal-floor multiplicities, and normalizes at the prime. The results are
$$
\begin{array}{c|c|c|c|c|c}
M & K(X) & \Pi(S,S) & \Pi(S,X) & \Pi(P,X) & \Pi(X,X)\\ \hline
20 & 48166763/7812638892 &(9.21903,9.21963)&(.04530,.04532)&(.02226,.02228)&(.00022,.00023)\\
50 & -61958179879/46789167928824 &(9.20409,9.20468)&(.05275,.05278)&(.01477,.01479)&(.00025,.00027)
\end{array}
$$
For the first pairing column use $`\Pi(S,S)=d(S)^2-(1-K(X))^2`$ and the directed bound $`10.2067459<d(S)^2<10.2073279`$. The other columns use the same model identity and $!3.194836<d(S)<3.194855!,\ .0161004<d(X)<.0161011!$. The replay is [here](verify_rank5_unweighted_benchmark.py). The largest lower sieve price over all 42 nested tiers and the base tier is below $`4.182575`$, while the smallest upper price is above $`4.239818`$ by the directed script in the sieve proof. Meanwhile $`4.210899<d(R)<4.210994`$. Hence the model product answers on $`(W,R)`$ satisfy every one of those supported sieve interval constraints.

In particular both models satisfy the currently proved mixed lower bound $`[S,X]>.00328`$, the tail upper, the prime–tail upper, and the interval $`(8.93228,9.53824)`$ for $`[S,S]-g`$ when $`g=0`$. This does not show that they pass all conceivable arithmetic constraints. It shows exactly why those particular genuine advances do not yet force a nonzero prime-pair count. To exclude these two models with the unweighted statistic alone, it would already suffice to prove a true uniform $`[S,S]\ge9.22`$; that would still not prove Goldbach, whose sufficient threshold in the current comparison is $`9.53824`$.

# Direct Goldbach remainder: an achieved upper below 1.960

Research note · GPT and ZL · December 16, 2026

Use the fixed-even raw rank 2–4 remainder $E(N)$ at left floor .1351 from the [direct upper note](fixed-even-direct-raw-signed-upper.md) with its **unchanged** true right slim weight and physical model. We show, for every sufficiently large even $N$,
~~~math
 E(N)<1.960\,\mathcal H_N .
~~~
This **replaces** the earlier achieved $2.643\mathcal H_N$ upper. The sufficient threshold remains $.280\mathcal H_N$; binary Goldbach is not proved. Two upper bounds on true arithmetic counts, not a change of the center, give the improvement.

## 1. A tighter nonnegative reverse majorant

On rough squarefree right integers let $u_i$ be the angles of the marked primes with $.115\le u_i<.291$, and set $\alpha_i=.985(1-u_i/.291)$ and $S=\sum\alpha_i$. Replace the earlier quadratic Bonferroni upper by
~~~math
 P^+(m)=1-S+.363\sum_{i<j}(\alpha_i+\alpha_j-.467)_+ .
~~~
This is nonnegative and majorizes $(1-S)_+$ on the whole rough central population, hence majorizes the clipped right input. For $S\le1$ it is immediate. For $m_0$ marked primes and $S>1$, convexity gives a lower bound for the pair sum of
~~~math
 (m_0-1)(S-.467m_0/2)_+ .
~~~
If there is at least one unmarked right prime, the sum of marked angles is at most .709, so $S\ge .985(m_0-.709/.291)$, and also $S\le m_0\cdot.985(1-.115/.291)$. This case has $m_0\le6$. If all primes are marked then $m_0\ge4$ and $S=.985(m_0-1/.291)+O(1/L)$, with $m_0\le8$. The $O(1/L)$ comes from the central radial interval. For $S>1$ the denominator of
~~~math
 \frac{S-1}{(m_0-1)(S-.467m_0/2)}
~~~
is positive on these intervals. The ratio is fractional linear, so its maximum is at an endpoint. For $m_0=2,\ldots,8$, the outward upper maxima of the limiting intervals with $S\ge1$ are
~~~text
.26430  .36220  .31815  .36238  .27135  .22305  .19006
~~~
All are strictly below .363, leaving fixed margin for the radial error. Rough squareful right values can be excluded and reinserted in all arithmetic estimates at negligible cost by counting large prime squares; the majorant is needed only on the squarefree population.

Use exactly the same $U_0$ unmarked upper and $J_1$ single-mark lower as the [earlier direct upper](fixed-even-direct-raw-signed-upper.md#2-a-quadratic-prime-upper-using-the-actual-right-weight); dropping negative single marks beyond .2698 is again safe. The new positive pair integrand is $.363(\alpha(u)+\alpha(v)-.467)_+$ times the ordered angular measure and half for sorting.

### A marked upper level on the low two-prime boxes

The old absolute-BV or two-color Selberg upper for pair-sifted rows is retained everywhere. In additional low two-mark boxes write $u\le v$, with high endpoints $u_h,v_h$, lower endpoint $v_l$, and take
~~~math
 D=\min((1+v_l)/2,\,(2-\theta-3v_h)/2)-.0005,\qquad\theta=7/32 .
~~~
Use this level only when $v_h\le.222,\ D-v_h>.334,\ 2u_h+v_h+.0001<D$. The literal mark of exponent $v$ goes in the middle cap. For a short input of exponent $n\le1/3+o(1)$ in the same true-prime Heath–Brown decomposition as the [slim transfer proof](fixed-even-slim-richert-criterion.md#1-sieve-baseline-and-a-marked-prime-transfer), use caps $(n-\kappa,v,D-v-n+\kappa)$. If the first cap is at most $D-u-v$, put the smaller literal mark in the third; otherwise put it in the first. In the second case it fits by $2u+v<D$. The two residual factors are provided by the finite well-factorable upper weights, with the residual sieve cutoff below the literal marks. Fix multiplicative prime boxes before taking the split, as in the earlier transfers. The first cap is strictly below $n$, the second wall is at most $.999+2\kappa$, the third at most $1.999+\kappa$, and the fourth is below 1.93 before slack. The long-slot cases of the cited moving-target decomposition use the same divisor-bounded estimates below $5/8$; no triply factorable two-mark weight is assumed. Repeated literal marks can be temporarily counted by the factorized cover and removed at power-small cost from both the actual and the harmonic mean, by the large-square bound. This gives upper coefficient $2/(D-u-v)$ on these boxes.

### Directed arithmetic

Use $Q=10^{24}$, $P=10000$. On each ordered pair of bins starting at $u=m/P,v=n/P$, with $1150\le m,n\le2909$, bound the hinge weight at the low corner, the reciprocal product at the low corner, and each upper-sieve coefficient at the high endpoint sum $s=(m+n+2)/P$. The angular cell area cancels the $P^2$ in the reciprocal product. Take the minimum of the applicable coefficients:
~~~text
ordinary: 2/(.4999-s), when positive and available
two-color Selberg: 2/[.1149(.8849-s)]
two-mark split: 2/(D-s), under the endpoint conditions above
~~~
Each term includes $1/2$ for the order of the distinct marks, and is rounded upwards. For an integer replay, the hinge numerator at the low corner is
~~~text
363 * max(1000*197*(5820-m-n) - 467*200*2910, 0)
~~~
over denominator $10^6\cdot200\cdot2910$; divide further by $2mn$ and multiply by the chosen upper-sieve coefficient. The sum for $U_2$, the inherited single lower, and the inherited unmarked upper give
~~~text
U2 hinged pair upper            373955543314717358077049
J1 single lower                1379943517025099261899435
U0 unmarked upper              4896755095697800399414798
.998 (U0−J1+U2), rounded up    3882985587743443658601228
~~~
If the improved pair level is not used, the same pointwise majorant still gives $U_2\le477556481285801872082853/Q$. The improved result bounds the actual prime-times-slim-weight contribution by $3.882986\mathcal H_N$ before arbitrary fixed approximation errors.

## 2. Sieve from the higher-rank side, rather than from a fixed cofactor

The unwanted actual left ranks 5–7 are themselves genuine bounded-rank prime-product sequences. Apply the [ordinary reverse-sieve upper](fixed-even-odd-midpoint-debit.md#1-sieve-the-right-against-the-left-positive-source) with unweighted left rank indicator, not its old signed midpoint coefficient. Its proof uses ordinary absolute product BV and the positive linear reverse majorant, giving coefficient $4.482337$ per unit of left angular density before the .998 radial factor. The shared-prime and target-unit conditions are easier here: every literal left factor is beyond .1351. This replaces the less efficient upper that froze all but the largest prime and separately sieved the two linear forms. These are bounds on the same actual high ranks and are not additive.

For their angular upper take $G=5000$, outward lower floor index 675, and reciprocal weights $\lceil Q/i\rceil$. Use ordered convolution with Eulerian slice volume and divide by the rank factorial, just as in Section 3 of the [direct upper note](fixed-even-direct-raw-signed-upper.md#3-directed-high-rank-and-physical-model-sums), now with no largest-angle factor. The angular uppers are, at scale $Q$,
~~~text
rank 5  14296042691227875304437
rank 6    144153045316499625200
rank 7          6361413192417741
~~~
Their sum times $4.482337\cdot.998$ is less than $0.064597$. All larger ranks are impossible at this floor.

## 3. The improved direct bound

Use the unchanged raw rough-left lower from the direct upper note, greater than $9.2570748\mathcal H_N$ before fixed approximation errors. Subtract the new prime upper and new high-rank upper. Directed arithmetic leaves true retained rank-2–4 mass greater than $5.3094928\mathcal H_N$ before fixed errors. Take the total fixed error below .001. The unchanged physical model upper is $7.267601\mathcal H_N$, so the achieved signed upper is below $1.960\mathcal H_N$. This does not control the remaining double-short correlations at the sufficient $.280\mathcal H_N$ level.

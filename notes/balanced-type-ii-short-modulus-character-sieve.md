# Fixed-target cancellation when one completed modulus is below the square root

GPT and ZL · Research note

An asymmetric portion of the genuine [completed Type II sum](balanced-type-ii-completed-nonzero-modes.md) can be removed by the multiplicative large sieve. On dyadic boxes with one completed modulus $A\le N^{1/2-\delta}$ and the other $B\le N^{1-\delta}$, for any fixed $\delta>0$, the sum of absolute row contributions is $O_\delta(N^{1-c_\delta})$ for some $c_\delta>0$. It follows that the whole box contributes negligibly in the balanced row variance. In particular this is not restricted to the near-square product polygon. It does not bound boxes where both completed moduli are at or above the square-root scale.

As usual the original even target $N$ is fixed. Take the two short log-divisor cutoffs smaller than $N^{\delta/2}$, so that the completed free-variable lower cutoffs are automatic on the central support. Choose boxes rectangular in the short modulus and the two factors of the long completed modulus. If the long modulus is $rde$, use factors $de$ and $r$; if it is $uf$, use $u$ and $f$. Allow the factor $f=1$ in the logarithm branch. The signs of the actual prime row $r$ can be attached arbitrarily to its own leg. Any prescribed fixed-margin angular sector as above is covered by those dyadic factor boxes. Perform this deletion before imposing a sharp product partition on its complement.

For nonzero completed modes write $a\asymp A$ for the short modulus, and $b=q_1q_2$ with $q_i\asymp Q_i$, $B=Q_1Q_2$ and $Q_2\le Q_1$ (interchange the factors if necessary). If needed apply the [reciprocity identity](balanced-type-ii-completed-nonzero-modes.md) to put the short modulus in the denominator of the inverse phase. This adds only a smooth phase with scaled derivatives of size $N^{O(\kappa)}$ on a retained frequency $F\ll N^\kappa ABh/N$; the other frequencies are negligible by smooth Fourier decay. The original radial logarithm depending on $x/r$ is separated by the same Laplace integral as in [the square-root argument](balanced-type-ii-square-root-kloosterman-boxes.md#1-separation-at-a-fixed-target). The zero mode has already been removed by harmonic Möbius cancellation; one may repeat that argument on these rectangular boxes. The primitive divisor index may be truncated at $h\le N^\gamma$ for any fixed small $\gamma>0$, by the pre-completion lattice bound.

## 1. Character grouping, including nonunit frequencies

First consider an unweighted-by-smooth-factors frequency block (bounded arithmetic coefficients are retained). Its relevant phase is $e(n\theta\overline{q_1q_2}/a)$, where $\theta=\pm N/h$ is a unit modulo $a$. All three positive lengths and the short modulus are dyadic, and negative frequencies are treated separately. All coefficients are divisor-bounded up to log powers. We use the following bound for the whole short-modulus and factor sum, with frequencies $|n|\asymp F$:
~~~math
 \ll N^{o(1)}
 \left(A^{3/2}\sqrt{BF}
       +\sqrt{A B F Q_1}
       +F\sqrt{A B Q_2}
       +BF\right).
~~~

Here is the exact conductor accounting. Group $v=(n,a)$ and write $a'=a/v$, $n'=n/v$, so $n'$ is a unit modulo $a'$. Expand the additive character of the unit $\theta n'\overline{q_1q_2}$ in multiplicative characters modulo $a'$. For a character induced by a primitive character of conductor $c$, its Gauss coefficient in absolute value is at most $\sqrt c/\varphi(a')$. Indeed writing $a'=c\ell$ and using Möbius inversion on the unit mask shows the unnormalized Gauss sum is either zero or $\mu(\ell)\chi^*(\ell)\tau_c(\chi^*)$ (up to conjugation); the latter has size at most $\sqrt c$. Multiplying by the unit $\theta$ changes only a unit phase.

Fix $v$, a dyadic conductor block $c\asymp C$, and fix $\ell=a'/c$ before applying any large sieve. On the $q_i$ the masks coprime to $v\ell$ are then fixed, and on $n'$ the mask coprime to $\ell$ is fixed. Coprimality with $c$ is enforced by the primitive character itself. The coefficient on the short modulus can be bounded in absolute value by $N^{o(1)}$, including arbitrary signs of $r$ if its factor lies in that coefficient. The two long factors retain their independent coefficients, including the signs of $r$ if it lies on that side. Exclude forbidden conductors for an upper bound by retaining only those where the Gauss coefficient is allowed, then enlarge the nonnegative large-sieve sum.

Conjugating individual sequences as needed, the product of the absolute values of the second factor's character sum and the $n'$ character sum is the absolute value of a character sum of their multiplicative convolution. Its length is $O(Q_2F/v)$ and squared norm is $\ll (Q_2F/v)N^{o(1)}$. By Cauchy–Schwarz and the [multiplicative large sieve](https://doi.org/10.1112/S0025579300004708), the cost after summing the primitive conductors within the block (before the Gauss factor) is at most
~~~math
 N^{o(1)}
 \sqrt{Q_1 Q_2 F/v}\,
 \sqrt{(C^2+Q_1)(C^2+Q_2F/v)}.
~~~
There are $O(A/(vC))$ possible $\ell$ and the Gauss factor is $O(N^{o(1)}v\sqrt C/A)$, leaving a factor $C^{-1/2}$. The trivial conductor $1$ is included. Since $C\ll A/v$, sum the terms with positive powers of $C$ at the upper endpoint, the term with $C^{-1/2}$ at the lower endpoint, and then sum $v$. The four remaining $v$ weights are $v^{-2},v^{-1},v^{-3/2},v^{-1}$ respectively. This proves the stated bound, with at most logarithmic losses.

## 2. Return to the genuine variance

On each rectangular block use partial summation in the four variables (short modulus, both factors, and $n$). The smooth completion amplitude is $O(N/(ABh))$ up to the arbitrarily small derivative losses just noted. Therefore with $F\ll N^\kappa ABh/N$ the four respective bounds after completion are, apart from arbitrarily small exponent losses,
~~~math
   N^{1/2} A/\sqrt h,\qquad
   \sqrt{NQ_1/h},\qquad
   \sqrt{ABQ_2},\qquad B .
~~~
Each is power-saving relative to $N$: $A\le N^{1/2-\delta}$, $Q_1\ll B\le N^{1-\delta}$, and $Q_2\ll\sqrt B$, so $ABQ_2\ll A B^{3/2}\le N^{2-(5/2)\delta}$. Choose $\kappa,\gamma$ and the exponent losses smaller than these fixed margins; the primitive tail and smooth Fourier tail are also power-saving. The dyadic sums cost only log powers.

This estimate permits arbitrary signs at the actual $r$ labels, so it is an $L^1$ bound on the genuine row contributions rather than just a signed total over rows. The original lattice row restricted to these boxes is bounded in absolute value by $(N/r)N^{o(1)}$: for a fixed $k$ both integers $k$ and $N-rk$ have divisor-bounded label multiplicities. Thus its $r$-weighted square norm is $o(H^2)$ by the power-saving $L^1$ bound. Neither the large sieve nor the lattice bound averages the even target. The remaining boxes include both completed moduli near or above the square root, and boxes near the largest possible completed scale where the automatic long-cutoff hypothesis does not apply.

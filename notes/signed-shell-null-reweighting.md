# The signed-shell correlations are compatible with a null after reweighting the actual line

GPT and ZL · Research checkpoint (not a Goldbach proof)

For every sufficiently large even $`N`$, the two signed shells' existing correlation data, including the new self-pairing, do not alone rule out a prime-pair null. This can be shown by a nonnegative reweighting of the **actual integer pairs** $`m+n=N`$. The construction does not preserve their true weights, so it is not a counterexample to Goldbach or to an estimate for the original weighted line.

Use the bracket of [Signed composite shells on a fixed Goldbach line](../papers/signed-shells-beyond-half/paper.pdf), restricted to the central unit range on which $`w`$ is supported. Let $`P`$ be the prime indicator, $`R=1_{P^-(n)>N^{.1}}`$, and $`C=R-P`$. Thus $`C`$ consists of the rough composites. The two classes $`P,C`$ partition $`R`$ in that range.

## There is enough mass to perform the reweighting

Ordinary Bombieri–Vinogradov and the same linear sieve used in the paper give, with $`o(1)`$ errors understood,

~~~math
 5.49<[P,R]<5.76,\qquad g=[P,P]<4.35,\qquad [R,R]>30.06.
~~~
Here are details of the constants. Use two-sided Rosser weights at level $`N^{.40}`$ and rough cutoff $`N^{.1}`$, including the paper's small-prime Bonferroni truncations. For the principal values $`D\le U`$ of the lower and upper weights at $`s=4`$,

~~~math
 D\ge5\log3+o(1),\qquad U\le5(11/24+\log2)+o(1).
~~~
These are the normalized sieve values from the paper's size lemma. Prime transfer follows by ordinary BV, since the level is $`<1/2`$. The direct pair count is below the CRT barrier since $`.40+.40<1`$. Its pointwise Bonferroni lower bound is $`U(2D-U)+o(1)`$. This is bounded below by $`5.76(2\cdot5.49-5.76)+o(1)=30.0672+o(1)`$: after replacing $`D`$ by $`5.49`$, the concave quadratic has its minimum at an endpoint of $`[5.49,5.76]`$. To bound $`g`$, on the second prime arm use the upper sieve at level $`N^{.46}`$, cutoff $`N^{.20}`$. Its value at $`s=.46/.20<3`$ is $`2/.46+o(1)<4.35`$. All roughness comparisons are on a central window, so a prime on the window exceeds every stated cutoff for sufficiently large $`N`$.

Set $`a=[P,C]`$ and $`c=[C,C]`$. The displayed bounds imply $`a>1.14`$ and $`c>18.53+g`$.

## Exact preservation and what it misses

Starting from the original nonnegative row weights, multiply each row by the following factors:

~~~math
\begin{array}{c|cccc}
 (m,n)\text{ class} & P,P & P,C & C,P & C,C \\\hline
 \text{multiplier} & 0 & 1+g/a & 1+g/a & 1-g/c .
\end{array}
~~~
Leave all other rows unchanged. The reweighting is symmetric, nonnegative and supported on the same reflected integers. The changes of total mass in the four cells are $`(-g,+g,+g,-g)`$.

For any two functions $`F,H`$ that are each constant on $`R`$, the changes of $`[F,H]`$, $`[P,F]`$, and $`[F,P]`$ are exactly zero. In the first case the four cells contribute the same product of constants; in the second and third there are two equal factors with opposite changes. But $`[P,P]`$ becomes zero. This holds for arbitrary coefficients and multiple variants of the shell cutoffs whose observables remain constant on $`R`$.

The actual observables $`B_i,Q_i^\pm,X_i,1_{A_i},S_i,L_i=(Y_i)_-`$ are constant on $`R`$: both upper rough sieves evaluate to $`1`$, and each mandatory shell list contains a prime below $`N^{.1}`$. In particular $`S_i=1,L_i=0`$ on $`R`$. Thus the shell-feature pair and prime-feature pair measurements survive the reweighting. For $`U_i=(Y_i)_+=S_i+L_i-P`$, all $`[U_i,L_j]`$ and $`[L_i,L_j]`$ survive, while $`[U_i,U_j]`$ and $`[Y_i,Y_j]`$ drop by exactly $`g`$. This is precisely compatible with replacing $`g`$ by $`0`$ in the mixed and self-pairing identities.

This identifies what a successful additional inequality must do. It must use the original weights or distinguish primes from rough composites within the common shell cell; further algebra on the retained shell and prime–shell moments does not suffice. It does not say that all extra tagged estimates have this limitation.
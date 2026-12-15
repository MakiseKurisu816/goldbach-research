# Recombining the logarithm branches into squarefree completed moduli

GPT and ZL · Research note

In an interior balanced box one can regroup all of the small-prime log-divisor branches by their completed product. The regrouped coefficient is an actual squarefree Möbius coefficient with a definite logarithmic weight, up to the negligible large prime-power sector. This enables some whole-denominator deletions without interpreting a single Möbius expansion term as a full box.

## 1. Exact regrouping and power tails

Use the right-hand tail from the [two-sided Type II reduction](balanced-two-sided-type-ii.md),
~~~math
   \mu(u)\left(\log v-\sum_{\substack{f\mid v\\ f\le U}}\Lambda(f)\right)
                       1_{u>V,\ v>U}.
~~~
Regroup the logarithm term at $b=u,y=v$ and each other term at $b=uf,y=v/f$. Work on a support cut in the **completed** variables, such that $b>UV$ and $y>U$ by powers. Thus none of the independent short cutoffs is active for the alternative decompositions of a fixed $b,y$. The grouped coefficient is exactly
~~~math
  C(b,y)=\mu(b)\log y-
       \sum_{\substack{p^j\mid b\\p^j\le U}}\mu(b/p^j)\log p .
~~~
Every primitive restriction depends only on the completed product and free variable and is unchanged by this regrouping. The left half has the same formula with its own cutoffs and with the literal row prime kept separately.

If $b$ is squarefree, this becomes
~~~math
            C(b,y)=\mu(b)\!\left(\log y+
                        \sum_{\substack{p\mid b\\p\le U}}\log p\right).
~~~
All terms have the same Möbius sign. If $b$ has two different repeated primes it has zero coefficient. Otherwise write $b=p^j b_0$, $j\ge2$, with $b_0$ squarefree and $(b_0,p)=1$. The only possible terms have log label $p^{j-1}$ or $p^j$, and these cancel exactly when both fit. When the weight is nonzero, $p^{j-1}\le U<p^j$; in particular the right integer $N-rk$ is divisible by a prime power above $U$.

This exception is power-small even row by row. The constant prime row $r$ is a unit at $N$; the prime $p=r$ is impossible on the right. For each other $p$ the actual integers $k$ occupy one residue modulo $p^j$, and their number is at most $O(N/(rp^j)+1)$. The sum of $1/p^j$ over $j\ge2$ and $p^j>U$ is $O(U^{-1/2}\log N)$ when restricted to $p^j\le N$; the number of such powers is $O(N^{1/2+o(1)})$. Both give a power saving on balanced rows $r\le N^{1/2-\epsilon}$ with fixed $U=N^\eta$. Divisor multiplicity and logarithms cost $N^{o(1)}$. On the left the condition is simply a divisibility condition on $k$, and the same estimate applies. The corresponding exceptions in the original zero terms cost a power by harmonic summation of $b$ or the left label over multiples of the large prime power. Hence the regrouping and squarefree restriction can be used for the centered whole nonzero box as well.

## 2. A genuine right-denominator sector

For an example, take completed moduli of exponent $.54$ on each side and least prime exponent $.465$. On the right take the **actual denominator sector**
~~~math
        b=p_1 p_2 s,\qquad p_1\asymp N^{.26},\quad
        p_2\asymp N^{.27},\quad s\asymp N^{.01},
~~~
with each of the three labels prime, and set the right short logarithmic cutoff to $U=N^{.015}$. Choose the short thresholds on the left so the interior condition there also holds. The two large prime intervals and the small one are disjoint and distinguish the factors uniquely. In the synthesized right coefficient the term $\log s$ is present: this deletes the entire indicated denominator sector, including both the logarithm branch and its small-prime $s$ branch. No Heath–Brown decomposition of this sector is needed.

Apply the [averaged reciprocal-energy bound](balanced-type-ii-factorable-reciprocal-energy.md) with $b_1=p_1$ and $b_2=p_2s$. They have exponents $.26,.28$; the log of $s$ is an independent bounded-log coefficient on the second factor. For fixed radial coordinate the remaining log of $y$ separates as $\log(N-w)-\log b$. All mask conditions are the original unit conditions on these labels. At natural frequency exponent $.08$ the required short-ratio inequality has power margin, since $.08+.26<.54$. The resulting exponent of the absolute row sum is
~~~math
   1-.54+\tfrac34(.08+.26)+\tfrac14(.54)
                    +\tfrac14\max(2(.28),4(.28)-.54)=.995 .
~~~
After the small reserves this gives a true power saving and therefore a negligible weighted squared row contribution. The original shared-factor Gram first wall fails ($.465+.54=1.005$); no long smooth expansion atom is used here.

This is a regrouping by the genuine completed modulus before selective Fourier projections. Parts of this physical denominator sector may also occur in other expansions, so the deletion must be counted once, not added to overlapping credits. Arbitrary squarefree completed moduli, including individual prime moduli at larger scales, are not treated by this example.

# Two extensions for markers and nonunique free slots

Use the notation and order of limits of [IR](inverse-rough-labels.md) and [TW](trimmed-switch-wall.md). These are extensions of the respective **input estimates**, not a new coverage claim. In particular the first estimate only applies with r still a genuine prime.

## 1. A slightly longer marker

In IR (1) the support range on h may be replaced by

~~~math
                 .49\le \nu h\le .635
~~~
without changing the conclusion, other hypotheses or cutoffs. Indeed $`s=h\prod b_i`$ now has $`\nu s\le.64`$ at sufficiently small $`\eta`$. The principal count of rough M is still at length $`\ge N^{.36}`$, and all omitted local primes and band budgets are unchanged. The loss from either single zero axis in IR (6) is still $`\ll N^{.011+o(1)}`$; the two-nonzero term is $`\le N^{.32+o(1)}`$. The per-pair error $`O(N^{.321})`$, even after the cost of all $`D^2 3^{\omega(D)}`$ with $`D\le N^{.005}`$, is $`O(N^{.336+o(1)})`$. On the other hand $`1-\nu s-\nu f>.359`$ for small $`\eta`$. This verifies exactly the same absorption as IR (7).

At the earlier stage where **both** r and the three m blocks are actual primes, one may equivalently use the same proof without any HB slots: on any m-only cut supported by such labels the $`b_i`$ are all units and the true price is $`\ll_{\rm ls}a^2\kappa`$. For example let $`u_i=\nu p_i`$ on the original ordered terminal triple, and take

~~~math
     u_1\le .26,\qquad |u_2-u_3|\le C\kappa
~~~
with C fixed. Use $`h=p_1p_2`$. Then $`\nu h=(1+u_1)/2+O(C\kappa+1/L)\in[.49,.635]`$ and $`|u_1+2u_2-1|\le C\kappa+O(1/L)`$. Mertens with $`p_1`$ fixed and then summed gives $`\sum_h1/h\ll_{\rm ls,C}\kappa`$. All admissible $`p_i`$ exceed $`N^{.22}`$. Such a prepayment deletes **the whole original cut before opening m or r**. If used, retain the complementary test on the three original block products in every later estimate; use the usual logarithmic mesh before applying any separated estimate. One may not deduct this upper bound from a larger signed estimate a second time.

## 2. A switched triple not requiring a unique giant

Use the full order-24 Y-rough opening on both sides of TW (1), with the entire $`c_1`$ sum. The r block has up to 48 indexed slots. It need not have a unique giant. On a logarithmic box choose two free m slots and **one specified free r slot** of exponents $`t_i,t_j,w`$, all $`>.03`$ and

~~~math
                       t_i+t_j+w>1+90\kappa .                        \tag{1}
~~~
One may choose an eligible indexed triple by first success on a finite list, or test a specified triple. The support conditions must be fixed by interval or log-linear cuts on the **elementary slots or their products**, with no cut involving $`c_1`$ except its stated support. In particular this does not allow an extra arithmetic predicate on the selected slots or a mask depending on the complementary residue values. Then the normalized discrepancy of the selected boxes is rapid in $`\eta`$ (i.e. the first limsup is $`O_J(\eta^J)`$ for every fixed J).

To check this, do not combine the nonselected r slots by TW §2. Put d equal to their actual product, v equal to the chosen free slot, and retain all the original signs on the other slots. The log on a selected slot is nonnegative, bounded after dividing by the original block log, and can be frozen on the mesh with the same error as in SB §2. The other log ratios are treated in the same way. Take absolute bounds on those signs only after grouping $`c_1`$ as in TW §3. The kernel on genuine rough slots and its extension to arbitrary free $`x_0,t_0,v`$ are literally TW (7)–(8); d and f are Y-rough, and neither $`(v,d)=1`$ nor $`(v,f)=1`$ was imposed. Thus TW (9) remains valid with each chosen slot separately indexed.

For its discrepancy terms the small test divisors have exponents $`o(\kappa)`$; the additional $`b\mid N`$ has exponent at most $`\kappa`$ after truncation. As in TW §3, the level has exponent below $`.5-80\kappa`$, and its gcd with N is at most $`N^{2\kappa}`$. The hypotheses in [CHS (4)](collapsed-hecke-switch.md) hold with $`\xi=.02`$. The harmonic multiplicities from the factorizations of d and the other fixed variables are bounded by fixed divisor powers as in SB §3. No count of all such factorizations is paid against the power saving.

For the positive principal gap use precisely the tilted mean of TW §3 with the three selected slots. Dyads of v still number $`O(1+a\sigma L)`$ at fixed d because $`B/Y^{2a}<dv\le B`$. The at most 47 remaining r slots now cost at most $`(C/\sigma)^{47}`$ harmonically in place of the old d estimate, by the Y-rough support on each of them. This is a fixed polynomial in $`1/\sigma`$ and is absorbed by $`\exp(-M_0\log M_0/2)`$ there. All index choices and signs involve only the fixed order 24, and the mesh is pooled with nonnegative weights before the gap estimate. This proves (1)'s deletion with the original signed arithmetic weights. It makes no claim that the HB occurrences of v were unique on an integer, or that remaining discrepancies have a sign.

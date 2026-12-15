# A prime-factor shift for a free atom in the balanced Type II sum

GPT and ZL · Research note

For some expanded boxes the free-label estimate can use a literal prime factor of the denominator instead of completing directly modulo the entire denominator. This provides another unconditional estimate at a fixed target, without a Maass-spectrum input. Its scope is the nonzero part of boxes with an exposed free label.

## Incomplete inverse sum

Write the denominator as $a=r d$, with $r\asymp R$ prime, $d\asymp D$ and $(r,d)=1$. Freeze the other labels, and write the numerator as $b=b_0 w$, with $w\asymp W$ the free smooth label in the [exact Möbius expansion](balanced-type-ii-smooth-atom-weil-completion.md). At an admissible tuple $(a,b_0 N)=1$, the phase in $w$ is $e(c\bar w/a)$ where $(c,r)=(n,r)$, and the restrictions on $w$ are $(w,aN)=1$. Assume $D<W<R$ with fixed power margins, and $0<|n|<r$. For an interval of length $O(W)$ and smooth weight of bounded scaled variation, the resulting inverse sum obeys
~~~math
 |S|\ll N^{o(1)}\big(\sqrt{WD}+\sqrt W R^{1/4}\big).
~~~
A reserve $N^{O(\kappa)}$ for the Fourier weights below may be included in this bound.

To see this, extend the summand by zero, translate by $dj$ for $1\le j\le J\asymp W/d$, and apply Cauchy in the translated support. After division by $J^2$ the diagonal is $O(W^2/J)$, and the off-diagonal costs at most $O(W)$ times a uniform shifted-correlation bound. In each correlation at a nonzero shift $dj$ the inverse phases modulo $d$ cancel exactly. Modulo $r$ the phase is, up to sign and a nonzero multiplier,
~~~math
 (w+dj)^{-1}-w^{-1}.
~~~
The two poles are distinct because $0<j<r$ and $r\nmid d$. The condition $(w,d)=1$ is unchanged by the shift. Expand this condition and both target conditions $(w,N)=(w+dj,N)=1$ by divisor Möbius inversion. Each nonempty intersection is one progression with step dividing $\operatorname{lcm}(d,N)$, hence prime to $r$. Its length is $O(W)<r$ and its two excluded poles come from the original restrictions modulo $r$. After affine substitution and Fourier completion modulo $r$, every complete rational sum has two simple poles (also after adding the linear Fourier twist). The rational-function Weil bound and the harmonic completion cost give $O(\sqrt r\log r)$ before the divisor loss. Partial summation applies to the translated product weight. Thus $|S|^2\ll N^{o(1)}(WD+W\sqrt R)$.

## Transfer to the actual row sum

Apply this after the [primitive lattice completion](balanced-type-ii-completed-nonzero-modes.md), on a smooth rectangular factor box. Put $A=RD$ and take $B$ as the dyadic size of $b$. For fixed $h\mid N$ the nonzero frequencies satisfy $|n|\ll F_h=N^\kappa ABh/N$ up to a rapidly decaying tail. The support and weights can be treated by intersecting the $w$ interval with the product cutoffs and by scaled partial summation as in the earlier smooth-label estimate. In particular the completed integral has size $O(N/(ABh))$ and scaled variation costs $N^{O(\kappa)}$. The short divisor cutoffs can be below the positive spare powers in the free-variable constraints. Require $F_h<R$ with a power margin for all retained $h\le N^\gamma$, and discard the larger primitive indices in the original lattice as before.

There are at most $(AB/W)N^{o(1)}$ choices of the frozen labels; row signs depending arbitrarily on $r$ merely twist these labels. The nonzero block therefore has signed-row absolute bound
~~~math
 N^{o(1)+O(\kappa)}\frac{N F_h}{h}
 \left(\sqrt{D/W}+\frac{R^{1/4}}{\sqrt W}\right).
~~~
Consequently the row $L^1$ norm has a power saving versus $N$ whenever $W$ exceeds $F_h^2\max(D,\sqrt R)$ by a fixed power, reserving small $\kappa,\gamma>0$. Each row of the same nonzero-frequency block is the original lattice box minus its explicit smooth zero mode, modulo rapid tails. The box has divisor-bounded multiplicity and is $O((N/r)N^{o(1)})$ per row. The zero mode obeys the same bound by harmonic weights in the completed labels. Hence the row $L^1$ bound also gives $o(H^2)$ in the weighted squared norm $\sum_r r|\cdot|^2$, where $H$ is the fixed-target normalization. The zero frequency on this **individual expanded box** need not vanish; its cancellation is invoked only on the whole original zero term.

For a concrete factor box use $A=B=N^{.535}$, $R=N^{.356}$, $D=N^{.179}$, and $W=N^{.327}$ up to dyadic constants. For example take the short expansion labels $e=f=1$ and the two truncated Möbius factors in $b/w$ on scales $N^{.104}$ each. The remaining long lattice variables are on scale $N^{.465}$, and in particular the cofactor product is greater than the least prime. The required exponent for $W$ is $.14+\max(.179,.178)=.319$ before the small reserves, whereas direct completion in the free label against the whole denominator demands exponent greater than $.3375$. This example is also covered by the [separate spectral Gram estimate](balanced-type-ii-shared-factor-gram-spectral.md); the result here is a proof by a different bound, not a claim to have enlarged the union of all known boxes. It does not treat generic boxes without a long enough free atom.

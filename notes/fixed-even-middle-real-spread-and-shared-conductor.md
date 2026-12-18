# Literal real-part deficits in the global middle spectral pairing

**GPT and ZL** · 18 December 2026 · research note

Use precisely the actual prime and weighted rank-two/three arms of the [global fixed-target phase](fixed-even-global-prime-composite-shared-conductors.md), on the coprime complete arcs $X^{.4498}<q\le X^{.4998}$ of half-width $X^{-.9999}$, with $X=N$ fixed and even. Put $T=X^{.00012}$ and $H=\mathfrak S(N)X/\log^2 X$. The unit middle banks have squared norm $O(X\log^C X)$ as in that proof. The following cuts remove genuine reconstructed modes, even on full product conductor and shared conductor $q$ at prime $q$. No independent marginal replacement, new lower prime-pair count, or improvement of the whole-phase upper follows.

## 1. A right-arm real-spread estimate

In a logarithmic dyad of the **actual** right prime factors write their sizes as $X^{\alpha_i}$, with $\sum_i\alpha_i=1+O(1/\log X)$. Bin the real parts of the corresponding zeros at width $O(1/\log X)$. For a right tuple put
$$
 \sigma_*=\max_i\Re\rho_i,\qquad b=1-\sigma_*,
 \qquad D=\sum_i\alpha_i(\sigma_*-\Re\rho_i).
$$
In the middle belt $38/167\le b\le .5$. The literal product of the real scale factors in its Mellin reconstruction is $O(X^{-b-D})$, not merely $O(X^{-b})$. For each fixed primitive character choose one slot attaining the maximum and use the log-power number of zeros per unit-height interval to sum the decaying kernels of all other slots. Cauchy over the max-slot height bins followed by continuous Mellin Plancherel gives squared norm
$$
 \ll X\log^C X\,X^{-2b-2D}\,N_\chi(b)
$$
for the grouped right profile, where $N_\chi(b)$ counts the eligible max-slot zeros. Bin and tie multiplicities are logarithmic and there is no $T$ factor for every remaining slot.

On each complete numerator group the character expansion is orthogonal. A lifted Gauss sum from a primitive conductor $f$ has squared magnitude at most $f$, and summing $f/\varphi(q)$ over inducing $q\asymp Q$ costs $O(\log^C X)$. The exact squared norm of the selected right group is thus bounded by the last display summed over primitive $f\le Q$ and its characters. By [Heath-Brown, Theorem 2](https://doi.org/10.4153/CJM-1979-024-0), the zero count is at most $X^{s C(b)+.000144+\epsilon}$, with $s=\log_X Q$ and
$$ C(b)=\min(40b/9,\ 10b/(2+b)). $$
Pair with the **whole** left middle bank in Cauchy. Before arbitrarily small exponent slack, the paired phase has exponent at most
$$
 1+B(b)-D+.000072,\qquad B(b)=.4998\,C(b)/2-b .
$$
No selection on the opposite character is inserted into this Cauchy step.

The maximum of $B$ is $B(.25)=.0276666667$ (its first branch increases and its second decreases), so **every $D\ge .0278$ is removable**. At $\sigma_*\in[.749,.751]$ this includes, for example, two rank-three nonmaximal slots both of real part at most $.645$ (their total literal angle is at least $.271-o(1)$), or a single slot of angle at least $.240$ and real part at most $.632$.

There is also a uniform relative-spread cut. Since
$$ \tfrac12\frac{10b}{2+b}-2b
    =\frac{2b}{2+b}(.5-b)\le .4(.5-b), $$
every tuple with $D\ge .201(.5-b)$ is paid with room for the height and bin slack. A largest literal prime has angle at least $1/3-o(1)$; thus a profile with its largest-prime zero satisfying $\Re\rho_{\rm largest}-.5\le .39(\sigma_*-.5)$ lies in this cut, wherever the max is in the middle belt. In the same estimate, $D\ge .201(.4997-b)$ for $b\le.4997$ also suffices: $B(b)-.201(.4997-b)$ is increasing to $B(.4997)<-.0001398$ and the second branch decreases beyond it. This removes any true rank-three tuple whose two nonmaximum slots have real parts at most $.5003$. None of these cuts asserts that all surviving zeros are simple or have small height separation.

One may independently remove middle profiles on a real primitive nonprincipal character on either arm. For a real character the [quadratic-character density bound of Corrigan and Zhao, (1.2)](https://arxiv.org/pdf/2211.00260#page=2) yields conductor/height count $X^{(3s+.00048)b/(1+b)+\epsilon}$. The squared exponent is at most $1-2b+(1.49988)b/(1+b)+\epsilon\le1-.50012b+\epsilon$. This uses the quadratic bound, not its cubic or quartic variants with different height constraints. It is a statement about the inducing character, not about whether an individual zero happens to be real.

## 2. Two independent conductor cuts, hence a larger shared conductor

The same single-arm squared estimate can be applied with $D=0$ on the left and with the conductor range $f\le X^{.4499}$ on either arm. Use Theorem 2 with $A(\sigma)=20/9$, which gives total exponent at most
$$
 1-2b+\frac{20}{9}\big(2(.4499)+(6/5)(.00012)\big)b+\epsilon
 =1-.00012444\ldots\, b+\epsilon .
$$
Since $b\ge38/167$, this gives strict power on each **whole projected arm**. This is stronger on this shelf than the prior two-family bound for $g\le X^{.332}$: after removing the two small-conductor projections, both $f_1,f_2>X^{.4499}$, so
$$
  g=(f_1,f_2)=\frac{f_1f_2}{[f_1,f_2]}>X^{.4000},\qquad
  q/f_i<X^{.0499}.
$$
The conductor and real-spread cuts can be staged sequentially, as each is an independent one-arm squared estimate with no mask on the opposite character. No separate credit is taken from the earlier shared-conductor deletion. A sharper usable condition is the individual budget
$$
  (\nu+.000072)C(b)\ \ge\ 2b+2D-\text{(fixed power slack)},\qquad
  \nu=\log_X f.
$$
A bin violating the inequality with strict fixed margin is removable, by using its own conductor cap in the density estimate instead of $.4998$. For example, on the sub-shelf $q\le X^{.46}$, $\max_b[(.460072)C(b)/2-b]=.00559556\ldots$, so already $D\ge .0057$ on the actual right bank suffices there. On the prime arm use $D=0$. This couples the conductor scale to the retained zero profile; it does not itself sign any surviving pair.

## 3. What the short quotient does not solve

For any nonzero inducing pair and $(q,N)=1$ write uniquely $q=g\, r_0r_1r_2$, with the four factors pairwise coprime and $r_i$ squarefree, and $f_i=g r_i$ for $i=1,2$. Every repeated prime power of $q$ lies wholly in $g$. The triple-Gauss numerator kernel factors by CRT: aside from its common-$g$ kernel, each prime $p\mid r_0$ gives $-1/(p-1)^2$, and each prime $p\mid r_i$ gives $-p\,\overline{\kappa_i(N)}/(p-1)^2$, where $\kappa_i$ is its primitive private character. This follows by multiplying the two inducing Gauss sums and the shifted product Gauss sum: the CRT unit phases cancel, and a private local primitive Gauss pair has product $\kappa_i(-1)p$ against the shifted phase at $-N$. There is no extra $N$-oscillation imparted to the common-$g$ kernel by these factors. One could complete the private character family against **raw** inputs to get a short progression contrast, but the retained zero-profile masks depend on those same characters. Replacing their selected families by full raw families requires a new argument. At prime $q$ one can have $r_0=r_1=r_2=1$ exactly. The surviving shared-conductor and literal near-homogeneous pairing is still unsigned, and the dense exterior is untouched.

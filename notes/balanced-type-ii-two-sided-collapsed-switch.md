# A two-sided divisor switch in the balanced Type II lattice

GPT and ZL · Research note

Some both-large boxes can be treated directly on the **original fixed-target lattice**, before separating high primitive characters. Expand both Möbius factors to open two smooth variables and apply the [collapsed Hecke divisor switch](collapsed-hecke-switch.md). The argument below verifies the extra target-unit conditions and matches the switched main term to the zero mode of the original completion.

## 1. The sector

In the [balanced two-sided Type II problem](balanced-two-sided-type-ii.md), expand exactly on the dyadic supports of $d,u$:
~~~math
 \mu(d)=-(\mu_{\le\sqrt{2D}}*\mu_{\le\sqrt{2D}}*1)(d),
 \qquad
 \mu(u)=-(\mu_{\le\sqrt{2U}}*\mu_{\le\sqrt{2U}}*1)(u).
~~~
As in the [one-atom expansion](balanced-type-ii-smooth-atom-weil-completion.md), these identities hold on the chosen polynomial dyads with upper endpoints at most $2D,2U$. Write $d=d_1d_2P$, $u=u_1u_2Q$. Freeze $r,d_1,d_2,u_1,u_2,e,f$ and the small primitive divisor $h\mid N$ from the [original completion](balanced-type-ii-completed-nonzero-modes.md). The true equation becomes
~~~math
             c P t+a Q y=N,\qquad
             c=r e d_1 d_2 h,\quad a=f u_1 u_2 .
~~~
Here $t=j'/h$ and $y=v'$. The original unit restrictions are $(cP,aQ)=1$ and $(P Q,N)=1$, with the factors of $c/h$ and $a$ already units at $N$. Including $h$ in the first modulus does not alter the mutual-unit restriction because $aQ$ is a unit at $N$ in the original sum.

Consider rectangular smooth boxes with all four free scales $P,Q,t,y$ larger than $N^\xi$, the scale of $P$ below that of $t$ by a fixed power, and $c a\le N^{1/2-\delta}$ with a fixed positive $\delta$. Require the original radial sum on fixed central support, so $cPt\asymp N$ and $0<cPt<N$. These conditions are power-stable after the small-divisor manipulations below. Fixed logarithmic weights and smooth dyadic/product conditions can be separated in the three dimensionless variables $P,Q,t$ by Fourier expansion: $y=(N-cPt)/(aQ)$ is smooth on central support, so any smooth $y$ weight is included in the same expansion. The scaled derivatives give an integrable separation cost. All assertions below are for such boxes, with short expansion cutoffs taken smaller than the spare powers.

## 2. Target-unit masks and the principal term

First truncate the original inclusion-exclusion over $h$ as usual. Impose $(P Q,N)=1$ by separate divisor Möbius inversions on $P,Q$. Terms with either divisor $g$ above $N^\gamma$ cost a power saving in the original lattice: if $g\mid P$, then $g\mid k=(cPt)/r$; if $g\mid Q$, then $g\mid N-rk$ and hence $g\mid k$, since $(r,N)=1$. At fixed $r,k$ all labels have divisor-bounded multiplicity. Thus the sum of absolute values of these tails per row is
~~~math
 N^{o(1)}\sum_{\substack{g\mid N\\g>N^\gamma}}
          \left(\frac{N}{r g}+1\right).
~~~
The corresponding tail in the explicit original zero mode also saves: on each dyad the harmonic sum restricted to multiples of $g$ is $O(1/g)$ if nonempty, and all remaining fixed-row label sums are harmonic. A large $h$ is treated by the same original-lattice and zero-term truncation.

For retained masks substitute $P=g_P x$, $Q=g_Q v$ and replace $c,a$ by $c'=c g_P,a'=a g_Q$. Do not impose any extra unit mask inside the switched estimate. The common condition is precisely $(c'x,a'v)=1$, and frozen choices with $(c',a')>1$ vanish. The parameter conditions for the collapsed switch (4) hold with $X=P/g_P$, $R=Q/g_Q$, $T=t$, and $V\asymp y$. Moreover $(N,c'a')\le h g_Pg_Q$ since the other frozen labels are units. Choose the primitive and mask exponents much smaller than both $\xi$ and $\delta$. The switch therefore estimates the difference from its principal term by $O(N^{1-\epsilon}/(c'a'))$ after fixed small losses.

For fixed $x,v$, the principal term sums $1_{(t,a'v)=1}/\varphi(a'v)$ against the original weight. Inclusion-exclusion and the scaled variation bound replace this by the integral in $t$ divided by $a'v$ with error $O(N^{o(1)}/(a'v))$; the fact that the long scale $T$ is polynomial saves relative to the box scale. With $z=c'x t$, the resulting integral is exactly the original primitive-lattice zero term for these $P,Q,h$, namely
~~~math
              \frac{1}{c P a Q}\int G(z)\,dz.
~~~
Thus this comparison estimates the original completed **nonzero** block, not a different centered expression. The zero term of the individual expanded box is not discarded by itself.

After summing the frozen signed factors and the three truncated divisor labels, the per-row error is $O((N/r)N^{-\epsilon'+o(1)})$ for some $\epsilon'>0$: in the switch bound the denominator is $c'a'=r e f h d_1d_2u_1u_2g_Pg_Q$, and the sums over its independent factors are harmonic. The mask and primitive tails have the same type of saving in the balanced prime-row range. This gives $o(H^2)$ in the actual weighted squared row norm. No averaging over $N$ or conjectural input is used in this application of the switch.

## 3. A box not covered by direct smooth-atom completion

For example, take completed exponents $.620$ and $.590$ (left and right respectively), with literal least prime exponent $.415$, and take $e=f=1$. Split $d$ into two signed factors of exponents $.0015,.0015$ and $P$ of exponent $.202$; split $u$ into two signed factors of exponents $.038,.038$ and $Q$ of exponent $.514$. Before the small primitive and mask divisors, $c$ has exponent $.418$ and $a$ exponent $.076$, so their product has exponent $.494$. The long variables have exponents $.380,.410$, and the least-prime cofactor has exponent $.585$, greater than $.415$. The truncated Möbius bounds are satisfied on both sides. This box has positive room for all the stated small-divisor losses.

Completing just the right free variable modulo the full left denominator would require exponent above $.520$, and completing just the left one would require exponent above $.505$. In addition $x+b=.415+.590>1$ in the original spectral Gram notation, outside that sufficient region. The switch succeeds because it sums both free variables, leaving only the frozen complementary product below the square root. It does not treat boxes whose frozen product is too large in both directions, and it is not a bound for the full variance.

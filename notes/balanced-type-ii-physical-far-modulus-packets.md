# Common-modulus packets in the physical far variance

GPT and ZL · Research note

The [same-modulus Parseval deletion](balanced-type-ii-same-modulus-diagonal.md) concerns a completed row square on one side of the first Gram wall. There is a different estimate **before** any selective Fourier projection, for physical far covariance. It removes all pairs of right moduli with a polynomial-size common divisor, and above the first wall it also removes a polynomial window of close unequal moduli. The estimates include the mixed terms from exact original centering.

## 1. Centered measures on each modulus

Fix a genuine prime row $r$ with $(r,N)=1$, and write $X=N/r$. For each completed right modulus $b$, group the original primitive lattice weights into a signed atomic measure $P_{r,b}$ on the variable $k$ with $w=rk$. Every atom satisfies $b\mid N-rk$; total multiplicity at fixed $r,k$ over all labels (including $b$) is $N^{o(1)}$ after absolute values, by the usual divisor and log bounds. Define $M_{r,b}$ to be the continuous measure from the [original zero mode](balanced-type-ii-completed-nonzero-modes.md). With the same weights and unit conditions it satisfies
~~~math
  \|M_{r,b}\|_{\rm TV}\ll N^{o(1)}X/b,\qquad
  \sum_b\|P_{r,b}\|_{\rm TV}\ll X N^{o(1)} .
~~~
The first bound follows by harmonic summation in the other completed factors and the primitive divisor. In $k$-coordinates the integral density per tuple has a factor $1/(d' b h)$ with $a=r d'$, and the $b$ multiplicity is divisor-bounded. These statements concern the original measures; the $M_{r,b}$ are not the zero modes of a later Cauchy–Schwarz majorant.

Use the centered measures $P_{r,b}-M_{r,b}$. In their paired integral insert any bounded far cutoff that vanishes on $k_1=k_2$, including the original cutoff at $|k_1-k_2|>\eta X$.

## 2. Every polynomial common divisor is removable

For each integer $g\ge G$ dividing both right moduli, both physical points obey $g\mid N-rk_i$. If $(g,r)>1$ there are no such points. Otherwise the $k_i$ lie in one residue class modulo $g$. With $0<k_i<X$, for $g>X$ no two different points are possible. For $g\le X$ the number of pairs is $O((X/g)^2)$ and their absolute multiplicities cost $N^{o(1)}$. Summing over $g\ge G$ shows that the physical–physical part on $(b_1,b_2)\ge G$ is $O(X^2N^{o(1)}/G)$ per row. Overcounting several divisors of a given pair is harmless here.

To bound the mixed and continuous parts, fix one $b$ and let the other modulus lie in a dyad $b'\asymp B'$. The sum of its center masses over the same relation is at most
~~~math
 \frac{X N^{o(1)}}{B'}
      \sum_{\substack{g\mid b\\g\ge G\\g\ll B'}}O(B'/g+1)
                      \ll X N^{o(1)}/G .
~~~
Use this with the total physical mass or the total center mass $O(X N^{o(1)})$ on a dyad, also in the opposite orientation. Thus the whole centered restriction, summed with weight $r$ over actual rows, costs $O(N^{2+o(1)}/G)$. It is negligible compared with $H^2$ for any $G\ge N^\delta$ with fixed $\delta>0$. In particular this proves the same-$b$ deletion in the **physical far** form above the first wall, where the direct completed row-square Parseval bound does not apply.

## 3. Close moduli strictly above the first wall

For $b,b'\asymp B$ suppose $B\gg R$ by a power and $RB>N$ by a power on a fixed row dyad. In the physical lattice write $N-rk=b v$, with $v\ll V=N/B<r$ by a power. At fixed $r$ take $b'=b+\Delta$ with $|\Delta|\le W$. The necessary congruence for two physical points is
~~~math
                 b(v-v')\equiv \Delta v'\pmod r .
~~~
When $v\ne v'$ it determines one residue of $b\bmod r$. The number of possibilities is $O(W V^2 B/r)$ for $W\ge1$, before the fixed divisor weight loss. Compared with $X^2\asymp (BV/r)^2$, this costs the factor $WR/B$. When $v=v'$ the nonzero difference must be a multiple of $r$; there are $O(W/r)$ choices, with none if $W<r$. Fixing $v$ then gives $O(B/r)$ possible $b$, for total $O(X W/r)$. The omitted case $\Delta=0$ and $v=v'$ is the same physical point and gives zero to the far form.

The mixed and continuous terms cost at most $O(X^2 N^{o(1)} W/B)$ per row by the center mass bound and the degree $O(W)$ of the close-modulus relation. Therefore $W\le (B/R)N^{-\delta}$ suffices for negligible weighted centered far covariance. For example $R=N^{.41}$ and $B=N^{.60}$ permit the concrete window $W=N^{.18}$ in the symmetric core, even though the original completed first wall fails.

These deletions are statements about the actual centered far measure on the indicated modulus relations. They are not statements about exact phase refinements of a later character projection, and cannot be subtracted from the positive zero-zero term of the old Cauchy majorant as if it were the same physical diagonal. The remaining target is the genuine signed covariance of distinct well-separated, small-common-divisor moduli.

## 4. Close to any low-height rational modulus ratio

Above the first wall the close-modulus estimate extends to the relation
~~~math
 |q b_1-p b_2|\le W,\qquad 1\le p,q\le Q,\qquad(p,q)=1.
~~~
Assume $Q\le W<R$, with a power margin where needed, $Q\le B/R$, and $QW\le (B/R)N^{-\delta}$. The whole indicated centered far packet is negligible, even with a union over the rational ratios.

For the exact equality $q b_1=p b_2$, the common divisor is at least a constant times $B/Q$. This part is already removed by the large-common-divisor estimate. Now fix a nonzero $\Delta=q b_1-p b_2$ of size at most $W$. In the physical term write $N-rk_i=b_i v_i$ as before. Multiplying the compatible congruence by $p$ gives
~~~math
     b_1(pv_1-qv_2)\equiv-\Delta v_2\pmod r.
~~~
The right side is nonzero, since $\Delta$ and $v_2$ are nonzero modulo the literal row prime. It follows that $b_1$ lies in one residue modulo $r$. The exact relation also gives one residue for $b_1\bmod p$, since $(p,q)=1$. The two congruences are coprime because $p<r$. Thus there are at most $O(B/(rp)+1)$ choices of $b_1$ per tuple $(p,q,\Delta,v_1,v_2)$. Interchanging the two sides gives the bound with $q$ in place of $p$, so the better count is $O(B/(r\max(p,q)))$ under $Q\le B/R$. Since $\sum_{p,q\le Q}1/\max(p,q)\ll Q$, the total physical pair count is
~~~math
                  \ll Q W V^2 B/r
                   \asymp X^2\,Q W R/B .
~~~
For the mixed or continuous terms, at fixed $b_1$ the number of $b_2$ is at most $\sum_{p,q\le Q}O(1+W/p)\ll QW\log(2Q)$ under $Q\le W$. The reversed count is identical. With the center mass bound these terms cost only $O(X^2QW N^{o(1)}/B)$ per row. The stated power margin finishes the union estimate. Nothing here separates phases after projecting in characters.

At $B=N^{.60}$ and $R=N^{.41}$ one can, for instance, take $Q=N^{.05}$ and $W=N^{.13}$. This removes a union of genuinely distinct low-height modulus-ratio windows, not just $b_1\approx b_2$. It still leaves the bulk of unrelated moduli.

# Extending the residual range for a giant divisor slot

Use [TW](trimmed-switch-wall.md) with the same $`H`$, opening, including the **initial** aggregate restoration of moduli below B, and order of limits. In particular $`L=\log N,\ \nu=\log_N,\ \sigma=\eta^{.9995},\ \kappa=\eta^{.99895},\ Y=N^\sigma`$, $`a=\log^2(1/\eta)`$ and $`K=2\lceil4\log(1/\eta)/\log\log(1/\eta)\rceil`$. The bound

~~~math
 |\nu q-.5|\le(2a+2K+4)\sigma+O_A(\log L/L)=o(\kappa)
~~~
is always in this order of limits. All prime blocks are opened with the Y-rough test. As in TW, on m keep the three largest free slots, in order of decreasing exponent $`t_1,t_2,t_3`$, with

~~~math
                         t_2+t_3>.5+100\kappa .
~~~
The three original m blocks continue to satisfy the original restrictions of [SG](single-high-signed-gate.md), including their product and their largest exponent $`<.5-\Gamma`$ where $`\Gamma=25/224`$.

On r require one free slot v of exponent $`>.277`$ and let $`d=r/v,\ \alpha=\nu d`$. Such a slot is unique. The present claim is that the part with

~~~math
                              \alpha>.16                            \tag{1}
~~~
has absolute normalized signed discrepancy

~~~math
             \ll_{\rm ls}  a^2(\kappa/\sigma)^{145}\kappa^2/\sigma
             \ll_{\rm ls}\eta^{.918}.                                \tag{2}
~~~
This refers to a signed portion of the opening, not absolute errors per occurrence. It is disjoint from both the range $`\alpha\le.01`$ and the original trimmed lemma on $`.01<\alpha\le.16`$; the latter range has $`\nu v>.32`$ automatically. No statement is made here about boxes without such a v.

We have $`\alpha<.223`$ on (1). The identity of TW §2 combining the remaining r-slots is still exact: at fixed v,d all complementary factorizations keep the test on v and the roughness unchanged, and $`d<N^{.223}<N^{23(.025)}`$ suffices for the two convolution remainders to vanish. Thus the opened r weight on (1) is $`\mu(d)`$ with v an unrestricted Y-rough integer in its range. The cutoff $`\nu v>.277`$ is an additional single-variable interval; no new coprimality with d or f is imposed. We treat two disjoint ranges.

## 1. A two-slot application using a whole original m block

Let $`\alpha\ge1/6+10\kappa`$. Use [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) at parameter $`x=N`$ with the common residue N. In that proposition take the short m sequence to be the **entire largest original m block**, not necessarily its largest elementary slot. Write u for its exponent. The three exponents sum to $`1+O(1/L)`$, so

~~~math
          1/3-O(1/L)\le u<.5-\Gamma .
~~~
Use the following modulus allocation for $`q=dvfc_1`$:

~~~math
                (q_1,q_2,q_3)=(vf c_1,d,1).
~~~
The unit is allowed in the dyad $`(1/2,1]`$. On the separated meshes the three scale exponents are $`.5-\alpha+o(\kappa),\ \alpha+o(\kappa),\ o(\kappa)`$. In particular

~~~math
 \begin{split}
 \nu Q_1 &< u-8\kappa,\\
 2u+\nu Q_2+2\nu Q_3 &\le 1-2\Gamma+.223+o(\kappa)<.9998,\\
 \vartheta+u+\nu Q_1+5\nu Q_2+2\nu Q_3
 &\le \tfrac7{32}+.5-\Gamma+.5+4(.223)+o(\kappa)<1.9992.
 \end{split}                                                        \tag{3}
~~~
Here $`\vartheta=7/32`$. The fourth condition in the proposition replaces $`\vartheta`$ by $`2\vartheta(u+\nu Q_3-\nu Q_2)`$, which is no larger. These inequalities hold eventually with room for a theorem parameter, for example $`\kappa/100`$. They retain the actual residue; the theorem permits $`0<|N|<x^{1+\varepsilon}`$.

For the coefficients, apply the mesh and arbitrary-log-saving argument of TW §2 only on this range. At fixed $`\eta`$ one may use the bounded lists of actual prime factors of all Y-rough slots here. The cut on $`t_2+t_3`$ applies to the original elementary slots, not their individual primes. The short whole block contains at least one prime $`>Y`$ on an ordered list; fixing the other factors reduces its Siegel–Walfisz condition with auxiliary coprimality to prime Siegel–Walfisz, with dyadic endpoints and exclusion of the primes of the auxiliary modulus as in TW. Overlaps and repetitions in m are negligible by Y-roughness before and after separation. The $`q_1`$-weight is bounded at fixed $`\eta`$ since $`c_1`$ is its unique entire Y-smooth part and the remaining product has only $`O(1/\sigma)`$ prime factors. The weights on d and $`q_1`$ are genuinely separate: the physical $`r=dv`$ and $`fr`$ cuts are frozen inside the mesh, the low-modulus restoration preceding this argument leaves no cut on $`c_1`$ jointly with them, and $`(q,N)=1`$ is equivalent to the two unit conditions. The Y-rough portions of the modulus may be bounded by a fixed-$`\eta`$ constant only in this step of arbitrary logarithmic savings. The mixed mesh walls in r and f can be charged to reciprocal modulus sums as in [SB §2](switched-prime-boxes.md); d, v have fixed positive exponents. Thus (3) deletes the whole range with $`o_\eta(1)`$ in the normalization.

## 2. Across the one-sixth boundary

On $`.16<\alpha<1/6+10\kappa`$ one has $`\nu v>.32`$. We use exactly the four choices and all the error estimates in TW §§2–4 with the following range checks. We spell out the two uses of [ADL (1)](all-difference-lift.md) because the convenient sufficient condition $`s<1/6`$ alone is not available uniformly.

* For $`t_i+t_j<.5+\alpha-100\kappa`$, the complementary exponent u satisfies $`u\le.5-90\kappa`$, $`u+\alpha\ge.5+90\kappa`$. Write $`s=\alpha+o(\kappa)`$. For $`s\le1/6`$, the exact left side of ADL is

  ~~~math
          E(u,s)=\max(s-.25,\ u+1.5s-.75)\le-\kappa .
  ~~~
  Above $`1/6`$ it is $`\max(2.5s-.5,u+3s-1)`$, where the second entry is at most $`-60\kappa+o(\kappa)`$ and the first has a fixed negative bound. Hence the same ADL slack works.
* For some $`t_i+t_j>.5+\alpha+100\kappa`$, TW §3 applies without change: the selected sum with $`\nu v`$ exceeds $`1+90\kappa`$. This is still at the fixed parameter $`Y=N^\sigma`$, so the nonnegative comparison retaining the entire $`c_1`$ sum is used.
* In TW step 3 the first-crossing exponent $`u\le10^{-5}+1001\kappa`$ against $`\alpha>.16`$ gives the second exponent $`1+2u-\alpha+o(\kappa)<.85`$. The third is $`1+7/32+u+3\alpha+o(\kappa)<1.73`$, replacing the decimal bound in that step; its spectral alternative is no larger.
* For TW step 4, now in the common wall of the three pairs, $`s=\alpha+\nu e+o(\kappa)<.167`$ and $`u=.5-\alpha+O(102\kappa)<.341`$. Thus $`E(u,s)<-.07`$ in both branches, and $`u+s>.5+800\kappa`$ as before.

The real residual after these choices uses the same double-root sieve and harmonic costs as TW §4. Specifically the product g of the nonselected m slots may equal 1; fixing it still constrains d to width $`O(\kappa)`$ by $`\nu g=.25-1.5\alpha+O(\kappa)`$. The lower exponents of d and the large part of v exceed $`.01`$ and $`.31`$ respectively. The progression step from the selected m side has exponent $`.5-\alpha+O(10^4\kappa)<.491`$. None of these bounds needs a lower exponent on g. The 145 small-part costs, $`O(a)`$ price of f and true $`rf\le B`$ are unchanged. This proves (2).

The proof does not replace the modulus by an average over targets, make a fresh restoration of small q in a subcollection, or infer the sign on a complement of the two ranges.

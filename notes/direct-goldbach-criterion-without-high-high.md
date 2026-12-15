# A direct criterion with no high-rank × high-rank correlation

Use the symmetrized half-line bracket from the [linear-weight bilateral result](../papers/gpt-zl-bilateral-linear-correlation/paper.md). Let $`A=U_1`$, $`E=A-P`$, $`g=[P,P]`$, and $`S=E_2`$ (the weight $`2t`$ on a genuine semiprime with smaller angle $`t`$). Write
$$
          C=E-S,\qquad C^\circ=C\,1_{\{k<400,\ \eta\ge10^{-130}\}}
$$
with rank $`k`$ and smallest angle $`\eta`$. The following pointwise estimate has a completely explicit cutoff error:
$$
 \boxed{\quad
 \left|g-
   \bigl([S,S]+[S-P,C^\circ]-(4\log2-2)\bigr)\right|
                         \le 7.8\cdot10^{-9}+o(1).\quad} \tag{1}
$$
In particular a uniform lower bound
$$
                      [S,S]+[S-P,C^\circ]\ \ge\ .772588731
$$
for all sufficiently large even targets would give true Goldbach positivity, with a fixed positive margin. It has not been proved. This criterion contains **no prime × prime** and **no high-rank × high-rank** test. Its tradeoff is that it retains a prime × finite higher-even-rank term, whereas the purely composite versions use two composite arms.

## Proof

The bilateral identity gives $`g=[E,E]+o(1)`$. Bilinearity and reflection symmetry give
$$
 \begin{aligned}
 [E,E]&=[S,S]+[S,C]+[E,C],\\
 [E,C]&=[A,C]-[P,C]=2d(C)-[P,C]+o(1).
 \end{aligned}
$$
For the last transfer, first fix a compact rank and face cutoff in $`C`$ and use the one-ended compact prime-product transfer. Then remove the cutoff using the bilateral absolute estimates ($`|C|\le |A|`$), and absolute convergence of its angular mass. This step does not amount to estimating $`[C,C]`$ or assigning it a sign.

For the uncut angular scalar, $`d(S)=2\log2`$ by the semiprime integral. Here is a direct calculation of $`d(E)=1`$. In the exponential representation of the [rank-four mass calculation](rank-four-mixed-elimination-goldbach-criterion.md#exact-constant-and-numerical-target), the sine transform at each labelled slot is $`\arctan u`$. For even rank $`k\ge2`$ the result is
$$
       d_k(E)=\frac{(-1)^{k/2+1}}{\pi k!}
                 \int_0^\infty(2\arctan u)^k\frac{du}{u^2}.
$$
Absolute rank convergence in this signed series also follows directly from boundedness of $`2\arctan u`$, and the angular integrals of $`|E|`$ are summable by the [marked tail bound](linear-semiprime-uncut-marked-rank-tail.md). Summing the cosine expansion yields
$$
 d(E)=\frac1\pi\int_0^\infty(1-\cos(2\arctan u))\frac{du}{u^2}
     =\frac1\pi\int_0^\infty\frac{2\,du}{1+u^2}=1 .
$$
Consequently $`2d(C)=2-4\log2`$. Thus, before truncation, $`g=[S,S]+[S-P,C]-(4\log2-2)+o(1)`$.

Now the error after the displayed cutoff of $`C`$ is bounded by
$$
       |[S-P,C-C^\circ]|\le [S+P,|C-C^\circ|]
          \le7.8\cdot10^{-9}+o(1)
$$
by the [explicit pointwise rank and face bound](linear-semiprime-uncut-marked-rank-tail.md). It is important that this uses the actual joint price on the semiprime or prime arm, not an unweighted one-arm Cauchy bound at the wrong scale. Finally $`4\log2-2+7.8\cdot10^{-9}<.772588731`$. The inequality proposed above is therefore sufficient without treating any unknown higher-rank reflection as a positive quantity.


## A balanced version with an unweighted semiprime test

There is a convenient centering that removes the displayed constant instead of treating it as a target. Let $`Z`$ be the **indicator** of squarefree semiprimes with smaller angle at least $`1/(1+e)`$. Then
$$
 d(Z)=\int_{1/(1+e)}^{1/2}\frac{dt}{t(1-t)}=1=d(P).
$$
Put $`E^\circ=E1_{\{k<400,\eta\ge10^{-130}\}}`$ as in the uncut tail note and $`V=E^\circ-Z`$. The supports of $`Z`$ and of its two factors lie entirely inside the compact truncation. The rank-two values on this support have $`E_2=2t>1/2`$, so $`|V|\le |E|`$ pointwise and $`P+Z\le2|A|`$.

Expand using $`Z`$ as the low arm, rather than $`S`$. Since $`d(E-Z)=0`$, the compact linear transfer and the bilateral tails give $`[E,E-Z]=-[P,E-Z]+o(1)`$. Hence
$$
                     g=[Z,Z]+[Z-P,V]+[Z-P,E-E^\circ]+o(1).
$$
The usual short Selberg root with cutoff exponent $`a<1/4`$ has value one both on primes and on the support of $`Z`$, because the latter least angle exceeds $`1/4`$. Its square therefore gives $`[P+Z,X]\le4d(X)+o(1)`$ for compact nonnegative $`X`$, extending to $`|E-E^\circ|`$ by the bilateral absolute truncation. This is the same short-square calculation as the joint price with the diagonal correction $`w=0`$, then letting $`a\uparrow1/4`$. In the marked tail proof the constant $`7.8\cdot10^{-9}`$ was obtained by multiplying the angular bounds by $`4.22`$. Using $`4`$ instead yields
$$
                 \big|g-[Z,Z]-[Z-P,V]\big|
                         \le7.4\cdot10^{-9}+o(1).
$$
So, for instance, showing $`[Z,Z]+[Z-P,V]\ge10^{-8}`$ on every sufficiently large even target would suffice. The small numerical threshold results from this **exact centering** and the explicit tail bound; it says nothing about how close the actual signed statistic is to zero. Both arithmetic tests have one arm of rank at most two. The true sign of their sum remains open.

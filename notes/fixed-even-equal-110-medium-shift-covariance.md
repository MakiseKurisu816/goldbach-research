# A fixed-even medium-shift criterion for the original .110 pair

**GPT and ZL.** Take the genuine original $P,H_b$ with $b=.110$, original central radial weights, and $M=M_N$. Use the [short wheel projection](../papers/gpt-zl-binary-flat-main-short-hybrid-wheel/README.md) and the [auxiliary cell estimates](../papers/gpt-zl-binary-flat-main-positive-proportion-cells/README.md) with exponent $.17$. Physical interval lengths are comparable to $h=N^{.17}$, classes use one wheel $Q=N^{o(1)}$, and there are $\nu\asymp(N/h)g_Q(N)$ compatible cells. No average over even targets is taken.

For a compatible cell $C$ and its reflection $C^*$, write
$$
 G_C(n)=(P(n)-\overline P_C)(H_b(N-n)-\overline H_{C^*}),\qquad D_C=\sum_{n\in C}G_C(n).
$$
The bars are literal means over all positions in the appropriate cell. The projection gives $\sum_C D_C=[P,H_b]-(I_H+o(1))M$. The arrays $G_C$ are uniformly bounded and $\sum_C\sum_{n\in C}|G_C(n)|\ll M$: expand the absolute value by the triangle inequality. In one cell the genuine joint nonnegative two-root sieve cap is $O(M/\nu)$. The product of the two one-arm counts divided by $|C|$ has the same upper by the one-arm sieve and compatible wheel normalization. These give the absolute-mass bound, not cancellation.

Let $R=h/(\log N)^4$. Expand the exact square $\sum_C D_C^2$ as ordered pairs in the same $C$. Every shift $r$ is divisible by $Q$. For each $n$ there are at most $2R/Q+1$ positions $n+r$ with $|r|\le R$. The absolute total of these terms, including the diagonal, is $O(M(R/Q+1))=o(M^2/\nu)$: after division by $M^2/\nu$ use $g_Q(N)\le Q$, $\mathfrak S(N)\gg1$, $M\asymp\mathfrak S(N)N/(\log N)^2$ to obtain $O((\log N)^{-2}+Q(\log N)^2/h)$.

Consequently the genuine same-target statistic
$$
 \mathcal C_R(N)=\sum_C\sum_{\substack{r\equiv0\pmod Q\\|r|>R}}\ 
 \sum_{\substack{n\in C\\n+r\in C}}G_C(n)G_C(n+r)
$$
equals $\sum_C D_C^2+o(M^2/\nu)$, with no shifts beyond a fixed multiple of $h$. On hypothetical no-pair targets the established necessity $\sum_C D_C\ge .29850M$ and Cauchy's inequality give $\mathcal C_R(N)\ge(.08910225-o(1))M^2/\nu$.

Conversely, a uniform actual upper $\mathcal C_R(N)\le .0840M^2/\nu+o(M^2/\nu)$ would yield $\sum_C D_C\le(\sqrt{.0840}+o(1))M<.29M$ with fixed slack. By the unchanged principal coefficient and the inherited adjustable errors this would meet the original .29 criterion. This sufficient upper is not proved. The relevant average is over nonzero medium shifts of locations within one fixed even target; shifting the target itself is not a substitute. The statistic is a fourth-order test on the genuine two-arm centered arrays, not a product of one-arm residue counts.

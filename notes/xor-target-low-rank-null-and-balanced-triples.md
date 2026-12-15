# The positive XOR target does not force Goldbach: a low-rank comparison

Keep the full ordered bracket of the [signed XOR estimate](nonradial-short-selberg-square.md#the-signed-xor-probe). The recent [arithmetic result](signed-xor-credit-logarithmic-exceptional-set.md) established the sufficient discriminator $`[J,T_5]+[R,T_3+T_6]\ge .185744`$ for the *opposite-parity* comparison off a sparse exceptional set. This note asks a stronger logical question: what would a proof of this inequality on **every** target accomplish?

## A different null already clears both discriminator thresholds

Use the [existing rank-four profile coupling](two-arm-profile-zero-coupling.md) with least angle $`0<\delta\le1/40`$. In the full ordered normalization its prediction is
$$
 [F,H]_{\rm null}=2d_\delta(F)d_\delta(H)-2K(F)K(H),
 \qquad K(P)=-1,\quad |K|\le\mu_\delta ,
$$
where $`K(F)=\int F\,dK`$ and $`K`$ is supported on ranks one through four. In particular the model has $`[P,P]_{\rm null}=0`$, and it agrees exactly with the product comparison on every pair with at least one rank-five-or-higher endpoint.

Use only the nonnegative contributions $`[P,T_5]`$ and $`[R,T_6]`$. Both are unchanged by $`K`$, so in this model
$$
 \begin{aligned}
 [J,T_5]_{\rm null}+[R,T_3+T_6]_{\rm null}
 &\ge 2d_\delta(T_5)+2d_\delta(R)d_\delta(T_6)\\
 &=\frac1{10}+\frac{28}{225}+O(\delta)
   =\frac{101}{450}+O(\delta)>.2244
 \end{aligned}
$$
at the actual floor $`10^{-30}`$. Here the [explicit cutoff estimates](signed-xor-dyadic-mean-and-parity-separation.md#numerical-margins-and-scope) are more than sufficient. The margin above the requested $`.185744`$ exceeds $`.03865`$. There is also no necessity for this model to fall below the signed threshold used against strict opposite parity: since $`K(T)=K(T_3)`$ and $`|K(F)|\le d_\delta(|F|)`$,
$$
 [R,T]_{\rm null}
 \ge -10^{-28}-2(28/15)(1/60)
 >-.063>-.2488.
$$
This last bound concerns the threshold only; it does not assert that this model matches an arbitrarily narrow estimate around the exact arithmetic mean.

Thus even eliminating **all** exceptions to the old joint threshold would not eliminate every known zero-prime-pair profile coupling. This is a restriction on what these observations can prove, not an arithmetic counterexample. No nearly exact measured arithmetic data are being replaced by this model.

## A low-rank test with a known separation of one half

Let $`B`$ select three squarefree prime factors, each with log angle strictly below $`1/2`$ and above $`\delta`$. This is the $`R_3`$ test in the [rank-four coupling note](two-arm-profile-zero-coupling.md#4-what-the-alteration-changes). Its half-cutoff identity and the divisor invisibility of $`K`$ give $`K(B)=-1/2`$, exactly: the prime coefficient is one, the balanced rank-three coefficient is minus two, and the higher odd-rank component has zero $`K`$-mass. The floor does not alter the identity on the support of $`K`$. It follows that
$$
 [B,B]_{\rm null}=2d_\delta(B)^2-\tfrac12 .
$$
The uncut angular mass has a simple closed form. Change variables $`u_i=1-2t_i`$ in the balanced triangle, so $`\sum u_i=1`$ and $`u_i>0`$. Then by symmetry and $`\sum(1-u_i)=2`$,
$$
 d_0(B)=\frac13\int_{\sum u_i=1}\frac{du_1du_2}{(1-u_1)(1-u_2)(1-u_3)}
 =\frac12\int_0^1\frac{-\log u}{1-u}\,du
 =\frac{\pi^2}{12}.
$$
For a least angle $`x<\delta<1/4`$, integrating the other two ordered coordinates gives the loss
$$
 0\le d_0(B)-d_\delta(B)=\int_0^\delta
       \frac{-\log(1-2x)}{x(1-x)}\,dx\le 3\delta
$$
at the stated floor (the bound holds, for example, for $`\delta\le1/40`$). Thus the product reference is about $`1.352904042`$ and the null is about $`.852904042`$, with the latter at most $`\pi^4/72-1/2<.852905`$. A genuine pointwise lower bound $`[B,B]\ge .852905`$ would rule out this **particular** remaining coupling. It is a test on the same fixed reflected line, not on disjoint intervals or separate targets. No such pointwise arithmetic lower bound has been proved here.

## Why the absolute minor-arc error does not close the pointwise test

For any fixed nonzero nonnegative rectangular minorant of $`B`$ with fixed spatial cutoff, write $`b_X`$ for its sequence and $`L=\log X`$. One-variable PNT gives $`\sum b_X\gg X/L`$. Its fixed finite rank support has cardinality $`O(X/L)`$, again by the one-variable compact prime-product count. Hence $`\sum b_X^2\gg X/L`$ by Cauchy. The [major-arc formula for prime-product boxes](signed-xor-almost-all-parity-separation.md#major-arcs-compute-the-continuous-densities-before-the-limit), with $`Q=L^K`$ for fixed $`K`$, bounds the major-arc square integral by
$$
 O\left(\frac{X}{L^2}\sum_{q\le Q}\frac{\mu(q)^2}{\varphi(q)}\right)
 =O_K(X\log L/L^2).
$$
Indeed the continuous Fourier integral decays as $`X/(1+X|\beta|)`$ and there are $`\varphi(q)`$ numerators for each denominator. The summatory bound follows from $`n/\varphi(n)=\sum_{d\mid n}\mu(d)^2/\varphi(d)`$ and convergence of $`\sum_d\mu(d)^2/(d\varphi(d))`$. By Parseval the absolute minor-arc integral for the square is therefore $`\gg X/L`$, compared with a natural arithmetic scale of $`C_N X/L^2`$. The ratio diverges uniformly here since $`C_N\ll\log L`$, by splitting its prime product at $`L`$ and using the prime harmonic estimate on the first part. Thus the triangle inequality cannot deliver the needed pointwise bound. A new argument must use cancellation of the **signed** minor-arc coefficient, or establish a pointwise lower bound by a different arithmetic method.

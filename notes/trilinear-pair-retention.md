# Retaining the pair density in the trilinear estimate

Use [TL](trilinear-variable-lift.md) throughout. The conclusion TL (2), with the same hypotheses on the coefficients, holds with TL (1) relaxed to

~~~math
 \begin{split}
 &|\log_X Q-.5|\le\epsilon,\qquad .5+\kappa\le u\le .612,\\
 &2u-1+\kappa\le l_*,\qquad
                   u/2+1.5l_*\le .640625-\kappa .                   \tag{1}
 \end{split}
~~~
Here $`0<\kappa<10^{-4}`$, $`0<\epsilon<\kappa/10^4`$ as before. In particular $`l_*\le .261`$, $`\log_X K>.238`$ eventually, $`FH/L\le X^{-\kappa+o(1)}`$, $`H^2/K\ll X^{-.013+3\epsilon}`$. In the application where $`k=\log_X K`$ and $`u=k+l_*+o(1)`$, the last condition asks for fixed slack in $`k+4l_*<1.28125`$. This still cannot be applied with just two original prime slots on the terminal triple above $`\Gamma=25/224`$. Indeed the smallest possible such $`k+4l_*`$ there is bounded below by $`u_2+4u_1=(.5+\gamma)+3u_1+O(1/\log N)\ge .5+7\gamma+O(1/\log N)`$.

## 1. Keeping the common residue on the pair

Use TL §§2–3 through (5); the minor numerical changes to (3) are as just noted. Put $`\lambda=(1-\vartheta)/2`$ where $`\vartheta=7/32`$. Fix f and b, and abbreviate $`B=B_f=fb`$, $`A'=|a|/b`$. On every dyad the coefficient of the signed difference $`n=h_1l_2-h_2l_1`$ satisfies

~~~math
              \|b\|_2\ll H\sqrt{1+H(l_1,l_2)/L}
~~~
for each ordered pair, by the same multiplicity bound as in TL (6). We claim

~~~math
 \sum_{\substack{l_1,l_2\sim L\\ l_1\equiv l_2\bmod B\\(l_1l_2,B)=1}}
       (l_1l_2,A')^\lambda \|b\|_2
            \ll X^{o(1)}H\left(L^2/B+L\sqrt H\right).               \tag{2}
~~~
The second term need not be negligible at each f and b separately.

First note that on any scale $`L_0\ge B`$ the sum of just $`(l_1l_2,A')^\lambda`$ with those conditions is $`\ll X^{o(1)}L_0^2/B`$ on that scale. Indeed TL (9)'s divisor count with $`\lambda`$ in place of $`1-\vartheta`$ costs $`O(L_0^2/B+L_0)`$ per divisor choice since $`2\lambda<1`$. For distinct $`l_1,l_2`$ their gcd g is coprime to B and divides the difference divided by B, so $`g\le L/B`$. Divide the pair by g and use the count at scale $`L/g`$, dropping the coprimality between the two reduced variables. The gcd multiplier is bounded using $`(g^2v_1v_2,A')^\lambda\le (g,A')^{2\lambda}(v_1v_2,A')^\lambda`$. The term from the extra square root $`\sqrt{Hg/L}`$ costs at most

~~~math
  X^{o(1)}\frac{L^2}{B}\sqrt{H/L}\sum_g \frac{(g,A')^{2\lambda}}{g^{3/2}}
                    \ll X^{o(1)}L^2/B
~~~
before multiplying by H. The g sum is $`\ll \sum_{d\mid A'}d^{2\lambda-3/2}\ll X^{o(1)}`$. On equal pairs the sum of $`(l^2,A')^\lambda`$ is $`\ll X^{o(1)}L`$ by the analogous divisor expansion, and $`(1+H)^{1/2}\ll\sqrt H`$. This proves (2).

## 2. Short dyads without any counting loss

It remains essential to compensate for small $`M,D'`$ in the Bessel transform; (2) alone does not do so. Write $`\rho_M=M/(BL)`$ and $`\rho_D=D'/(HL)`$ as in TL. For exceptional Maass forms put

~~~math
          Y_m=\max(2,\rho_M^{-1}),\qquad
          Y_n=\max(2,\rho_D^{-1}),\qquad
                               t=|\Im t_\pi|\le\vartheta/2 .
~~~
The exceptional transform is bounded by $`X^{o(1)}(1+Z^{2t})`$. Since $`Z^2\ll X^{1+o(1)}/(A\rho_M\rho_D)`$, it is

~~~math
        \ll X^{o(1)}\max(1,X/A)^{\vartheta/2}Y_m^t Y_n^t .
~~~
Cauchy on the two spectral sums therefore uses their respective squared weights $`Y_m^{2t},Y_n^{2t}`$. Apply [L, Theorem 9.1](https://arxiv.org/pdf/2309.08522#page=35) at infinity for the first leg. Here $`Y_m M/z\ll X^\epsilon B/L\ll1`$ by TL (3) and $`b\le HX^{2\epsilon}`$. For the second leg use exactly TL §4 through (8), since the weights are constant on each eigenspace and unchanged by Fricke and oldspace completion. Apply that same theorem at infinity to the resulting sequence of length $`D'/j`$; $`Y_n D'/(jz)\ll H/L\ll1`$. At the unit dyad the same replacement by 2 and 4 as in TL is allowed. This proves the estimate TL §5 per pair with **no** $`(\rho_M\rho_D)^{-\vartheta/2}`$ loss. The regular transforms are unchanged.

Consequently the nonzero frequencies away from the diagonal in the square are bounded by

~~~math
 \begin{split}
  &X^{\vartheta/2+12\epsilon+o(1)}
       \sum_f \frac U{fb}\sqrt{fbL}\ H
                    \left(\frac{L^2}{fb}+L\sqrt H\right)\\
  &\qquad\ll X^{\vartheta/2+13\epsilon+o(1)}
       U L^{5/2} H F^{-1/2}.
 \end{split}
~~~
Here we used $`F/(\log X)^{O(1)}\le f\le F`$ on the original difference range, and $`F\sqrt H/L\le1`$. Relative to TL (4) this gives exponent at most

~~~math
                    u/2+1.5l_*-.75+\vartheta/2+14\epsilon+o(1),
~~~
sufficient by (1). The other terms and the last Cauchy square root are as in TL. This proves the asserted strengthening, without treating a typical prime-level multiplier as a unit by default.


# Actual one-arm energy of the even ranks, and a low-frequency obstruction

This note concerns the linear weight $`A=U_1`$ from the [bilateral identity](../papers/gpt-zl-bilateral-linear-correlation/paper.md), $`E=A-P`$ and the rank-four-deleted weight $`B`$ from the [direct Goldbach criterion](rank-four-mixed-elimination-goldbach-criterion.md). Its first two sections are **unconditional**. Its final low-frequency statement uses Dirichlet GRH for prime progressions. All the energies quantified here are one-variable energies over actual integers. They are not lower bounds on the reflected pair sum at a single even target.

For a fixed interval $`I_N=[cN,bN]`$ with $`0<c<b\le1`$, write $`L=\log N`$. Then
$$
 \frac{L}{|I_N|}\sum_{m\in I_N}E(m)^2\longrightarrow 1.
$$
Of this limiting energy, the semiprimes account for $`4\log2-2=.7725887222\ldots`$, rank four for $`.1376012114\ldots`$, and the **entire even rank at least six** for only $`.0898100663\ldots`$. These limits also hold with a fixed smooth compact radial weight and the corresponding interval length replaced by its integral times $`N`$. In particular they refer to the true, unweighted-by-sieve integer rows, not a product model for the two arms.

## Exact angular squares by rank

Let $`a_k=d(A^2 1_{\mathrm{rank}\ k})`$ for even $`k\ge2`$ in the uncut angular measure. On arbitrary positive lengths $`u_i`$, the homogeneous degree-one linear weight admits the sine representation
$$
 A=\frac{(-1)^{k/2+1}2^k}{\pi}
                    \int_0^\infty\prod_{i=1}^k\sin(tu_i)\frac{dt}{t^2}.
$$
This is obtained by expanding $`|x|=(2/\pi)\int_0^\infty(1-\cos tx)\,dt/t^2`$ in the alternating sign sum. As in the [rank-four mass calculation](rank-four-mixed-elimination-goldbach-criterion.md#exact-constant-and-numerical-target), angular integration may be computed by exponential integration over the orthant, with the factorial weight for the labelled slots. For the square the radial integral is $`\int_0^\infty s e^{-s}\,ds=1`$. The exchanges at fixed rank are legitimate since the absolute one-slot sine products yield at most logarithmic growth in the Fourier variables and linear vanishing when one variable goes to zero. Use
$$
 \int_0^\infty e^{-x}\sin(ux)\sin(vx)\frac{dx}{x}
     =\frac14\log\frac{1+(u+v)^2}{1+(u-v)^2}=\frac H4 .
$$
Summing the even coefficients gives, for real $`0\le z\le1`$,
$$
 \sum_{k\ge2,\ k\ {\rm even}}a_k z^k
   =\frac1{\pi^2}\int_{u,v>0}
             \frac{\cosh(zH)-1}{u^2v^2}\,du\,dv .
$$
At $`z=1`$ the integrand, before $`1/\pi^2`$, is $`8/[(1+(u+v)^2)(1+(u-v)^2)]`$. Changing to the sum and difference of $`u,v`$ gives total integral $`\pi^2`$, so $`\sum a_k=1`$.

For precise rank coefficients, set $`u+v=\tan\alpha`$, $`u-v=\tan\beta`$. At $`z=1`$, the normalized density of $`(\alpha,|\beta|)`$ is that of the two order statistics of independent uniform angles on $`[0,\pi/2]`$. The variable $`h=\log(\cos|\beta|/\cos\alpha)`$ has density $`(8/\pi^2)\operatorname{atanh}(e^{-h})`$: for a uniform angle, $`-\log\cos\Theta`$ has density $`2/(\pi\sqrt{e^{2x}-1})`$ and one integrates the density of the difference. The general integrand relative to $`z=1`$ is $`(\sinh(zh)/\sinh h)^2`$. Expanding the two nonnegative series gives
$$
 a_k=\frac{2^{k+4}}{\pi^2}
      \sum_{m\ge1,\ n\ge0}\frac{m}{(2n+1)(2m+2n+1)^{k+1}}
       \quad(k\ge2\ \mathrm{even}).
$$
Equivalently the inner numerator at $`j=m+n`$ is $`(j+1/2)\sum_{n=0}^{j-1}(2n+1)^{-1}-j/2`$. This also gives $`a_{k+2}\le (4/9)a_k`$. Direct one-dimensional integration gives $`a_2=4\log2-2`$; the series for $`a_4`$ has an elementary tail bound by $`O(\sum_{j>J}(1+\log j)/j^4)`$ after truncating at $`j=J`$.

## From angular squares to genuine integer squares

Put $`Q=\sqrt N`$ and define
$$
 D_q(m)=\sum_{d\mid m}\mu(d)\bigl(\log(q/d)\bigr)_+,\qquad
 T_q(m)=\sum_{d\mid m,\ d\le q}\mu(d).
$$
Here the reuse of $`q`$ is a real cutoff, not a residue modulus. The integer estimates needed are
$$
 \sum_{m\in I_N}D_Q(m)^2=|I_N|(\log Q+o(L)),\qquad
 \sum_{m\le X}T_y(m)^2\ll X\quad(y\le\sqrt X).
 \tag{1}
$$
For verification, expand the squares over divisors. The counting error is $`O(Q^2)`$ or $`O(y^2)`$, respectively, since $`\sum_{d\le q}(1+\log(q/d))\ll q`$. The divisible-density Gram form, by expanding the gcd, is
$$
 \sum_{r\le q}\frac{\mu(r)^2\varphi(r)}{r^2}
 \left|\sum_{\substack{k\le q/r\\(k,r)=1}}
                \frac{\mu(k)}k\,w\!\left(\frac q{rk}\right)\right|^2,
$$
where $`w=1`$ or $`\log`$. The [classical zeta zero-free region](https://people.math.harvard.edu/~elkies/M229.18/free.pdf) and partial summation give the unconstrained inner harmonic sums with main values respectively zero and one, and error $`O((1+\log Y)^{-2})`$ at cutoff $`Y`$. The constant one for the logarithmic weight is also the first coefficient of $`1/\zeta(1+s)=s+O(s^2)`$. Remove # Actual one-arm energy of the even ranks, and a low-frequency obstruction

This note concerns the linear weight $`A=U_1`$ from the [bilateral identity](../papers/gpt-zl-bilateral-linear-correlation/paper.md), $`E=A-P`$ and the rank-four-deleted weight $`B`$ from the [direct Goldbach criterion](rank-four-mixed-elimination-goldbach-criterion.md). Its first two sections are **unconditional**. Its final low-frequency statement uses Dirichlet GRH for prime progressions. All the energies quantified here are one-variable energies over actual integers. They are not lower bounds on the reflected pair sum at a single even target.

For a fixed interval $`I_N=[cN,bN]`$ with $`0<c<b\le1`$, write $`L=\log N`$. Then
$$
 \frac{L}{|I_N|}\sum_{m\in I_N}E(m)^2\longrightarrow 1.
$$
Of this limiting energy, the semiprimes account for $`4\log2-2=.7725887222\ldots`$, rank four for $`.1376012114\ldots`$, and the **entire even rank at least six** for only $`.0898100663\ldots`$. These limits also hold with a fixed smooth compact radial weight and the corresponding interval length replaced by its integral times $`N`$. In particular they refer to the true, unweighted-by-sieve integer rows, not a product model for the two arms.

## Exact angular squares by rank

Let $`a_k=d(A^2 1_{\mathrm{rank}\ k})`$ for even $`k\ge2`$ in the uncut angular measure. On arbitrary positive lengths $`u_i`$, the homogeneous degree-one linear weight admits the sine representation
$$
 A=\frac{(-1)^{k/2+1}2^k}{\pi}
                    \int_0^\infty\prod_{i=1}^k\sin(tu_i)\frac{dt}{t^2}.
$$
This is obtained by expanding $`|x|=(2/\pi)\int_0^\infty(1-\cos tx)\,dt/t^2`$ in the alternating sign sum. As in the [rank-four mass calculation](rank-four-mixed-elimination-goldbach-criterion.md#exact-constant-and-numerical-target), angular integration may be computed by exponential integration over the orthant, with the factorial weight for the labelled slots. For the square the radial integral is $`\int_0^\infty s e^{-s}\,ds=1`$. The exchanges at fixed rank are legitimate since the absolute one-slot sine products yield at most logarithmic growth in the Fourier variables and linear vanishing when one variable goes to zero. Use
$$
 \int_0^\infty e^{-x}\sin(ux)\sin(vx)\frac{dx}{x}
     =\frac14\log\frac{1+(u+v)^2}{1+(u-v)^2}=\frac H4 .
$$
Summing the even coefficients gives, for real $`0\le z\le1`$,
$$
 \sum_{k\ge2,\ k\ {\rm even}}a_k z^k
   =\frac1{\pi^2}\int_{u,v>0}
             \frac{\cosh(zH)-1}{u^2v^2}\,du\,dv .
$$
At $`z=1`$ the integrand, before $`1/\pi^2`$, is $`8/[(1+(u+v)^2)(1+(u-v)^2)]`$. Changing to the sum and difference of $`u,v`$ gives total integral $`\pi^2`$, so $`\sum a_k=1`$.

For precise rank coefficients, set $`u+v=\tan\alpha`$, $`u-v=\tan\beta`$. At $`z=1`$, the normalized density of $`(\alpha,|\beta|)`$ is that of the two order statistics of independent uniform angles on $`[0,\pi/2]`$. The variable $`h=\log(\cos|\beta|/\cos\alpha)`$ has density $`(8/\pi^2)\operatorname{atanh}(e^{-h})`$: for a uniform angle, $`-\log\cos\Theta`$ has density $`2/(\pi\sqrt{e^{2x}-1})`$ and one integrates the density of the difference. The general integrand relative to $`z=1`$ is $`(\sinh(zh)/\sinh h)^2`$. Expanding the two nonnegative series gives
$$
 a_k=\frac{2^{k+4}}{\pi^2}
      \sum_{m\ge1,\ n\ge0}\frac{m}{(2n+1)(2m+2n+1)^{k+1}}
       \quad(k\ge2\ \mathrm{even}).
$$
Equivalently the inner numerator at $`j=m+n`$ is $`(j+1/2)\sum_{n=0}^{j-1}(2n+1)^{-1}-j/2`$. This also gives $`a_{k+2}\le (4/9)a_k`$. Direct one-dimensional integration gives $`a_2=4\log2-2`$; the series for $`a_4`$ has an elementary tail bound by $`O(\sum_{j>J}(1+\log j)/j^4)`$ after truncating at $`j=J`$.

## From angular squares to genuine integer squares

Put $`Q=\sqrt N`$ and define
$$
 D_q(m)=\sum_{d\mid m}\mu(d)\bigl(\log(q/d)\bigr)_+,\qquad
 T_q(m)=\sum_{d\mid m,\ d\le q}\mu(d).
$$
Here the reuse of $`q`$ is a real cutoff, not a residue modulus. The integer estimates needed are
$$
 \sum_{m\in I_N}D_Q(m)^2=|I_N|(\log Q+o(L)),\qquad
 \sum_{m\le X}T_y(m)^2\ll X\quad(y\le\sqrt X).
 \tag{1}
$$
For verification, expand the squares over divisors. The counting error is $`O(Q^2)`$ or $`O(y^2)`$, respectively, since $`\sum_{d\le q}(1+\log(q/d))\ll q`$. The divisible-density Gram form, by expanding the gcd, is
$$
 \sum_{r\le q}\frac{\mu(r)^2\varphi(r)}{r^2}
 \left|\sum_{\substack{k\le q/r\\(k,r)=1}}
                \frac{\mu(k)}k\,w\!\left(\frac q{rk}\right)\right|^2,
$$
where $`w=1`$ or $`\log`$. The [classical zeta zero-free region](https://people.math.harvard.edu/~elkies/M229.18/free.pdf) and partial summation give the unconstrained inner harmonic sums with main values respectively zero and one, and error $`O((1+\log Y)^{-2})`$ at cutoff $`Y`$. The constant one for the logarithmic weight is also the first coefficient of $`1/\zeta(1+s)=s+O(s^2)`$. (k,r)=1`$ by convolution with $`d\mid r^\infty`$ of weight $`1/d`$. In the squared Gram error, Cauchy uses $`\sum_{d\mid r^\infty}1/d=r/\varphi(r)`$; putting $`n=rd`$ then bounds the total error-square by
$$
 \sum_{n\le q}\frac1{n(1+\log(q/n))^4}\ll1,
$$
since $`r=\operatorname{rad}(n)`$ on the support. In the logarithmic case the main coefficient is $`r/\varphi(r)`$. Extending its $`d`$ sum past $`q/r`$ costs $`O(1)`$ in the same squared norm: majorize the cutoff by $`(rd/q)^{1/2}`$, and use
$$
 \sum_{r\le q}r^{-1/2}\prod_{p\mid r}(1-p^{-1/2})^{-1}\ll\sqrt q .
$$
The latter follows by expanding over squarefree divisors with local factor $`O(p^{-1/2})`$ and using # Actual one-arm energy of the even ranks, and a low-frequency obstruction

This note concerns the linear weight $`A=U_1`$ from the [bilateral identity](../papers/gpt-zl-bilateral-linear-correlation/paper.md), $`E=A-P`$ and the rank-four-deleted weight $`B`$ from the [direct Goldbach criterion](rank-four-mixed-elimination-goldbach-criterion.md). Its first two sections are **unconditional**. Its final low-frequency statement uses Dirichlet GRH for prime progressions. All the energies quantified here are one-variable energies over actual integers. They are not lower bounds on the reflected pair sum at a single even target.

For a fixed interval $`I_N=[cN,bN]`$ with $`0<c<b\le1`$, write $`L=\log N`$. Then
$$
 \frac{L}{|I_N|}\sum_{m\in I_N}E(m)^2\longrightarrow 1.
$$
Of this limiting energy, the semiprimes account for $`4\log2-2=.7725887222\ldots`$, rank four for $`.1376012114\ldots`$, and the **entire even rank at least six** for only $`.0898100663\ldots`$. These limits also hold with a fixed smooth compact radial weight and the corresponding interval length replaced by its integral times $`N`$. In particular they refer to the true, unweighted-by-sieve integer rows, not a product model for the two arms.

## Exact angular squares by rank

Let $`a_k=d(A^2 1_{\mathrm{rank}\ k})`$ for even $`k\ge2`$ in the uncut angular measure. On arbitrary positive lengths $`u_i`$, the homogeneous degree-one linear weight admits the sine representation
$$
 A=\frac{(-1)^{k/2+1}2^k}{\pi}
                    \int_0^\infty\prod_{i=1}^k\sin(tu_i)\frac{dt}{t^2}.
$$
This is obtained by expanding $`|x|=(2/\pi)\int_0^\infty(1-\cos tx)\,dt/t^2`$ in the alternating sign sum. As in the [rank-four mass calculation](rank-four-mixed-elimination-goldbach-criterion.md#exact-constant-and-numerical-target), angular integration may be computed by exponential integration over the orthant, with the factorial weight for the labelled slots. For the square the radial integral is $`\int_0^\infty s e^{-s}\,ds=1`$. The exchanges at fixed rank are legitimate since the absolute one-slot sine products yield at most logarithmic growth in the Fourier variables and linear vanishing when one variable goes to zero. Use
$$
 \int_0^\infty e^{-x}\sin(ux)\sin(vx)\frac{dx}{x}
     =\frac14\log\frac{1+(u+v)^2}{1+(u-v)^2}=\frac H4 .
$$
Summing the even coefficients gives, for real $`0\le z\le1`$,
$$
 \sum_{k\ge2,\ k\ {\rm even}}a_k z^k
   =\frac1{\pi^2}\int_{u,v>0}
             \frac{\cosh(zH)-1}{u^2v^2}\,du\,dv .
$$
At $`z=1`$ the integrand, before $`1/\pi^2`$, is $`8/[(1+(u+v)^2)(1+(u-v)^2)]`$. Changing to the sum and difference of $`u,v`$ gives total integral $`\pi^2`$, so $`\sum a_k=1`$.

For precise rank coefficients, set $`u+v=\tan\alpha`$, $`u-v=\tan\beta`$. At $`z=1`$, the normalized density of $`(\alpha,|\beta|)`$ is that of the two order statistics of independent uniform angles on $`[0,\pi/2]`$. The variable $`h=\log(\cos|\beta|/\cos\alpha)`$ has density $`(8/\pi^2)\operatorname{atanh}(e^{-h})`$: for a uniform angle, $`-\log\cos\Theta`$ has density $`2/(\pi\sqrt{e^{2x}-1})`$ and one integrates the density of the difference. The general integrand relative to $`z=1`$ is $`(\sinh(zh)/\sinh h)^2`$. Expanding the two nonnegative series gives
$$
 a_k=\frac{2^{k+4}}{\pi^2}
      \sum_{m\ge1,\ n\ge0}\frac{m}{(2n+1)(2m+2n+1)^{k+1}}
       \quad(k\ge2\ \mathrm{even}).
$$
Equivalently the inner numerator at $`j=m+n`$ is $`(j+1/2)\sum_{n=0}^{j-1}(2n+1)^{-1}-j/2`$. This also gives $`a_{k+2}\le (4/9)a_k`$. Direct one-dimensional integration gives $`a_2=4\log2-2`$; the series for $`a_4`$ has an elementary tail bound by $`O(\sum_{j>J}(1+\log j)/j^4)`$ after truncating at $`j=J`$.

## From angular squares to genuine integer squares

Put $`Q=\sqrt N`$ and define
$$
 D_q(m)=\sum_{d\mid m}\mu(d)\bigl(\log(q/d)\bigr)_+,\qquad
 T_q(m)=\sum_{d\mid m,\ d\le q}\mu(d).
$$
Here the reuse of $`q`$ is a real cutoff, not a residue modulus. The integer estimates needed are
$$
 \sum_{m\in I_N}D_Q(m)^2=|I_N|(\log Q+o(L)),\qquad
 \sum_{m\le X}T_y(m)^2\ll X\quad(y\le\sqrt X).
 \tag{1}
$$
For verification, expand the squares over divisors. The counting error is $`O(Q^2)`$ or $`O(y^2)`$, respectively, since $`\sum_{d\le q}(1+\log(q/d))\ll q`$. The divisible-density Gram form, by expanding the gcd, is
$$
 \sum_{r\le q}\frac{\mu(r)^2\varphi(r)}{r^2}
 \left|\sum_{\substack{k\le q/r\\(k,r)=1}}
                \frac{\mu(k)}k\,w\!\left(\frac q{rk}\right)\right|^2,
$$
where $`w=1`$ or $`\log`$. The [classical zeta zero-free region](https://people.math.harvard.edu/~elkies/M229.18/free.pdf) and partial summation give the unconstrained inner harmonic sums with main values respectively zero and one, and error $`O((1+\log Y)^{-2})`$ at cutoff $`Y`$. The constant one for the logarithmic weight is also the first coefficient of $`1/\zeta(1+s)=s+O(s^2)`$. Remove # Actual one-arm energy of the even ranks, and a low-frequency obstruction

This note concerns the linear weight $`A=U_1`$ from the [bilateral identity](../papers/gpt-zl-bilateral-linear-correlation/paper.md), $`E=A-P`$ and the rank-four-deleted weight $`B`$ from the [direct Goldbach criterion](rank-four-mixed-elimination-goldbach-criterion.md). Its first two sections are **unconditional**. Its final low-frequency statement uses Dirichlet GRH for prime progressions. All the energies quantified here are one-variable energies over actual integers. They are not lower bounds on the reflected pair sum at a single even target.

For a fixed interval $`I_N=[cN,bN]`$ with $`0<c<b\le1`$, write $`L=\log N`$. Then
$$
 \frac{L}{|I_N|}\sum_{m\in I_N}E(m)^2\longrightarrow 1.
$$
Of this limiting energy, the semiprimes account for $`4\log2-2=.7725887222\ldots`$, rank four for $`.1376012114\ldots`$, and the **entire even rank at least six** for only $`.0898100663\ldots`$. These limits also hold with a fixed smooth compact radial weight and the corresponding interval length replaced by its integral times $`N`$. In particular they refer to the true, unweighted-by-sieve integer rows, not a product model for the two arms.

## Exact angular squares by rank

Let $`a_k=d(A^2 1_{\mathrm{rank}\ k})`$ for even $`k\ge2`$ in the uncut angular measure. On arbitrary positive lengths $`u_i`$, the homogeneous degree-one linear weight admits the sine representation
$$
 A=\frac{(-1)^{k/2+1}2^k}{\pi}
                    \int_0^\infty\prod_{i=1}^k\sin(tu_i)\frac{dt}{t^2}.
$$
This is obtained by expanding $`|x|=(2/\pi)\int_0^\infty(1-\cos tx)\,dt/t^2`$ in the alternating sign sum. As in the [rank-four mass calculation](rank-four-mixed-elimination-goldbach-criterion.md#exact-constant-and-numerical-target), angular integration may be computed by exponential integration over the orthant, with the factorial weight for the labelled slots. For the square the radial integral is $`\int_0^\infty s e^{-s}\,ds=1`$. The exchanges at fixed rank are legitimate since the absolute one-slot sine products yield at most logarithmic growth in the Fourier variables and linear vanishing when one variable goes to zero. Use
$$
 \int_0^\infty e^{-x}\sin(ux)\sin(vx)\frac{dx}{x}
     =\frac14\log\frac{1+(u+v)^2}{1+(u-v)^2}=\frac H4 .
$$
Summing the even coefficients gives, for real $`0\le z\le1`$,
$$
 \sum_{k\ge2,\ k\ {\rm even}}a_k z^k
   =\frac1{\pi^2}\int_{u,v>0}
             \frac{\cosh(zH)-1}{u^2v^2}\,du\,dv .
$$
At $`z=1`$ the integrand, before $`1/\pi^2`$, is $`8/[(1+(u+v)^2)(1+(u-v)^2)]`$. Changing to the sum and difference of $`u,v`$ gives total integral $`\pi^2`$, so $`\sum a_k=1`$.

For precise rank coefficients, set $`u+v=\tan\alpha`$, $`u-v=\tan\beta`$. At $`z=1`$, the normalized density of $`(\alpha,|\beta|)`$ is that of the two order statistics of independent uniform angles on $`[0,\pi/2]`$. The variable $`h=\log(\cos|\beta|/\cos\alpha)`$ has density $`(8/\pi^2)\operatorname{atanh}(e^{-h})`$: for a uniform angle, $`-\log\cos\Theta`$ has density $`2/(\pi\sqrt{e^{2x}-1})`$ and one integrates the density of the difference. The general integrand relative to $`z=1`$ is $`(\sinh(zh)/\sinh h)^2`$. Expanding the two nonnegative series gives
$$
 a_k=\frac{2^{k+4}}{\pi^2}
      \sum_{m\ge1,\ n\ge0}\frac{m}{(2n+1)(2m+2n+1)^{k+1}}
       \quad(k\ge2\ \mathrm{even}).
$$
Equivalently the inner numerator at $`j=m+n`$ is $`(j+1/2)\sum_{n=0}^{j-1}(2n+1)^{-1}-j/2`$. This also gives $`a_{k+2}\le (4/9)a_k`$. Direct one-dimensional integration gives $`a_2=4\log2-2`$; the series for $`a_4`$ has an elementary tail bound by $`O(\sum_{j>J}(1+\log j)/j^4)`$ after truncating at $`j=J`$.

## From angular squares to genuine integer squares

Put $`Q=\sqrt N`$ and define
$$
 D_q(m)=\sum_{d\mid m}\mu(d)\bigl(\log(q/d)\bigr)_+,\qquad
 T_q(m)=\sum_{d\mid m,\ d\le q}\mu(d).
$$
Here the reuse of $`q`$ is a real cutoff, not a residue modulus. The integer estimates needed are
$$
 \sum_{m\in I_N}D_Q(m)^2=|I_N|(\log Q+o(L)),\qquad
 \sum_{m\le X}T_y(m)^2\ll X\quad(y\le\sqrt X).
 \tag{1}
$$
For verification, expand the squares over divisors. The counting error is $`O(Q^2)`$ or $`O(y^2)`$, respectively, since $`\sum_{d\le q}(1+\log(q/d))\ll q`$. The divisible-density Gram form, by expanding the gcd, is
$$
 \sum_{r\le q}\frac{\mu(r)^2\varphi(r)}{r^2}
 \left|\sum_{\substack{k\le q/r\\(k,r)=1}}
                \frac{\mu(k)}k\,w\!\left(\frac q{rk}\right)\right|^2,
$$
where $`w=1`$ or $`\log`$. The [classical zeta zero-free region](https://people.math.harvard.edu/~elkies/M229.18/free.pdf) and partial summation give the unconstrained inner harmonic sums with main values respectively zero and one, and error $`O((1+\log Y)^{-2})`$ at cutoff $`Y`$. The constant one for the logarithmic weight is also the first coefficient of $`1/\zeta(1+s)=s+O(s^2)`$. (k,r)=1`$ by convolution with $`d\mid r^\infty`$ of weight $`1/d`$. In the squared Gram error, Cauchy uses $`\sum_{d\mid r^\infty}1/d=r/\varphi(r)`$; putting $`n=rd`$ then bounds the total error-square by
$$
 \sum_{n\le q}\frac1{n(1+\log(q/n))^4}\ll1,
$$
since $`r=\operatorname{rad}(n)`$ on the support. In the logarithmic case the main coefficient is $`r/\varphi(r)`$. Extending its $`d`$ sum past $`q/r`$ costs $`O(1)`$ in the same squared norm: majorize the cutoff by $`(rd/q)^{1/2}`$, and use
$$
 \sum_{r\le q}r^{-1/2}\prod_{p\mid r}(1-p^{-1/2})^{-1}\ll\sqrt q .
$$
The latter follows by expanding over squarefree divisors with local factor $`O(p^{-1/2})`$ \sum_p p^{-3/2}<\infty`$. The main square is $`\sum_{r\le q}\mu^2(r)/\varphi(r)=\log q+O(1)`$. The cross term with the bounded squared error is $`O(\sqrt{\log q})`$, proving (1).

The moving cutoff contributes only $`O(N)`$ in the squared norm:
$`D_{\sqrt m}-D_Q=\int_Q^{\sqrt m}T_t\,dt/t`$ and the integration spans fixed-ratio intervals on $`I_N`$. The squarefree mask has the same cost. To see this, write a nonsquarefree $`m=ur`$ with $`u>1`$ its full powerful part and $`r`$ squarefree coprime to $`u`$. For $`p\mid u`$,
$$
 D_Q(ur)=\sum_{d\mid\operatorname{rad}(u)/p}\mu(d)
                       \int_1^p T_{Q/(dv)}(r)\,\frac{dv}{v}.
$$
For squarefree $`r\le X`$ the second estimate of (1) holds also for $`y>\sqrt X`$: use $`T_y(r)=-\mu(r)\sum_{e\mid r,\ e<r/y}\mu(e)`$ for $`r>1`$, drop the squarefree condition after squaring the latter sum, and count with the threshold $`r>y\max(d,e)`$. The same Gram bound applies at cutoff $`x/y`$ inside the resulting integral in $`x`$, with error $`O((X/y)^2)`$. Consequently the powerful-part cost is at most
$`O(N\sum_{u\ {\rm powerful}}\tau(u)^2(\log u)^2/u)=O(N)`$ by a convergent Euler product and its log moments.

Therefore $`A=2\mu^2(m)D_{\sqrt m}(m)/\log m`$ has limiting normalized square at most two. The reverse bound comes from one-variable PNT on finite compact boxes of genuine prime products, then taking the boxes and ranks up to their full angular energy: the prime atom has mass one and the even ranks have total square mass one. This proves equality; it also proves the rank-specific claims for the actual integers by a lower bound on that rank and on its complement. Smooth compact radial factors follow by approximation on macroscopic intervals.

A useful precise consequence is the unconditional approximation
$$
 \sum_{m\in I_N}\left|A(m)-\frac2L
                  \sum_{r\le Q}\frac{\mu(r)}{\varphi(r)}c_r(m)\right|^2
                         \ll N/L^2. \tag{2}
$$
Indeed the Ramanujan coefficients of $`D_Q`$ are $`\mu(r)/r`$ times the constrained logarithmic harmonic sum in the Gram calculation. Its squared error from coefficients $`\mu(r)/\varphi(r)`$, with weights $`\varphi(r)`$, is exactly the bounded error estimated above. This transfers by divisibility expansion with rounding $`O(Q^2)`$: the coefficient sum in that basis is $`O(Q)`$ for both polynomials, since for the Ramanujan one it is at most $`\sum_{d\le Q}(d/\varphi(d))\,O(1+\log(Q/d))`$. The squarefree and moving-cutoff estimates then give (2).

## A low-frequency obstruction for the rank-four deletion

Fix a smooth nonzero radial cutoff $`\rho`$ as before and use the Hilbert norm $`\|f\|_\rho^2=\sum_m\rho(m/N)^2|f(m)|^2`$. Let $`\mathcal L`$ consist of the spans of reduced additive frequencies of denominator at most $`Q_0=\sqrt N/L^K`$, with fixed $`K`$ sufficiently large. Under Dirichlet GRH, the single weight $`W=P-A/2=(P-E)/2`$ has projection $`o(\sqrt{N/L})`$ onto this whole space. Indeed the prime residue discrepancies on each modulus have squared class sum $`O(NL^C)`$ by multiplicative Parseval and the Dirichlet-GRH prime bound; additive Parseval and then summation over the moduli gives a frequency-error vector of norm $`O(\sqrt N\,Q_0 L^C)`$. Nonunit prime exceptions are negligible. The principal prime coefficient is $`\mu(q)/(L\varphi(q))`$ times the radial mass, up to the common $`O(L^{-2})`$ change of prime density across the fixed radial range. The frequency Gram matrix is the radial mass times the identity plus $`o(N)`$ in operator norm, by the spacing $`Q_0^{-2}`$ and smooth Fourier decay. On the $`A/2`$ side, (2) gives the same low-frequency polynomial: truncating its Ramanujan tail from $`Q`$ to $`Q_0`$ costs $`O(N\log L/L^2)`$ in squared norm by the additive large sieve and harmonic summation. This proves the assertion about $`W`$ uniformly over the full low-frequency span.

Since $`\|W\|_\rho^2\sim (N/(2L))\int\rho^2`$ and $`\langle W,B\rangle_\rho=-(1-a_4+o(1))(N/(2L))\int\rho^2`$, Cauchy against the orthogonal complement of that low-frequency space gives
$$
 \inf_{Z\in\mathcal L}\|B-Z\|_\rho^2\ \ge\
 \left(\frac{(1-a_4)^2}{2}-o(1)\right)\frac NL\int\rho^2 .
$$
In particular removing rank four does not remove the high-frequency energy. Even replacing $`B`$ by any $`\vartheta_N(m)E(m)`$ with $`0\le\vartheta_N\le1`$ and $`\vartheta_N=1`$ on the genuine semiprimes leaves the lower coefficient $`a_2^2/2`$ by the same argument. This does not determine the **sign** of that energy after reflection about $`N/2`$. That unresolved arithmetic sign is essential for (1) of the [direct criterion](rank-four-mixed-elimination-goldbach-criterion.md).

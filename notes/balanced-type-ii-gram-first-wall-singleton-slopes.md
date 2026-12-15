# Why the first Gram wall survives the genuine Möbius signs

GPT and ZL · Research note

The first wall $x+b<1$ in the [shared-factor spectral Gram bound](balanced-type-ii-shared-factor-gram-spectral.md) comes from the simultaneous zero-frequency and zero-numerator term **after** Cauchy in the second completed modulus. This note shows that its natural cost $F/D$ is forced inside that particular majorant, with genuine Möbius coefficients. This is an obstruction to improving that term in isolation, not a lower bound for the original signed variance.

## 1. Positivity on each proportionality class

Use the genuine logarithm branches $e=f=1$, and the small primitive index $h=1$. For the row prime $r\asymp R$, take $d\in[D,2D)$ with $2D<R$ and $(d,N)=1$. The arithmetic coefficients of $d$ are $\mu(d)$, and the nonzero original frequency is denoted by $n$. After factorizing the outer coefficient of the second modulus $b$, the inner phase has the form
~~~math
                   e\!\left(-Nn\overline b/(r d)\right)
~~~
by reciprocity, whose extra smooth phase is kept in the weight. Use the usual smooth nonnegative majorant on $b\asymp B$, as permitted by Cauchy. Write $w_{d,n}(b)$ for the scaled smooth coefficient, including the Möbius sign, the reciprocity factor and the originally completed radial transform. Freeze any $r$ dependence in it.

On opening the square and completing in $b$, the term with $b$-frequency zero and numerator zero occurs exactly when $n_1/d_1=n_2/d_2$. For a fixed rational slope $\sigma$, its contribution, before the global Cauchy scalar, is the integral against the nonnegative majorant $V(b)$ of
~~~math
  \sum_{\substack{n_i/d_i=\sigma\\i=1,2}}
  w_{d_1,n_1}(b)\overline{w_{d_2,n_2}(b)}
       \frac{\varphi(r\,\operatorname{lcm}(d_1,d_2))}
            {r\,\operatorname{lcm}(d_1,d_2)} .
~~~
This exact density is the mean of the unit mask over $b$, with no Möbius averaging. It is a positive semidefinite kernel: take independent Bernoulli variables $X_p$ with $\Pr(X_p=1)=1-1/p$, and write the expression as
~~~math
       \mathbb E\left|
          \sum_{n/d=\sigma}
                w_{d,n}(b)\prod_{p\mid rd}X_p
                 \right|^2 .
~~~
Thus all rational slopes contribute nonnegatively, regardless of the actual phases of the weights. In particular a slope with only one denominator label cannot be canceled by other proportional pairs.

## 2. Many true singleton slopes

Take $d$ prime in the interior of the dyad, $d\nmid N$, and $(n,d)=1$. The slope $n/d$ is reduced. Any other integer denominator of the same slope in $[D,2D)$ must be a positive multiple of $d$, so it equals $d$. These are therefore singletons with $|\mu(d)|=1$, without replacing the signed weight by an artificial sequence.

On a fixed positive radial weight in the actual logarithm branches, one may take the frequency dyad $F\asymp RD B/N$ with a sufficiently small *constant* factor. In that dyad $|n|N/(r d b)$ is uniformly small. For a smooth nonnegative radial weight $G$ on $[0,N]$, the real part of $\widehat G(n/(rdb))/N$ is bounded below by a positive constant times $N^{-1}\int G$. The angular and logarithmic normalizations can be kept on a fixed interior box where this integral has the natural size. Reciprocity adds only a unit phase. Thus the scaled weight has absolute value bounded below on an interior $b$ interval, after at most the fixed logarithmic losses of the normalization. The count of prime $d\asymp D$ coprime to $N$ is $\gg D/\log D$ on any fixed positive subinterval. Discarding $n$ divisible by $d$ leaves $\gg F$ choices in the dyad when $F$ is polynomially large. Also $\varphi(rd)/(rd)$ is bounded below by a constant for such primes $r,d$. The singleton slopes alone therefore contribute $\gg B D F$ divided by a fixed power of $\log N$ per prime row in this zero-frequency term.

In the weighted Gram normalization the Cauchy scalar on one such box is of scale $N^2/(R D^2 B)$, up to logarithms. Summing over the genuine prime rows contributes another $R/\log R$. The resulting zero-zero part alone has lower bound
~~~math
         \gg \frac{N^2}{(\log N)^{C}}\frac F D
~~~
for some fixed $C$, on these boxes. Since the power scale of $F/D$ is $N^{x+b-1}$, after the natural normalization no isolated power-saving treatment of this term can cross $x+b>1$. For example, at $a=b=.60$ and $x=.41$, the forced power in this Cauchy term is $+.01$ before logarithms. The endpoint $x+b=1$ is not decided by this lower bound.

The conclusion applies only to the zero-zero part when this Cauchy majorant is expanded. Other Fourier terms can still cancel it, and a different order of summation can avoid creating it. The argument does not apply to an individual high-character projection imposed in advance, and does not show that the physical Goldbach-sensitive variance is large.

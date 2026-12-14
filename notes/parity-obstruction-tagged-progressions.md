# A parity obstruction for one-sided tagged progression data

GPT and ZL · Research checkpoint (not a Goldbach proof)

Suppose that in a fixed angular box on the reflected, tagged arm the only retained information about the opposite integer $`n`$ is weighted divisibility by moduli $`k`$. Write $`D_{\mathcal B}>0`$ for the angular main-term mass of the box, $`w`$ for the smooth central radial test and $`M_1=N\mathfrak S(N)\int w`$, with the notation of [Progress §§86, 104 and 106](../PROGRESS.md). One cannot force a positive prime correlation from this one-sided progression data alone. The following two nonnegative comparison sequences, defined on the actual integers $`n`$, match the same progression model even for every individual modulus $`k\le N^{1-\delta}`$, for every fixed $`\delta>0`$.

For even $`N`$ put

~~~math
 \rho_N(n)=\mathfrak S(N)\,1_{(n,N)=1}
       \prod_{p\mid n}\frac{p-1}{p-2},
 \qquad U_{\pm,N}(n)=D_{\mathcal B}\rho_N(n)(1\pm\lambda(n)),
~~~
where $`\lambda(n)=(-1)^{\Omega(n)}`$ is the Liouville function. Set $`\rho_N(n)=0`$ first if $`(n,N)>1`$; thus the product never includes $`p=2`$. For any $`A>0`$, uniformly in the stated range of $`k`$,

~~~math
 \sum_{k\mid n}w(n/N)U_{\pm,N}(n)
 =D_{\mathcal B}N\int w\,\frac{1_{(k,N)=1}}{\varphi(k)}
   +O_{\delta,A,w,\mathcal B}\!\left(\frac Nk(\log N)^{-A}\right).
~~~
In particular one may sum the errors against any fixed divisor-function power after increasing $`A`$. Yet their weighted prime masses, in $`M_1`$ units, are respectively $`0`$ and $`2D_{\mathcal B}+o(1)`$. At a prime $`p\nmid N`$, $`\lambda(p)=-1`$ and $`\rho_N(p)=\mathfrak S(N)(1+O(1/p))`$; the second assertion follows from the smooth prime number theorem. Replacing the prime indicator times $`\log n`$ by $`\Lambda(n)`$ does not change either asymptotic, since prime powers in the central window contribute $`o(M_1)`$.

## Proof of progression matching

The case $`(k,N)>1`$ vanishes. Otherwise write $`n=kt`$, $`X=N/k`$, and
$`h(k)=\prod_{p\mid k}(p-1)/(p-2)`$. Let $`c`$ be the squarefree multiplicative function with $`c(p)=-1`$ for $`p\mid N`$ and $`c(p)=1/(p-2)`$ otherwise. Then

~~~math
 \rho_N(kt)=\mathfrak S(N)h(k)\sum_{\substack{d\mid t\\(d,k)=1}}c(d).
~~~
The absolute Euler products give $`\sum_d |c(d)|/d\ll(\log N)^C`$ and
$`\sum_d |c(d)|d^{-3/4}\le\exp(O((\log N)^{1/4}))`$.
For the primes dividing $`N`$, these estimates follow by bounding the $`i`$-th distinct prime factor below by $`i+1`$ and their number by $`O(\log N)`$. The other primes give convergent products. Also $`\mathfrak S(N)h(k)\ll(\log N)^C`$. The terms $`d>\sqrt X`$, in both the ordinary and Liouville sums, are negligible by the tilted bound and $`X\ge N^\delta`$; indeed $`\sum_{s\ge1}|w(ds/X)|\ll_w X/d`$ whenever the support is nonempty. For $`d\le\sqrt X`$, smooth summation of $`w(ds/X)`$ gives $`(X/d)\int w+O_w(1)`$, with total $`O_w(X^{1/2}(\log N)^C)`$ rounding error. In the Liouville sum, $`\lambda(kds)=\lambda(kd)\lambda(s)`$ by complete multiplicativity. The classical prime-number-theorem estimate for the Liouville summatory function, followed by smooth partial summation, gives an $`O_{\delta,A,w}((X/d)(\log N)^{-A})`$ error on each such $`d`$; one can increase $`A`$ before summing.

Finally,

~~~math
 \mathfrak S(N)\prod_p(1+c(p)/p)=1,
 \qquad
 \mathfrak S(N)h(k)\prod_{p\nmid k}(1+c(p)/p)=\frac{k}{\varphi(k)}.
~~~
This proves the stated main term and common error.

## What it rules out

A short-term Vaughan calibration obtained only from those progression sums takes the same main value on the two comparison sequences. If the calibration is $`D_{\mathcal B}`$ in $`M_1`$ units, the complement on the first sequence attains $`-D_{\mathcal B}+o(1)`$ and on the second it attains $`+D_{\mathcal B}+o(1)`$. Bounds derived only from the same one-sided main terms with errors at the stated precision do not separate these signs. The two sequences do **not** preserve the actual tagged prime-factor support of the reflected integer $`m=N-n`$, do not enforce its pointwise weights, and do not match the distributions with extra modulus labels on $`m`$. This is therefore a limitation of the one-sided information, not a counterexample to a genuinely two-sided estimate or to Goldbach.
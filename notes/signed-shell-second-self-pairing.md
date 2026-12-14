# The second signed shell has a self-pairing identity

GPT and ZL · Research checkpoint (not a Goldbach proof)

For the actual second shell $`Y_2`$ of [Signed composite shells on a fixed Goldbach line](../papers/signed-shells-beyond-half/paper.pdf), one has

~~~math
 [Y_2,Y_2]=g-1+o(1),\qquad
 [X_2,X_2]>1.3268\cdot10^{-8}
~~~
for sufficiently large even targets. The arguments use the unit condition and the fixed radial test of that paper. They do not use a positive-semidefinite interpretation of the reflected form. All estimates here are unconditional.

## Coprime CRT count beyond the product of support lengths

The only pairing in the paper's calibration that originally lacked an estimate is a pair of the dense divisor sums $`Q_2^\pm`$. Write them as $`\sum_{d\mid m}a_d`$ and $`\sum_{e\mid n}b_e`$, allowing either sign choice. The coefficients are divisor-bounded and the supports lie at exponents $`.5005<\log_N d,\log_N e<.50116`$ for large $`N`$ (use any arbitrarily small extra fixed endpoint slack if needed). We show

~~~math
 [Q_2^{\sigma},Q_2^{\tau}]
   =\mathcal P(Q_2^\sigma)\mathcal P(Q_2^\tau)+o(1),\qquad \sigma,\tau\in\{-,+\}.
~~~

On the unit support $`m+n=N`$, the divisors $`d,e`$ must be coprime to $`N`$, and any $`\gcd(d,e)>1`$ is impossible. Open the remaining unit mask using $`\sum_{k\mid(m,N)}\mu(k)`$, $`k\mid N`$. The part $`k>N^{.005}`$, in both the actual sum and the zero-frequency main term, is $`O(N^{.995+o(1)})`$ before harmless logarithmic normalizations: for the actual count use divisor bounds on the paired integers and $`m\equiv0\bmod k`$, and for the main term use $`\sum |a_d|/d,\sum |b_e|/e=N^{o(1)}`$.

For smaller $`k`$, set $`X=N/k`$ and $`m=k d u`$. Then $`u\equiv X\bar d\bmod e`$. Absorb the radial test and $`\log m\log n/L^2`$ into a smooth function $`w_N(t)`$ of $`t=m/N`$, with fixed compact support and bounded derivatives. Poisson summation gives, for each $`d,e`$,

~~~math
 \sum_{u\equiv X\bar d\bmod e}w_N(du/X)
 =\frac X{de}\sum_{h\in\mathbb Z}\widehat w_N(hX/(de))\,e(hX\bar d/e).
~~~
Here $`e(v)=\exp(2\pi i v)`$, with the Fourier transform using the negative exponential. The zero frequency gives the identical principal sum treated in the proof of the paper's pairing lemma, namely

~~~math
 NI_w(1+O(1/L))\,\frac{\varphi(N)}{N}
 \sum_{\substack{(de,N)=1\\(d,e)=1}}\frac{a_db_e}{de}.
~~~
(Here the factors $`L^2`$ removed by $`w_N`$ are restored when evaluating the original bracket.) The proof there that evaluates this principal sum does not use $`\ell_F+\ell_G<1`$: it first restores exact roughness below $`w_0`$ in the principal expressions, by bounding the Bonferroni tails absolutely, and then compares local factors. The factor $`1-2/p`$ at a small prime not dividing $`N`$, relative to the two single-arm factors $`(1-1/(p-1))^2`$, together with the factors $`1-1/p`$ at primes dividing $`N`$, gives $`\mathfrak S(N)^{-1}(1+O(1/w_0))`$. The shared-prime and reciprocal-totient corrections for primes above $`w_0`$ cost a log power times $`1/w_0`$, also for the two $`Q_2`$ copies, by the reciprocal-square sums. With the paper's $`w_0`$ these errors are negligible. This evaluates the normalized zero frequency as $`\mathcal P(Q_2^\sigma)\mathcal P(Q_2^\tau)+o(1)`$.

For the nonzero terms, $`|h|>N^{.008}`$ is negligible by smoothness, since $`de/X\ll N^{.00732}`$. In a dyadic box $`d\asymp D,e\asymp E`$, remove the smooth Fourier weight by two-variable partial summation; its variation is bounded, since $`s^j\widehat w_N^{(j)}(s)`$ is bounded uniformly for any fixed $`j`$. Apply [Bettin–Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769#page=2) to the coprime bilinear sum with its first variable supported at a single $`a=1`$ and $`\vartheta=hX`$. After division by $`DE`$ the bound per $`h`$ is

~~~math
 \ll N^{o(1)}\left(1+\frac{|h|X}{DE}\right)^{1/2}
  \bigl((DE)^{-.15}(D+E)^{.25}
       +(DE)^{-.125}(D+E)^{.125}\bigr).
~~~
The dominant exponent is at most $`.004-.15015+.12529=-.02086`$. Summing $`N^{.008}`$ frequencies, divisor weights $`k^{-1}`$ and dyadic boxes preserves a fixed power saving, which beats the logarithmic normalization in $`[\ ,\ ]`$.

## Consequences

The paper defines $`S_2=B_2-\lambda_2Q_2^-`$, $`Y_2=S_2-P`$, with $`\mathcal P(S_2)=1`$, $`[P,S_2]=1+o(1)`$, and all pairings involving $`B_2`$ below the direct CRT support barrier. Consequently the added $`Q_2^-`$ self-pairing yields $`[S_2,S_2]=1+o(1)`$, and hence $`[Y_2,Y_2]=g-1+o(1)`$.

The pointwise upper and lower shell approximations give the same Bonferroni inequality as in the source paper:

~~~math
 [X_2,X_2]\ge [Q_2^-,Q_2^+]+[Q_2^+,Q_2^-]-[Q_2^+,Q_2^+].
~~~
With $`c_2=(11/24+\log 2)/2`$, $`d_2=(2/5)\log 4`$, $`\delta_2=10^{-5}`$, and $`H_2`$ the product of the paper's three tag interval logarithms, this is at least
$`(2d_2c_2-c_2^2)(H_2/\delta_2)^2+o(1)`$.
For verification, use each logarithm's positive series with $`u=(r-1)/(r+1)`$, truncating $`2\sum_{j\ge0}u^{2j+1}/(2j+1)`$ at $`j=29`$ and adding $`2u^{61}/(61(1-u^2))`$ for the upper endpoint. In the factor $`2d_2c_2-c_2^2`$ use lower endpoints for the positive term and the upper endpoint of $`c_2`$ for the subtraction; this yields $`>1.3268\cdot10^{-8}`$ after multiplication by $`(H_2/\delta_2)^2`$. It follows that with $`A_2=\{X_2>0\}`$ and $`X_2\le8\,1_{A_2}`$, the unweighted indicator pairing is $`>2.073\cdot10^{-10}`$. Expanding $`Y_2`$ by signs and using symmetry gives

~~~math
 2[(Y_2)_+,(Y_2)_-]\ge
 1-g+[(Y_2)_+,(Y_2)_+]
   +(\lambda_2-1)^2(2d_2c_2-c_2^2)(H_2/\delta_2)^2-o(1).
~~~
There remains no upper bound contradicting this necessary condition when $`g=0`$.
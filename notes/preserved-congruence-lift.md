# Keeping the difference congruence in a two-factor dispersion estimate

**Proof note for independent audit.** We need a particular small region adjacent to the Type II range of [Lichtman, arXiv:2309.08522](https://arxiv.org/pdf/2309.08522), denoted by L. We use **L, Proposition 4.5 and Theorem 10.1**, not an extension by fiat of his Proposition 5.2. In the second moment analogous to the one just before L (5.4), retain $`i\equiv j\bmod f`$. This shortens the diagonal by the missing factor F. For the off-diagonal the change $`j=fk+i s_2\overline{s_2}_f`$ is made **inside a sum of nonnegative squares** before completing k. In particular the Poisson phase outside the Kloosterman sum is independent of i.

## 1. A sufficient open region

Take a product scale X and $`U V\asymp X`$, $`Q,S>0`$. Letters with a scale condition lie in a dyad $`(T,2T]`$. Write

~~~math
 u=\log_X U,\quad s=\log_X S,\quad
 f_0=u+s-1/2,\qquad \vartheta=7/32.
~~~
Let $`0<\kappa<10^{-4}`$ be fixed. It suffices that

~~~math
 \begin{gathered}
 .10<s<.14,\qquad 0<f_0,\quad u<.5,\quad u+s<.6,\quad
                   u+3.5s<57/64,\\
 \text{all these strict inequalities have slack at least }\kappa,
 \qquad |\log_X(QS)-.5|\le \epsilon,\qquad 0<\epsilon<\kappa/10^4 .
                                                               \tag{1}
 \end{gathered}
~~~
For example $`u=4/9,\ s=1/8`$ has positive slack. The second inequality on products in L Proposition 5.2 would instead require $`2u+s<1`$ for the allocation $`(Q,S,1)`$, which fails there.

Suppose $`\alpha_i,\beta_j,\gamma_q,\lambda_t`$ are one-bounded, $`\alpha`$ satisfies L's Siegel–Walfisz condition (2.2) and is supported on integers rough through $`X^{1/(\log\log X)^3}`$, and $`\lambda`$ is supported on **primes**. For every fixed A one has

~~~math
 \sup_{0<|a|\le X}\left|
 \sum_{\substack{q\sim Q,\ t\sim S\\(qt,a)=1}}\gamma_q\lambda_t
 \sum_{i\sim U,\ j\sim V}\alpha_i\beta_j
       \left(1_{ij\equiv a\ (qt)}
           -\frac{1_{(ij,qt)=1}}{\varphi(qt)}\right)\right|
            \ll_{A,\kappa,\epsilon} X(\log X)^{-A}.                 \tag{2}
~~~
The short and long sequences are separated; arbitrary signs on the **joint** modulus are not asserted. We use $`X^{O(\epsilon)}`$ below for the elementary slack costs, tracking the largest losses at the end.

## 2. Dispersion and the positive square

Use [L, Proposition 4.5, pp. 11–12](https://arxiv.org/pdf/2309.08522#page=11) with the extra divisor equal to 1, main modulus q, residual modulus t, short sequence at U and long sequence at V. The product weight is separated so that $`\lambda_{q,1,t}=\lambda_t`$. We have $`U/Q\gg X^{\kappa-\epsilon}`$, and the first frequency length $`QS(\log X)^5/V<1`$ eventually. Thus the first error vanishes. The second has frequencies bounded by

~~~math
 F=\lceil 4U/Q\rceil,\qquad
 H=\lceil QS^2(\log X)^5/V\rceil,\qquad
                   F,H\le X^{f_0+2\epsilon}.                       \tag{3}
~~~
Here F is a difference-quotient bound and H the frequency bound. In particular $`2H,2F<S`$ for large X. We give uniform estimates for the slightly larger range $`0<|a|<X^{1+\epsilon}`$ used within that proposition. Signs or complex conjugation of individual coefficients below do not affect the argument.

The second error is summed over $`q\asymp Q`$, primes $`s_1,s_2\sim S`$, $`i,j\sim U`$, $`i\equiv j\bmod q`$, $`|i-j|>U/(\log X)^C`$, and $`0<|h|\le H`$. As in L the restrictions include

~~~math
 (q,a)=(s_1,as_2)=(s_2,aqs_1)=1,\qquad
 (i,jq s_1)=(j,iqs_2)=1 .
~~~
The prefactor is $`1/(q s_1 s_2)`$, times the bounded sequences on $`i,j,s_1,s_2`$ and the smooth factors $`\psi_0(q/Q)\widehat\psi_0(hV/(q s_1s_2))`$ of the proposition. Put $`f=(i-j)/q`$, nonzero with $`|f|\le F`$. The phase, in additive notation, is

~~~math
 \frac{ah\overline{i s_2}}{q s_1}
 +\frac{ah\overline{j q s_1}}{s_2}
 \equiv
 \frac{ah f\,\overline{j s_1}}{i s_2}
 +\frac{ah}{q s_1s_2 i}\pmod1.                                    \tag{4}
~~~
Here $`\overline{\cdot}`$ denotes the inverse at the corresponding denominator. This follows by ordinary reciprocity on the first term, then $`i-j=qf`$. The last phase is **retained**, not replaced by 1. Its argument is $`O(X^\epsilon(\log X)^5)`$; the same holds after logarithmic differentiation in $`s_1`$ or h. For fixed $`q,i,j,s_2`$ the smooth factors containing $`s_1,h`$, including this last exponential, can be removed by two-variable summation by parts on the two signs of h. The derivative-integral and boundary costs are $`\ll X^{2\epsilon+o(1)}`$ on their common rectangle, after removing $`1/(QS^2)`$. More precisely one obtains a bounded sum of integrals of sums with $`s_1,h`$ cut at common endpoints, with the remaining coefficients bounded uniformly in $`q,i,j,s_2`$ after factoring out the derivative costs. This follows also by integrating the scaled first and mixed derivatives on $`[1,2]\times[0,1]`$; the transform argument is $`O((\log X)^5)`$. No dependence on $`s_1`$ survives in these outer coefficients.

Replace q by $`(i-j)/f`$. For fixed f the pair i,j now determines q; the only remaining conditions involving $`s_1`$ are $`(s_1,a i s_2)=1`$ and its own cutoff. Cauchy in $`f,i,j,s_2`$ costs $`O(U\sqrt{S\log X})`$ since their count is $`O(U^2 S\log X)`$ by $`i\equiv j\bmod f`$. The absolute second error is consequently

~~~math
                \ll X^{2\epsilon+o(1)}
                      \frac{U}{QS^{3/2}}\, \mathcal W^{1/2},         \tag{5}
~~~
where for each common truncation it suffices to bound

~~~math
 \mathcal W=\sum_{1\le f\le F}
   \sum_{\substack{t\sim S\ {\rm prime}\\(t,a)=1}}
   \sum_{\substack{i,j\sim U,\ j\equiv i\ (f)\\(j,it)=1}}
      \left|\sum_{\substack{r\sim S\ {\rm prime}\\(r,a i t)=1}}
             \lambda'_r \sum_{1\le h\le H'}e\!\left(
                         \frac{ah f\overline{jr}}{i t}\right)
      \right|^2 .                                                 \tag{6}
~~~
We have renamed $`s_1=r,s_2=t`$, with $`|\lambda'_r|\le1`$, $`H'\le H`$; signs of f and h can be absorbed into a. All extra restrictions dropped after Cauchy are exterior to the square. A constant adjustment in F for a different fixed cutoff of $`\psi_0`$ does not change any bound.

Choose nonnegative smooth majorants $`\psi(i/U),\psi(j/U)`$, compactly supported inside $`(1/2,3)`$ after scaling. On (6), $`(i,f)=1`$ necessarily, and $`t>F`$. For each $`f,t`$ choose $`b_{f,t}\equiv\overline t\bmod f`$. Write

~~~math
                       j=fk+i t b_{f,t}.
~~~
Then $`(k,it)=1`$ and $`f\bar j\equiv\bar k\bmod it`$. After replacing the phase and summing over k with these smooth weights, **enlarge the outer i sum to all i**, removing $`(i,f)=1`$ by positivity. No assertion that the change of variables was bijective on the enlarged domain is needed. This avoids any extra congruence or nonsmooth coprimality weight in i besides the unit conditions with r inside the square.

## 3. Completion of the retained congruence

Expand the square of (6) after the preceding change. For its two terms write $`r,r'`$ and $`h,h'`$, $`z=rr'`$, $`\Delta=hr'-h'r`$. Thus $`(it,z)=1`$. The case $`\Delta=0`$ forces $`r=r'`$ and $`h=h'`$ because $`H<S`$ and the moduli are prime. Direct counting of k in an interval of length $`O(U/f)`$ gives

~~~math
                     \mathcal W_0\ll U^2 S^2 H\log X.              \tag{7}
~~~
This is where retaining f in the counting measure matters.

For $`\Delta\ne0`$ the k phase is $`e(a\Delta\overline{z k}/(i t))`$. With
$`S_K(A,B;c)=\sum_{v\bmod c}^* e((A v+B\bar v)/c)`$, Poisson summation in k gives

~~~math
 \frac{U}{f i t}
       \sum_{m\in\mathbb Z}
       \widehat\psi\!\left(\frac{m U}{f i t}\right)
       e(m b_{f,t}/f)\ S_K(m\bar z,a\Delta;i t).                   \tag{8}
~~~
Indeed the shift in the weight is $`it b_{f,t}/f`$ in k units, and the change in the complete sum moves $`\bar z`$ from the second argument to the first. There is still the weight $`\psi(i/U)`$. Uniformly truncate to $`|m|\le X^\epsilon f S`$ up to an arbitrary power saving by rapid decay. The zero frequency costs

~~~math
                 \ll X^{o(1)} U S^3 H^2                              \tag{9}
~~~
since $`\sum_{i\asymp U}|S_K(0,a\Delta;i t)|\ll t U\tau_0(|a\Delta|)`$ by the Ramanujan bound, where $`\tau_0`$ is the divisor function. Indeed $`(a\Delta,it)\le t(a\Delta,i)`$ and $`\sum_{i\asymp U}(B,i)\ll U\tau_0(|B|)`$ for nonzero B.

For nonzero m we may also pay separately for $`t\mid i`$ if necessary. The Weil–Estermann bound is $`\ll X^{o(1)}\sqrt{U S}\,(m,it)^{1/2}`$, and the last factor has sum $`\ll X^{o(1)}T`$ for $`1\le m\le T`$ by summing over divisors. Thus the cost over this exceptional set is at most

~~~math
              X^{\epsilon+o(1)}
                      \frac{U}{S}\sqrt{U S}\ S^3 H^2 F .            \tag{10}
~~~
This device avoids an ambiguity in L's (10.2): the printed c condition there is $`(c,q_0s)=1`$ but the inverse r and the cusp identity in its proof require $`(c,r)=1`$. In the application $`q_0=1`$, $`c=i`$, $`r=z`$, $`s=t`$. We always impose $`(i,z)=1`$. One may work directly with the sum over $`(i,z)=1`$ on [p. 43](https://arxiv.org/pdf/2309.08522#page=43), or restrict also to $`(i,t)=1`$ at the above cost. Indeed the complete-sum side for the cusp pair on that page has precisely $`(i,z)=1`$, and imposing or removing $`t\mid i`$ once all weights are restored has cost (10).

## 4. The spectral part

Use [L, Theorem 10.1, pp. 42–43](https://arxiv.org/pdf/2309.08522#page=42), specifically its proved case $`q_0=1`$ with no additional additive twist. Fix f. Use dyads for $`|m|\asymp M,\ |\Delta|\asymp D'`$, their signs separately, and split $`z\asymp S^2`$ into dyads. The outer variable i has a smooth partition of unity into a bounded number of intervals $`(C,2C)`$ with $`C\asymp U`$. The parameters of the theorem are

~~~math
  (C,M,N_{\rm L},R_{\rm L},S_{\rm L})
                \asymp (U,M,D',S^2,S),\quad
        M\ll X^\epsilon f S,\qquad D'\ll H S .                    \tag{11}
~~~
The scaled smooth weight after pulling out $`1/(f S)`$ is the product of the i cutoff, $`U S/(i t)`$ and $`\widehat\psi(\pm mU/(f i t))`$. It satisfies all scaled derivative conditions (10.1); $`y^j\widehat\psi^{(j)}(y)`$ is bounded for each j. Signs only change the sign in the complete sum.

To separate the twist in (8), split $`|m|`$ into residue classes v modulo f. At each v take the sequence $`a_m`$ to be the class indicator in the dyad, and put $`e(\pm v b_{f,t}/f)`$ in $`b_{n,z,t}`$, where $`n=|\Delta|`$. The latter coefficient collects the products $`\lambda'_r\overline{\lambda'_{r'}}`$ with $`rr'=z,\ hr'-h'r=\pm n`$ and $`(z,t)=1`$. The outer cuts and any unit restrictions in t and z are part of this coefficient. Then

~~~math
        \sum_{v\bmod f}\|a_m^{(v)}\|_2\ll\sqrt{f M},\qquad
        \|\widetilde b(T)\|_2^2\ll X^{o(1)} S^3H^2/T
                    \quad (T\mid a^\infty).                        \tag{12}
~~~
Here $`\widetilde b(T)`$ has entries $`b_{Tn,z,t}`$. To prove the second bound when $`r\ne r'`$, given $`z,\Delta`$ there are at most two orders of the two primes and at most one pair h, h' in each order by $`H<S`$. Write $`d=hr',d'=h'r`$. The number of pairs with $`d,d'\ll HS`$ and $`T\mid d-d'\ne0`$ is $`O((HS)^2/T)`$, and the number of factorizations costs $`X^{o(1)}`$. The t choices cost $`O(S)`$. For $`r=r'`$ one has $`(r,T)=1`$, thus $`T\mid h-h'\ne0`$; there are $`O(H^2/T)`$ such pairs and maximal multiplicity H at fixed z and $`\Delta`$. The contribution is $`O(S^2H^3/T)`$, sufficient. This establishes (12) including all large T.

We spell out the bound **without** assuming that m or $`\Delta`$ is in its largest dyad. The prefactor in L's squared bound is

~~~math
 \frac{C^4 S_{\rm L}^3 R_{\rm L}}{|a|M D'+C^2 S_{\rm L}^2 R_{\rm L}}
                      \ll U^2 S.
~~~
Since $`FH\ll X^{o(1)}U^2 S^2/X`$ by (3) and $`U V\asymp X`$, one has

~~~math
 \begin{split}
 M,D' &\ll S^3,\\
 |a|M D'/(C^2 S_{\rm L}) &\ll X^{2\epsilon+o(1)} S^3.
 \end{split}
~~~
Consequently the first product of brackets on p. 43 costs at most $`X^{4\epsilon+o(1)} S^6`$. After (12) its weighted T-sum contributes the extra factor
$`X^{\vartheta(1+\epsilon)}S^3H^2 X^{o(1)}`$: here $`\sum_{T\mid a^\infty,\ T\ll HS}T^{\vartheta-1}=X^{o(1)}`$ by the elementary Euler product over primes dividing a. For the exceptional-spectrum bracket use

~~~math
 (U S^2)^{2\vartheta}(S^3)^{1-\vartheta}
       \left(M^{1-\vartheta}+(S^3)^{1-2\vartheta}\right)
      \ll (U/S)^{2\vartheta} S^6\ll X^\vartheta S^6 .
~~~
This needs only $`M\ll S^3`$. We may take the theorem's small exponent sufficiently small relative to $`\epsilon`$. Thus at any one residue class and fixed dyads the estimate before the factor $`1/(f S)`$ is at most

~~~math
                X^{\vartheta/2+5\epsilon+o(1)}
                         U S^5 H\,\|a_m^{(v)}\|_2 .
~~~
Using (12) and $`M\ll X^\epsilon f S`$, summing f and the dyads, the off-diagonal nonzero-frequency part is bounded by (10) plus

~~~math
          \mathcal W_{\rm sp}\ll X^{\vartheta/2+6\epsilon+o(1)}
                                       U S^{9/2}H F .               \tag{13}
~~~

## 5. The exponent check and the scope of the gain

Divide (7), (9), (10), (13) by $`U^2 S^3`$. Their respective base-X exponents, up to $`12\epsilon+o(1)`$, are bounded by

~~~math
 \begin{array}{c|l}
 (7)& u-1/2,\\
 (9)&u+2s-1,\\
 (10)&(5/2)(u+s)-3/2,\\
 (13)&u+(7/2)s-1+\vartheta/2 .
 \end{array}
~~~
All are at most $`-\kappa`$ by (1). In particular $`\mathcal W\ll U^2 S^3 X^{-\kappa/2}`$, giving a power saving over $`U^2/Q`$ in (5). L Proposition 4.5 then gives (2). No gain from any discarded diagonal or from a hypothetical square-root bound for individual progressions is used.

As a diagnostic application, in the nearly nine equal elementary-slot configuration with exponents $`1/9`$ each and four divisor primes with exponents near $`1/8`$, one may take any four elementary slots for U and a single indicated divisor prime for S, assigning the rest and a sufficiently small auxiliary roughness divisor to Q. The new spectral condition has slack $`57/64-4/9-7/16=5/576`$. The old second condition $`2u+s<1`$ fails there. This check concerns the availability of the progression estimate; a complete signed deletion still requires a covering argument and a bound on the corresponding scalar.


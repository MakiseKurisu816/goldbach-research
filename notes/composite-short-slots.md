# Composite short slots, with or without the difference congruence

We extend [LC](levelwise-congruence-lift.md) and [H4+](hecke-exceptional-interpolation.md). The slots need not be primes or have unique product representations. The order of operations matters: in the first estimate one must account for the common divisors of the retained difference and the residual modulus.

## 1. Statements

Write $`\nu=\log_X`$, $`\vartheta=7/32`$, $`z_0=X^{1/(\log\log X)^3}`$, $`0<\kappa<10^{-4}`$ and $`0<\epsilon<\kappa/10^4`$. Take $`UV\asymp X`$ and the one-bounded short and long sequences of [PC §1](preserved-congruence-lift.md). In particular the short sequence on $`i\sim U`$ satisfies [Lichtman (2.2)](https://arxiv.org/pdf/2309.08522) (L) and is supported on integers with all prime factors $`>z_0`$. Put

~~~math
 \Delta_a(d)=\sum_{i\sim U,j\sim V}\alpha_i\beta_j
    \left(1_{ij\equiv a\bmod d}-1_{(ij,d)=1}/\varphi(d)\right).
~~~
The modulus sequences are one-bounded and separated. Letters $`t\sim S`$ and $`r\sim R`$ in them are supported on integers with all prime factors $`>z_0`$, and $`q\sim Q`$ has no such condition. A unit slot can simply be omitted, its exponent counted as 0. Put $`s=\nu S,u=\nu U,v=u+\nu R`$.

**Retained version.** Omit r. We have for every fixed C

~~~math
 \sup_{0<|a|\le X}
 \left|\sum_{\substack{q\sim Q,t\sim S\\(qt,a)=1}}
    \gamma_q\lambda_t\Delta_a(qt)\right|\ll_C X(\log X)^{-C}
                                                                    \tag{1}
~~~
if

~~~math
  |\nu(QS)-.5|\le\epsilon,\qquad u+s\ge.5+\kappa,\qquad
             u\le.5-\kappa,\qquad u/2+3s\le.640625-\kappa.           \tag{2}
~~~
In particular $`2\kappa\le s<.15625`$; the old lower cutoff .08 is unnecessary. For example $`u=.477,s=.080`$ is admissible even when t is a product of smaller slots.

**Split version.** The same bound holds with $`qrt`$ replacing $`qt`$ and an extra summation and factor $`\mu'_r`$ if

~~~math
 |\nu(QRS)-.5|\le\epsilon,\qquad 0\le s\le .2528,\qquad
            v+s\ge.5+\kappa,\qquad 2v+s\le1-\kappa .                \tag{3}
~~~
We can assume that products rt from the two supports lie in a single dyad of scale comparable to $`RS`$, without requiring uniqueness. Indeed subdividing each interval into a bounded number of shorter intervals of consecutive ratio below $`\sqrt2`$ gives this convention with a freely chosen lower endpoint. The same interpretation applies to other dyads. This is not an arbitrary weight on **joint** moduli.

## 2. Retaining a congruence that need not be primitive

In (1) discard nonsquarefree t. Here are details since $`z_0`$ does not dominate an arbitrary $`X^{o(1)}`$. The sum of $`1/t`$ on discarded t is $`O(1/z_0)`$ by summing over squares of primes exceeding $`z_0`$. The model term thus costs $`O(X\log X/z_0)`$. In the true term apply Cauchy over $`q,t,n`$ with $`n=ij\ll X`$ and $`n\equiv a\bmod qt`$. The number of these triples for discarded t is $`O(X/z_0)`$, since $`qt\ll X^{.5+\epsilon}`$. The sum of $`\tau(n)^2`$ over all triples costs $`O(X(\log X)^{O(1)})`$: for $`n\ne a`$ use the multiplicity bound $`\tau(|n-a|)^2`$ and fixed divisor moments by Cauchy; $`n=a`$ costs $`O(X^{.5+\epsilon+o(1)})`$. Hence this deletion is legitimate at every fixed logarithmic accuracy.

Use [L, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=11) and PC §2 through PC (6), with t and the other short modulus (now denoted p) squarefree and rough. These steps did not use primality; $`U/Q\gg X^{\kappa-\epsilon}`$, the first frequency length $`QS(\log X)^5/V<1`$, and $`F,H\le X^{u+s-.5+2\epsilon}<S/2`$ hold. The internal multiplier $`A=|a|`$ can be as large as $`X^{1+\epsilon}`$. In the positive square the conditions are

~~~math
 j\equiv i\bmod f,\quad (j,it)=1,\quad (t,a)=1,\quad
       (p,ait)=1,\quad 1\le f\le F .
~~~
Write $`d=(t,f),\ t=d t_1`$. As t is squarefree, $`(t_1,f)=(d,t_1)=1`$. Initially $`(i,f)=1`$. Fix $`b\equiv\overline{t_1}\bmod f`$ and write

~~~math
                  j=fk+i t_1 b .
~~~
The condition $`(j,d)=1`$ is automatic and $`(j,it_1)=1`$ is exactly $`(k,it_1)=1`$. In the phase the cancellation and change of variables are

~~~math
 e\!\left(\frac{ah f\overline{jp}}{it}\right)
   =e\!\left(\frac{ah (f/d)\overline{jp}}{it_1}\right)
   =e\!\left(\frac{ah\overline{dkp}}{it_1}\right).
~~~
Only now, using smooth majorants and positivity as in PC, enlarge i to all integers **coprime to d** instead of coprime to f. The remaining p condition is unchanged.

For two copies put $`z=pp'`$, $`\Delta=hp'-h'p`$. The diagonal $`\Delta=0`$ has $`O(X^{o(1)}HS)`$ choices by factoring the common product, giving PC (7) up to $`X^{o(1)}`$. For $`\Delta\ne0`$ completion of k gives

~~~math
 \frac{U}{f i t_1}\sum_m
 \widehat\psi\!\left(\frac{m U}{f i t_1}\right)e(mb/f)
               S_K(m\overline{dz},a\Delta;it_1).                     \tag{4}
~~~
Thus $`|m|\ll X^\epsilon fS/d`$ up to rapid decay. The zero-frequency bound PC (9) is unchanged, by $`\sum_{i\asymp U}(a\Delta,it_1)\ll X^{o(1)}Ut_1`$. The i condition is exactly $`(i,dz)=1`$ and $`(dz,t_1)=1`$. No inverse modulo d has been assumed when d and f overlap.

## 3. The unchanged level and the changed cusp

At fixed $`f,d\mid f`$ (that is, fix f and then its divisor d), use LC §§2–3 with the coprime pair $`(dz,t_1)`$ instead of $`(z,t)`$. In particular the cusps are $`\infty,1/t_1`$ at the same level $`W=dz t_1=zt\asymp S^3`$, $`(A,W)=1`$. The denominator in the trace formula is $`it_1\sqrt{dz}`$. Include the unit phase from this cusp in the n sequence as in LC, where $`n=|\Delta|`$. The scales for the nonzero frequencies satisfy

~~~math
    M\ll X^\epsilon f S/d,\qquad D'\ll HS,\qquad
    Z=\frac{Ut_1\sqrt{dz}}{4\pi\sqrt{AMD'}}
                  \asymp\frac{US^2}{\sqrt{d A M D'}},\quad
    Z^{-1}\ll X^{2\epsilon}.
~~~
Indeed $`FH\asymp U^2 S^2(\log X)^5/X`$. In particular $`M,D'\ll W`$. Compared to LC (3), the external Poisson factor is $`d/(fS)`$ instead of $`1/(fS)`$ and the restored trace factor is $`US^2/\sqrt d`$ up to constants, instead of $`US^2`$. All scaled seminorms are unchanged: $`mU/(fit_1)`$ has precisely its new natural scale.

For clarity the aggregate LC (4) survives without primality. At fixed $`z,t,n`$, and fixed $`g=(p,p')`$, there are $`X^{o(1)}`$ factorizations of z, and for each at most $`O(1+Hg/S)`$ choices of $`h,h'`$ by the reduced linear equation. For $`D_0\mid A^\infty`$ we have $`(D_0,g)=1`$. Count pairs $`hp'/g,h'p/g\ll HS/g`$ with nonzero difference $`\asymp D'/g`$ divisible by $`D_0`$. This gives $`O(HSD'/(g^2 D_0))`$ before factoring, with no additive 1 for a nonempty difference range. Summing over g with the preceding multiplicity costs

~~~math
 \sum_{g\le2S}X^{o(1)}(1+Hg/S)\frac{HS D'}{g^2 D_0}
                    \ll X^{o(1)}HS D'/D_0 .
~~~
Different g at fixed z cost only $`\tau(z)`$ by Cauchy. Including at most $`O(S)`$ choices of t proves LC (4), hence LC (5), for each fixed $`f,d`$; it is unnecessary to save the factor d in the number of t. The coefficient at m is just $`e(\pm mb/f)`$ on the interval.

Finally, LC (6) now has $`\sqrt{FS/d}`$ instead of $`\sqrt{FS}`$. For the exceptional term this follows by replacing $`US^2`$ by $`US^2/\sqrt d`$ and $`MD'`$ by at most $`O(X^\epsilon FHS^2/d)`$ in the increasing $`(MD')^{(1-\vartheta)/2}`$ bound. The three changes therefore multiply to $`d\cdot d^{-1/2}\cdot d^{-1/2}=1`$. There are $`X^{o(1)}`$ choices of d. LC (7) and its final exponent follow verbatim. The diagonal and zero-frequency exponents are $`u-.5+2\epsilon+o(1)`$ and $`u+2s-1+4\epsilon+o(1)`$ respectively. Both save a power under (2). This proves (1).

## 4. The split estimate

For $`s\le.22`$ use [L, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) with $`(Q_1,Q_2,Q_3)=(Q,S,R)`$. The first two conditions have margin by (3), and the larger of the last two exponents is at most

~~~math
        \vartheta+.5+v+4s+2\epsilon
        \le 1+\vartheta+3.5s+2\epsilon\le 1.98875+2\epsilon .
~~~
Here $`2(v-s)\le1`$; harmless constant factors are absorbed by the strict margins.

For $`.22\le s\le.2528`$ apply H4+ §2. In L, Proposition 4.5, the coefficient at the residual product rt has size at most $`\tau(rt)`$, explicitly allowed in the proposition. Expand it in both copies in the second error, retaining the separated product coefficients. The only conditions on the inner p variable besides its own cutoff are $`(p,a i r_2t)=1`$; no primality is used. After Cauchy the costs of merging the other factors are still divisor multiplicities. The proof of the diagonal and zero-frequency estimates of [H4](hecke-fourth-lift.md) applies, counting $`hp'=h'p`$ by factoring. For H4 (6), at fixed f and $`g=(p,p')`$ count $`hp'/g,h'p/g\ll HS/g`$ with nonzero absolute difference $`\asymp D'/(fg)`$, using multiplicity $`X^{o(1)}(1+Hg/S)`$ as in §3. Summing $`g,f`$ gives the same $`X^{o(1)} HS D'`$ aggregate. In particular no dependence on a primality or squarefree condition on p or t remains in this step.

Only H4+ (3) needs an additional check, since $`z=pp'\asymp S^2`$ can now have small factors relative to M. It is odd and coprime to A. In the proof of that squared bound, split $`m=e m'`$, $`e\mid z^\infty`$, $`(m',z)=1`$, and use [OST §3](one-smooth-trilinear.md) with moment parameter 2. More explicitly, the fourth moment of the short Hecke polynomial with weight $`|c_{\pi,\infty}(\pm e)|^2`$ has length $`O(M^2/e)\ll X^{2\epsilon}z`$ and coefficient norm squared $`\ll X^{o(1)}(M/e)^2`$. Its spectral sum to height $`T\ge2`$ is $`\ll X^{2\epsilon+o(1)}T^2 (M/e)^2`$. The opposite fourth moment, with $`a_0\mid A`$, is

~~~math
 \sum_{|t_\pi|\le T}|c_{\pi,\infty}(\pm e)|^2
               |\lambda_\pi(a_0)|^4\,d\omega_\pi
       \ll X^{o(1)} A^\vartheta T^2 e(1+\sqrt A/z)
~~~
by the same pre-trace argument at $`e a_0`$ in OST §3, retaining A rather than replacing it by X. Consequently Cauchy and the $`X^{o(1)}`$ choices of e give H4+ (3) with unchanged exponent
$`\vartheta\min(1,\nu A)/2+(.25-s)_++4\epsilon+o(1)`$, since $`A\le X^{1+\epsilon}`$. The split is **not** made in H4+ (4); the common m interval there stays intact.

The exceptional interpolation H4+ (5) remains valid up to .2528: the displayed rational function there is decreasing for $`s<1/3`$. Thus the relative exponent for the nonzero off-diagonal is at most

~~~math
       (v+4s+.115+(.25-s)_+-1.5)/2+20\epsilon+o(1)
                             \le -.0001+20\epsilon+o(1).
~~~
The diagonal and zero frequency obey $`2v+s-1\le-\kappa`$ and $`2(v+s)-1.5\le s-.5`$, apart from the earlier slack costs. This proves (3).

The conclusions are distribution estimates on explicitly separated modulus slots. They do not supply a sign on any unsplit remainder.


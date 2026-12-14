# Exhausting all small-subset choices and all leftover prime ranks changes the sign

Use TC = [the asymmetric two-cap comparison](asymmetric-two-cap.md), JM = [the simultaneous mirror completion](two-cap-joint-mirror-completion.md) and PL = [the reflected-prime template](prime-left-correction-template.md). This note is an **additive partition of actual critical divisors** after the real TC calibration. It does not assign two overlapping whole-row gains to the same integer. All signs below are for this partition, not for a separate angular or unordered deletion.

## 1. Full accounting and extent of the completion

Let $`N`$ be even, $`\ell=\log N`$, $`B=\sqrt N/\ell^A`$ with the original fixed large $`A`$, $`J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z`$, $`J_-=\{m\in J:m<N/2\}`$ and $`H=\mathfrak S(N)N/(2\ell^2)`$ with the full singular series. Use $`[f,g]=\sum_{m\in J}f(m)g(N-m)`$, $`P`$ the prime indicator, $`S_B`$ the squarefree semiprimes with both primes $`>B`$, $`h_P=P+S_B`$. Keep JM §1's **matched** left strip and unchanged right comparison:

~~~math
 \delta=\eta^{.999},\quad D_L=B/N^\delta,\quad
 L=\log(1/\eta),\quad a=1/L,\quad \beta=\eta\ \text{or }a^2,\quad
 \sigma_0=T_0\delta,\quad T_0=10^{20},\quad Z=N^{\sigma_0}.
~~~
Take $`\eta>0`$ sufficiently small and fixed before even $`N\to\infty`$, and then $`\eta\downarrow0`$. Write $`X\simeq Y`$ for an error in absolute $`N`$-limsup $`O_j(\eta^j)`$ for every fixed $`j`$. In particular this is $`o(\delta^4)`$ in those limits. All normalized asymptotics using $`o(\delta^4)`$ below have this **iterated** interpretation, not an assertion of convergence in $`N`$ at fixed $`\eta`$.

For clarity put $`M_{\alpha,y}=\mu^2 1_{P^->N^\alpha}\sum_{d\mid\,\cdot,\ d\le y}\mu(d)`$. On the strict left use

~~~math
 U=(M_{\eta,B}-h_P)_+,\quad C=M_{\eta,B}-M_{\eta,D_L},\quad
 A_L=(U-C)_+,\qquad B_L=A_L-(M_{\eta,D_L}-h_P).
~~~
Thus $`B_L=|(M_{\eta,B}-h_P)_-|+(C-U)_+`$ with negative part in absolute value. The original negative-part gain is retained. On the right use $`A_R(n;m)`$ of JM §1: $`W_\beta(n)-h_P(n)`$ if $`\gamma(m)\le a/2`$, and $`M_{\beta,B/N^{a/4}}(n)-h_P(n)`$ otherwise. Here $`\gamma`$ is the gap from the last divisor at most $`\sqrt N`$ in base-$`N`$ exponent, and $`W_\beta`$ uses a single Möbius sign per eligible divisor with a split $`ij`$ satisfying $`i\le N^a`$, $`j\le B/N^a`$, on squarefree $`N^\beta`$-rough rows. For $`G\subset J_-`$ put

~~~math
 \mathcal B(G)=\sum_{m\in G}\big(B_L(m)P(N-m)+A_L(m)A_R(N-m;m)\big),
 \qquad \frac{g(N)}{2H}\simeq \frac{\mathcal B(J_-)}H.              \tag{1}
~~~
The last statement is JM §1, where $`g`$ is the full ordered prime count.

Take the **entire** left set $`\mathcal G`$ of squarefree integers $`N/4\le m<N/2`$ with precisely four primes up to $`Z`$, denoted $`p,s_1,s_2,t`$, satisfying

~~~math
 (\log_N p,\log_N s_1,\log_N s_2,\log_N t)/\delta
      \ \in\ (4,5,6,9)+(-.01,.01]^4 .
~~~
Here and throughout $`\sigma_0<10^{-9}`$. There is no test of $`N-m`$, no prescribed central factor size, and no forbidden crossing. In particular $`p=P^-m>N^\eta`$ and $`h_P(m)=0`$. The TC mixed zero tests still hold with $`1_{\mathcal G}A_L`$ in place of $`A_L`$: mass and largest-prime bounds are inherited, the four slots and remaining roughness are fixed-rank product comparisons, and the near test still uses its own actual half-divisor. Apply these tests separately on the near and far branches and use the negligible $`S_B`$ pairing of TC. Consequently

~~~math
 \frac{\mathcal B(\mathcal G)}H\simeq
        \frac{[1_{\mathcal G}(B_L-A_L),P]}H
       =-\frac{[1_{\mathcal G}M_{\eta,D_L},P]}H .                    \tag{2}
~~~
This is calibration **over the entire left set**. It does not assert a pointwise replacement for $`W_\beta`$, nor apply a zero test to an opposite-end selected subset.

Set $`S=s_1s_2t`$. Pairing divisors with and without $`p`$ gives exactly, on $`\mathcal G`$,

~~~math
 -M_{\eta,D_L}(m)=
       -\sum_{\substack{d\mid m/p\\D_L/p<d\le D_L}}\mu(d).
~~~
Write each $`d=yR`$ uniquely with $`y\mid S`$, $`P^-R>Z`$. Use the rescaled prime exponents $`1000\log_N q`$ and intervals

~~~math
             I_2=(29,31],\quad I_3=(74,76],\quad I_4=(1,2].
~~~
For $`E=23`$ or $`234`$ (indices in the indicated set), let $`J_E(R)=1`$ if $`R`$ has **at least one** prime in **each** indicated interval and zero otherwise. Define

~~~math
 \begin{split}
 K_E(m)&=-1_{\mathcal G}(m)
   \sum_{\substack{d\mid m/p\\ D_L/p<d\le D_L}}
          \mu(d)J_E(R),\\
 K_{\neg E}(m)&=-1_{\mathcal G}(m)
   \sum_{\substack{d\mid m/p\\ D_L/p<d\le D_L}}
          \mu(d)(1-J_E(R)).
 \end{split}                                                       \tag{3}
~~~
There is no requirement on any other prime of $`R`$ except $`P^-R>Z`$. In particular the fixed $`.00006`$ and $`.100`$ restrictions of JM are **not** present. All eight $`y`$ are included, with their true endpoints. When several primes qualify for a given slot, the indicator is still one. Multiple different $`R`$ or $`y`$ on a row represent different divisors and keep their signs.

The exact residual after the calibrated comparison is

~~~math
 \boxed{\displaystyle
   \frac{g(N)}{2H}\simeq
   \frac{\mathcal B(J_-\setminus\mathcal G)}H+
   \frac{[K_{\neg E},P]}H+\frac{[K_E,P]}H .}                        \tag{4}
~~~
We prove that the last term for **both** choices of $`E`$ is strictly negative at order $`\delta^4`$, while the difference $`K_{23}-K_{234}`$ (both main intervals present, third absent) gives a positive contribution. For $`E=23`$ all witnesses missing at least one of $`I_2,I_3`$ are still in $`K_{\neg E}`$, including when they coexist with counted witnesses. All left integers outside the exact four-tag set or outside the indicated quarter interval retain the full comparison in (1). Neither of these two remaining terms has been signed here.

## 2. Real prime count with an error smaller than the signal

Write $`z_0,z_1,z_2,z_3`$ for the four small-slot exponents divided by $`\delta`$ in their original order, and $`v_y=\log_N y/\delta`$. For each sign and each $`y`$, the labels on the prime count are

~~~math
 h=p S R,\quad D_L/(p y)<R\le D_L/y,\quad
 P^-R>Z,\quad \mu^2(R)J_E(R)=1,\quad
 m=hf,\quad P^-f>Z,\quad \mu^2(m)=1 .
~~~
Use $`N/4\le m<N/2`$ and the **actual prime** $`N-m`$. Each labeled row counts its specified critical divisor, not an arbitrary representation of a whole row. Put

~~~math
 \Phi_E=-\sum_{p,s_1,s_2,t}\frac1{pS}
     \sum_{y\mid S}\mu(y)
       \sum_{\substack{D_L/(py)<R\le D_L/y\\P^-R>Z}}
             \frac{\mu(R)J_E(R)}R .
~~~
We have

~~~math
          \frac{[K_E,P]}H=
              \frac{e^{-\gamma_E}}{2\sigma_0}\Phi_E+o(\delta^4),   \tag{5}
~~~
where $`\gamma_E`$ denotes Euler's constant, unrelated to the index set.

Here are details of the required precision. The real prime count follows PL §§3–4 and JM §3 **without any crossing removal**. Every $`h`$ satisfies $`B/N^\delta<h\le BN^{24\delta}`$; the lower inequality uses $`S/y\ge1`$, the upper $`\sum z_j\le24.04`$ and the factor $`N^{-\delta}`$. The interval for the reflected prime is $`(N/2,3N/4]`$. True nonunit labels are impossible since all factors are below that prime. Sieve $`f`$ to $`Z`$ omitting the primes of $`hN`$; repeated primes or square exceptions cost $`O_\eta(N^{1-3.99\delta+o(1)})`$ at fixed $`\eta`$, with all divisor multiplicity, as in PL. Apply both grouped brackets of PL with level $`N^{10^{-5}}`$ and upper even orders $`2\lfloor10^{-5}/(100\sigma_0)\rfloor+2i`$ on the logarithmic dyadic groups. The total relative discrepancy in the product model is $`O_j(\delta^j)`$ for **every** fixed $`j`$ by the factorial tails, not a fixed numerical relative tolerance.

For the resulting modulus $`hc'`$ choose as $`q_2,q_3`$ the **least** prime of $`R`$ in each of $`I_2,I_3`$. Use $`b_1=hc'/(q_2q_3)`$ and $`b_2=q_2,\ b_3=q_3`$ in [Maynard III, Theorem 1.2](https://arxiv.org/pdf/2006.08250#page=3), with parameter $`.0001`$ on the two prime endpoints. The exponents of the two dyadic lengths satisfy $`.004<x_2<.0493`$, $`x_2+x_3>.1012`$, $`x_3+.6x_2<.0996`$, since their actual ranges are $`(.029,.031]`$ and $`(.074,.076]`$ up to $`o(1)`$. Also $`4hc'<(N/2)^{.5001}`$ eventually. The compatible residues are $`N`$, independent of the last slot on the first combined modulus. In the combined modulus all primes above $`Z`$ recover exactly $`R`$. The four small labels have at most $`O(\ell^4)`$ choices, the sieve modulus is then fixed, and the eight subsets are a bounded multiplicity. The extra prime-slot tests, the canonical choice and the Möbius signs are bounded coefficients on the modulus after these choices. These losses and the polynomial grouped coefficients are absorbed by the arbitrary logarithmic saving at fixed $`\eta`$. There is no reliance on uniqueness of a requested slot in $`R`$.

As in PL, restoring model coprimality costs $`o_\eta(1)`$ after normalization. The survival is $`(1+o_\eta(1))\mathfrak S(N)e^{-\gamma_E}/(\sigma_0\ell)`$ times $`1/h`$ in the progression density, and the prime interval mass is $`(1+o(1))N/(4\ell)`$, giving exactly the factor in (5). The total absolute harmonic mass before the survival is $`O(\sigma_0^{-1})`$: use bounded four prime sums and $`\prod_{Z<q\le N}(1+1/q)\ll\sigma_0^{-1}`$. Thus the normalized relative-model errors cost at most $`O_j(\delta^j\sigma_0^{-2})`$, which is $`o(\delta^4)`$ on choosing $`j>6`$. All other errors tend to zero first at fixed $`\eta`$. This proves (5).

## 3. Signed measure and the exact third finite difference

Let $`\nu_i`$ be the measure $`1_{I_i}(v)\,dv/v`$, with total mass $`\lambda_i`$. An asterisk denotes additive convolution and $`\delta_0`$ the unit atom. Define the **positive** density

~~~math
       F_E(v)\,dv=\mathop{*}_{i\in E}
           \left(\sum_{j\ge1}\frac{\nu_i^{*j}}{j!}\right).
~~~
These are finite measures with bounded densities; locally only finitely many terms are nonzero. Put $`b=1000\sigma_0`$ and $`\omega=1000\delta`$ so that $`b=T_0\omega`$. The harmonic Möbius measure of all squarefree $`R`$ with $`P^-R>Z`$ in the variable $`v=1000\log_N R`$ is, in the fixed-$`\eta`$ limit,

~~~math
        \delta_0-G_b(v)\,dv,\qquad
 G_b(v)=1_{v>b}\frac{\varrho(v/b-1)}{v}.                           \tag{6}
~~~
Indeed expanding by unordered prime exponents gives the convolution exponential of $`-1_{v>b}\,dv/v`$. Its cumulative function at $`v\ge0`$ is $`\varrho(v/b)`$: after scaling, differentiate the simplex expansion and use $`x=\sum x_i`$ to cancel one denominator. This gives $`x\varrho'(x)=-\varrho(x-1)`$ for $`x>1`$ with $`\varrho=1`$ on $`[0,1]`$. Equivalently $`x\varrho(x)=\int_{x-1}^{x}\varrho(t)\,dt`$ for $`x\ge1`$, so $`\varrho`$ is positive decreasing with $`\varrho(x)\le1/\lfloor x\rfloor!`$. Thus $`G_b(v)\,dv`$ is a probability measure, the dilation by $`b`$ of $`q(u)\,du=1_{u>1}\varrho(u-1)\,du/u`$, with all moments finite and first moment

~~~math
                       \kappa=\int_0^\infty\varrho(u)\,du>1 .
~~~
For each marked interval, requiring it be nonempty replaces the convolution exponential of $`-\nu_i`$ by that exponential **minus the unit atom**. Relative to the full measure this convolves by $`\delta_0-\exp_*(\nu_i)`$, where $`\exp_*(\nu_i)=\sum_{j\ge0}\nu_i^{*j}/j!`$. Since the marked intervals are disjoint and $`b<1`$, the signed density under the full test $`J_E`$ is exactly

~~~math
        S_{E,b}(v)=(-1)^{|E|}\big(F_E(v)-(G_b*F_E)(v)\big).         \tag{7}
~~~
In particular for three required intervals the sign is $`G_b*F_E-F_E`$, whereas with two it is the reverse. This derivation imposes existence, not the number of ways to pick marked primes.

For fixed $`\eta`$ the reciprocal PNT justifies all these measures on the needed bounded intervals. The prime exponents are bounded away from zero, the rank is bounded, repeated primes have negligible harmonic mass and hyperplane boundaries have zero measure. The vanishing endpoint shifts from $`\log_N\ell^A`$ disappear in this first limit. Write $`\mathcal R`$ for the four-dimensional box of the $`z_j`$ from §1. It follows that

~~~math
 \lim_N\Phi_E=
 -\int_{\mathcal R}\prod_{i=0}^3\frac{dz_i}{z_i}\;
       \omega\int_0^{z_0}\sum_{y\mid S}\mu(y)
       S_{E,b}\big(500-\omega(1+v+v_y)\big)\,dv .                   \tag{8}
~~~
In this integral $`y\mid S`$ denotes the eight subsets of $`\{1,2,3\}`$, $`\mu(y)=(-1)^{\#y}`$ and $`v_y=\sum_{j\in y}z_j`$. In particular the orientation of the endpoint interval gives the outer **minus sign** from $`-\mu(d)`$, not an extra sign from interchanging the endpoints.

Near $`500`$, $`F_E`$ is $`C^5`$. Indeed no supported summand there uses fewer than eight prime factors, since even one in $`I_2`$ and six more of exponent at most 76 have sum at most 487. Each interval density is bounded of bounded variation. Distributing derivatives to distinct factors leaves at least two bounded integrable densities for continuity, proving the claim. We may replace $`F_E`$ by a compactly supported $`C^5`$ extension agreeing on a neighborhood of 500, in (7)–(8), at cost smaller than every power of $`b`$ there: the error is bounded by a constant times a tail probability of $`q`$ beyond a fixed positive multiple of $`1/b`$.

For $`\Delta_h f(x)=f(x)-f(x-h)`$ the sum in (8) is the product of the three backward differences of steps $`h_j=\omega z_j`$, evaluated at $`500-\omega(1+v)`$. The identity

~~~math
     \Delta_{h_1}\Delta_{h_2}\Delta_{h_3} F_E(x)
        =\int_0^{h_1}\int_0^{h_2}\int_0^{h_3}
             F_E^{(3)}(x-u_1-u_2-u_3)\,du_3\,du_2\,du_1
~~~
and $`F_E(x)-(G_b*F_E)(x)=\int q(u)(F_E(x)-F_E(x-bu))\,du`$ give the uniform expansion

~~~math
 \sum_{y\mid S}\mu(y)S_{E,b}(500-\omega(1+v+v_y))
 =(-1)^{|E|}\kappa b\,\omega^3 z_1z_2z_3 F_E^{(4)}(500)
                                 +O(b\omega^3(b+\omega)).
~~~
Here we used the finite second moment of $`q`$ and the bounded fifth derivative of the extension. Integrating leaves $`\int_{\mathcal R}\prod dz_i=(.02)^4`$ because the fourth factor $`z_0`$ comes from the actual length of the critical window. Since $`b/\sigma_0=1000`$ and $`\omega=1000\delta`$, (5) gives

~~~math
 \boxed{\displaystyle
 \frac{[K_E,P]}H=
 (-1)^{|E|+1}\,\frac{e^{-\gamma_E}}2\,\kappa\,10^{15}(.02)^4
                   F_E^{(4)}(500)\,\delta^4+o(\delta^4).}           \tag{9}
~~~
The large fixed $`T_0`$ affects the required range of $`\eta`$ but cancels from the leading coefficient. Retaining only one of the eight $`y`$ would not give this fourth derivative or this scale.

## 4. A finite, rational derivative certificate

The following enclosures suffice:

~~~math
 \boxed{\displaystyle
 8.28\cdot10^{-19}<F_{23}^{(4)}(500)<8.63\cdot10^{-19},\qquad
 -2.05\cdot10^{-18}<F_{234}^{(4)}(500)<-1.08\cdot10^{-18}.}         \tag{10}
~~~
We give the full reductions and an exact rational check below.

Write $`i,j,k`$ for counts from $`I_2,I_3,I_4`$; $`i,j\ge1`$, and $`k=0`$ for the two-interval test, $`k\ge1`$ for the three-interval one. Put

~~~math
 M_{ijk}=\frac{\lambda_2^i\lambda_3^j\lambda_4^k}{i!j!k!},\qquad
 A=M_{450}.
~~~
Use $`.0666<\lambda_2<.0667`$, $`.0266<\lambda_3<.0267`$, $`.693<\lambda_4<.694`$ (e.g. the logarithm series at $`1/30,1/75,1/3`$). Thus $`9.09\cdot10^{-17}<A<9.33\cdot10^{-17}`$. A contributing vector must satisfy

~~~math
              29i+74j+k\le500\le31i+76j+2k.                       \tag{11}
~~~
These inclusive tests suffice for upper bounds, even when a boundary has zero density. For $`i+j\ge5`$ each fourth derivative is absolutely bounded by $`.61M_{ijk}`$. Indeed the first two normalized densities have supremum $`<.52`$ and total variation $`<1.04`$, including the jumps. Differentiate four separate factors, leave one in the supremum norm and all others in the mass norm; $`.52\cdot1.04^4<.61`$. For $`i+j<5`$ use the third density too, costing at most $`1.5\cdot3^4<122`$ in place of $`.61`$.

Retain exactly $`(4,5,k)`$ with $`0\le k\le4`$ for detailed calculation in their respective tests. The sum of all **other** masses divided by $`A`$ is less than $`.000274`$ for $`k=0`$ and $`.00811`$ for $`k\ge1`$, with less than $`10^{-100}`$ in the latter for $`i+j<5`$. For $`k=0`$ the other possible pairs are $`(14,1),(12,2),(9,3),(7,4)`$. For positive k take the least admissible $`k_0`$ from (11), raising it to 5 for $`(4,5)`$, and bound the k-sum by $`.694^{k_0}/(k_0!(1-.694/(k_0+1)))`$ if the lower endpoint does not exceed the upper endpoint. This uses only finite rational comparisons as reproduced below.

For the retained terms approximate the density on $`(a',B']`$ of length $`h=B'-a'`$ by

~~~math
           P(x)=\sum_{j=0}^{m-1}(B'-x)^j/(B')^{j+1},
             \quad m=5,5,13\text{ respectively}.
~~~
Its nonnegative defect $`(1-x/B')^m/x`$ is decreasing inside the interval. Its mass, supremum and total variation (including both endpoint jumps) are each at most $`(h/B')^m`$ times the corresponding bound for the original density. The approximant also obeys the original bounds by monotonicity. Telescoping the convolution and using the same derivative placement as before, the error for $`(4,5,k)`$ is at most

~~~math
 .61 M_{45k}\big(4(2/31)^5+5(2/76)^5+k/2^{13}\big).
~~~
It is less than $`.000003 A`$ for $`k=0`$, and the sum is less than $`.00011 A`$ for $`1\le k\le4`$.

For reproducibility put $`w=B'-x`$ on each factor. The Laplace transform in w of the indicated polynomial on $`[0,h]`$ is

~~~math
  \sum_{j=0}^{m-1}\frac{1}{s^{j+1}}\left(
       \frac{j!}{(B')^{j+1}}-e^{-hs}
       \sum_{d=j}^{m-1}\frac{d!}{(d-j)!}\frac{h^{d-j}}{(B')^{d+1}}
                                                    \right).
~~~
Multiply the transforms with exponents $`4,5,k`$, divide by $`4!5!k!`$, and replace $`e^{-us}s^{-j}`$ by $`(4+2k-u)_+^{j-5}/(j-5)!`$. This is the fourth derivative at deficit $`4\cdot31+5\cdot76+2k-500=4+2k`$; the sign is positive because the derivative order is even. All $`j\ge9`$. Equivalently the replacement follows by repeated convolution of truncated powers. For $`k=0`$ the rational result lies strictly between $`8.455`$ and $`8.456`$ in units $`10^{-19}`$; for $`1\le k\le4`$ their sum lies strictly between $`-1.567`$ and $`-1.566`$ in units $`10^{-18}`$. Adding all the preceding absolute errors, less than $`1.6\cdot10^{-20}`$ and $`4.8\cdot10^{-19}`$ respectively, proves (10).

### Reproducible arithmetic (Python standard library, all comparisons exact)

```python
from fractions import Fraction as F
from math import factorial as f

u, v, w = F(667,10000), F(267,10000), F(694,1000)
Alo = F(666,10000)**4 * F(266,10000)**5 / (f(4)*f(5))
Ahi = u**4 * v**5 / (f(4)*f(5))
assert F(909,10**19) < Alo < Ahi < F(933,10**19)
T0 = T1 = tiny = F(0)
for i in range(1,18):
    for j in range(1,7):
        m = u**i*v**j/(f(i)*f(j)*Alo)
        lo, hi = 29*i+74*j, 31*i+76*j
        if (i,j)!=(4,5) and lo <= 500 <= hi:
            T0 += m
        k = max(5 if (i,j)==(4,5) else 1, (501-hi)//2)
        if lo+k <= 500:
            term = m*w**k/(f(k)*(1-w/(k+1)))
            T1 += term
            if i+j < 5: tiny += term
assert T0 < F(274,10**6) and T1 < F(811,10**5) and tiny < F(1,10**100)
loss = [F(61,100)*w**k/f(k)*(4*F(2,31)**5+5*F(2,76)**5+F(k,8192))
        for k in range(5)]
assert loss[0] < F(3,10**6) and sum(loss[1:]) < F(11,10**5)
assert (F(61,100)*T0+loss[0])*Ahi < F(16,10**21)
assert (F(61,100)*T1+122*tiny+sum(loss[1:]))*Ahi < F(48,10**20)

def product(D, E, cut):
    a = {}
    for (i,u0),v0 in D.items():
        for (j,w0),y0 in E.items():
            if u0+w0 < cut:
                key = (i+j,u0+w0)
                a[key] = a.get(key,0) + v0*y0
    return a

def value(k):
    cut, P, den = 4+2*k, {(0,0):1}, 1
    for b,h,m,n in [(31,2,5,4),(76,2,5,5),(2,1,13,k)]:
        Q = {}
        for j in range(m):
            Q[j+1,0] = f(j)*b**(m-j-1)
            Q[j+1,h] = -sum(f(i)//f(i-j)*h**(i-j)*b**(m-i-1)
                           for i in range(j,m))
        for _ in range(n):
            P = product(P,Q,cut)
        den *= f(n)*b**(m*n)
    return sum(F(r*(cut-u0)**(i-5),f(i-5)) for (i,u0),r in P.items())/den

assert F(8455,10**22) < value(0) < F(8456,10**22)
assert F(-1567,10**21) < sum(value(k) for k in range(1,5)) < F(-1566,10**21)
print("all rational checks passed")
```

## 5. Direction and remaining witnesses

Since $`e^{-\gamma_E}/2>1/4`$, $`\kappa>1`$ and $`10^{15}(.02)^4=1.6\cdot10^8`$, (9)–(10) imply in the iterated limits

~~~math
 \begin{aligned}
 \limsup_{\eta\downarrow0}\limsup_{2\mid N\to\infty}
                  [K_{234},P]/(H\delta^4)&<-4\cdot10^{-11},\\
 \limsup_{\eta\downarrow0}\limsup_{2\mid N\to\infty}
                  [K_{23},P]/(H\delta^4)&<-3\cdot10^{-11},\\
 \liminf_{\eta\downarrow0}\liminf_{2\mid N\to\infty}
                  [K_{23}-K_{234},P]/(H\delta^4)&>8\cdot10^{-12}.
 \end{aligned}
~~~
These are one-orientation amounts. In particular the two-slot net is **not** estimated by adding two separately upper-bounded families: its own complete expression is (9). It is the union of the three-slot negative term and the positive contribution with the third slot absent. Formula (4) uses either of these nested choices, never both.

For example, JM's designated left row has a coupled $`R`$ interval and $`y=t`$ with $`Rt`$ in $`(D_L/p,D_L]`$, so that this **particular** term is included if all three intervals are occupied. Its other possible critical divisors are independently tested in (3). The present calculation includes all admissible $`R`$ sizes for each $`y`$, all leftover ranks, and all further crossings, not just that particular term. It is **not** a claim that each individual row has changed sign or that a net on the original selected row set follows just from a sum over divisors. On the full complement of $`\mathcal G`$, including other small-prime lists, the original left gain and the actual right product remain exactly as in (1). Within $`\mathcal G`$ the surviving witnesses for the stronger two-slot version are precisely those for which $`R`$ has no prime in $`I_2`$ or no prime in $`I_3`$ (or both). Their sign and that of the rest of (4) remain open.


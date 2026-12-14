# A fixed positive lower bound for the actual left correction against reflected primes

The statement here concerns the specific left correction of *A nonnegative left arm and the exact sign of its calibration* (LC). It is **not** inferred from the positive sign of the Dickman scalar. The calculation counts a genuine disjoint family of composite integers with prime reflections at every sufficiently large even target. Its contribution to the remaining signed right arm is not estimated by the lower bound.

## 1. Setup and statement

Let $`N`$ be even, $`\ell=\log N,\ l=\log\ell,\ B=\sqrt N/\ell^A`$ with the fixed sufficiently large A of LC, $`J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z`$, and

~~~math
 H=\frac{\mathfrak S(N)N}{2\ell^2},\qquad
 \mathfrak S(N)=\prod_{r\mid N}\frac r{r-1}
                \prod_{r\nmid N}\left(1-\frac1{(r-1)^2}\right),
~~~
with prime products. Write $`\langle X,Y\rangle=\sum_{m+n=N,\ m,n\in J}X(m)Y(n)`$, and P for the prime indicator. Fix sufficiently small $`\eta>0`$ before sending $`N\to\infty`$, and put $`\delta=\eta^{.999},\ D=B/N^\delta,\ w=N^\eta,\ \rho=1_{P^->w}`$. In LC,

~~~math
 \begin{split}
 M_w(m)&=\rho(m)\mu^2(m)\sum_{d\mid m,\,d\le B}\mu(d),\\
 V_w&=M_w-P-S_B,\qquad
 U=V_w-V_w1_{m<N/2}1_{V_w<0},\\
 C_\infty(m)&=\rho(m)\mu^2(m)\sum_{d\mid m,\,D<d\le B}\mu(d),\\
 H_0(m)&=1_{m<N/2}\left(\max_{j\ {\rm including}\ \infty} C_j(m)-U(m)\right)_+ .
 \end{split}
~~~
Here $`S_B`$ indicates squarefree semiprimes having both factors above B. Every $`C_j`$ retains some subset of the terms of $`C_\infty`$; that and inclusion of the full column in the maximum are all that will be needed. All columns are zero outside J.

We prove the uniform-in-$`\eta`$ estimate

~~~math
 \boxed{\displaystyle
 \text{For every sufficiently small fixed }\eta,\qquad
 \liminf_{2\mid N\to\infty}\frac{\langle H_0,P\rangle}{H}
                      \ \ge\ 10^{-37}.}                             \tag{1}
~~~
The constant is deliberately conservative. There is no effective lower threshold for N asserted here. In fact the counted rows all have $`U=0`$, so the estimate uses the **correction**, not the original negative part of $`V_w`$.

## 2. The real labels and the complete divisor enumeration

Use fixed constants

~~~math
           T=10^{20},\qquad \zeta=10^{-9},\qquad \xi=10^{-5},
       \qquad \sigma=T\delta,\quad Z=N^\sigma .
~~~
Take $`\eta`$ so small that $`\sigma<\zeta`$. This is a single condition independent of N, plus the eventual conditions below. Write $`\log_N a=(\log a)/\ell`$. Choose four primes $`p,s_1,s_2,t`$ with $`\log_N(\cdot)/\delta`$ in the intervals of radius .01 centered at $`4,5,6,9`$, respectively. Take three further primes in the ranges

~~~math
   .029<\log_N q_2\le .031,\qquad
   .074<\log_N q_3\le .076,\qquad
   .001<\log_N q_4\le .002 .
~~~
Choose a prime $`q_1`$ so that

~~~math
 R=q_1q_2q_3q_4,\qquad
            11.49<\frac{\log_N(B/R)}{\delta}\le11.51 .
~~~
All intervals may consistently use a strict lower and inclusive upper end. In particular $`.390<\log_N q_1<.397`$ eventually, all eight prime ranges are disjoint, and $`p<s_1<s_2<t<Z<\min q_i`$. Put

~~~math
        h=R p s_1s_2 t,\qquad B N^{12.45\delta}\le h\le B N^{12.55\delta}.
~~~
The ordered prime label is uniquely recovered from h. Initially count all labeled integers

~~~math
      m=h f,\qquad N/4\le m<N/2,\qquad
           P^-f>Z,\qquad \mu^2(m)=1,\qquad N-m\ \text{prime}.       \tag{2}
~~~
Both m and $`N-m`$ are then in J, and $`p=P^-m>w`$. The integer f is $`>1`$, with no assumption on the parity of its number of prime factors.

Say a label has an extra crossing if for some $`x\mid R,\ 1<x<R`$, some $`y\mid p s_1s_2 t`$, and some $`u\mid f`$,

~~~math
                         B/p<x y u\le B .                           \tag{3}
~~~
The inclusion of $`p`$ among the choices for y here matters. We prove that a labeled row without (3) has $`H_0(m)=1`$ and is counted just once.

Consider any divisor of m in $`(B/p,B]`$. It has the form $`x y u`$ with $`x\mid R,\ y\mid p s_1s_2 t,\ u\mid f`$. In the absence of (3), only $`x=R`$ and $`x=1`$ remain.
* If $`x=R`$, necessarily $`u=1`$, since $`RZ>B`$.
* If $`x=1`$, necessarily $`u=f`$. Otherwise $`u\le f/Z`$ and $`yu\le m/(RZ)<B/p`$ eventually, since $`N/B^2=\ell^{2A}`$ and $`T>11.51+4.01`$.

Put $`S=s_1s_2 t,\ x_p=\log_N p/\delta`$, and for $`Y\mid S`$ set

~~~math
       \Delta_Y=\frac{\log_N(B/(RY))}{\delta},\qquad
       \epsilon_m=\frac{\log_N(B^2/m)}{\delta}=o_\eta(1).
~~~
The latter is $`O_A(l/(\delta\ell))`$, in particular less than .01 in absolute value eventually. The central values of $`\Delta_Y`$ and the **full** table of central deficits, in units $`\delta`$, are as follows:

~~~math
\begin{array}{c|rrrr}
  Y & RY & pRY & f(S/Y) & p f(S/Y)\\ \hline
 1         &11.5& 7.5&-7.5&-11.5\\
 s_1       & 6.5& 2.5&-2.5& -6.5\\
 s_2       & 5.5& 1.5&-1.5& -5.5\\
 t         & 2.5&-1.5& 1.5& -2.5\\
 s_1s_2    &  .5&-3.5& 3.5&  -.5\\
 s_1t      &-2.5&-6.5& 6.5&  2.5\\
 s_2t      &-3.5&-7.5& 7.5&  3.5\\
 S         &-8.5&-12.5&12.5& 8.5
\end{array}
~~~
In order, the four exact deficits $`\log_N(B/d)/\delta`$ are
$`\Delta_Y,\Delta_Y-x_p,x_p-\Delta_Y+\epsilon_m,-\Delta_Y+\epsilon_m`$.
Every table entry has error at most .06, with $`x_p=4+O(.01)`$, so none can cross a boundary of interest. The table includes candidates **outside** the interval; the preceding two bullets prove that it exhausts all candidates **inside** the interval.

On $`M_w(m)`$, pair divisors with and without p:

~~~math
        M_w(m)=\sum_{\substack{d\mid m/p\\B/p<d\le B}}\mu(d).
~~~
Use the first and third columns and deficits in $`[0,x_p)`$. The four hits are exactly

~~~math
       Rt,\quad Rs_1s_2,\quad fs_1s_2,\quad ft.
~~~
Their Möbius signs are $`-1,+1,\mu(f),-\mu(f)`$, so $`M_w(m)=0`$ regardless of $`\mu(f)`$. The rank is at least nine, hence $`V_w=U=0`$. For $`C_\infty`$, use all four columns and deficits in $`[0,1)`$; this narrower strip is contained in the broad interval since $`p>N^\delta`$. Only $`R s_1s_2`$ occurs and its sign is $`+1`$. Consequently $`H_0(m)=1`$.

If another good label gives the same m, the only four prime divisors below Z are the same $`p,s_1,s_2,t`$. Its narrow divisor also has to be $`R s_1s_2`$, whence R and then each of its four prime slots coincide. The cofactor f is fixed as well. Thus the number of good labels is a lower bound for the true pairing in (1), with no division by a rank-dependent multiplicity.

## 3. Harmonic mass and elementary sieve constants

Write $`\Sigma=\sum_h1/h`$ over the prime labels above, before imposing conditions on f. For every sufficiently small fixed $`\eta`$,

~~~math
                       \liminf_N \Sigma/\delta\ >10^{-15}.          \tag{4}
~~~
Indeed for fixed $`q_2,q_3,q_4`$ in range the $`q_1`$ exponent interval has length $`.02\delta`$, lying in $`[.390,.397]`$. By ordinary PNT and partial summation its reciprocal prime mass is at least $`.02\delta/.397+o_\eta(1)`$, uniformly. For the other seven prime intervals apply reciprocal PNT to each independently. This gives the lower bound for the liminf

~~~math
 \frac{.02}{.397}
   \log\frac{.031}{.029}\log\frac{.076}{.074}\log2
   \prod_{a\in\{4,5,6,9\}}\log\frac{a+.01}{a-.01}
       >10^{-15},
~~~
where even replacing $`\log(x/y)`$ by $`(x-y)/x`$ suffices. In particular the three other large-prime masses and four small-prime masses do **not** shrink with $`\eta`$; only the coupled $`q_1`$ window pays $`\delta`$. Also $`\limsup_N\Sigma\ll\delta`$ by the same estimates.

For clarity we give coarse constants for the grouped elementary sieve used twice below. Suppose the sifted primes lie below $`N^\lambda`$ with $`0<\lambda\le\zeta`$, and are assigned model exclusion rates $`g_r\le2/r,\ g_r\le2/3`$. In the two-root case the prime 2 has at most one forbidden class. Split them according to
$`N^{\lambda/2^{i+1}}<r\le N^{\lambda/2^i}`$
and take upper even order

~~~math
           k_i=2\lfloor \xi/(100\lambda)\rfloor+2i
~~~
and lower odd order $`k_i+1`$. Use the product of the upper polynomials and, for the lower bound, subtract the sum over groups of the upper-minus-lower difference in that group times all other upper polynomials. The pointwise inequalities follow by telescoping, since each upper bound is nonnegative. The complementary squarefree modulus in each expansion is $`\le N^\xi`$, since its exponent is at most $`  .04\xi+6\lambda<\xi `$. The number of terms including residue choices is $`N^{\xi+o(1)}`$: each modulus determines the groups, there are $`O(1+l)`$ choices of a special group, and the number of residue choices is at most the divisor count.

On a group $`x<r\le x^2`$ the rates sum to at most 20. For $`x\ge2`$ use $`\vartheta(t)=\sum_{p\le t}\log p\le4t`$ and partial summation, giving $`\sum 1/r\le 4/\log x+4`$; for smaller x it is immediate. The stated Chebyshev bound itself follows by induction from $`\vartheta(n)-\vartheta(\lceil n/2\rceil)\le n\log2`$ using the central binomial coefficient. The model survival on each group is at least $`e^{-60}`$, since $`-\log(1-g)\le3g`$ here. Its upper-minus-lower error relative to survival is at most $`e^{60}20^{k_i+1}/(k_i+1)!`$. The sum over these errors is $`<.01`$ by $`k_i\ge200+2i`$. The product of upper ratios is at most the exponential of their sum, and the lower subtraction has relative cost at most that product times the same sum. Thus the lower and upper model values are bounded below by half and above by twice the full product, respectively. No error proportional to the number of groups has been used. These constants are uniform in $`\lambda`$.

## 4. Counting (2) on the actual reflected primes

Let $`\mathcal N`$ be the number of labels in (2), still allowing (3). We prove

~~~math
       \liminf_N\frac{\sigma\,\mathcal N}{H\Sigma}
                       \ge e^{-\gamma_{\!E}}/4>1/16,                \tag{5}
~~~
where $`\gamma_{\!E}`$ is Euler's constant. The following is the only non-elementary distribution input: [Maynard, *Primes in arithmetic progressions to large moduli III*, Theorem 1.2, p. 3](https://arxiv.org/pdf/2006.08250#page=3).

Write the prime as $`P_0=N-hf\in(N/2,3N/4]`$. If $`(h,N)>1`$ there are no such primes since $`h<P_0`$. A prime dividing N cannot divide f either, since $`f<P_0`$. We may sieve f for primes $`r\le Z,\ r\nmid hN`$, allowing repetitions with h and dropping the outer squarefree test temporarily. These changes cost $`o_\eta(H)`$ even for the lower bound: except for the removed restrictions all factors of m exceed $`N^{3.99\delta}`$, so repetitions occur on $`O(N/N^{3.99\delta})`$ rows by the reciprocal-square tail. The number of h labels on any row is at most $`\tau_2(m)=N^{o(1)}`$, since h determines the label. This accounting is on the real rows before the sieve.

Apply the lower grouped polynomial of §3 with $`\lambda=\sigma`$. Each term counts precisely the prime progression

~~~math
       P_0\equiv N\pmod{h c},\qquad c\le N^\xi,\quad
                  (c,hN)=1,\quad P^+c\le Z .
~~~
The total error in replacing the prime counts by the usual coprime principal terms is $`o_\eta(H)`$. Here is the verification of the theorem's exact size and residue conditions. At each of the two interval endpoints $`x=N/2,3N/4`$ take Maynard's parameter $`\varepsilon_0=.0001`$ (his $`\delta`$, unrelated to our strip width). Use

~~~math
       b_1=p s_1s_2t q_1 q_4 c,\qquad b_2=q_2,\qquad b_3=q_3 .
~~~
Place $`q_2,q_3`$ on dyadic intervals of upper lengths $`Q_2,Q_3`$, and take $`Q_1=x^{.5+\varepsilon_0}/(Q_2Q_3)`$. If $`x_2=\log_x Q_2,\ x_3=\log_x Q_3`$, then uniformly on active boxes

~~~math
 \begin{gathered}
 .004=40\varepsilon_0<x_2<.0493=.05-7\varepsilon_0,\\
 x_2+x_3\ge .103+o(1)>.1012=.1+12\varepsilon_0,\qquad
 x_3+.6x_2\le .0946+o(1)<.0996=.1-4\varepsilon_0,\\
 b_1 Q_2Q_3\le4h c\le4B N^{12.55\delta+\xi}<x^{.5001}.
 \end{gathered}
~~~
Thus all sizes meet the theorem, with $`0<\varepsilon_0<.001`$. The first residue is $`N\bmod b_1b_2`$, independent of $`b_3`$ once $`b_1,b_2`$ are fixed. The final residue is the compatible unit $`N\bmod b_1 b_2 b_3`$. The absolute discrepancy sum in the cited theorem permits all restrictions to legal boxes. In $`b_1`$, its primes above Z are exactly $`q_1,q_4`$. The four small prescribed primes are chosen from among the prime divisors of $`b_1`$, at most $`O(\ell^4)`$ choices, and c is then fixed. Together with the $`O(1+l)`$ grouped coefficients and $`O(\ell^2)`$ dyadic boxes this costs a fixed logarithmic power, so the arbitrary log saving suffices. This does not average over the target N.

For each retained h the model rates are $`1/(r-1)`$ since $`(c,h)=1`$ and the residue is a unit. Their product of survival factors is

~~~math
 \prod_{\substack{r\le Z\\r\nmid Nh}}\left(1-\frac1{r-1}\right)
      =(1+o_\eta(1))\mathfrak S(N)\frac{e^{-\gamma_{\!E}}}{\sigma\ell}.
~~~
This follows from Mertens' product, with the single factor at 2 accounted for by $`2\mid N`$. Omitting primes of h has relative error $`O(N^{-3.99\delta})`$ with all constants at fixed $`\eta`$; the prime factors of N above Z cost $`O(\ell/Z)`$, and the remaining singular tail $`O(1/Z)`$. Also $`h/\varphi(h)=1+o_\eta(1)`$ uniformly, and restoring $`(h,N)>1`$ in the **model only** loses $`O(\ell^2 N^{-3.99\delta})`$ in reciprocal mass, by summing over the offending prime factors of N. The PNT mass of the reflected prime interval is $`(1+o(1))N/(4\ell)`$. Multiplying by at least half the survival factor and the reciprocal h sum gives (5) with the stated normalization.

## 5. Extra crossings have smaller actual reflected mass

Let $`\mathcal N_{\rm bad}`$ count those labels of (2) with at least one (3). We show

~~~math
           \limsup_N \frac{\sigma\,\mathcal N_{\rm bad}}{H\Sigma}
                    \le \frac{2\cdot224\cdot300\cdot100}{\zeta T}
                       < .001.                                    \tag{6}
~~~
This estimate is on the same prime reflection, not just on integer labels.

Fix h and choices $`x,y`$ of (3); there are $`(2^4-2)2^4=224`$ choices. Write $`f=uv`$ for the bad witness u in (3). We have

~~~math
      B/(p x y)<u\le B/(x y),\qquad
         N/(4h u)\le v<N/(2h u),\qquad P^-(uv)>Z .
~~~
The two long-variable bounds are uniform. Both $`x,R/x>N^{.001}`$, so using $`y\le N^{24.04\delta}`$ and $`B/R\ge N^{11.49\delta}`$ gives

~~~math
      u>N^{.001-16.56\delta}>N^{.0009}.
~~~
Moreover $`N/(4h u)\ge N x y/(4hB)\ge \ell^{2A} N^{.001-12.55\delta}/4>N^{.0009}`$. This is why proper nonempty x was required. In particular, for every possible u, $`hu<N^{.9991}<N/2`$ eventually. If $`(hu,N)>1`$ the reflected prime is impossible.

For each fixed $`h,x,y`$, the reciprocal sum over **squarefree** eligible u is at most $`300/T`$ eventually. Indeed on a dyadic interval $`Y<u\le2Y`$ intersecting the indicated window we may take $`Y\ge N^{.0009}/2`$. By weighting by $`\log u`$, extracting any prime and using $`\vartheta(t)\le4t`$,

~~~math
 \#\{Y<u\le2Y:\mu^2(u)=1,\ P^-u>Z\}
 \le\frac{8Y}{\log Y}\prod_{Z<r\le2Y}(1+1/r)
 \le\frac{32Y}{\log Z}
~~~
for sufficiently large N at fixed $`\eta`$, by Mertens' product. The ratio of the window endpoints is p, and $`\log p\le4.01\delta\ell`$. At most $`7\delta\ell`$ dyadic intervals are required eventually. Their total reciprocal mass is at most $`224\delta\ell/\log Z=224/T`$, leaving the stated slack. No unproved estimate for primes in thin intervals has been used.

For each such u apply a genuine two-linear-form upper sieve to v. Require $`v`$ to be Z-rough, and $`N-hu v`$ to have no prime factor at most $`Y_*=N^\zeta`$, a necessary condition for the actual reflected prime. At primes dividing $`hu`$ omit all tests for an upper bound. At the other primes there are two excluded roots below Z unless the prime divides N, in which case there is one; there is a single excluded root between Z and $`Y_*`$. At 2 the roots coalesce since $`2\mid N`$. The independence in the main density is just the Chinese remainder theorem for the free integer v. In particular no BV theorem is applied at the potentially much larger modulus $`hu`$.

The model survival is

~~~math
       (1+o_\eta(1))\mathfrak S(N)V_0(Z)V_0(Y_*),
       \qquad V_0(x)=\prod_{r\le x}(1-1/r).
~~~
Omitting primes of $`hu`$ costs $`1+O_\eta(\ell N^{-3.99\delta})`$ since they all exceed $`N^{3.99\delta}`$, and the singular tail beyond Z is $`1+O(\ell/Z)`$. Apply the upper bound of §3 with $`\lambda=\zeta`$. Each residue progression in v has rounding $`O(1)`$; the error $`N^{\xi+o(1)}`$ per fixed h,u is negligible **uniformly** against $`N/(hu\ell^2)`$, by the lower bound $`N/(4hu)>N^{.0009}`$. With $`V_0(x)\le2/\log x`$ eventually, the number of v is therefore at most

~~~math
               \frac{100\,\mathfrak S(N)N}{h u\,\sigma\zeta\,\ell^2}.
~~~
Summing this over u, the choices $`x,y`$, then h, and dividing by H proves (6). Only upper bounds have been used for possible repeated descriptions of a bad row.

Finally (4)–(6) and the uniqueness of the surviving labels give

~~~math
 \liminf_N\frac{\langle H_0,P\rangle}{H}
 \ \ge\ \liminf_N\frac{\mathcal N-\mathcal N_{\rm bad}}H
 \ \ge\ (1/16-.001)\frac{10^{-15}}{T}>10^{-37}.
~~~
This proves (1). The same constants work for every sufficiently small fixed $`\eta`$; although $`N_0(\eta)`$ may be very large, the constant does not depend on $`\eta`$. It is essential here that the f roughness exponent is $`T\delta`$, not a fixed power independent of the shrinking width.

## 6. Scope inside the actual comparison

In either version of LC, the nonnegative term $`2\langle H_0,P+S_B\rangle`$ now has liminf at least $`2\cdot10^{-37}H`$ in the normalized sense. The unshifted signed product on the other side is

~~~math
    \sum_{m+n=N}\big(U(m)-C(m;n)+H_0(m)\big)
                    \big(U(n)-C(n;m)+H_0(n)\big).
~~~
It is **not** a nonnegative sum, and this note gives no lower bound for it. In fact for a good label (2), the opposite prime is in the far bin, so $`C(m;N-m)=C_\infty(m)=1`$ and the corrected left value is 0. The positive budget in (1) is a true correction pairing evaluated separately, not a claim that a prime-pair event occurred on one of these composite rows. Any use on a further modified pair gate must retain the exact terms of its own comparison identity.

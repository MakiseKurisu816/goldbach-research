# An independent mixed Selberg certificate in the omitted large-prime tail

This note uses a smoothed ordered line. No zero assumption or conjectural prime correlation is used. The external distribution input is [Lichtman, *Primes in arithmetic progressions to large moduli, and Goldbach beyond the square-root barrier*, Proposition 5.2, Definition 2.1](https://arxiv.org/pdf/2309.08522#page=20). The connection to [A row-encoding test on two unequal divisor rectangles](composite-witness-row-encoding.md) (RE) and [A nonnegative, bounded-rank composite test and its square-root witness obstruction](composite-square-witness.md) (SC) is given separately at the end.

## 1. A true two-arm mass

Fix a nonzero, smooth, nonnegative weight $`w`$, compactly supported in $`(.26,.74)`$ with $`w(x)=w(1-x)`$. As the even integer $`N\to\infty`$, let

~~~math
 L=\log N,\quad l=\log L,\quad \nu u=\frac{\log u}{L},\quad I=\int w,
 \qquad D=N^{1/4}\exp(-L/\sqrt l),
~~~

~~~math
 \mathfrak S=\prod_{p\mid N}(1-1/p)^{-1}
             \prod_{p\nmid N}(1-1/(p-1)^2),\qquad
 B=\mathfrak S NI/L^2,\quad
 [F,G]=\sum_{m+n=N}w(m/N)F(m)G(n).
~~~
Write $`dm_*=w(m/N)1_{(m,N)=1}`$ for a discrete weight, $`P=1_{\rm prime}`$, $`P_0=P1_{(\cdot,N)=1}`$. For the two linear forms defined below let

~~~math
 W=1_{(\cdot,N)=1}A_D^2,\quad W_*=1_{(\cdot,N)=1}A_*^2,\quad
 J=W-P_0,\qquad U=A_D(m)A_D(n).
~~~
On the support of w, J is W on composites and zero on primes. We use the true small-factor branch

~~~math
 \alpha=.001,\quad \beta=.03,\quad
 K(m)=1_{\{m=rp,\ r,p\ {\rm prime},\ \alpha<\nu r<\beta\}},\qquad H=KW .
~~~
Here r is unique. Define

~~~math
 M=\int_\alpha^\beta\frac{u}{1-u}\,du
   =\alpha-\beta+\log\frac{1-\alpha}{1-\beta},\quad
 c=\tfrac14+.02\log(.222/.145),\quad
 \kappa=1-\frac{1}{4c},\qquad C=64M\kappa .
~~~
We prove

~~~math
 \begin{split}
 [H,W]/B &=64M+o(1),\qquad [H,W_*]/B=16M/c+o(1),\\
 [H,J]/B &\ge C-o(1),\\
 \frac{1}{B}\sum_{m+n=N}w(m/N)J(m)J(n)1_{\{K(m)+K(n)>0\}}
     &\ge \frac{2C}{1+\kappa}-o(1).
 \end{split}                                                    \tag{1}
~~~
In particular $`C=.000967398\ldots`$ and $`2C/(1+\kappa)=.001873074\ldots`$. The last line is not obtained by simply doubling the second: the overlap is treated in §5. This is a lower estimate on a disjoint **part** of the full composite mass. It is not a positive estimate for $`[P,P]`$.

## 2. Downward-closed Selberg supports

A star in a sum or set means squarefree and coprime to N. For $`p\nmid N`$ let $`g_p=1/(p-1)`$, $`h_p=1/(p-2)`$, extended multiplicatively to these squarefree integers. Set

~~~math
 \mathcal S=\{s\ {\rm prime}: .145<\nu s\le .222,\ s\nmid N\},\quad
 \mathcal D_0=\{d\le D\}^*,\qquad
 \mathcal D_1=\mathcal D_0\cup
  \{d\le N^{.27}:\ \exists s\in\mathcal S,\ s\mid d\}^* .
~~~
A tagged integer in either family has exactly one such s since $`2\cdot .145>.27`$. Its cofactor is at most $`N^{.125}<D`$. Consequently both families are closed under taking divisors. For $`i=0,1`$ set

~~~math
 G_i=\sum_{d\in\mathcal D_i} h_d,\quad
 \lambda^{(i)}_d=\frac{\mu(d)h_d}{g_d G_i}
      \sum_{t:\,dt\in\mathcal D_i} h_t,\qquad
 A_i(x)=\sum_{d\mid x}\lambda_d^{(i)},\quad A_D=A_0,\quad A_*=A_1,
~~~
with absent coefficients set to zero. The labels $`A_D,A_*`$ name the two forms, not different arguments. One has $`\lambda_1^{(i)}=1,\ |\lambda_d^{(i)}|\le1`$: adjoining all divisors of d to each allowed t costs exactly $`h_d/g_d=\prod_{p\mid d}(1+h_p)`$ and retains membership. By Möbius inversion on multiples,

~~~math
 y_b^{(i)}=\sum_{b\mid d}\lambda_d^{(i)}g_d
       =1_{b\in\mathcal D_i}\frac{\mu(b)h_b}{G_i}.
~~~
Since $`1/g_a=\sum_{b\mid a}1/h_b`$, expanding at $`a=(d,e)`$ gives the **exact** identity

~~~math
 \sum_{d,e}\frac{\lambda_d^{(i)}\lambda_e^{(j)}}{\varphi([d,e])}
   =\sum_b^* y_b^{(i)}y_b^{(j)}/h_b
   =1/G_{\max(i,j)} .                                           \tag{2}
~~~
The square brackets in this denominator denote the least common multiple.

Uniformly for $`0<t\le N`$, write

~~~math
 G(t)=\sum_{a\le t}^*h_a=\frac{(\log t)_+}{\mathfrak S}+O(l^{O(1)}),
 \qquad \mathfrak S\ll l^{O(1)}.                                  \tag{3}
~~~
For example factor its series as $`\zeta(1+z)\sum b_a a^{-z}`$. The residual Euler factors are $`1-p^{-1-z}`$ at $`p\mid N`$ and $`(1+h_pp^{-z})(1-p^{-1-z})`$ otherwise. The value at zero is $`1/\mathfrak S`$; $`\sum |b_a|a^{1/l}\ll l^{O(1)}`$ by convergence at the allowed primes and splitting $`p\mid N`$ at L. At $`p\le L`$ use $`p^{1/l}\le e`$ and Mertens; above L use at most $`L/l`$ factors and monotonicity. Harmonic convolution proves (3), including the tail by $`1+\log a\ll l a^{1/l}`$. The same prime split bounds the singular series.

Put $`X=N^{.27}`$. No prime s in the tag range divides a cofactor below $`X/s`$, so

~~~math
 G_1=G_0+\sum_{s\in\mathcal S}h_s\{G(X/s)-G(D/s)\}.
~~~
For sufficiently large N all s here are $`<D`$. By (3) and Mertens, excluding the $`O(1)`$ tags dividing N, we obtain

~~~math
 G_0=(1/4+o(1))L/\mathfrak S,\qquad G_1=(c+o(1))L/\mathfrak S.     \tag{4}
~~~

## 3. Progression transfer on the actual reflected line

For $`i,j\in\{0,1\}`$ define

~~~math
 c_k=\sum_{[d,e]=k}\lambda_d^{(i)}\lambda_e^{(j)},\qquad
 \Delta(k)=\sum_{\substack{r,p\ {\rm prime}\\\alpha<\nu r<\beta}}
    (\nu r)^2 w(rp/N)
  \left(1_{rp\equiv N\bmod k}-\frac{1_{(rp,k)=1}}{\varphi(k)}\right).
~~~
The coefficients have $`|c_k|\le\tau_3(k)`$, are supported on starred integers, and vanish for $`k>X^2`$. We claim

~~~math
                      \sum_k c_k\Delta(k)=o(N/L^2).                \tag{5}
~~~
Split the two prime variables into dyads $`r\sim R,\ p\sim P'`$, $`RP'\asymp N`$, retaining the r interval. Use Mellin inversion of w on each occurring dyad. Its transform is integrable and rapidly decreasing; truncate the phases $`r^{it},p^{it}`$ at $`|t|\le L^2`$ with an error $`O_A(NL^{-A})`$ for each fixed A, summed over k and the dyads. Indeed in a dyad each product has bounded multiplicity and size $`O(N)`$, so either count at a given k is $`O(NL/k)`$ including the principal normalization. All remaining costs of dyadic subdivision are logarithmic.

**Small k.** For $`k\le D^2`$ one can use the ordinary convolution estimate directly. At a fixed dyad and phase first omit the divisor weight, bounding the sum of absolute discrepancies. By character orthogonality group nonprincipal characters by conductor f and write $`k=hf`$. Keep $`(r,h)=(p,h)=1`$ in the two coefficients at fixed h. The conductor $`f\le L^{A_0}`$ contributes any desired logarithmic saving by Siegel–Walfisz on the long prime p with partial summation; $`p>h`$, and the other variable is bounded absolutely. The factors from multiplicities and $`1/\varphi(k)`$ cost at most log powers, since $`\varphi(hf)\ge\varphi(h)\varphi(f)`$. For $`f\asymp T>L^{A_0}`$, Cauchy and the multiplicative large sieve at fixed h bound the sum by

~~~math
 \ll\frac{\sqrt{RP'}}{T\varphi(h)}
       \sqrt{(R+T^2)(P'+T^2)}
 \ll\frac{1}{\varphi(h)}
      \left(\frac NT+\frac{N}{\sqrt{\min(R,P')}}+\sqrt N T\right).
~~~
Here $`T\ll D^2`$, $`\min(R,P')\gg N^{.001}`$. Summing $`1/\varphi(h)`$ and taking $`A_0`$ large gives arbitrary log savings. Restore $`\tau_3(k)`$ by Cauchy between this bound and the trivial $`O(NL/k)`$ bound using $`\sum_{k\le N}\tau_3(k)^2/k\ll L^9`$. This proves (5) for the small k.

**The lcm split for $`k>D^2`$.** At least one of d,e exceeds D, hence k has a tag. Choose the largest $`s\in\mathcal S`$ dividing k and write $`k=sb`$. Conversely take b starred, $`s\in\mathcal S`$ strictly larger than every tag dividing b; then $`(b,s)=1`$. The inequalities $`D^2<sb\le X^2`$ impose one more interval in s. This gives exactly one ordered pair $`(s,b)`$ per k, even when both d,e contain distinct tags. The actual lcm assignments at fixed b are

~~~math
 d=s^\epsilon d_0,\qquad e=s^{\epsilon'}e_0,\qquad
 [d_0,e_0]=b,\qquad(\epsilon,\epsilon')=(1,0),(0,1),(1,1).
~~~
In particular common prime factors have not been treated as coprime, and a shared s is counted once in k, not twice.

Write $`X_0=D,\ X_1=X`$. For the factors containing s one has exactly

~~~math
 \lambda_{s d_0}^{(i)}
  =-\mu(d_0)\frac{h_{d_0}}{g_{d_0}G_i}\frac{s-1}{s-2}
       \sum_{\substack{t\le X_i/(s d_0)\\(t,d_0)=1}}^* h_t .       \tag{6}
~~~
When the sum is nonempty, $`d_0,t\le N^{.125}<s`$, and all multiples containing s up to $`X_i`$ really are allowed. As s increases among the admissible primes the sign is fixed and the magnitude is nonincreasing, bounded by 1. Terms not containing s do not vary at all. Thus the coefficient $`c_{sb}`$, continued by zero outside the ordering and product restrictions, has supremum plus total variation $`O(\tau_3(b))`$ in the ordered prime list, at fixed b. This estimate includes the two end jumps and is valid in every dyad; no regularity of the untagged coefficient in b is used.

Discard $`\tau_3(b)>L^{40}`$ first. Even before Mellin separation the trivial bound costs

~~~math
 \ll NL \sum_{s\in\mathcal S}\frac1s
               \sum_{\substack{b\le X^2\\\tau_3(b)>L^{40}}}\frac{\tau_3(b)}{b}
 \ll NL^{1+9-40}.
~~~
For each pair of dyads $`s\sim S,\ b\sim V`$, list the allowed primes $`\mathcal S\cap(S,2S]`$ in increasing order $`s_a,\ 0\le a<J_0`$, skipping an empty list. On this common list the function of s just obtained has a finite Fourier expansion

~~~math
 F_b(s_a)=\sum_{j'=0}^{J_0-1}\widehat F_b(j')e^{2\pi i a j'/J_0},
 \qquad
 |\widehat F_b(j')|\ll
      \frac{L^{40}}{1+\min(j',J_0-j')}.
~~~
This follows by cyclic first differences and the variation estimate. All ordering and lcm restrictions are already in $`F_b`$. Each term now factors as a sequence in s and a sequence in b, separately zero outside the units modulo N; the sum of their sup-norm products is $`O(L^{41})`$. There is no factor equal to the number of tags or the number of values of b.

**Large-k theorem and margins.** Apply Lichtman Proposition 5.2 with $`x=N,\ a=N`$ (the residue), short-variable scale R, long scale $`P'`$, and $`q_1=1,\ q_2=s,\ q_3=b`$. The source convention $`q\sim Q`$ means $`Q<q\le2Q`$, so use $`Q_1=1/2,\ Q_2=S,\ Q_3=V`$. After the Fourier normalization the three modulus sequences and the two convolution sequences are 1-bounded. The short convolution slot is a prime indicator restricted to an interval, multiplied by $`(\nu r)^2 r^{it}`$. Its primes exceed $`x^{1/(\log\log x)^3}`$ eventually, and it satisfies the cited (2.2) uniformly by prime Siegel–Walfisz and partial summation for $`|t|\le L^2`$; extra coprimality with an integer d removes at most $`\omega(d)`$ primes, absorbed by the allowed divisor bound. For moduli past a sufficiently high log power (2.2) also follows from the trivial progression bound. There is no sieve or hidden rough mask in either slot.

Put $`u=\nu R,\ v=\nu S,\ z=\nu V`$. On any dyads with a nonempty unfactored support,

~~~math
 .001-o(1)\le u\le.03,\quad .145-o(1)\le v\le.222,\quad
 v+z\le.54 .
~~~
With $`\vartheta=7/32,\ \epsilon_0=10^{-6}`$, one has $`Q_1<R/x^{\epsilon_0}`$, and the other three conditions of the proposition follow from

~~~math
 \begin{split}
  2u+v+2z&\le .06+1.08-.145+o(1)=.995+o(1)<1-8\epsilon_0,\\
  \vartheta+u+5v+2z&\le 7/32+.03+1.08+.666
          =1.99475<2-15\epsilon_0,\\
  2\vartheta(u+z-v)&\le 2\vartheta(.28+o(1))<\vartheta.
 \end{split}
~~~
In the last condition the last line replaces $`\vartheta`$ in the preceding line. The residue is in the stated uniform range $`0<|a|<x^{1+\epsilon_0}`$. Thus the proposition gives arbitrary log savings for every separated sum. These pay for all four dyadic partitions, the $`O(L^{41})`$ separation cost and the Mellin integral. This proves (5); no modulus-wise absolute error above the classical level was assumed.

## 4. Recovering the mixed forms

For $`m=rp,\ \alpha<\nu r<\beta`$, initially use weight $`(\nu r)^2`$. The unit restriction $`(m,N)=1`$ in $`dm_*`$ can be removed at cost $`O(N^{1-\alpha+o(1)})`$, since any omitted row has a prime divisor of N exceeding $`N^\alpha`$, and the two forms have at most divisor size. In the principal term of (5) the long prime $`p\gg N^{.97}`$ cannot divide k. Dropping the restriction $`r\nmid k`$ there costs $`O(N^{1-\alpha}L^{O(1)})`$ by

~~~math
       \sum_{\substack{k\le X^2\\r\mid k}}\tau_3(k)/\varphi(k)
          \ll L^{O(1)}/r
~~~
and at most $`N/r`$ choices for p at fixed r. Thus (2) and (5) give

~~~math
 \sum_{m+n=N} dm_*\,K(m)(\nu r)^2 A_i(n)A_j(n)
  =\frac{1}{G_{\max(i,j)}}\frac{NI}{L}(M+o(1))+o(B).              \tag{7}
~~~
The r weight is used only on the indicated support. The mass follows from PNT and partial summation: for $`u=\nu r`$, the prime p has density $`1/((1-u)L+O(1))`$ in the smooth integral and $`\sum_r1/r`$ gives $`du/u`$. There is no ordering factor $`1/2`$ since exactly one prime is small.

For $`r\nmid N`$ on this branch the actual form at m equals that at r. At the original cutoff,

~~~math
 G_0 A_D(r)
  =G(D)-\frac{r-1}{r-2}\sum_{\substack{a\le D/r\\(a,r)=1}}^* h_a
  =(u+o(1))L/\mathfrak S .                                       \tag{8}
~~~
Indeed removing the multiples of r from $`G(D/r)`$ costs $`O(h_r G(D/r^2))`$; use (3) with $`u\ge\alpha`$. Thus $`A_D(m)^2=(16+o(1))u^2`$ uniformly on the unit branch. For the signed mixed term, Cauchy with the two positive diagonal versions of (7) controls the cost of this replacement. We have proved

~~~math
 \sum_{m+n=N}dm_*\,K(m) A_D(m)^2 A_i(n) A_j(n)
    =\begin{cases}
         (64 M+o(1))B,&i=j=0,\\
         (16 M/c+o(1))B,&\max(i,j)=1 .
      \end{cases}                                                \tag{9}
~~~
Since $`W_*\ge P_0`$ on the support, (9) already gives the first two lines of (1).

## 5. Two directions, with the true overlap

The needed comparison on the short branch is

~~~math
 1-\frac{A_*(r)}{A_D(r)}
   =\kappa-\frac{1}{4cu}
        \int_{.145}^{.222}(u+t-.25)_+\frac{dt}{t}+o(1),             \tag{10}
~~~
uniformly in the same r. To see this, put
$`G_r(x)=\sum_{a\le x,\ (a,r)=1}^*h_a`$.
For each new tagged extension the increment of $`G_1 A_*(r)`$ relative to $`G_0 A_D(r)`$ is, summed over all tags,

~~~math
 \sum_{s\in\mathcal S} h_s
  \left\{G(X/s)-G(D/s)
       -\frac{r-1}{r-2}\big(G_r(X/(rs))-G_r(D/(rs))\big)\right\}.
~~~
Here $`r<s`$, and the small cofactor cannot contain s, as in (6). In units $`L/\mathfrak S`$ the braced term equals
$`.02-[(.27-u-\nu s)_+-(.25-u-\nu s)_+]+o(1)`$
uniformly, by (3) and the same prime-removal bound as in (8). Since $`.27-.03-.222>0`$, this simplifies to $`(u+\nu s-.25)_++o(1)`$. Mertens with partial summation, uniformly for these bounded Lipschitz integrands, followed by (4) and (8), proves (10). For $`u\le.028`$ the integral is zero; otherwise it is at most $`.002\log(.222/.220)`$. Hence the leading value in (10) lies between 0 and $`\kappa`$, in particular the absolute value is at most $`\kappa+o(1)`$.

On the unit line form

~~~math
 T_1(m,n)=K(m)A_D(m)(A_D(n)-A_*(n)),\qquad T_2(m,n)=T_1(n,m).
~~~
Both witnesses vanish outside the composite pairs in (1): on the other arm a prime has both forms equal to 1. With $`\mathcal L(T)=\sum dm_*U T,\ \mathcal V(T)=\sum dm_* T^2`$, (9) yields

~~~math
 \mathcal L(T_i)=(C+o(1))B,\qquad
 \mathcal V(T_i)=(C+o(1))B,\qquad i=1,2 .
~~~
The overlap is confined to two true short-factor arms. By (10)

~~~math
 \left|\sum dm_*\,T_1 T_2\right|
 \le(\kappa^2+o(1))[H,H]\le(\kappa^2+o(1))[H,W]
 =(\kappa C+o(1))B .
~~~
Cauchy on the union against $`T_1+T_2`$ now gives the last assertion of (1). Equivalently the scaled witness $`(T_1+T_2)/(1+\kappa)`$ has $`2\mathcal L-\mathcal V\ge(2C/(1+\kappa)-o(1))B`$.

## 6. Accounting, not a Goldbach lower bound

In RE take the admissible-divisor parameter $`\theta=.03`$. Every m counted by K lacks any divisor $`N^\theta\le d\le\sqrt m`$, since $`r<N^\theta`$ and $`p>\sqrt m`$. Therefore neither orientation in (1) meets RE's retained rows. This is an arithmetic disjointness statement, **not** a claim that these new witnesses lie in the divisor-index space RE (2). For the union of the retained rows and the two tail branches, combining RE (4) with (1) gives the lower bound in units B

~~~math
  8+\frac{[P,P]}{B}-128(-.03-\log .97)+\frac{2C}{1+\kappa}-o(1).
~~~
Here $`128(-.03-\log .97)=.058778558\ldots`$; using only $`[P,P]\ge0`$ the resulting numerical floor is $`7.9430945\ldots-o(1)`$, **below** 8. The first lower bound in this combination already used the identity $`[J,J]=8B+[P,P]+o(B)`$; it is not independent arithmetic information about the bulk. The new independent statement concerns the tail (1) only.

In fact even fully accounting for the omitted composite mass cannot by itself force a surplus if the retained mass is estimated solely by subtracting that loss from the same identity and using $`[P,P]\ge0`$. A strict surplus would need a genuinely independent estimate on a complementary region or in a different comparison.

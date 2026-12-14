# A fixed-power least-prime truncation of the actual even-composite residual

This continues [the small-prime deletion](marked-tiny-least.md) and uses the notation of the [square-root fold](marked-square-root-fold.md), called **Fold**. The estimate is for each even target, not an average over targets. We keep the same $`D=N^{1/4}L^{-A/2}`$ with fixed $`A\ge10^6`$, $`W=w_D^2,\ F=\lambda W X,\ L=\log N,\ \ell=\log L`$, $`J=[N/L^8,N-N/L^8]\cap\mathbb Z`$, and $`\mathcal J=\{n\in J:(n,N)=1,\ \mu^2(n)=1\}`$. As in the [positive square calculation](positive-square-coefficients.md), put

~~~math
  \mathfrak S(K)=\prod_{p\mid K}\frac p{p-1}
              \prod_{p\nmid K}\left(1-\frac1{(p-1)^2}\right),\qquad
  S=\mathfrak S(N)N/L^2=2H.
~~~

**Theorem.** For every fixed $`0<\eta\le1/20`$, with an implied constant independent of $`\eta`$,

~~~math
 \boxed{\displaystyle
 \limsup_{\substack{N\to\infty\\2\mid N}}
     \frac1S\sum_{\substack{n\in\mathcal J\\P^-(n)\le N^\eta}}
             W(N-n)|w_{\sqrt n}(n)|\ll_A \eta^{.016}.}                \tag{1}
~~~
The same bound with a fixed additional factor 377 applies when $`W`$ is replaced by $`|F|`$. This is an absolute truncation estimate; it is **not** a sign estimate for the remaining rows. We first let N tend to infinity with $`\eta`$ fixed, then may take $`\eta`$ arbitrarily small. Nothing here is a uniform sieve asymptotic for roughness parameters tending to zero at a freely chosen rate.

## 1. The two rough estimates needed before transferring W

Let $`z_0=\exp(L^{.005})`$. The preceding note handles $`P^-(n)\le z_0`$. For each remaining n in (1) write $`n=pt`$ with $`p=P^-(n)`$. This gives one p, $`z_0<p\le N^\eta`$, and squarefree t with $`P^-(t)>p`$. Use

~~~math
        R= \frac L{\log p}\ge20,\qquad
        Z_\sigma=p^{\sigma-1/2}\sqrt t,\qquad
        A_Z(t)=\sum_{\substack{d\mid t\\d\le Z}}\mu(d),
               \qquad 0\le\sigma\le1/2 .
~~~
By pairing p as in the preceding note,

~~~math
               |w_{\sqrt n}(n)|
                  \le \frac{4\log p}{\log n}
                       \int_0^{1/2}|A_{Z_\sigma}(t)|\,d\sigma .       \tag{2}
~~~
We prove the following estimates uniformly in p and $`\sigma`$, for every dyadic interval $`T<t\le 2T`$ intersected with $`pt\in J`$. A star restricts t to squarefree integers with $`P^-(t)>p`$; no $`(t,N)=1`$ condition is needed in these upper bounds.

~~~math
 \begin{aligned}
     \sum_t^*1_{A_{Z_\sigma}(t)\ne0}&\ll (T/\log p)\, R^{-.032},\\
     \sum_t^* |A_{Z_\sigma}(t)|^2&\ll T/\log p .
 \end{aligned}                                                       \tag{3}
~~~
The implied constants are absolute for sufficiently large N. The key feature is the **same** $`1/\log p`$ in both lines. Merely estimating the second line by a bound for unrestricted integers would lose this normalization.

## 2. Reciprocal measures and uniform errors

Write $`v=\log_p t`$. In the dyad just specified, v lies in an interval I of length at most $`\log 2/\log p`$ inside $`[R-2,R]`$ for large N, since $`8\ell/\log p=o(1)`$ uniformly. Define locally finite measures for real $`|z|\le3/2`$ on the nonnegative half-line by

~~~math
 \mathcal B_z=\delta_0+\sum_{j\ge1}\frac{z^j}{j!}
                    \left(1_{u\ge1}\frac{du}{u}\right)^{*j}
              =\delta_0+b_z(u)\,du .
~~~
Here the convolutions are additive. Only finitely many summands are active on a compact interval.

For up to four slots $`t_i`$ of squarefree pairwise-coprime numbers with prime factors $`>p`$, use coordinates $`u_i=\log_p t_i`$. In any region $`\mathcal D\subset[0,R]^s`$ cut out by a fixed bounded number of affine inequalities, the reciprocal sum with weights $`\prod_i z_i^{\omega(t_i)}`$ satisfies, for every fixed $`B>0`$,

~~~math
   \sum_{(u_i)\in\mathcal D}^{*}
       \prod_i\frac{z_i^{\omega(t_i)}}{t_i}
     =\int_{\mathcal D}\prod_i d\mathcal B_{z_i}(u_i)+O_B(L^{-B}).
                                                                         \tag{4}
~~~
The star here includes the between-slot coprimality. Atoms at zero (the factor 1) are retained exactly. Open and closed endpoints may be chosen to match the integer restrictions.

Here is a verification uniform even for $`R`$ growing with N. By partial summation of the classical PNT, the measure $`\sum_{p<q\le N,\ q\ {\rm prime}}q^{-1}\delta_{\log_p q}`$ differs from $`1_{[1,R]}du/u`$ on every interval by $`O(e^{-c\sqrt{\log p}})`$. Each measure has total mass at most $`\log R+O(1)`$. Expand into ordered prime slots with the factorial denominators in (4). Dropping the requirement that the primes in all slots be distinct costs $`O(R^6/p)`$: select any colliding pair of positions, use $`\sum_{q>p}q^{-2}\ll1/p`$, and sum the remaining exponential series with $`\sum |z_i|\le6`$. Replacing the prime measures one coordinate at a time costs $`O(R^6 e^{-c\sqrt{\log p}})`$, since each one-variable section is an interval and the sum over the choice of the replaced position is bounded by a fixed constant times the same exponential series. The tails with more than R primes in one slot cannot contribute in the restricted region. The total error is $`O_B(L^{-B})`$ since $`R\le L,\ \sqrt{\log p}\ge L^{.0025}`$. The identical argument works with a higher lower cutoff $`p^{R^\alpha}`$ and rescaled logarithmic coordinate, as used below.

For $`v>1`$, multiplying a j-slot convolution by the sum of its coordinates and using symmetry gives

~~~math
        v b_z(v)=z\,\mathcal B_z([0,v-1]).
~~~
For $`0<v<1`$ put $`b_z(v)=0`$. For $`z>0`$ it follows that $`b_z(v)\le z v^{z-1}`$ for $`v>1`$, by bounding the mass through v by $`\exp(z\log v)=v^z`$. Put $`b_1=\omega`$, and write $`\rho(v)=\mathcal B_{-1}([0,v])`$. These are the Buchstab and Dickman functions, respectively, with conventions just specified. We give the elementary control required here:

~~~math
 \begin{gathered}
  0\le\omega\le1,\qquad
   |\omega(v)-c_0|\ll 1/\lfloor v\rfloor!\quad(v\ge1),\\
  0\le \rho(v)\le 1/\lfloor v\rfloor!,\qquad
  \|\mathcal B_{-1}\|_{\rm TV}\le2                              \tag{5}
 \end{gathered}
~~~
for an absolute constant $`c_0`$. The bound on the positive density starts with $`\omega(v)=1/v`$ on $`[1,2]`$. For $`j\ge2,\ j\le v\le j+1`$, use $`v\omega(v)=j\omega(j)+\int_j^v\omega(u-1)\,du`$. The range is inside the previous interval's range, contracted about $`\omega(j)`$ by at most $`1/(j+1)`$, so the nested oscillations give the factorial bound and a common limit. For the negative series $`\rho=1`$ on $`[0,1]`$, $`v\rho'(v)=-\rho(v-1)`$ above 1, and $`v\rho(v)=\int_{v-1}^v\rho(u)\,du`$ there. The last identity excludes a first zero; the derivative gives decrease, and $`\rho(v)\le\rho(v-1)/v`$ proves the factorial bound. Thus $`\mathcal B_{-1}=\delta_0+\rho'(v)\,dv`$ has total variation at most two.

## 3. Rarity and the signed second moment in rough coordinates

Set $`\alpha=.032`$ and $`h(v)=v/2+\sigma-1/2`$. First consider the support of $`A_{Z_\sigma}`$. If $`P^-(t)>p^{R^\alpha}`$, (4) at the higher lower cutoff and (5) bound the reciprocal mass of these t by

~~~math
               O\left(\frac{R^{-\alpha}}{\log p}+L^{-10}\right).
~~~
Otherwise choose the least prime of t and pair it in $`A_{Z_\sigma}`$. Nonvanishing forces a divisor $`d\mid t`$ with

~~~math
                       h(v)-R^\alpha<\log_p d\le h(v).
~~~
Both $`\log_p d`$ and $`\log_p(t/d)`$ are then at least $`R/5`$ for $`R\ge20`$.

For $`\omega(t)>(3/2)\log R`$, weight by $`(3/2)^{\omega(t)}`$. The one-coordinate density bound for $`b_{3/2}`$ in (4) gives a reciprocal upper bound

~~~math
           O\left(\frac{R^{1/2-(3/2)\log(3/2)}}{\log p}
                                     +L^{-10}\right).
~~~
For the smaller counts use $`(3/4)^{\omega(t)}(4/3)^{(3/2)\log R}\ge1`$. Enlarge to all divisor pairs $`d,t/d`$ in the displayed strip. The two $`b_{3/4}`$ densities have product $`O(R^{-1/2})`$, and the strip has area at most $`R^\alpha |I|`$. The reciprocal bound is

~~~math
             O\left(\frac{R^{-1/2+\alpha+(3/2)\log(4/3)}}{\log p}
                                         +L^{-10}\right).
~~~
The second exponent is less than $`-.036`$, the preceding one less than $`-.108`$. In these applications (4) can first be taken with $`B=20`$ to absorb the Markov factors. Multiplying the reciprocal bounds by $`2T`$ proves the first line of (3).

For the second line write a pair of tested divisors as $`d a,d b`$ with gcd d, so $`t=d a b c`$ has four pairwise coprime squarefree factors, and the product of the signs is $`\mu(a)\mu(b)`$. The restrictions are

~~~math
     v=u_d+u_a+u_b+u_c\in I,\qquad
          u_d+u_a,\ u_d+u_b\le h(v).
~~~
Here $`u_j=\log_p j`$. The fourth factor $`c=1`$ is impossible: $`d^2 a b\le t`$ would force $`d=1`$, then $`a=b=\sqrt t`$, contrary to squarefreeness and $`t>1`$. We exclude $`u_c=0`$ in (4). With $`\mathcal M=\mathcal B_{-1}`$, the reciprocal second moment therefore equals, up to $`O(L^{-10})`$,

~~~math
 \int_I\int_{0\le u_d\le h(v)} d\mathcal B_1(u_d)
       \int_{[0,h(v)-u_d]^2}
       \omega(v-u_d-u_a-u_b)\,d\mathcal M(u_a)d\mathcal M(u_b)\,dv .  \tag{6}
~~~
This follows by changing the continuous c coordinate to v; any boundary where its argument is zero can be ignored in that Lebesgue integral. In the inner rectangle
$`v-u_d-u_a-u_b\ge u_d+1-2\sigma\ge u_d`$. Subtract $`c_0`$ from $`\omega`$. By (5) the resulting inner integral in absolute value is $`O(1/\lfloor u_d\rfloor!)`$, including $`u_d=0`$ by boundedness. Its integral against $`\mathcal B_1`$ is bounded uniformly. The constant term is
$`c_0\rho(h(v)-u_d)^2`$; this too has bounded integral against $`\mathcal B_1`$ by (5). Hence (6) is $`O(|I|)`$, proving the second line of (3). The cancellation for the constant term cannot be recovered by replacing both signed measures everywhere by their absolute values.

## 4. Transfer to the original reflected square

Use dyads $`P<p\le2P`$ intersected with $`z_0<p\le N^\eta`$, taking $`P\ge z_0/2`$. At fixed $`\sigma`$ form $`B_0(n),B_2(n)`$ on $`n=pt\in J,\ (n,N)=1,\ t`$ squarefree, $`P^-(t)>p`$, by multiplying $`\log p`$ by the two nonnegative integrands in (3). They are zero elsewhere. Here $`p`$ is unique for each n. We claim, for each of the two sequences and uniformly in the dyad and $`\sigma`$,

~~~math
      \sum_n B_j(n) W(N-n)
         \ll \frac{\mathfrak S(N)}L\sum_n B_j(n) + O(N L^{-10}),
                \qquad j=0,2 .                                      \tag{7}
~~~
The factor $`\mathfrak S(N)`$, not an additional power of $`\ell`$, is needed for (1).

As in Fold, write $`W=\sum_{\delta\mid\cdot}b^*_\delta`$. If $`\delta\mid N-n`$ its modulus is coprime to N. After unit-class progression replacement the inner coefficient is

~~~math
          \sum_{(\delta,Nn)=1}\frac{b^*_\delta}{\varphi(\delta)}
                 =\frac{\mathfrak S(Nn)}{\log D}
                          +O\big(\ell^{O(1)}/L^2\big).                \tag{8}
~~~
This is the one-pair calculation in (5)–(7) of the [positive-square proof](positive-square-coefficients.md), with the excluded primes now those of $`Nn`$. Its Euler-product bounds are uniform because $`Nn\le N^2`$: split those prime factors at $`L^2`$, just as for N. All prime factors of n exceed $`z_0`$. Thus $`\mathfrak S(Nn)/\mathfrak S(N)=\prod_{q\mid n,\ q\nmid N}(1+1/(q-2))=1+o(1)`$, since $`\omega(n)\ll L`$. This gives (7) from (8), as soon as the progression replacement is justified.

Here is that justification. Each $`B_j(n)`$ is bounded by $`L\tau(n)^2`$, and $`|b^*_\delta|\le\tau(\delta)^2`$. As in Fold §3.1, discard $`\tau(\delta)^2>L^{1000}`$ in the discrepancy sum at cost $`O(NL^{-700})`$. Indeed the actual progression side is bounded by $`L^{1-1000}\sum_{n\in J}\tau(n)^2\tau(N-n)^5\ll N L^{128-1000}`$ by the seventh divisor moment; the unit-mean side costs less by $`\sum_{\delta\le D^2}\tau(\delta)^4/\varphi(\delta)\ll L^{17}`$. It suffices to prove an unweighted $`O(NL^{-2000})`$ discrepancy bound. Use character orthogonality, so the principal character cancels.

For fixed t the cut $`pt\in J,\ p<P^-(t)`$ restricts p to an interval. The quantity $`A_{p^{\sigma-1/2}\sqrt t}(t)`$ changes at most $`\tau(t)`$ times on it, and the same is true of its squared value and its nonzero indicator. Impose $`(pt,N)=1`$ separately on the two variables. For a nonprincipal character modulo $`\delta`$ of conductor $`r\le L^{10000}`$, fix t and use the classical Siegel–Walfisz theorem on every interval in the prime slot:

~~~math
       \sum_{p\in I',\ (p,N)=1}\chi(p)\log p\ll P L^{-50000}
~~~
for all subintervals $`I'\subset(P,2P]`$. Indeed $`\log P\gg L^{.005}`$, so the conductor is bounded by a fixed power of $`\log P`$ and any desired fixed log saving in L is available after summation over the reduced residue classes of the inducing character. Prime divisors of $`N\delta`$ omitted on passing to the primitive character cost $`O(L)`$. For the precise classical form see [the statement and its theta version](https://arxiv.org/pdf/2103.15648#page=9). This use of Siegel–Walfisz need not be effective. The total loss in t is bounded by $`\sum_{t\le N/P} O(\tau(t)^3)\ll (N/P)L^7`$. The sum over small-conductor characters with the inverse-totient weight costs $`O(L^{10002})`$, by the conductor count of Fold §3.2. Thus the small conductors are covered.

For a large conductor write $`\delta=j r`$ and use the primitive character modulo r with the added coprimality to j on each group. The cut function of p just described, apart from its prime weight $`\log p`$, is a step function on the integer interval $`1\le p\le N`$ of total variation $`O(\tau(t)^3)`$, including the zero extension. Hence it can be written as a sum of initial interval indicators with coefficients of total absolute mass $`O(\tau(t)^3)`$, with integer thresholds depending on t. Each $`1_{p\le u(t)}`$ has the exact Fourier expansion of a half-interval on $`\mathbb Z/(2N+1)\mathbb Z`$ at $`u(t)-p`$; its common coefficient sequence has total absolute mass $`O(L)`$. Thus after separation we have coefficients bounded by $`L`$ on the p slot, $`O(\tau(t)^3)`$ on the t slot, and an external $`O(L)`$ sum, not one independent cost for every threshold. The lengths of the two sums are $`O(P)`$ and $`O(N/P)`$.

On a dyad $`R'<r\le2R'`$, applying the character Cauchy and primitive large sieve of Fold (10) to these two unequal lengths gives at most

~~~math
  \ll L^{100}\frac{\sqrt N}{R'}
          \sqrt{(P+(R')^2L)(N/P+(R')^2L)}
  \ll L^{102}\left(\frac N{R'}+\frac N{\sqrt P}
                               +\sqrt{NP}+\sqrt N R'\right).
~~~
Here $`L^{10000}\le R'\le\sqrt N/L^A`$, $`P\ge z_0/2,\ P\le N^{1/20}`$. This covers every fixed loss just listed, the $`O(L)`$ conductor dyads and $`\sum_{j\le D^2}1/\varphi(j)\ll L^2`$. It proves the claimed discrepancy bound and hence (7).

## 5. Summing the genuine markers and least primes in the correct order

Let $`R_P=L/\log(2P)`$ and $`U_P=\sum_{p\in(P,2P],\ z_0<p\le N^\eta}1/p`$. As in Section 4, each $`B_j`$ already includes $`\log p`$. Summing (3) over the dyads of t for each p, of total length $`O(N/p)`$, gives

~~~math
            \sum_n B_0(n)\ll N U_P R_P^{-.032},\qquad
            \sum_n B_2(n)\ll N U_P .
~~~
The coprimality to N may be dropped for these upper bounds. Apply (7) separately, then Cauchy **within this p dyad** on the support of the nonzero indicator. Using (2) and $`\log n\asymp L`$, its total contribution to the left side of (1) before normalization is

~~~math
                \ll S\, U_P R_P^{-.016}+O(N L^{-5}).
~~~
For instance the cross products of the error $`N L^{-10}`$ in (7) with a main term are $`O(N^2 L^{-10})`$ before the square root, since $`\mathfrak S(N)\ll\ell,\ U_P\ll1`$. The estimates are uniform in $`\sigma`$, so integrating (2) has no further cost. Summing $`O(L)`$ dyads still makes the errors $`o(S)`$. For the main terms, using $`\log(2P)\le2\log p`$ on these dyads,

~~~math
  \sum_P U_P R_P^{-.016}
        \ll\sum_{p\le N^\eta}\frac1p
                      \left(\frac{\log p}L\right)^{.016}
        \ll \eta^{.016}.
~~~
The last bound follows by partial summation of $`\sum_{p\le x}\log p/p\ll\log x`$, with an absolute constant for the fixed exponent .016. Including the $`o(S)`$ small-prime part already proved gives (1). Neither an extra $`\log p`$ nor a multiplicity for choosing among different least primes remains.


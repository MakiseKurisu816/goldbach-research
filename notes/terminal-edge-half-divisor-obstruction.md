# A bounded null direction for the one-prime edge, on the integer reflection line

**What is and is not disproved.** Let $`F`$ be the genuine terminal triple of [OB, §§1–2](terminal-one-prime-balance.md). We prove that its reflected divisor estimates alone, **even extended a little beyond one half**, do not force the favorable sign in OB. The two comparison weights below are nonnegative on actual integers $`m=N-n`$. They are **not supported on the true three-prime column**. They do not disprove the desired inequality for F, nor prove or disprove a Goldbach assertion.

## 1. Which edge and which observations?

Use OB's $`N,L,H,B,D,\sigma,\delta,Y,a,F,b_F`$, in the same order of limits. Use the full triple window so that $`b_F`$ is bounded above and below by positive constants. The lower bound follows for instance by putting the first two prime exponents close to $`.30,.33`$, respectively, and counting the third prime in an interval of fixed relative length near exponent $`.37`$ by the prime number theorem. Put $`I=J_-=[N/L^8,N/2)`$ on integers, $`I'=N-I`$, and for $`n\in I`$ set

~~~math
 E(n)=\mu^2(n)1_{P^-n>Y}\,
       1_{\#\{r\mid n:\ r\ {\rm prime},\ B/Y^{2a}<r\le B\}=1}
       \sum_{\substack{j\mid n/r\\ j\le\min(B/r,Y^a)}}\mu(j).
~~~
Use zero when there is no unique r. Thus $`\mathcal Z_F=H^{-1}\sum_{n\in I} F(N-n)E(n)`$. In particular for $`v=\log_Y(B/r)`$ the last sum on a contributing row is exactly

~~~math
 \begin{cases}
 1 &0\le v\le1,\\
 1-\#\{p\mid n/r:\ p\ {\rm prime},\ Y<p\le Y^v\} &1<v\le2 .
 \end{cases}                                                       \tag{1}
~~~
In the second cell the positive part is the no-hit indicator and the negative part has magnitude $`(\#\text{hits}-1)_+`$. These formulas apply to the true indicator as well.

There exist two real weights $`0\le F^\pm(m)\le1`$ supported on $`I'`$, agreeing whenever $`N-m`$ is prime, with the following properties. Write $`A_F=\sum_m F(m)=b_FN/L`$ and $`Q=N^{1/2+\sigma/3}`$. At each fixed sufficiently small $`\eta`$, for every fixed $`C,J>0`$,

~~~math
 \sum_{q\le Q}\tau(q)^C
   \max_{K\subset I}
 \left|\sum_{\substack{n\in K\\q\mid n}}F^\pm(N-n)
    -1_{(q,N)=1}\frac{A_F\,|K|}{|I|\varphi(q)}\right|
                       \ll_{\eta,C,J}NL^{-J},                         \tag{2}
~~~
where the maximum is over intervals of integers. Thus the two weights agree to this precision in the whole reflected divisor seminorm, with nonunit classes included. At $`K=I`$ their main term is the one used in OB (3) for the actual column below the square root. No claim about the availability of (2) above one half for the actual column is necessary.

For the actual arithmetic test E, on the other hand,

~~~math
 \liminf_{\eta\downarrow0}\liminf_{\substack{N\to\infty\\2\mid N}}
 \frac{\ \pm\big(\mathcal Z_{F^\pm}-4 b_F\big)}{b_F}>10^{-9}.          \tag{3}
~~~
All the **change** between these edge tests occurs inside the $`v<1`$ cell. We do not treat weights fixed only on one n-profile as interchangeable with the signed, whole-column assertion (2).

## 2. A finite-rank null measure on prime logarithms

Normalize prime coordinates by $`\log_n`$, so that they sum to one on every actual n. Here first work with real coordinates. For $`z=.7\sigma`$ put on unordered tuples $`R`$ summing to one, with each coordinate $`>z`$, the finite measure

~~~math
 d\mathcal M_z=\sum_{k\ge1}\frac{1}{k!}
     \mathbf1_{\{t_i>z\}}\ \delta(1-\textstyle\sum t_i)
                    \prod_{i=1}^k\frac{dt_i}{t_i}.
~~~
The delta means eliminate one variable with coefficient 1; the singleton has mass one. We use a **measure**, not a probability law. Let $`c_0=.34`$ and $`\ell_0=1/2+c_0\sigma`$. The low observations on a tuple R are all sums

~~~math
      \sum_{D_0\subseteq R,\ \sum D_0\le\ell_0} h(D_0)              \tag{4}
~~~
for bounded functions of the observed subtuple, with multiplicities of subsets understood. The empty tuple is allowed. This includes internal subproduct flags and simultaneous observations whose union stays within the threshold.

Construct paired top tuples as follows. Use $`.35<v<.40`$, $`x_+\in(1.3\sigma,1.4\sigma)`$, $`x_-=x_+-.5\sigma`$, and $`.21<l<.22`$. Independently take an unordered tuple $`W`$ of coordinates in $`(2\sigma,.0005)`$ with sum $`s\le .005`$, including the empty tuple. Put

~~~math
 y_\pm=.5+v\sigma-x_\pm-l-s,\quad
 T_\pm=W\sqcup\{l,y_\pm,x_\pm\},\quad r_0=.5-v\sigma.
~~~
Here $`.27<y_\pm<.30`$ eventually, and the three distinguished slots of each T are unambiguous, including the smaller one. Use the **same** positive input measure on the pair:

~~~math
 d\Pi=\sigma\,dv\,dl\,\frac{dx_+}{x_+}
   \sum_{k\ge0}\frac{1_{\{s\le.005\}}}{k!}
                 \prod_{j=1}^k 1_{\{2\sigma<t_j<.0005\}}\frac{dt_j}{t_j}.
~~~
The unrestricted W mass is $`.0005/(2\sigma)`$ and its normalized expected sum is at most $`.0005`$. By Markov the mass retained is at least nine tenths. In particular

~~~math
        |\Pi|\ \ge\ .9\cdot.05\cdot.01\cdot\log(1.4/1.3)\cdot.00025
                      >8\cdot10^{-9}.                               \tag{5}
~~~

For either T let $`C(U)=U\sqcup\{1-\sum U\}`$ and form the signed measure

~~~math
    D_T=\sum_{U\subseteq T}(-1)^{|T|-|U|}\delta_{C(U)},\qquad
    \nu_*=\int(D_{T_+}-D_{T_-})\,d\Pi .
~~~
All proper U have complement $`>1/2+.4\sigma`$ since each removed coordinate exceeds $`.8\sigma`$. For $`U=T`$ the complement is $`r_0`$, and $`r_0`$ plus any other coordinate exceeds $`1/2+.4\sigma`$. Thus a low observation involving the new complement can see only the singleton $`r_0`$ on the full tuple, and this cancels between the two top tuples. Observations not involving the complement sum to zero by the alternating sum over supersets: the entire T is too large to be observed. Consequently $`\nu_*`$ annihilates (4). Both sides also have exactly the same total mass in every rank, since $`|T_+|=|T_-|`$, and the atom for an empty U cancels on each pair.

### 2.1. Positivity with an absolute, non-shrinking amplitude

One has $`d\nu_*=V\,d\mathcal M_z`$ with $`|V|\le3`$. To see this, omit the signs and consider one choice of T. Its full tuple has density, relative to $`d\mathcal M_z`$, equal on its support to $`r_0 l y_\pm x_\pm/x_+`$: the Jacobian in the sum of T is $`\sigma\,dv`$, and the exceptional slots are all distinct. This is at most one. For a proper subset U drop the other top constraints except $`\sum T\in(.5+.35\sigma,.5+.40\sigma)`$ and the coordinate lower bound $`z`$. In the unordered product measure, the split into retained and missing coordinates gives factorials $`1/(|U|!j!)`$ for j missing coordinates. The missing tuple is nonempty and its total lies in an interval of length $`.05\sigma`$. The density at t of the sum of such tuples, with reciprocal weights on coordinates above z, is bounded by $`1/z`$: if it is $`D_z(t)`$, then

~~~math
 t D_z(t)=1+\int_z^{t-z}D_z(y)\,dy\quad(t>z)
~~~
where the integral is zero for $`t<2z`$. This follows by symmetrizing the factor t, and the bound follows by induction. The missing mass is thus at most $`.05/.7`$. The output reference measure also has a factor $`1/(1-\sum U)\ge1`$ for the unique large complement. This proves the stated bound even after adding the contributions from both choices of T. The measure $`\mathcal M_z(1\pm V/4)`$ is nonnegative.

### 2.2. Pointwise section identity

We specify representatives to avoid using an almost-everywhere density statement at a selected integer divisor. Use the density above on full tuples, and on proper outputs divide the following pushforward density by that of $`\mathcal M_z`$. Write the T input on unordered coordinates as a bounded symmetric density $`g_\pm(T)`$ times $`\prod dt_i/t_i`$ with the factorial convention. Explicitly it is $`l y_\pm x_\pm/x_+`$ on the corresponding top support, read $`v=(\sum T-.5)/\sigma`$ and put zero elsewhere. On $`C(U)`$ with a unique complement above $`\ell_0`$ the signed proper contribution to V for one orientation is

~~~math
 (1-\textstyle\sum U)
 \sum_{j\ge1}\frac{(-1)^j}{j!}
       \int g_\pm(U\sqcup W')\prod_{w\in W'}\frac{dw}{w}.             \tag{6}
~~~
Use the difference of the two orientations, zero outside the specified sets; the full contribution is $`r_0g_\pm(T)`$ as above. In particular the singleton value is zero. For any prescribed distinct coordinates $`D_0`$ with $`\sum D_0\le\ell_0`$ and each $`t_i>z`$ we have the **section identity**

~~~math
 \sum_{j\ge1}\frac1{j!}
    \int V(D_0\sqcup R')\,\delta(1-\textstyle\sum D_0-\sum R')
                           \prod_{i=1}^j 1_{z<u_i}\frac{du_i}{u_i}=0.  \tag{7}
~~~
Indeed if the observed slots are ordinary T coordinates, partition the remaining ordinary slots into retained and missing. The reciprocal factor of the new complement cancels its factor in V. With k remaining ordinary slots the multiplicity is
$`\sum_{h=0}^k(-1)^{k-h}/(h!(k-h)!)=0`$, since $`k=0`$ is impossible by $`\sum T>\ell_0`$. If the observed set contains the new complement it must be just $`r_0`$ at the full tuple. In this case each orientation integrates its remaining coordinates at that fixed sum of T with identical measure $`d\Pi/(\sigma\,dv)`$, up to the same factor $`r_0`$. This proves (7) for the displayed representatives by expansion, without a continuity assumption on the prescribed coordinates. Endpoint conventions are shared in each paired test.

At fixed $`\eta`$ the rank is bounded; the factors in (6) are bounded on their supports. As functions of log coordinates, the displayed densities before integration are finite sums of bounded smooth factors on sets given by affine comparisons, with bounded derivatives on the supports. Formula (6) has the same bounded-variation property along any coordinate line, by integrating the uniform bound before taking variation. This simple regularity will also be used after division by a common positive logarithm.

## 3. Lifting to the actual line, with summable errors for every modulus

Set $`Z=\exp(\sqrt L)`$, $`V_0(Z)=\prod_{p\le Z}(1-1/p)`$ and

~~~math
 W(m)=\frac{1_{P^-m>Z}}{V_0(Z)},\qquad
 \mathcal V(n)=V\big(\{\log_n p:p\mid n\}\big)
~~~
where $`\mathcal V(n)=0`$ unless n is squarefree with every coordinate $`>z`$. Take

~~~math
             F^\pm(m)=\frac{A_F}{|I|}\,1_{m\in I'} W(m)
                                  (1\pm\mathcal V(N-m)/4).
~~~
These weights are between zero and one eventually, since $`V_0(Z)^{-1}\ll\sqrt L`$ and $`A_F/|I|\ll1/L`$. They agree on prime n, where $`\mathcal V=0`$.

### 3.1. Unperturbed column

For any q with $`q\le Q`$, impose $`q\mid n`$. If $`(q,N)`$ contains any prime through Z, the count with W is zero. Otherwise in this progression the sieve of $`N-n`$ omits every prime of q through Z and removes one class for every other prime through Z. Use adjacent even and odd Bonferroni orders $`k_0=2\lceil L^{1/4}\rceil`$ and $`k_0+1`$. The auxiliary length is $`\le Z^{k_0+1}=\exp(O(L^{3/4}))=N^{o(1)}`$. The sum of the rates is $`O(\log L)`$, so the error in the local product is smaller than $`L^{-J'}`$ for every fixed $`J'`$ by the next elementary symmetric sum. Hence uniformly in the interval K

~~~math
 \sum_{n\in K,\ q\mid n} W(N-n)=
 \frac{|K|}{q}\prod_{\substack{p\le Z\\p\mid q}}(1-1/p)^{-1}
      +O_{J'}\!\left(\frac{N}{q L^{J'}}+N^{o(1)}\right)
~~~
in this second case. The product may include the larger primes of q at relative cost $`O(L/Z)`$. The weighted error is rapidly small on summing since
$`\sum_{q\le Q}\tau(q)^C/q\ll_C L^{O_C(1)}`$ and $`Q=N^{.5+\sigma/3}`$.
Nonunit q not already handled above have a common prime $`p>Z`$ with N. Their weighted main terms are bounded by

~~~math
 \ll_C NL^{O_C(1)}\sum_{p\mid N,\ p>Z}\!\!\frac1p
            \ll_C N L^{O_C(1)}/Z .
~~~
Here and below the unspecified log powers are fixed before asking for a stronger $`J'`$. This proves the unperturbed part of (2), including $`q=1`$; when q is not squarefree its powers are already accounted for in the factor $`1/q`$.

### 3.2. The correction, uniformly in an individual q

We show the stronger, pointwise-in-q estimate, for each fixed $`J'`$,

~~~math
   \max_{K\subset I}
    \left|\sum_{n\in K,\ q\mid n} W(N-n)\mathcal V(n)\right|
                     \ll_{\eta,J'}\frac{N}{q L^{J'}}
                   \qquad(q\le Q).                                \tag{8}
~~~
There is no coprimality assumption on $`(q,N)`$ here. If q is not squarefree or contains a prime below $`N^{.69\sigma}`$, the correction is zero for sufficiently large N: $`n\ge N/L^8`$ and every occupied coordinate exceeds $`.7\sigma`$. Otherwise prescribe the distinct prime slots of q and open the remaining n slots. At least one remains free since $`q\ll N^{.51}`$ and $`n\in I`$. All slots, including those of q, exceed Z. There are $`O_\eta(1)`$ possible ranks, and for j free slots we sum over **ordered** primes with factor $`1/j!`$. Repeated free primes or equalities with the prescribed slots may be ignored in the estimates and the integrals: on dyads $`P_i`$ for the free primes they cost $`O_\eta((\prod P_i) L^{O(1)}N^{-.68\sigma})`$, since $`P_i\ge N^{.68\sigma}`$, and each equality loses at least one such length. This bound is for the original weight or its bounded extension on coincidences, not a sum over an uncontrolled family of q. In the prime integrals coincidences have measure zero.

Here are the details of the uniform replacement in the free slots. Use dyads meeting the support, so $`\prod P_i\ll_\eta N/q`$, with at most $`L^{O_\eta(1)}`$ choices. On a section where all free slots except one prime p are fixed, every exponent is of the form $`(A+B\log p)/(C+\log p)`$ with common denominator $`\log n\asymp L`$ on the support. Each affine comparison, including those in (6) with missing coordinates fixed, changes truth at most once, and the rational prefactors have bounded variation at fixed $`\eta`$. This proves an $`O_\eta(1)`$ bound for the supremum plus total variation of the section, uniform in the prescribed primes of q, the remaining slots and the interval K. One may use the same piecewise formula on coincident tuples. The statement also holds after replacing any other free slots by real variables.

In that one free prime first evaluate W. Write $`n=d p`$, where d includes q and every other prime, so $`(d,\prod_{r\le Z}r)=1`$. Primes through Z dividing N cannot divide $`N-dp`$; for the other primes the forbidden class of p is a unit. With the same orders as §3.1, for auxiliary $`b\le\exp(O(L^{3/4}))`$ the forbidden class is $`N\bar d\bmod b`$. The ordinary maximal-endpoint, maximal-reduced-residue Bombieri–Vinogradov theorem for primes at scale $`P_i\ge N^{.68\sigma}`$ gives

~~~math
 \sum_{b\le Z^{k_0+1}}
    \max_{\substack{(c,b)=1\\K'\subset [P_i,2P_i]}}
 \left|\#\{p\in K':p\equiv c\bmod b\}
        -\frac{1}{\varphi(b)}\int_{K'}\frac{dt}{\log t}\right|
             \ll_{\eta,B_0} P_i L^{-B_0}
~~~
for every fixed $`B_0`$: the length bound is eventually below $`P_i^{1/3}`$ at fixed $`\eta`$. The order expansion uses each b at most once per bracket. Partial summation uses the variation just proved; for bracketing split the test into positive and negative parts. The local rates are $`1/(p-1)`$ away from N and zero at primes of N; the total is $`O(\log L)`$, so the relative model error is smaller than any fixed log power. Dividing by $`V_0(Z)`$, the main multiplier is

~~~math
 \frac{\prod_{p\le Z,\ p\nmid N}(1-1/(p-1))}{V_0(Z)}
            =\mathfrak S(N)(1+O(L/Z)).
~~~
This is unchanged even if some prime of q divides N, since all those primes exceed Z. The other free slots are now replaced by their logarithmic integrals by the ordinary prime number theorem and the same section variation argument. For each replacement the absolute error is at most a constant at fixed $`\eta,B_0`$ times
$`L^{-B_0+O(1)}\prod_i P_i`$ by summing the remaining coordinates trivially. No multiplicative factor $`q`$ occurs: the j free lengths have product $`\ll_\eta N/q`$. Choose $`B_0`$ after the finite rank and the dyad count. Thus the replacement on the full interval costs $`O_{\eta,J'}(N/(q L^{J'}))`$.

At fixed real $`x=n`$ in these integrals set $`D_0(x)=\{\log_x p:p\mid q\}`$ (empty for $`q=1`$). The change of variables $`x=q\prod_{i=1}^j t_i,\ u_i=\log_x t_i`$ in $`\prod dt_i/\log t_i`$ gives exactly

~~~math
  \frac{dx}{q\log x}\,
      \delta(1-\textstyle\sum D_0(x)-\sum u_i)\prod_i\frac{du_i}{u_i}.
~~~
Indeed eliminate the final prime variable first by the product, then transform each $`dt_i/t_i`$ at fixed x. This also works at $`j=1`$. Prescribed coordinates below the cutoff give a zero integrand. For all others,
$`\sum D_0(x)=\log_x q\le .5+\sigma/3+O(\log L/L)<\ell_0`$ eventually, uniformly in x. Summing over j, (7) therefore makes the whole main integrand zero. This proves (8); integral endpoints of K may be taken at adjacent half-integers, as in any prime interval estimate.

Finally $`\sum_{q\le Q}\tau(q)^C N/(qL^{J'})\ll_C N L^{-J'+O_C(1)}`$, so (8) gives (2) after choosing $`J'`$ sufficiently large. This step deliberately does not sum a bare per-q $`O(NL^{-J'})`$ error over the moduli.

## 4. The two actual edge values

The same §3.2 replacement at $`q=1`$ applies to $`E(n)`$ and $`V E(n)`$, using $`z`$ as the least relative exponent in the integral. Indeed $`E`$ vanishes unless all coordinates exceed $`\sigma`$ up to harmless endpoint conversion, and all its cuts, including the uniqueness criterion, the physical B and comparison of subproducts, have bounded section variation at fixed $`\eta`$. In fact $`P^-n>Y`$ implies each coordinate $`>\sigma`$ since $`n<N`$. Passing to $`N\to\infty`$ at fixed $`\eta`$, the normalized edge test is the functional $`\mathcal E_\sigma`$ on the exponent tuples: all coordinates $`>\sigma`$, exactly one coordinate $`r_0`$ in $`(.5-2a\sigma,.5]`$, followed by the signed subset count on the remaining coordinates with sum $`\le\min(.5-r_0,a\sigma)`$. The cut surfaces have zero measure on the relevant simplexes (the singleton is irrelevant). This convergence is uniform for $`x\in I`$ since $`\log x/L=1+O(\log L/L)`$ and $`A\log L/L\to0`$. Consequently

~~~math
  \mathcal Z_{F^\pm}
    =2 b_F \int \mathcal E_\sigma(1\pm V/4)\,d\mathcal M_z+o_\eta(1).   \tag{9}
~~~
Here the factor 2 follows from $`A_F/|I|=(2+o(1))b_F/L`$ and $`\int_I dx/\log x\sim N/(2L)`$. This calculation uses the actual m and n, not a random choice of residues on the input rows.

The common integral tends to two. To verify it first count all edge coordinates, without uniqueness, and write $`v=(.5-r_0)/\sigma`$. Expanding the signed subset on the remaining coordinates gives exactly

~~~math
 \int_0^{2a}\frac{\sigma\,dv}{.5-v\sigma}
   \int_{[0,\min(v,a)]}
       \frac1\sigma\,\omega\left(\frac{.5+v\sigma}{\sigma}-x\right)
                                      d\varrho(x),                 \tag{10}
~~~
where $`\omega`$ is Buchstab's function, the density off zero of the reciprocal convolution exponential at unit cutoff (OB §4), and $`\varrho`$ is Dickman's cumulative including the atom. The leftover sum is strictly positive here, so has no unit atom. For completeness $`s\omega(s)=1+\int_1^{s-1}\omega`$ for $`s\ge1`$ with the integral zero through 2. Hence $`\omega`$ is bounded by 1 and converges factorially: on successive integer intervals past 2 the derivative satisfies $`\omega'(s)=(\omega(s-1)-\omega(s))/s`$, so the sup derivative on $`[j,j+1]`$ is bounded by the previous one divided by j (take the larger of the two suprema first). Its limit is $`e^{-\gamma_E}`$ by the Laplace transform
$`1+\int_1^\infty e^{-ts}\omega(s)\,ds=\exp(\int_t^\infty e^{-v}\,dv/v)`$.
Since $`a=\log^2(1/\eta)`$ and $`d\varrho`$ has bounded variation, (10) tends to

~~~math
 2e^{-\gamma_E}\lim_{\eta\downarrow0}
       \left(\int_0^a\varrho(v)\,dv+a\varrho(a)\right)=2.
~~~
Two edge coordinates change this by $`O(a^3\sigma)`$: fix the first, whose reciprocal cost is $`O(a\sigma)`$, and integrate the second after the remaining coordinates. Its reciprocal factor is bounded; their sum is at most $`4a\sigma`$, and their reciprocal mass even weighted by all subset choices is $`O((1+4a)^2)`$ by the exponential series. This also covers the empty remainder.

For the perturbation only the full $`T_+`$ output contributes to $`\mathcal E_\sigma`$. It has a unique edge coordinate at $`.35<v<.40`$ and all other primes above $`\sigma`$, so (1) gives value one. The full $`T_-`$ has a coordinate below $`\sigma`$ and every proper output in either family has its large complement strictly above one half and all other coordinates below $`.30`$. Thus

~~~math
              \int\mathcal E_\sigma V\,d\mathcal M_z=|\Pi|.
~~~
The same support statements hold exactly for the physical inequalities for all sufficiently large N at fixed $`\eta`$, by the strict margins. In particular all other v cells are unchanged between the two weights. Equations (5) and (9) prove (3). The discrepancy is a fixed multiple of $`b_F`$, whereas the surviving $`v<1`$ signed term for the actual prime triples is still unmeasured by (2). Showing anything stronger about **those triples** requires information beyond this one-sided family of divisor observations.

## 5. A version invisible to the actual prefix, and the entire angular strip

This strengthening concerns which additional n-side observations survive. It still uses **synthetic m weights**, not the conditional distribution of three primes. In this section only, take $`|W|`$ even in the *dust tuple* of §2, identically in the two orientations. Write $`\Pi_{\rm ev},V_{\rm ev},F^\pm_{\rm ev}`$ for the resulting objects, leaving the m roughness gate of §3 unchanged. The unrestricted even-rank exponential series has at least half the full mass; the first-moment loss for $`s>.005`$ is still at most one tenth the full mass. Thus

~~~math
            |\Pi_{\rm ev}|\ge .4\cdot.05\cdot.01\cdot
                         \log(1.4/1.3)\cdot.00025>3.7\cdot10^{-9}.        \tag{11}
~~~
All the identities (2), (7), (8), (9) persist: the parity restriction belongs to the full input, not to the set U of retained coordinates. In particular (3) still holds.

### 5.1. Rows with any prefix signal are unchanged

Wherever the two weights differ, n is squarefree and $`P^-n>N^\eta`$ for sufficiently small fixed $`\eta`$ and sufficiently large N. Moreover on those very integers

~~~math
  \sum_{d\mid n,\ d\le B}\mu(d)=0,\qquad
           P(n)=S_B(n)=V_{\rm WP}(n)=T_Y(n)=0.                    \tag{12}
~~~
Here $`V_{\rm WP}`$ denotes the original signed prefix minus the prime and balanced semiprime rows, and $`T_Y`$ the left negative magnitude. On a proper output the unique large complement is above B, and the product of the remaining coordinates is below B and nonempty (the singleton perturbation cancels). The prefix is therefore zero. On either full output $`n=r e`$, with the unique edge prime r, every proper divisor of e is below B and e itself is above B. This follows from the margins $`.8\sigma>.40\sigma`$ in §2 and the fact that $`\log n/\log N\to1`$ uniformly. The only multiple of r below B is r itself. Thus the prefix is $`-\mu(e)-1=0`$, because e has $`|W|+3`$ prime factors, an odd number. These rows are not prime or balanced semiprime. This proves (12) **pointwise**, so arbitrary observations supported on a nonzero original n-prefix, either sign, are identical for the two columns.

A complementary non-pointwise assertion also holds. Put $`s_\beta(n)=\prod_{p\mid n,\,p\le N^\beta}p`$, $`0\le\beta\le.20`$. For any fixed $`C,J>0`$, uniformly in an individual $`\beta`$,

~~~math
 \sum_s\tau(s)^C\max_{K\subset I}
 \left|\sum_{\substack{n\in K\\s_\beta(n)=s}}
       (F^+_{\rm ev}-F^-_{\rm ev})(N-n)\right|
                   \ll_{\eta,C,J} N L^{-J}.                       \tag{13}
~~~
Indeed on the perturbation the product of all such small slots is at most $`N^{.006}`$, as it uses only dust and the $`x_\pm`$ slot. Take $`q=s`$ in (8), prescribing that these are small slots and all additional coordinates exceed $`\beta L/\log n`$. This is still a bounded-variation test. For the zero integral in (7), the prescribed slots cannot include the complement. Among the remaining ordinary T coordinates both $`l`$ and $`y_\pm`$ exceed this additional threshold. Each is free to be retained or suppressed, and the alternating sum still vanishes (coordinates at or below the threshold that are not prescribed must be suppressed). This proves the same bound $`N/(s L^{J'})`$ for the correction, and summing proves (13). No simultaneous claim is made for imposing **both** an arbitrary q from (2) **and** this profile, since their union may be too large.

### 5.2. The entire terminal test at any fixed angular cell

For the original [AA](adaptive-angular-cutoff.md) terminal cells above $`\Gamma=25/224`$ fix **any one** of the original angular windows $`[a_i,b_i]`$ with

~~~math
 a_i=\sup I_i+10\theta,\qquad b_i=(25/32+\inf I_i)/4-10\theta ,
~~~
where $`\theta=\eta^{.9}`$ or $`\eta^{.99}`$, $`\Gamma\le\inf I_i\le\sup I_i\le.168`$. Use the full n coefficient

~~~math
 C_i(n)=\mu^2(n)1_{P^-n>Y}
 \sum_{\substack{d\mid n,\ D<d\le B\\
       \text{no divisor exponent in }[a_i,b_i],\ \neg\Xi(d)}}\mu(d).
~~~
Here $`\Xi`$ is exactly AA §1's original two-divisor test. The angular parameter is held fixed for this linear observation; it is **not inferred from synthetic m**. For all sufficiently small $`\eta`$ each interval strictly contains $`[.21,.22]`$ with a uniform margin. On the support of the difference of the two columns,

~~~math
                             C_i(n)=-E(n).                        \tag{14}
~~~
In fact any divisor not involving the special complement and large enough to reach D must include the prime of coordinate l, since all remaining ordinary coordinates together sum to less than $`.31`$. But l is forbidden. A proper output's complement exceeds B. The full minus output fails the Y-roughness condition, whereas the full plus output allows exactly r, with no two-divisor test possible on this prime. All margins persist for the physical scale $`B=\sqrt N/L^A`$. Thus there is **no compensating change elsewhere** in the n strip: the terms outside OB's $`f\le Y^a`$ subfamily agree pointwise between the two comparisons.

One can determine the unperturbed mean of this full strip as well. Write $`F^0=(F^+_{\rm ev}+F^-_{\rm ev})/2`$. The ordinary two-root integer sieve and the signed reciprocal estimate of AA §3 give

~~~math
 \frac1H\sum_{n\in I} F^0(N-n)C_i(n)
      =2 b_F L V_0(Y)\!
          \sum_{\substack{D<d\le B,\ P^-d>Y\\
                    \text{same two absences}}}\frac{\mu(d)}d
          +O_{{\rm ls},j}(\eta^j)
      =O_{\rm ls}(\eta^{.399}).                                    \tag{15}
~~~
For the first equality, work on $`n=dt`$ and bracket the conditions $`P^-t>Y`$ and $`P^-(N-dt)>Z`$ simultaneously. At primes through Z there are two roots except for primes of N with a single root; from Z to Y there is one. All primes of d exceed Y. The model survival is $`V_0(Y)V_0(Z)\mathfrak S(N)(1+O(L/Z))`$. Use dyadic exponent bands below $`\sigma`$ with even orders $`2\lfloor \sigma^{-1/2}\rfloor+2j'`$ and adjacent Bonferroni brackets. The band rates are bounded and the survival in each is bounded below; their relative errors sum to less than any fixed power of $`\eta`$. The auxiliary length is at most $`N^{4\sqrt\sigma+6\sigma}`$ with divisor-sized root counts, so all rounding errors sum to $`N^{.5+4\sqrt\sigma+6\sigma+o(1)}`$. Split by the signs of d before bracketing; $`\sum 1/d\ll1/\sigma`$ on the rough support. Remove square exceptions after the real sieve at cost $`O(N^{1-\sigma+o(1)})`$. This proves the first equality, including the division by $`V_0(Z)`$ from the column. For the second use AA §3's bound on **each** angular absence scalar with $`h=g=\eta^{.20}`$, namely $`O(\delta g^{-3})`$ after the exterior normalization. It is the scalar calculation, not AA's progression estimate on the actual m, that is used here.

Consequently for these two weights

~~~math
 \frac1H\sum_{n\in I} F^\pm_{\rm ev}(N-n) C_i(n)
        =\mp b_F|\Pi_{\rm ev}|/2+O_{\rm ls}(\eta^{.399}).             \tag{16}
~~~
Equations (11)–(16) give opposite signs on the same **complete linear n test**, while preserving (2), (12) and (13). They identify the need for extra arithmetic information tying the genuine terminal prime factors on m to those n rows; they do not supply that information.

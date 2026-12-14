# Exact cancellation of the selected two-prime strip and its negative complement

We use [the original critical strip](../PROGRESS.md#transferring-the-entire-mixed-term-to-a-rough-divisor-strip) (RC) with bins **through .098**, and [the completed double packet](capped-double-packet.md) (DP). Here no angular bin is replaced by a different one. We partition the original signed divisor terms, not the set of all prime representations. One subcollection contains all of DP's positive net. Its other terms have to compensate that net, even when the same four small labels, the same three large prime windows and the same thin total window are retained.

## 1. Two exhaustive partitions of actual summands

Use the same $`N,J,J_-=\{m\in J:m<N/2\},\ell,B,\eta,\delta,D,w,H,\theta`$ as DP; thus $`\delta=\eta^{.999}`$, $`D=B/N^\delta`$, $`B=\sqrt N/\ell^A`$, $`w=N^\eta`$, $`H=\mathfrak S(N)N/(2\ell^2)`$. Throughout $`m\in J_-`$ and $`n=N-m`$. Recall

~~~math
  M_w=1_{P^->w}\mu^2\sum_{d\mid\,\cdot,\ d\le B}\mu(d),
  \quad V_w=M_w-P-S_B,\quad U=V_w-1_{J_-}\min(V_w,0).
~~~
The signed strip $`C(m;n)`$ of RC retains terms $`\mu(d)`$ for $`D<d\mid m,\ d\le B`$ on squarefree $`w`$-rough m. The partner gap is $`\gamma(n)=.5-\max_{e\mid n,\ e\le\sqrt N}\log_N e`$. In a bin $`j`$ through .098 require that $`d`$ have no divisor of exponent in $`[a_j,.099]`$, $`a_j=\sup I_j+10\theta`$; bins have width at most $`\theta`$ with first bin $`[0,\theta]`$. On $`\gamma(n)>.098`$ there is no such restriction.

Use the three exponent windows

~~~math
    I_2=(.029,.031],\qquad I_3=(.074,.076],\qquad I_4=(.001,.002].
~~~
Make either of two **Boolean selections per divisor**, always retaining RC's angular condition as well:

* $`\mathcal P`$: $`d`$ has at least one prime from each of $`I_2,I_3`$. There are no restrictions on other slots.
* $`\mathcal L`$: $`N/4\le m<N/2`$. The full product of its primes at most $`Z=N^\sigma`$, $`\sigma=10^{20}\delta<10^{-9}`$, is $`p s_1s_2t`$ with respective exponents within $`(-.01,.01]\delta`$ of $`4\delta,5\delta,6\delta,9\delta`$. The divisor is $`d=Rs_1s_2`$, where $`P^-R>Z`$, each of $`I_2,I_3,I_4`$ contains exactly one prime factor of $`R`$, and

~~~math
                   11.49\delta<\log_N(B/R)\le11.51\delta.
~~~
All other prime factors of $`R`$ are unrestricted above $`Z`$ outside the three windows. The row is $`m=p s_1s_2t R f`$ with $`P^-f>Z`$. There is **no crossing exclusion**, no packet cap and no minimum large-slot rank in this selection. Its divisor is in the strip since $`.47\delta\le\log_N(B/d)\le.53\delta`$.

For $`\mathcal L`$, the low slots are recovered from $`m`$ and then $`R`$ is recovered from $`d`$. For $`\mathcal P`$, multiple choices of prime pair do not multiply a term. These definitions partition the original divisors into $`\mathcal L`$, $`\mathcal P\setminus\mathcal L`$, and $`\mathcal P^c`$. Let $`C_\mathcal S`$ denote the corresponding part of $`C`$.

For $`i=3,5`$ let $`\mathcal R_i`$ mean $`\gamma(n)>.073,\ \Omega(n)=i`$, and use $`\mathcal R_{35}`$ for their union. Define, for any left set $`E`$,

~~~math
        T_i(\mathcal S;E)=-\sum_{\substack{m\in E\cap J_-\\n\in\mathcal R_i}}
                             C_\mathcal S(m;n)U(n).
~~~
We prove, for $`\mathcal S=\mathcal P,\mathcal L`$ and $`i=3,5,35`$,

~~~math
 \boxed{\displaystyle
           \limsup_N |T_i(\mathcal S;J_-)|/H\ll\delta .}             \tag{1}
~~~
In particular $`\mathcal P\setminus\mathcal L`$ also has this signed bound. All right rows with gap $`>.073`$ giving a nonzero $`U(n)`$ are covered by $`i=35`$.

Let $`\mathcal G`$ be DP's family of **left integers only**, including its no-crossing rule, and $`\Sigma_+`$ the original positive label mass there. In particular its large-slot primes have exponents $`>.100`$, and its extra-prime packet has exponents in $`(.00006,.00095]`$ of total at most $`.00108`$, including the empty set. Then for $`i=3,35`$ and either selection, for sufficiently small fixed $`\eta`$,

~~~math
 \boxed{\displaystyle
     \limsup_N\frac{\sigma}{H\Sigma_+}
        T_i(\mathcal S;J_-\setminus\mathcal G)<-10^{-4}.}           \tag{2}
~~~
The sign in (2) is for the **same selected correction** outside the packet. It is not an upper bound for the whole original kernel on that complement. The more precise matching statement is that the sum of the outside and inside corrections is $`O_{\rm ls}(\delta H)`$ by (1).

## 2. True right tests and reflected progressions

Write $`G`$ for $`U`$ on rank i and one high-gap bin, intersected with $`\gamma>.073`$ and with the opposite interval; for $`\mathcal L`$ this last interval is $`(N/2,3N/4]`$. For $`\mathcal P`$ it is all of $`J`$ to the right of $`N/2`$. The following estimates apply also to the sign parts. On a nonzero right row in this gap the least-prime pairing gives $`\log_N P^-n\ge2\gamma(n)-O_A(\log\ell/\ell)>.145`$ eventually. The gap excludes divisors in $`(B,n/B)`$, so even rank vanishes by complementation; primes have been subtracted. Only ranks 3 and 5 remain. The rank-three values are $`-2`$ with all exponents $`\le.427`$; in rank five every pair exponent is $`\le.427`$ (it is at most $`.565`$, so an exponent above $`.5`$ is impossible by the gap), and the value is $`6`$. These arguments are those of TN §2 and still hold up to the right endpoint of J, since $`n>N/2`$. Thus $`\sum_G b_{|G|}\ll1`$ in limsup, $`b_F=\ell\sum_J F/N`$, by a final Chebyshev count and bounded prime reciprocal sums. There is no bin-count loss.

In the general sieve calculation write the selected row as $`m=hf`$ and put

~~~math
\begin{array}{c|c|c|c|c}
 \mathcal S&\alpha& h & d&\text{roughness on } f\\ \hline
 \mathcal P&\eta & R & R& P^-f>N^\eta\\
 \mathcal L&\sigma&p s_1s_2t R&Rs_1s_2&P^-f>N^\sigma .
\end{array}
~~~
In both cases $`P^-R>N^\alpha`$, $`\mu^2(R)=1`$ and $`\mu(d)=\mu(R)`$. The restrictions on $`R`$ include the actual prime windows, total window and angular condition for this bin, and no other condition on $`f`$ except the squarefree requirement on $`hf`$. Denote these labeled sums of $`h`$ at fixed bin by $`\sum_h^{(j)}`$, each corresponding to the indicated divisor presentation. Then

~~~math
 \frac1H\sum_{m+n=N} C_\mathcal S(m;n)G(n)
  =2 b_G\,\ell V_0(N^\alpha)
                 \sum_h^{(j)}\frac{\mu(R)}h
     +O(b_{|G|}\alpha^{-2}e^{-c_1 \xi/\alpha})+o_\eta(1),
   \qquad \xi=10^{-5},                                               \tag{3}
~~~
where $`V_0(y)=\prod_{p\le y}(1-1/p)`$ and $`c_1>0`$ is absolute. The m interval is imposed by the support of G.

Here is the verification. First discard actual rows sharing a prime of $`N`$ above $`w`$ and rough square repetitions, at cost $`o_\eta(H)`$ by $`O(N\ell/w)`$ exceptional integers and the divisor bound. Require $`(h,N)=1`$. Sieve $`f`$ up to $`N^\alpha`$ at primes not dividing $`Nh`$. A missing test at a prime of h can only add a square; a prime of $`N`$ below this cutoff on $`f`$ is impossible by the roughness of the opposite $`G`$. Use both grouped inequalities of RC §2 separately on the signs of $`\mu(R)`$ and $`G`$, with orders $`2\lfloor \xi/(100\alpha)\rfloor+2j'`$ on logarithmic dyadic groups. The auxiliary modulus $`c'`$ is at most $`N^{.04\xi+6\alpha}\le N^\xi`$. Group rates $`1/(p-1)`$ have bounded total and positive product survival per group because $`2\mid N`$. The relative error is $`O(e^{-c_1\xi/\alpha})`$; the harmonic masses of the optional four small labels are bounded absolutely, and $`\sum_h^{(j)}1/h\ll1/\alpha`$ by Mertens.

For the actual residue $`N\bmod hc'`$ use the fixed-rank distribution estimate of [TN (6)](template-signed-net.md) with the same [Maynard III, Propositions 5.2–5.4](https://arxiv.org/pdf/2006.08250#page=9) checks, with one harmless change at the **lower** modulus endpoint. Choose one pair of primes from $`I_2,I_3`$ per modulus, with exponents $`x,y`$. Thus $`x+y>.103`$, $`y+.61x\le.09491`$, and $`y-x>.043`$. The modulus exponent ranges from $`.5-\delta-o(1)`$ to at most $`.50002`$. In particular it need not be $`\ge.5-o(1)`$ at fixed $`\eta`$. The proof applies throughout: the three proposition tests for these fixed slots use only an **upper** bound on the excess $`\Delta`$ over $`.5`$, and allow negative $`\Delta`$. More explicitly, after the five-step Heath-Brown expansion use the smaller exponent $`\nu\in[.4,.5]`$ of a balanced split when present. For $`\nu\le.45`$, the two lower endpoints of Proposition 5.2 are at most

~~~math
       .5+3\Delta-x-y+5\varepsilon_M,\qquad
       .25+x+y+6.5\Delta+5\varepsilon_M
~~~
up to vanishing errors, both $`<.4`$, and its upper endpoint $`.5-x-3\Delta-5\varepsilon_M`$ exceeds $`.45`$; the two slot inequalities follow from the bounds above. Take a sufficiently small fixed $`\varepsilon_M\le10^{-6}`$. For $`\nu\ge.45`$, Proposition 5.3 uses the $`I_3`$ prime as second factor; $`3.5+7\Delta+5y<4-10\varepsilon_M`$ and both other endpoints contain $`[.45,.5]`$ strictly between them. For the nested supremum use $`N`$ independently of that last factor. Without a balanced split the three free smooth slots of JR leave exponent $`<.1`$, and the merged exponent $`x+y>.103`$ suffices for Proposition 5.4 since $`(.5+\Delta-x-y)/2>.19`$ here.

The right profile and all the bin tests are fixed-rank prime comparisons as in TN §3. The smoothing and boundary proof of JR still applies to the longer interval since $`N-n\ge N/\ell^8`$ and the mesh can be taken much finer than $`\ell^{-8}`$. All choices among the prime windows and any additional angular exclusions are coefficients on $`h`$ for a **fixed** bin, not new arbitrary predicates on n. For $`\mathcal P`$, the primes of $`hc'`$ above $`w`$ determine $`h`$ exactly. For $`\mathcal L`$, all primes above $`Z`$ form $`R`$, and the four small labels are chosen in $`O(\ell^4)`$ ways with $`c'`$ then determined. Thus the grouped multiplicities and all these choices cost only powers of $`\ell`$, absorbed by the arbitrary log saving.

In the principal term, any shared prime with $`G`$ exceeds $`N^{.145}`$, so the coprimality can be removed there at negligible cost using the polylogarithmic reciprocal totient sum with multiplicities. The ratio

~~~math
 \frac1{\varphi(h)}
   \prod_{\substack{p\le N^\alpha\\p\nmid Nh}}(1-1/(p-1))
   =\frac{\mathfrak S(N)V_0(N^\alpha)}{h}(1+O(\ell/w))
~~~
accounts also for the four omitted low labels in $`\mathcal L`$, all $`>w`$. Restoring $`(h,N)>1`$ only in the model is harmless by the harmonic prime tail on N. This proves (3).

## 3. The separate signed scalar, with the windows imposed

We claim uniformly in the stated bins and optional four small tags that the $`R`$ part of the signed reciprocal sum in (3) is

~~~math
               \sum_R^{(j)}\frac{\mu(R)}R
                         =O(\delta\alpha)+o_\eta(1).                 \tag{4}
~~~
The exponent interval $`\mathcal I`$ for $`R`$ has width $`\delta`$ or $`.02\delta`$, is near $`.5`$, and has the exact endpoints prescribed above. Put $`h_0=.0005`$ and write $`R=sQ`$ with $`s`$ the **full** product of primes of $`R`$ up to $`N^{h_0}`$. All three marked windows lie above $`h_0`$. Put $`z=\log_N s`$ and let $`\iota=0`$ for $`\mathcal P`$, $`\iota=\log_N(s_1s_2)`$ for $`\mathcal L`$. On a finite bin set $`A_j=a_j-\iota>.072`$ eventually. Then absence of the angular slot on d is precisely

~~~math
       z<A_j,\qquad
       \text{no nonempty subset of the prime exponents of }Q
                  \text{ has sum in }[A_j-z,.099].                  \tag{5}
~~~
Indeed start with the largest divisor of $`Q`$ below the upper cap and multiply by the small factors, each of exponent at most $`h_0<.099-a_j`$ (and the same margin covers each of $`s_1,s_2`$), until a first crossing. Conversely any actual hit uses a divisor of $`Q`$ below that cap and some of the small factors. The four tags are not all in $`d`$: only $`s_1,s_2`$ give the shift $`\iota`$. On the far bin put $`A_j=.41`$ and omit the subset test. The bound $`z<.41`$ is then automatic since the marked $`Q`$ has exponent $`>.103`$. There is no cutoff error on the far bin.

Use the density

~~~math
 K(y,z)=
 \sum_{k\ge2}\frac{(-1)^k}{k!}
 \int_{\substack{x_i\ge h_0\\\sum x_i=y}}
    \mathbf1_{\rm windows}\mathbf1_{\rm subset\ test}
                \frac{dx_1\cdots dx_{k-1}}{x_1\cdots x_k},          \tag{6}
~~~
where $`x_k=y-\sum_{i<k}x_i`$. The windows demand either at least one coordinate in each of $`I_2,I_3`$, or exactly one in each of $`I_2,I_3,I_4`$. **These are not minimum-prime tests.** They are included inside the integral. For $`.08\le y\le.51,\ 0\le z\le A_j`$ the density is bounded and Lipschitz with absolute constants. In fact $`h_0`$ is fixed, so there are at most 1020 terms. The integrands and derivatives of the denominators are bounded on their domains. A moving last coordinate crossing $`h_0`$ or a window endpoint incurs the volume of a slab of thickness $`O(|\Delta y|)`$ in a nonempty sum of the other coordinates; $`k=1`$ is impossible. For a proper nonempty subset use its complement if it contains the last coordinate, obtaining a slab of thickness $`O(|\Delta y|+|\Delta z|)`$ with a nonzero unit coefficient. The full subset never changes the test on the marked support because $`y>.103>.099`$ there. These estimates are uniform also at an exact endpoint of a window and at the one-sided extension to $`z=A_j`$.

Write $`F(z)=\int_{\mathcal I}K(x-z,z)\,dx`$. Then $`\|F\|_\infty+\operatorname{Lip}F\ll\delta`$. Reciprocal PNT, applied successively to the prime slots of $`Q`$, gives

~~~math
 \sum_R^{(j)}\frac{\mu(R)}R
    =\sum_{\substack{s<N^{A_j}\\P^-s>N^\alpha,\ P^+s\le N^{h_0}}}
                        \frac{\mu(s)}s F(\log_N s)+o_\eta(1).
~~~
The unit is included on the right. At fixed $`\eta`$ the total small-part reciprocal mass is bounded; the individual tests in each large-prime variable give finite Boolean combinations of intervals and the errors are uniform in $`z`$ and in the optional tags. Repeated prime factors cost $`o_\eta(1)`$ in this harmonic calculation.

Now use RC (10): the restricted Möbius coefficients on $`s`$ are the convolution of full $`N^\alpha`$-rough Möbius coefficients with all integers having primes above $`N^{h_0}`$. Accordingly we may remove $`P^+s\le N^{h_0}`$ and replace $`F`$ by

~~~math
           \Phi(z)=F(z)+\int_0^{A_j} R_{h_0}(v-z) F(v)\,dv ,
~~~
up to $`o_\eta(1)`$, with $`R_{h_0}`$ the positive prime-simplex density excluding the unit, zero below $`h_0`$. This is the same convolution and PNT replacement as the moving-gap rough-density calculation. Since $`h_0`$ is fixed, the positive density is bounded with bounded variation, so $`\|\Phi\|_\infty+\operatorname{Lip}\Phi\ll\delta`$. Partial summation against
$`J_{N^\alpha}(N^z)=\sum_{s\le N^z,\ P^-s>N^\alpha}\mu(s)/s`$
proves (4) by the rough Möbius prefix estimate: the absolute integral in z is $`O(\alpha)`$ and the endpoint at $`A_j>.072`$ is smaller than every fixed power of $`\alpha`$.

The optional four-tag product has bounded reciprocal mass, $`\ell V_0(N^\alpha)\ll1/\alpha`$, and the true disjoint masses of G sum to $`O(1)`$. Thus (3)–(4) prove (1), including for all the original far rows, without an assumption of small absolute witness mass.

## 4. The outside compensation and the exact remainder

On $`\mathcal G`$ the only narrow divisor $`d_*=Rs_1s_2`$ is in $`\mathcal L\subseteq\mathcal P`$, and $`U(m)=0`$. If it is retained by the angular test, $`\gamma(n)>.073`$, hence $`C(n;m)=0`$. Thus $`T_{35}(\mathcal S;\mathcal G)`$ is **exactly** the uncorrected amount in DP (3). The same lower bound holds for $`T_3(\mathcal S;\mathcal G)`$ alone: use DP (11) without the adverse $`3D_{5,j}`$ allowance, and the error bounds in DP (14)–(15) cannot increase for this test. In each case

~~~math
     \liminf_N\frac{\sigma T_i(\mathcal S;\mathcal G)}{H\Sigma_+}
                   >.00012
~~~
by the explicit bounds $`>.000125`$ and $`<.000004`$ there. Since $`\liminf_N\Sigma_+/\sigma>6\cdot10^{-35}`$ independently of small $`\eta`$, (1) yields (2) by taking $`\eta`$ sufficiently small. This is a nested subtraction on the same sum, not an inference from competing positive event counts.

In particular the inside and outside signed corrections for the **same labeled strip** $`\mathcal L`$ match to $`O_{\rm ls}(\delta H)`$. A matching loss need not be assigned to rows missing either of the prescribed prime windows. The complementary shapes within $`\mathcal L`$ are explicit: after extracting the three marked primes from $`R`$, the residual product either has a prime outside the two allowed DP intervals, has packet exponent above $`.00108`$, has no large prime, or the label has an extra crossing. These conditions can overlap. The complement is counted by actual distinct divisors, not by a multiplicity of reasons for exclusion.

For emphasis, the exact uncorrected kernel on these high gaps is

~~~math
 \mathcal J_U(m,n)=U(m)U(n)-C_\mathcal S(m;n)U(n)
                      -(C-C_\mathcal S)(m;n)U(n).
~~~
The reverse correction vanishes by the gap. On $`\mathcal R_3`$, $`U(n)`$ is either $`-2`$ or 0, and $`U(m)\ge0`$. Charging the square **once** on the outside rows with any selected witness can therefore only strengthen the upper bound (2) there. But the unselected correction, even on such a row, can have either sign. On $`\mathcal R_5`$ the square can also have the opposite sign. No bound for the full complementary original kernel or for its absolute negative part is being asserted. No unordered deletion or alternative right-hand gate was imposed in this partition.


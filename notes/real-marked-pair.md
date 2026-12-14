# What an endpoint mark can and cannot test on a fixed reflected line

We check support and the size of the shift before attempting a transfer from [OpenAI, *The Poisson–Dirichlet law for prime predecessors*, §3](https://github.com/openai/math/tree/main/preprints/The-Poisson-Dirichlet-Law-for-Prime-Predecessors-September-24-2026) (PD). This note does not dispute PD, assume a fixed-target extension, or rule out arguments that first change the arithmetic variables. It concerns **direct endpoint observations** and gives an integer test of exactly what they identify.

## 1. Two literal checks on the source estimate

PD (3.2)–(3.5) use fixed exponents $`.1<a_1<\cdots<a_K<.2`$. A nonzero marked weight requires a prime divisor from **each** band

~~~math
          [\exp((\log x)^{a_i}),\ \exp(2(\log x)^{a_i})].
~~~
The marked argument there is $`ij-1`$, not $`N-ij`$. Both factor lengths in the opposite product are at least $`x^\delta`$ for fixed $`\delta>0`$; taking an entire prime as one factor and the unit as the other is also outside this statement. Put $`\ell=\log N`$, $`z=\exp(\ell^{.24})`$. For $`x\asymp N`$, every displayed band lies below z eventually. Even a hypothetical direct shift replacement would give zero weight on the prime endpoint of a prime/semiprime row, and also on the semiprime endpoint when both its factors exceed $`N^{.04}`$.

Moreover the determinant localization is not unchanged. In PD (3.8)–(3.11) two marked equations give $`bij-ars=b-a`$, with $`a,b\asymp Y`$ and $`\log Y=O_K((\log x)^{.2})`$. The proof uses a cutoff $`\psi((bij-ars)/Y)`$ of fixed compact support, equal to 1 near the relevant range. For $`N-ij=ah,\ N-rs=bh`$, the equation is instead

~~~math
                            bij-ars=N(b-a).
~~~
After discarding pairs sharing a prime label one has $`a\ne b`$. Thus every such actual edge has $`|bij-ars|/Y\ge N/Y\to\infty`$: the old cutoff vanishes there. This is a direct check of that cutoff, not an impossibility assertion for a different determinant argument.

## 2. Two Boolean columns and what is shared

Use even N, $`J=[N/\ell^8,N/2)`$, $`m=N-n`$, the genuine prime indicator P, $`H=\mathfrak S(N)N/(2\ell^2)`$, $`\nu t=\log_N t`$. For any right column B put

~~~math
 \mathcal E_B F=H^{-1}\sum_{n\in J} B(N-n)F(n).
~~~
Write $`\mathcal D_\theta(B)`$ for

~~~math
 \sum_{d\le N^\theta}\left|
     \sum_{n\in J,\,d\mid n}B(N-n)
     -\frac{1_{(d,N)=1}}{\varphi(d)}
                         \int_J\frac{dt}{\log(N-t)}\right| .
~~~
Let $`T`$ be the indicator of actual products $`n=pq`$, p and q prime with $`.04<\nu p<.20`$. Then $`q>N^{.79}`$ eventually, and p is uniquely determined. Write $`T_3`$ for actual products of three distinct primes $`>N^{1/4}`$ and
$`C_3=\frac16\int_{x,y,1-x-y>1/4}dx\,dy/(xy(1-x-y))`$.

There are pairs of Boolean columns $`B_+,B_-`$ with

~~~math
\begin{array}{c|ccc}
       &\mathcal E_B P&\mathcal E_B T&\mathcal E_B T_3\\ \hline
 B_+   &0&2\log 6+o(1)&0\\
 B_-   &2+o(1)&0&2C_3+o(1)
\end{array}                                                         \tag{1}
~~~
and $`B_+(m)=B_-(m)`$ on **every individual row** where
$`P^-m\le z`$ or $`P^-n\le z`$. Use one of the following two variants.

* **Surrogate on both portions.** Unconditionally, for every fixed $`\theta<1`$ and A, $`\mathcal D_\theta(B_\pm)\ll_{\theta,A}N/\ell^A`$. The common values on marked rows need not all be genuine prime indicators.
* **Exactly the real prime column on every marked row.** On every row with $`P^-m\le z`$ or $`P^-n\le z`$, both columns equal $`P(m)`$. For any fixed $`0<\theta<\theta'<1`$ we have

~~~math
 \mathcal D_\theta(B_\pm)\ \le\
       3\mathcal D_{\theta'}(P)+O_{\theta,\theta',A}(N/\ell^A).
                                                                    \tag{2}
~~~
Thus the specified test holds to every fixed level below one half unconditionally, by ordinary Bombieri–Vinogradov. If it holds for the genuine right prime to every fixed subunit level with error $`o(H)`$, both columns preserve that same property.

In either version put $`B_\pm=P`$ outside the right interval $`N-J`$. Thus (1) cannot be distinguished just from the stated distribution **bounds** plus shared endpoint data. The exact sums at unmarked residue tests need not be identical, only their discrepancy budgets are controlled. In the second version, even arbitrary functions of the marked-row data are preserved. No assertion is made about a nonlinear prime identity on the whole column which is not a function of those data.

## 3. Counting both roughness conditions with the parity sign

Let $`V=\prod_{p\le z}(1-1/p)`$, $`U=\prod_{p\le z,p\nmid N}(1-1/(p-1))`$, so $`U/V=(1+o(1))\mathfrak S(N)`$ uniformly by the inverse-square and large-prime tails. Let $`\lambda`$ be Liouville. On rows $`P^-n>z`$ in J use independent random numbers $`\xi_m`$, uniform on $`[0,1]`$ across m, and set

~~~math
       B_\pm(m)=1_{\xi_m<\pi_\pm(m)},\qquad
 \pi_\pm(m)=\frac{1_{(m,N)=1}1_{P^-m>z}}{V\log m}
                              \big(1\pm\lambda(n)\big).             \tag{3}
~~~
These are probabilities since $`1/(V\log m)\ll\ell^{-.76}`$. The same $`\xi_m`$ serves both signs. When $`P^-n\le z`$, use either the same random threshold on the two columns with the common probability $`1_{(m,N)=1}1_{P^-m>z}/(V\log m)`$ (first variant), or deterministic $`P(m)`$ (second variant). If $`P^-m\le z`$, all these values including $`P(m)`$ are zero on the right interval.

Write $`I=\int_Jdt/\log(N-t)`$, and let $`\rho(n)=1_{P^-n>z}`$. The rough slice vanishes for nonrough d or $`(d,N)>1`$. For $`(d,N)=1,\ P^-d>z,\ d\le N^\theta`$, put $`X=N/d`$. We claim

~~~math
       \sum_{n\in J,d\mid n}\rho(n)\pi_\pm(N-n)
              =\frac{UI}{\varphi(d)}+O_{\theta,A}(X/\ell^A).         \tag{4}
~~~
Write $`n=dk`$. Dropping common factors of m and N larger than z costs $`O(X\ell/z)`$ before normalization: such a prime must divide k. For $`p\le z`$ exclude $`k=0\bmod p`$ and, **only if $`p\nmid N`$**, the different class $`k=N\bar d\bmod p`$. The local survival product is
$`\prod_{p\mid N,p\le z}(1-1/p)\prod_{p\nmid N,p\le z}(1-2/p)=VU`$.

Use consecutive Bonferroni orders $`j_0=2\lceil(\log\ell)^2\rceil,\ j_0+1`$, with auxiliary support $`Z=z^{j_0+1}=N^{o(1)}`$. The cost of truncation, even against a bounded signed sequence, is bounded by the next elementary count, at most

~~~math
     X(2\sum_{p\le z}1/p)^{j_0+1}/(j_0+1)!+O(Z\,2^{j_0+1}).
~~~
This is $`O_{\theta,A}(X/\ell^A)`$ for every A. The constant part of (3) therefore yields $`UI/d`$, replacing d by $`\varphi(d)`$ in the denominator at a negligible relative cost $`O(\ell/z)`$.

For the signed part, write the selected auxiliary product as $`sc`$, where $`s\mid k`$ and $`c\mid N-dk,\ (c,N)=1,\ (s,c)=1`$. All factors are distinct; the two classes were disjoint by construction. Write $`k=sv`$. The sign factors as $`\lambda(ds)\lambda(v)`$, while $`v\equiv N\overline{ds}\bmod c`$ is a unit class. For fixed s the sum of absolute errors over all such $`c\le Z`$, with the cutoff on $`\omega(sc)`$ retained, is $`O_{\theta,A}((X/s)/\ell^A)`$ by the ordinary Liouville progression estimate [SA §4, (8)](seven-atom-boolean-test.md); here $`X/s\ge N^{(1-\theta)/2}`$ and $`Z=N^{o(1)}`$. The same proof works at any fixed positive lower exponent. Sum $`1/s\ll\log Z+1`$ and use partial summation for the smooth reciprocal logarithm. This proves (4).

In the first variant the common baseline without the signed term applies to all n. At $`(d,N)=1`$ sieve $`N-dk`$ through z alone: primes dividing d are automatically avoided, giving the product $`Vd/\varphi(d)`$ up to relative error $`O(\ell/z)`$. The same tail estimates and (4)'s signed cancellation give the stated unconditional discrepancy.

## 4. The unchanged prime trace, then the substitution

For the second variant do not replace a prime trace by its conjectured value. Keep the original full trace and subtract its **actual** slice $`\rho(n)P(N-n)`$. Write

~~~math
    D_P(k)=\sum_{n\in J,k\mid n}P(N-n)
            -\frac{1_{(k,N)=1}}{\varphi(k)}I .
~~~
The actual rough slice is identically zero for $`P^-d\le z`$, or $`(d,N)>1`$ since a prime $`m>N/2`$ in this interval cannot divide N. For the other d apply the two finite Bonferroni orders from §3, now on the **nonnegative prime trace** and excluding just $`p\mid n`$, $`p\le z,\ p\nmid N`$. This gives a lower and an upper sum

~~~math
       \sum_{\substack{P^+s\le z,\ (s,N)=1\\\omega(s)\le j}}
            \mu(s)\left(\frac{I}{\varphi(ds)}+D_P(ds)\right),
       \qquad j=j_0+1,\ j_0 ,
~~~
where the unit is included. Their principal terms differ from $`UI/\varphi(d)`$ by at most $`O_A(\ell^{-A}I/\varphi(d))`$, using the factorial tail for rates $`1/(p-1)`$. For each order every modulus $`ds`$ recovers d by its part above z, and $`ds\le N^\theta Z\le N^{\theta'}`$ eventually. Thus

~~~math
 \sum_{\substack{d\le N^\theta\\(d,N)=1,\ P^-d>z}}
 \left|\sum_{n\in J,d\mid n}\rho(n)P(N-n)-\frac{UI}{\varphi(d)}\right|
       \le 2\mathcal D_{\theta'}(P)+O_A(N/\ell^A).
~~~
Only now add (4) in place of that slice. The untouched full prime trace costs another $`\mathcal D_\theta(P)`$, which proves (2) for the expectations. This explains the fixed positive gap in levels and why no unconditional upper-level transfer to the genuinely marked variant is claimed.

## 5. Values on the unmarked sector and simultaneous rounding

In (1) each left test already lies on $`\rho=1`$. On this sector the parity factor of (3) is identically zero for one column and 2 for the other, according to the indicated ranks. For the nonvanishing expectations one sieves $`N-n`$ through z alone. All prime slots on the left exceed z, so a sieve modulus c must be coprime to N. Prime factors of N above z in a contributing n cost $`O(N\ell/z)`$ before normalization. For c the model survival is U: fix all but one free prime slot, put that prime in its unit class modulo c, apply ordinary Bombieri–Vinogradov with endpoints through $`Z=N^{o(1)}`$, and replace the other fixed-number slots by prime integrals. This step is [SA §5](seven-atom-boolean-test.md) with every slot exponent at least .04; the actual distinctness cost per modulus is $`O(N^{1-.04+o(1)})`$, and the unconditional integer tail from §3 applies also against each indicator. The single prime has limiting factor 1; the ordered position of the smaller factor in T gives

~~~math
                  \int_{.04}^{.20}\frac{dt}{t(1-t)}=\log6;
~~~
the triple has factor $`C_3`$ by dividing the ordered integral by six. In each case the common scale before the factor 2 is
$`  (U/V)N/(2\ell^2)=(1+o(1))H `$. This gives exactly the nonzero entries in (1) for expectations.

Finally concentration of the independent choices across m gives, simultaneously for the two signs and all d up to N, a discrepancy from expectation of at most $`O(\ell\sqrt{N/d})`$ per trace, and $`O(\ell\sqrt N)`$ on the three extra counts. For example take Hoeffding's inequality and a union bound over these $`O(N)`$ tests. The summed rounding cost through $`N^\theta`$ is $`O(\ell N^{(1+\theta)/2})`$, a power saving at every fixed $`\theta<1`$. A single realization therefore works simultaneously, with forced zero entries still exactly zero.

The example shows the limitation of information restricted to the original marked lines, even if the data on those lines are retained exactly. A factor-level prime expansion applied to a modified column, an unmarked estimate, a different shift geometry, or an identity using genuine primality elsewhere would require separate checks. In particular the columns are not asserted to satisfy Heath-Brown prime identities on the modified support.

# A rough, squarefree and exactly primitive band for prime pairs

Use the input, prime test f, $`I,A,g(N),B_N,\mathfrak S(N),w,I_0,W,G`$ of [A finite conductor band for the true binary prime correlation](direct-finite-prime-band.md) (FP). In particular the analytic inputs are RH and GRH for primitive Dirichlet characters. This note is independent of the label constructions. It does not assert the needed sign.

## 1. Result

Fix $`D\ge 8,\ 0<\epsilon<1/2`$. With $`L=\log N,\ l=\log L`$, use the following real scales for each sufficiently large even N:

~~~math
 \sqrt N\exp(l^3)\le P\le N^{1-\epsilon},\qquad Q=N/P,\quad
 Z=\min(P/\sqrt N,Q)^{1/10},\quad K=100(D+100),\quad
 U=\exp\left(\frac{\log Z}{10K l}\right).
~~~
Both Z and U exceed every fixed power of L eventually. Let $`\mathcal P`$ consist of primes $`p\le U`$ and all primes dividing N, with no repetitions. Define

~~~math
 \mathcal Q=\{P/L^K<q\le P:\ \mu^2(q)=1,\ (q,N)=1,\ P^-(q)>U\},
 \quad C_{\mathcal P}=\prod_{p\in\mathcal P}\frac{p}{p+1}
             \asymp \frac1{\log U}.
~~~
The last estimate follows by Mertens since the prime factors of N larger than U have inverse sum $`O(L/U)`$. If $`P=N^{1/2+\kappa}`$, $`0<\kappa<1/2`$ fixed, all the moduli kept have at most $`O_{\kappa,D}(\log\log N)`$ prime factors. This is not a claim that one may keep just prime moduli.

For exact scaling use the positive weights

~~~math
 \lambda_q(P)=\frac{W(q/P)}{I_0 Pq},\quad
 V_q(a)=\frac1{\varphi(q)}
       \sum_{\substack{\xi\bmod q\\d_\xi=q}}\tau_q(\bar\xi)X(\xi)\xi(a),
 \quad J_q(a)=e(-Na/(2q)) V_q(a).
~~~
Here $`d_\xi`$ is the conductor, $`\tau_q`$ a Gauss sum, and $`X(\xi)=\sum_p f(p/N)\xi(p)`$. The denominator $`I_0 P`$, rather than FP's $`V`$, differs by a relative $`O_\theta(1/P)`$. Form

~~~math
 E_*=\sum_{q\in\mathcal Q}\lambda_q(P)\sum_a^* |J_q(a)|^2,\qquad
 Y_*=\sum_{q\in\mathcal Q}\lambda_q(P)\sum_a^* (\Im J_q(a))^2,
~~~
where a runs over units modulo q. We prove

~~~math
 \boxed{\quad E_*-2Y_*=C_{\mathcal P}\big(g(N)-B_N\big)+O(NL^{-D}),\qquad
 E_*=C_{\mathcal P}\frac{NI}{L^2}\big(\log P+O(1)\big).\quad}               \tag{1}
~~~
All constants may depend on $`D,\epsilon,f,\theta`$, uniformly in P. For the signed quantity **only**, one can also impose $`d_{\xi\xi'}=q`$ on the two characters in the expansion at the same $`O(NL^{-D})`$ cost.

Thus for fixed $`0<\rho<1`$ the sufficient test

~~~math
           \frac{Y_*}{E_*}\le \frac12+(1-\rho)\frac{\mathfrak S(N)}{2\log P}       \tag{2}
~~~
has the same leading threshold as in FP. It is not proved here. If $`g(N)=0`$, the ratio must be $`1/2+C_{\mathcal P} B_N/(2E_*)+O(L^{2-D})`$. Varying the scale does not give a sum of distinct positive budgets. The local factors, including the factor $`2/3`$ for 2 and one for each odd prime divisor of N, are essential: deleting all those moduli at no cost would be wrong.

## 2. Restrictions via the Dirichlet inverse of Ramanujan sums

For a choice $`\nu=\pm1`$, let $`N_+=N,\ N_-=0,\ k=p+\nu p'-N_\nu`$ and use the notation

~~~math
 [F]_\nu=\sum_{p,p'\ {\rm prime}} f(p/N) f(p'/N) F(k).
~~~
Let $`c_q(k)`$ be the Ramanujan sum and $`b_j(k)`$ its Dirichlet inverse in the *modulus*, so

~~~math
       \sum_{j\mid q} b_j(k)c_{q/j}(k)=1_{q=1}.
~~~
Write $`\mathcal H`$ for integers composed solely of primes in $`\mathcal P`$, including 1. At $`e=v_p(k)`$, allowing $`e=\infty`$,

~~~math
 \sum_{a\ge0} c_{p^a}(k)x^a=(1-x)\sum_{i=0}^e(px)^i,\qquad
 \sum_{a\ge0} b_{p^a}(k)x^a=\frac{1-px}{(1-x)(1-(px)^{e+1})},                 \tag{3}
~~~
where the final factor $`1-(px)^{e+1}`$ reads 1 for $`k=0`$.
In particular $`b_{p^a}(0)=1-p`$ for $`a>0`$, and

~~~math
 |b_j(k)|\le j,\quad b_j(k)=\sum_{t\mid j}\beta_j(t)1_{t\mid k},
 \quad \sum_{t\mid j}|\beta_j(t)|\le j\tau(j)^2 .
~~~
Indeed at a prime power with finite e put $`d=e+1`$. If $`d\mid a`$ the coefficient is $`p^a-(p-1)(p^a-1)/(p^d-1)`$ between 1 and $`p^a`$; otherwise its magnitude is $`(p-1)\sum_{i\le a/d}p^{id}\le p^a`$. Take differences on the nested divisibility tests to obtain the bound for $`\beta_j`$; they are multiplicative across distinct primes. We use $`\tau(j)`$ for the divisor count.

For $`T=P/j`$ let

~~~math
 F_\nu(T;t)=\sum_{d\ge1}\lambda_d(T)[1_{t\mid k}c_d(k)]_\nu.
~~~
We claim the finite identity with a negligible truncation

~~~math
 \sum_{q:(q,\prod_{p\in\mathcal P}p)=1}\lambda_q(P)[c_q(k)]_\nu
 =\sum_{\substack{j\in\mathcal H\\j\le Z}}\frac1{j^2}
      \sum_{t\mid j}\beta_j(t) F_\nu(P/j;t)+O(N L^{-2D}).                      \tag{4}
~~~
To see the issue, without truncation this is just
$`\lambda_{jd}(P)=j^{-2}\lambda_d(P/j)`$ and
$`\sum_{j\mid q,\ j\in\mathcal H} b_j(k)c_{q/j}(k) =1_{q\perp\mathcal P}\,c_q(k)`$
with $`q\perp\mathcal P`$ denoting no prime from $`\mathcal P`$.
For the error, retain the terms $`j\le Z`$ on the right for which
$`q_{\mathcal P}>Z`$, where $`q_{\mathcal P}`$ denotes the full $`\mathcal P`$-part of q. On those q only, this truncated sum may differ from the left. This avoids applying the analytic estimates at scales smaller than $`P/Z`$.

### A shifted grid estimate

For $`t\mid j,\ j\le Z`$, expand $`1_{t\mid k}`$ using the mean over $`b\bmod t`$. The shifted fractions $`a/d+b/t`$ with a reduced modulo d have denominators $`m\mid[d,t]`$ and $`d\mid mt`$. Every such point has multiplicity at most $`(d,t)`$ before the average, by the kernel of the addition map. Hence, by FP (7) at $`u=0`$ and $`|J_0(0)|\ll N/L`$,

~~~math
 \begin{split}
 \left|[1_{t\mid k} c_d(k)]_\nu\right|
 &\le\frac1t\sum_{b\bmod t}\sum_a^* |A(a/d+b/t)|^2\\
 &\ll \frac{(d,t)}{t}
          \sum_{\substack{m\mid[d,t]\\d/(d,t)\mid m}}
             (m N L^{10}+N^2/\varphi(m))\\
 &\ll d N L^{11}+ N^2 L^2 t/d .                                                 \tag{5}
 \end{split}
~~~
Here $`d\le T,\ [d,t]\le P`$. Use $`\sum_{m\mid h}m\le h(1+\log h)`$, and sum $`1/\varphi(m)\ll L/m`$ over multiples of $`d/(d,t)`$. In particular the first term in (5) pays **no** power of t.

Since $`\lambda_d(T)\ll T^{-2}`$, the second term of (5), even without the restriction $`q_{\mathcal P}>Z`$, costs

~~~math
 \ll \frac{N^2 L^3 Z^3}{P^2}\sum_{\substack{j\in\mathcal H\\j\le Z}}\frac{\tau(j)^2}j
 \ll N Z^{-17} L^{20},
~~~
using $`P\ge\sqrt N Z^{10}`$. In the first term take $`u=d_{\mathcal P}`$; the d price of $`u\mid d`$ after summing $`d/T^2`$ is $`O(1/u)`$. The cost is at most

~~~math
 \ll NL^{11}\sum_{\substack{j,u\in\mathcal H\\ju>Z}}\frac{\tau(j)^2}{ju}
             \ll N L^{30} Z^{-1/\log U} \ll N L^{-2D}.
~~~
Indeed at $`\zeta=1/\log U`$, $`x_p=p^{-1+\zeta}`$,

~~~math
 \sum_{j,u\in\mathcal H}\frac{\tau(j)^2}{(ju)^{1-\zeta}}
 =\prod_{p\in\mathcal P}\frac{1+x_p}{(1-x_p)^4}
 \ll L^{16},
~~~
since $`x_p\le e/p`$ for $`p\le U`$, $`\sum_{p>U,\ p\mid N}x_p=o(1)`$, and $`5e<16`$. Also $`Z^{-\zeta}=L^{-10K}`$. This proves (4).

## 3. The full sums with one divisibility observation

For each $`j\le Z,\ t\mid j,\ T=P/j,\ Q'=N/T=jQ`$, write
$`h_N(x)=f(x)/\log(Nx)`$ on its support, zero elsewhere, and put

~~~math
 K_\nu(z)=\frac1{I_0 z}\iint h_N(x)h_N(y)
             G((x+\nu y-N_\nu/N)/z)\,dx\,dy\qquad(z>0).
~~~
At zero $`K_+(0)=\int h_N(x)h_N(1-x)dx,\ K_-(0)=\int h_N(x)^2dx`$. From FP §2,

~~~math
 |K_\nu(z)|\ll L^{-2}\min(1,z^{-2}),\qquad
 |K_\nu'(z)|\ll L^{-2}\min(1,z^{-3}).                                             \tag{6}
~~~
Use convolution with G in the rescaled integration variable for small z and its local cusp for large z. In this section $`O(NZ^{-1})`$ errors suffice; all are uniform in j and t.

For each denominator m let $`\alpha_{d,t}(m)`$ be $`1/t`$ times the number of $`a\bmod d`$ reduced and $`b\bmod t`$ arbitrary for which $`a/d+b/t`$ is a **specified** reduced numerator over m, modulo 1. By simultaneous unit multiplication modulo $`[d,t]`$ the answer is independent of the specified numerator (and zero unless $`m\mid[d,t]`$). Moreover

~~~math
 \sum_{d\ge1}\alpha_{d,t}(m)=1,\qquad
 \alpha_{d,t}(m)\ne0\Longrightarrow d\le tm,\ m\le td .
~~~
For the first equality, for each b there is exactly one reduced representation of the given fraction minus $`b/t`$, including $`0/1`$.

Set

~~~math
 \Gamma^\nu_{d,t}=\sum_m\alpha_{d,t}(m)
                      \frac{\mu^2(m)c_m(N_\nu)}{\varphi(m)^2}.
~~~
We obtain

~~~math
 F_\nu(T;t)=[1_{k=0}]_\nu-N\sum_{d\ge1}\Gamma^\nu_{d,t} K_\nu(d/Q')
                                  +O(N Z^{-1}).                                  \tag{7}
~~~
Here the zero indicator is unchanged by $`t\mid k`$. To verify (7), multiply FP (4), at scale T, by that divisibility test. In the G term follow FP (8)–(10) with $`P,Q`$ there replaced by $`T,Q'`$, averaging over the shifts $`b/t`$ on each grid $`a/d`$. The physical $`k\ne0`$ truncation $`d>N^5`$ and the $`|u|>N^{15}`$ Fourier tail are unchanged by the shifts. For each shifted fraction in lowest terms $`c/m`$, the principal value of the prime sum is $`\mu(m)J_0(u)/\varphi(m)`$, where $`J_0(u)=N\widehat h_N(-u)`$. FP (6)–(7) hold equally for $`m\le N^6`$ by the identical proof; $`m\le N^5 Z`$ here. Exactly as in (5), the shifted mean of squared errors summed over a costs $`\ll d N(1+|u|)L^{11}`$, while the squared principal mean costs $`\ll L^2(t/d)|J_0(u)|^2`$. Hence the integrated absolute-weight squared norms in FP (9) cost respectively

~~~math
             O((Q')^2 L^{13})\quad\hbox{and}\quad O(Nt L).
~~~
In particular their Cauchy loss and the squared errors together are $`O(N Z^{-2})`$, since $`T\ge\sqrt N Z^9`$. Both the continuous pole and the actual primes have $`|x+\nu y-N_\nu/N|\le1`$; the physical cutoff used in FP (8) remains 1. Thus inversion on the principal integrals gives $`(I_0 T/V(T))N\sum_d\Gamma^\nu_{d,t}K_\nu(d/Q')`$, where $`V(T)=\sum_{u\ge1}w(u/T)`$. The principal continuation $`d>N^5`$ is harmless by (6) and $`|\Gamma^\nu_{d,t}|\ll L^2 t/d`$ up to polynomial d, or $`\ll (\log(2td))^2t/d`$ generally by (5)'s multiplicity argument. Finally multiply the identity by $`V(T)/(I_0 T)=1+O(1/T)`$; the count $`[1_{k=0}]_\nu\ll N`$ absorbs the change. This proves (7).

For the plus sign the arithmetic sum in (7) is

~~~math
 \mathfrak S(N)K_+(0)+O(N^{o(1)}/Q).
~~~
Indeed on $`m\le Q`$ the error is bounded using $`d/Q'\le m/Q`$, (6), and $`\sum_{m\le Q}(m,N)/m\ll\tau(N)L`$. Above Q use the tail $`O(N^{o(1)}/Q)`$ of $`\sum |c_m(N)|/\varphi(m)^2`$, as in FP. Consequently

~~~math
                      F_+(T;t)=g(N)-B_N+O(N Z^{-1}).                            \tag{8}
~~~
This equality is for every such t, not an assertion of independence under a new modular restriction on the original summands.

## 4. The diagonal and the normalization factor

For the minus sign the arithmetic sum in (7) is exactly

~~~math
 \sum_d\Gamma^-_{d,t}K_-(d/Q')
    =\frac1{\varphi(t)}\sum_{s\mid t}\varphi(s)
        \sum_{\substack{u\ge1\\(u,t)=1}}\frac{\mu^2(u)}{\varphi(u)}
                   K_-(su/Q').                                                  \tag{9}
~~~
Indeed start with a specified reduced fraction of squarefree denominator $`m=\rho u`$, $`\rho\mid \operatorname{rad}t,\ (u,t)=1`$. On subtracting a uniform $`b/t`$, the denominator becomes $`us`$, where $`s\mid t`$ has probability $`\varphi(s)/t`$: the component of denominator dividing t is uniform and the coprime component unchanged. Sum $`\mu^2(\rho)/\varphi(\rho)`$ over $`\rho\mid\operatorname{rad}t`$ to get $`t/\varphi(t)`$.

For $`x\ge1`$ we have, uniformly for all t,

~~~math
 \sum_{\substack{u\le x\\(u,t)=1}}\frac{\mu^2(u)}{\varphi(u)}
  =\frac{\varphi(t)}t
       \left(\log x+C+\sum_{p\mid t}\frac{\log p}{p}\right)
       +O(t^{1/20}x^{-1/5}),                                                     \tag{10}
~~~
where $`C=\gamma_E+\sum_p\log p/(p(p-1))`$. To see this convolve $`1/n`$ with the coefficients of

~~~math
 R_t(s)=\prod_{p\nmid t}\left(1+\frac{p^{-s}-p^{-2s}}{p(p-1)}\right)
          \prod_{p\mid t}(1-p^{-1-s}).
~~~
Their absolute $`1/4`$-moment is $`O(t^{1/20})`$ by the convergent product and $`\prod_{p\mid t}(1+p^{-3/4})\ll t^{1/20}`$. The harmonic sum, its $`O(1/x)`$ error and the tails then give (10) by $`R_t(0)`$ and $`R'_t(0)`$.

Put

~~~math
 k_0=K_-(0),\qquad
 D(t)=-\log t+\sum_{p^a\parallel t}
          \left(\frac1p+\frac{1-p^{-a}}{p-1}\right)\log p ,
\qquad
 C_N=C k_0+\int_0^\infty
      (K_-(z)-k_0 1_{z\le1})\,\frac{dz}{z}.
~~~
Here $`p^a\parallel t`$ denotes exact prime powers with $`a\ge1`$; $`C_N=O(L^{-2})`$ by (6). Partial summation in (9) gives

~~~math
           \sum_d\Gamma^-_{d,t}K_-(d/Q')
          =k_0(\log Q'+D(t))+C_N+O(Z^{-1}).                                    \tag{11}
~~~
More explicitly, in (10) the constant term times $`\varphi(t)/t`$ is the comparison atom at 1, and the logarithm gives density $`(\varphi(t)/t)du/u`$ above 1. Smooth summation at $`x_s=Q'/s\ge Q`$ using (6) costs $`O(t^{1/20}x_s^{-1/5})`$ in the error. Replacing the atom's test by $`k_0`$ and extending the subtracted integral to zero cost $`O((1+\log t)/x_s)`$. These errors survive the factor $`t/\varphi(t)\ll\log(2t)`$ since $`Q\ge Z^{10}`$. The average of $`\log s`$ with weights $`\varphi(s)/t`$, $`s\mid t`$, is $`\log t-\sum_{p^a\parallel t}(1-p^{-a})\log p/(p-1)`$, giving the stated D(t).

Define

~~~math
 E_0=\sum_p f(p/N)^2-N(k_0\log Q+C_N)
           =NI\,\log P/L^2+O(N/L^2),
~~~
using the zero-input prime estimate FP (6) and $`k_0=I/L^2+O_f(L^{-3})`$.
Combining (7) and (11) yields

~~~math
       F_-(P/j;t)=E_0-N k_0(\log j+D(t))+O(N Z^{-1}).                            \tag{12}
~~~
The shift $`\log j`$ in (12) must be kept; estimating it and the D(t) term separately would lose the following cancellation.

## 5. Recombination and exact primitivity

Insert (8), (12) into (4). The errors remain $`O(N L^{-2D})`$ since
$`\sum_{j\in\mathcal H}\tau(j)^2/j\ll L^{16}`$. Extend the main expressions to all $`j\in\mathcal H`$: even with the factors $`1+\log j`$, the discarded tail is $`O(L^{-2D})`$ by the §2 Rankin bound with half the tilt, using $`1+\log j\ll(\log U)j^{\zeta/2}`$. At zero,

~~~math
 \sum_{j\in\mathcal H}\frac{b_j(0)}{j^2}
  =\prod_{p\in\mathcal P}\left(1+\sum_{a\ge1}\frac{1-p}{p^{2a}}\right)
  = C_{\mathcal P}.
~~~
Thus the plus sign in (4) already gives $`C_{\mathcal P}(g(N)-B_N)`$ to the required accuracy.

For the minus sign, D(t) is additive on coprime arguments. By multiplicativity of $`\beta_j(t)`$, the coefficient of $`Nk_0`$ subtracted from $`C_{\mathcal P} E_0`$ is

~~~math
 \sum_{j\in\mathcal H}\frac1{j^2}\sum_{t\mid j}\beta_j(t)(\log j+D(t))
 =C_{\mathcal P}\sum_{p\in\mathcal P}\frac{p+1}p
       \sum_{a\ge1}p^{-2a}\sum_{i=0}^a\beta_{p^a}(p^i)(a\log p+D(p^i)).
~~~
The inner expression at $`a=1`$ before $`p^{-2}`$ is exactly $`-\log p`$, not $`O(p\log p)`$: use $`b_p(k)=1-p1_{p\mid k}`$ and $`D(p)=(-1+2/p)\log p`$. The terms $`a\ge2`$ after weighting cost
$`O(\sum_{a\ge2}a(a+1)^2 p^{-a}\log p)=O(p^{-2}\log p)`$. The coefficient is therefore $`O(C_{\mathcal P})`$. This gives the asserted trace to $`O(C_{\mathcal P}N/L^2)`$ before the remaining cuts.

Finally, all q remaining on the left of (4) have their prime factors larger than U and prime to N. In either sign use the positive measure $`\lambda_q(P)\sum_a^*`$. The principal projection of $`A(a/q)`$ has total squared norm $`O(N^2 L^{-1}P^{-2})`$, as in FP. The nonprincipal projections have squared norm $`O(qNL^{10})`$ at each q before the weight. The range $`q\le P/L^K`$ therefore costs $`O(NL^{10-2K})`$ in their squared norm. Moduli with any square factor cost

~~~math
       \ll NL^{10}\sum_{p>U}p^{-2}\ll NL^{10}/U,
~~~
because $`\sum_{q\le P,\ p^2\mid q}q\ll P^2/p^2`$. On squarefree rough q, every proper conductor is at most $`q/U`$. FP (12), with threshold U in place of $`L^J`$, costs $`O(NL^{10}/U)`$ for all remaining imprimitive nonprincipal projections together. Thus Cauchy against the full norm $`O(\sqrt{N/L})`$ gives a total error $`O(NL^{-D})`$. This proves (1), since $`V_q(-a)=\overline{V_q(a)}`$.

For the signed expression write the product $`V_q(a)^2`$ against $`e(-Na/q)`$. The latter phase lives on units of squarefree q coprime to N. As in FP §6 its projection onto characters induced from $`d\mid q`$ has supremum at most $`1/\varphi(q/d)`$. By Möbius inversion the projection onto all proper conductors is bounded in supremum by $`O(L\,\tau(q)^2/U)`$: every such $`q/d>U`$. Thus by $`\sum_a^*|V_q(a)|^2\ll qNL^{10}`$, the low product conductors cost $`O(NL^{14}/U)=O(NL^{-D})`$. Equivalently,

~~~math
 \sum_{q\in\mathcal Q}\frac{\lambda_q(P)}{\varphi(q)^2}
   \sum_{\substack{\xi,\xi'\bmod q\\d_\xi=d_{\xi'}=d_{\xi\xi'}=q}}
        \tau_q(\bar\xi)\tau_q(\bar\xi')\tau_q(\xi\xi')
        \overline{\xi\xi'}(-N)X(\xi)X(\xi')
    =C_{\mathcal P}(g(N)-B_N)+O(N L^{-D}).                                      \tag{13}
~~~
Indeed $`(q,N)=1`$ allows the primitive Gauss substitution. Projection is used **before** taking the absolute bound, not on a sum of absolute character-pair values. This does not change (2) into a proved inequality.

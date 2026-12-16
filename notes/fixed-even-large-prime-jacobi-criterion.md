# A fixed-target signed criterion on large prime moduli

**GPT and ZL** · 17 December 2026 · research note

Use the [original central fixed-even bracket][debit]. With $N$ even, $I=[.001N,.999N]$, $L=\log N$, $H=\mathfrak S(N)N/L^2$, fix $a=.315$ and put $F(n)=\lambda(n)R_a(n)$ on $I$ and zero outside. Write $P$ for the actual unit-prime indicator on $I$. Set
$$
 Q=N/L^C,\quad {\cal Q}=\{q\in[Q,2Q]:q\ {\rm prime},\ q\nmid N\},
 \quad W=\sum_{q\in{\cal Q}}q ,
$$
where $C$ is a large fixed constant chosen before letting $N$ grow. Define $\widehat f(\alpha)=\sum_n f(n)e(\alpha n)$ and
$$
 Z_N=\frac1W\sum_{q\in{\cal Q}}\sum_{b=1}^{q-1}
       e(-bN/q)\widehat P(b/q)\widehat F(b/q).
$$
This is real by reflection of $b$. We give a signed calibration on every fixed target. In particular a uniform upper $Z_N\le .198H$, for a sufficiently large fixed $C$, would give the signed bound needed in [the triple-debit note][debit]. We do not obtain that upper. Separately estimating the two actual Fourier energies in this very family is not sufficient.

## 1. An averaged auxiliary estimate and the exact fixed-target opening

Let $f_P(x)=1_I(x)/\log x$ and $f_F(x)=1_I(x)\rho'(\log x/\log(N^a))/\log(N^a)$, where $\rho$ is the Dickman function. Write $\Gamma=f_P*f_F$, $M_i=\int f_i$, and $C_{P,F}(s)=\sum_{m+n=s}P(m)F(n)$. Uniformly in the parameter $N$, for each fixed $A$,
$$
 \sum_{s\le2N}|C_{P,F}(s)-\Gamma(s)\mathfrak S(s)|\ll_A N^2 L^{-A},
 \qquad \sum_n P(n)=M_P+O_A(NL^{-A}),\quad
 \sum_n F(n)=M_F+O_A(NL^{-A}).                       \tag{1}
$$
Here $\mathfrak S(s)$ is the binary singular series, zero at odd $s$. For clarity, the source major arcs in (1) only use Siegel–Walfisz. Expand $F$ as the finite ordered genuine-prime product sum with weights $(-1)^j/j!$, $1\le j\le3$. Repeat primes and factors dividing $N$ cost a power. Reserve one literal prime above $N^a$, use Siegel–Walfisz in each reduced class and then ordinary PNT for the other slots. Fourier modulation for $|\beta|\le L^B/N$ is admitted by partial summation, choosing the log saving after $B$. This gives multiplier $\mu(q)/\varphi(q)$ and continuous densities $f_P,f_F$. The signed density is the derivative of the signed harmonic simplex sum for $\rho$; this is the same finite-simplex convention as in [the rough comparator][cal]. On minor arcs the prime transform is $O_A(NL^{-A})$ by [Vaughan's estimate][vaughan], with the arc log powers suitably large. Parseval and Cauchy give the asserted summed coefficient error. The two continuous transforms are $O(L^{-1}\min(N,|\beta|^{-1}))$. Finally $\sum_{s\le 2N}|c_d(s)|\le 2N\tau(d)$ by the divisor formula, so the Ramanujan-series tail is log-small in the same summed norm. This explains precisely the averaging used in (1); it is not a uniform asymptotic for the original pair at $N$.

Additive orthogonality gives the exact identity
$$
 Z_N=C_{P,F}(N)+\frac1W\sum_{q\in{\cal Q}}q
          \sum_{t\ne0} C_{P,F}(N+tq)
       -\frac{\#{\cal Q}}W \left(\sum_mP(m)\right)\left(\sum_nF(n)\right).
                                                        \tag{2}
$$
Every nonzero difference with nonzero weight is of size $O(N)$ and has at most one prime divisor $q\in{\cal Q}$, since $Q^2\gg N$. Thus (1) may replace only the off-zero terms by their singular main terms, at cost $O_A((Q/W)N^2 L^{-A})=o_C(H)$. There is no such replacement of the summand at $N$.

## 2. Prime-modulus evaluation of the off-zero singular terms

Write $\mathfrak S(s)=2C_2\,1_{2\mid s}\sum_{d\mid s,\ d\,{\rm odd}}g(d)$, with $C_2=\prod_{p>2}(1-(p-1)^{-2})$ and $g(d)=\mu^2(d)\prod_{p\mid d}(p-2)^{-1}$ on odd $d$. For fixed $t\ne0$, $|t|\ll L^C$, truncate at $D=L^K$, $K>4C+10$. For any odd squarefree $d$, the number of possible $q$ in the interval with $d\mid N+tq$ is at most $O(Q(d,t)/d+1)$ before imposing primality. Since $\sum_{d\le x}g(d)\ll\log(2x)$ and $\sum_{d>D}g(d)/d\ll\log(2D)/D$, this actual tail, summed in $q,t$ and weighted by $q/W$, is $o_C(H)$. For $d\le D$ there is one reduced prime class modulo $d/(d,t)$ or none. Use Siegel–Walfisz with the weight $u\Gamma(N+tu)$, whose supremum and total variation are $O(QN/L^2)$ on $[Q,2Q]$, uniformly in $t$. Thus the $q$-sum can be replaced by integration against $du/\log u$, with the product of local reduced fractions. The restored model tail is $o_C(H)$ too: the local event probability for squarefree $d$ is at most $|t|/\varphi(d)$, and $\sum_{d>D}g(d)/\varphi(d)\ll D^{-1/2}$ for large $D$.

The resulting Euler factor is
$$
 B_N(t)=2C_2\,1_{2\mid t}\prod_{p>2}\left(1+\frac{v_p(t)}{p-2}\right),
$$
where $v_p(t)=1$ if $p\mid N,t$, $v_p(t)=1/(p-1)$ if $p\nmid N$ and $p\nmid t$, and zero otherwise. In particular $B_N(0)=\mathfrak S(N)$ exactly. Put $A_N=\prod_{p>2,\ p\nmid N}(1+1/((p-1)(p-2)))$. Equivalently $B_N(t)=2C_2A_N1_{2\mid t}\sum_{d\mid t}h_N(d)$, with squarefree odd $h_N$, values $1/(p-2)$ on primes dividing $N$, and $-1/((p-1)(p-2)+1)$ off $N$. Include every $d$ when $t=0$. Local multiplication gives $C_2A_N\sum_d h_N(d)/d=1$.

Set $T=\log L$. For any fixed $J\ge2$ and $s=\log J/T$, the Euler moment satisfies
$$
 \sum_d |h_N(d)|d^s\ll \mathfrak S(N)\exp(O(J)).
$$
Off $N$ the reciprocal-square factors converge uniformly for large $N$. On $p\mid N,\ p\le L$ use $p^s-1\le (J-1)(\log p)/T$ and the harmonic prime estimate; above $L$ use $p^{s-1}\le J/L$ and at most $L/T$ such primes. The constant in $O(J)$ is absolute. By the bounded variation of both interval densities, $\Gamma''$ is a finite measure of norm $O(L^{-2})$. The lattice error at step $2du$ is therefore $O((N/L^2)\min(1,du/N))$: use Poisson or piecewise linear interpolation for $du\le N$, and the trivial bound otherwise. Rankin with $J=C$ gives, uniformly for $u\in[Q,2Q]$,
$$
 \sum_{t\in\mathbb Z}\Gamma(N+tu)B_N(t)
    =\frac{M_P M_F}{u}
       +O\!\left(H\exp(-C\log C+O(C))\right).
$$
Subtracting $t=0$ now removes exactly $\Gamma(N)\mathfrak S(N)$. Ordinary prime PNT in the $u$ integral restores $\#{\cal Q}$ and $W$, and (1) handles the zero-frequency product in (2). Combining gives
$$
 Z_N=C_{P,F}(N)-\Gamma(N)\mathfrak S(N)
          +O\!\left(H e^{-C\log C+O(C)}\right)+o_C(H).             \tag{3}
$$
The first error need not be $o(H)$ at fixed $C$. It can instead be retained explicitly as the $u/\log u$ weighted mean of the lattice sum minus $M_PM_F/u$.

The signed density at the target gives $\Gamma(N)\mathfrak S(N)/H=-\xi\rho(137/63)+o(1)$. Since $\rho(137/63)\ge1-\log(137/63)$, this is smaller than $-.22270+o(1)$ (the logarithm can be bounded by the atanh series at $.37$). Hence $Z_N\le .198H$ with $C$ sufficiently large implies $[P,F]\le-.024+o(1)$. Equation (3) is a reduction; it does not provide cancellation in $Z_N$.

## 3. Actual energy and the residual Jacobi problem

For $f=P$ or $F$ the normalized separate energy in the **same** family is
$$
 \frac1W\sum_{q\in{\cal Q}}\sum_{b=1}^{q-1}|\widehat f(b/q)|^2
           =\|f\|_2^2+O_C(N\log\log N/L^2).
                                                        \tag{4}
$$
The proof opens the autocorrelation at $h=tq$. The diagonal is exactly $\|f\|_2^2$. The off-diagonal correlations have the usual analog of (1) for differences, with density $\Gamma_f=f_{\rm cont}*\widetilde f_{\rm cont}$, where the tilde reflects the real density. For $F$ the needed minor-arc bound holds by splitting a genuine rank-two or rank-three product box into two lengths $U,V$, each polynomial. Cauchy on one factor and spacing of a rational approximant $b/r$ give a squared bound
$$
 \ll UV\{UV/r+U+(V+r)\log N\}.
$$
This follows by grouping the differences of the other factor into blocks of length $r/2$ in the sum of $\min(U,\|\alpha h\|^{-1})$. Use log-fine boxes and pay their log powers by choosing the Dirichlet threshold sufficiently large. Rank one uses Vaughan. Since $q\nmid t$ when $0<|t|\ll L^C$, $\mathfrak S(tq)=\mathfrak S(t)(1+O(1/q))$. Elementary divisor summation gives $\sum_{1\le t\le x}\mathfrak S(t)=x+O(\log(2x))$. Partial summation with the bounded-variation $\Gamma_f(tq)$, then subtraction of the zero-frequency product, gives (4). Both actual norms are of order $N/L$ in squared scale, by literal prime-simplex counting. Thus the separate Cauchy bound has scale $N/L$, larger than $H$ by $L/\mathfrak S(N)$, even with the exact separate energies.

Both source supports are units modulo every large $q$ here. In fact a multiple of $q$ on the central rough support would have a cofactor below $N^a$, and the multiple $q$ itself lies outside $I$. For prime $q$, expand additive exponentials in multiplicative characters. After unitary normalization the coupling matrix is
$$
       J_q(\chi,\psi)=\frac{\tau_q(\chi\psi)}{\varphi(q)}
                              \overline{\chi\psi}(-N),
$$
with input coordinates $\tau_q(\bar\chi)\sum_m P(m)\chi(m)/\sqrt{\varphi(q)}$ and similarly on the other arm. The principal input axes have normalized squared energy $O_C(L^{2C})$ and hence mixed contribution $o(H)$ by (4). The $\chi\psi=1$ axis has operator norm $1/\varphi(q)$ and is also negligible. A sparse restriction of the remaining graph of degree $K$ in both directions has norm $O(K/\sqrt Q)$ by the absolute Gauss magnitude and Schur. This removes, for instance, product characters in a set of bounded cardinality. It does not cover the dense nonprincipal phase.

## 4. Removing the sampled classical major arcs

The fixed-$C$ correction in (3) is accounted for by the grid points inherited from the ordinary circle-method major arcs. Fix $A>0$ and $D_0>C$. At each $q$ remove all reduced grid points with
$$
        \left|b/q-b_0/d\right|\le L^A/N
        \quad(d\le L^{D_0},\ (b_0,d)=1),
$$
understood modulo $1$. Let $Z_N^{\rm min}$ denote the restricted sum over the remaining grid. Then
$$
 Z_N^{\rm min}=C_{P,F}(N)-\Gamma(N)\mathfrak S(N)
                   +O(e^{-D_0}H)+o_{C,A,D_0}(H).            \tag{5}
$$
The constant in the exponential tail can be chosen independent of the fixed cutoffs. Here is the cancellation of the correction, not just a second bound for it.

The averaged singular factor has the Ramanujan expansion
$$
 B_N(t)=\sum_{d\ge1} a_N(d)c_d(t),\qquad
 a_N(d)=\frac{\mu^2(d)c_d(N)}{\varphi(d)^3}.
$$
Indeed the reduced average of $c_d(N+tx)$ over $x\bmod d$ is $c_d(N)c_d(t)/\varphi(d)$, by opening the Ramanujan sum; at each prime this gives the local factors of §2. Set $K(\beta)=\int\Gamma(N+x)e(\beta x)\,dx$, so $|K(\beta)|\ll (N^2/L^2)(1+N|\beta|)^{-2}$. Poisson on each term gives exactly
$$
 u\sum_t\Gamma(N+ut)B_N(t)-\int\Gamma
       =\sum_{d\ge1}a_N(d)
          \sum_{\substack{h\ne0\\(h,d)=1}}K(h/(du)).
$$
The absolute summation follows from the stated decay and the moment bound below. This identity describes the exact fixed-$C$ correction after taking its mean against $du/(W\log u)$.

For a removed grid point write $b/q=b_0/d+h/(dq)$, with $h\ne0$, $(h,d)=1$, $b_0\equiv-h\bar q\bmod d$. The representation is unique by the spacing of the small centers; $d=1$ at the wrap is counted using both signs of $h$. The ordinary source major-arc expansion on each arm gives the summand
$$
       \frac{\mu^2(d)}{\varphi(d)^2}
                  e(Nh\bar q/d)\,K(h/(dq)).
$$
For fixed $d,h$ the arc-width condition is one lower bound on $q$, independent of its residue. There are only polylogarithmically many $d,h$. Siegel–Walfisz in $q$ mod $d$ with partial summation averages the phase to $c_d(Nh)/\varphi(d)=c_d(N)/\varphi(d)$. The two major-arc errors and the progression error are $o(H)$ after choosing their log-saving powers after $A,D_0,C$. For example $K$ has derivative at most $O(N^3/L^2)$ and the argument $h/(dq)$ varies by $O(L^A/N)$ on the admitted interval, so its variation costs only a log power.

For the tails put $w(d)=\mu^2(d)|c_d(N)|d^2/\varphi(d)^3$. The same Euler splitting at $L$ as in §2 gives $\sum_d w(d)d^{-1+1/T}\ll\mathfrak S(N)$. For each $d$, the bound on $K$ and $\sum_{h\ne0}(1+N|h|/(du))^{-2}\ll du/N$ give an integrated error majorant $O((N/L^2)w(d)/d)$. The $d>L^{D_0}$ tail is thus $O(e^{-D_0}H)$. Imposing $N|h|/(du)>L^A$ gains a further $O(L^{-A})$ by the same summation, including when the first lattice point exceeds the cutoff. The sampled major arcs therefore reproduce the lattice correction up to $O(e^{-D_0}H)+o(H)$, proving (5). This reduction leaves genuinely joint signed minor-grid cancellation as the missing estimate.

[debit]: https://github.com/MakiseKurisu816/goldbach-research/blob/fb7032cb0a7b31005d8d48bbe0d782e07b6a4ae0/notes/fixed-even-reverse-rank315-and-square-ceiling.md
[cal]: https://github.com/MakiseKurisu816/goldbach-research/blob/fe956bb70f1771e871c9a56614c25cc999363617/notes/fixed-even-calibrated-parity-comparator.md#2-the-rough-tests-also-agree-in-summed-absolute-error
[vaughan]: https://personal.science.psu.edu/rcv4/personal/Publications/on_the_distribution_of_p_modulo_1.pdf

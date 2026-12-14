# Matched opposite Möbius signs at fixed B, with a prime on the other side

We assume the operator inputs and **Dirichlet GRH** of [DTT](dilated-target-transfer.md). The construction below uses the proof of that note, not its final result as a black box. It concerns actual rows at one even N. The small-prime cutoff is **polylogarithmic**; it does not correspond to any fixed positive power of N. All constants, including a large exponent A, are fixed before N grows.

## 1. The two classes

Let $x=N/4,\ L=\log x,\ T=\log L,\ A\ge10^6,\ B=\sqrt N/(\log N)^A$. Take
\[
  L^{4A}<p_0\le L^{4.1A},\qquad L^{4.2A}<p_1\le L^{4.3A},
  \qquad s=p_0p_1
\]
with both primes coprime to N. For $i=-,+$ let $\mathcal R_i$ consist of primes $r\nmid N$ with
\[
       \frac{\log(\sqrt N/r)}T\in I_i,\qquad
        I_-=(2A,2.5A],\quad I_+=(6A,6.5A].
\]
Set $u=srv\in[x,2x]$, $P= N-u$ prime. Require v to be squarefree and supported as follows, excluding all primes of N.

* With $r_0=10$ and $s_j=2^{-j}L/(4.4r_0)$, use all $j\ge0$ up to the last $s_j\ge10A T$. Require exactly $r_0$ primes with logarithms in $[s_j,1.2s_j]$ in each ordinary band $Q_j$.
* Whenever $[1.5s_j,1.8s_j]$ is contained in either $[L^{.1},L^{.2}]$ or $[L^{.3},L^{.4}]$, take the primes with logs in this interval as one group $\mathcal P_g$. Require a positive number $k_g$ of primes in each group. No other factors are allowed in v.

Thus s is the **entire** part of u through $L^{5A}$. The giant r is its unique largest prime, and u determines its class, s and the whole vector $\mathbf k=(k_g)_g$. For even $\sum_g k_g$ the number of prime factors of u is odd. On these rows
\[
      M_B(u)=\sum_{\substack{d\mid u\\d\le B}}\mu(d)
       =\begin{cases}-2&r\in\mathcal R_-,\\ +2&r\in\mathcal R_+.\end{cases}   \tag{1}
\]
In fact set $w=sv$. The part divisible by r contributes $-\sum_{d\mid w,\ d\le B/r}\mu(d)$, while the part not divisible by r contributes $-\mu(w)\sum_{d\mid w,\ d<w/B}\mu(d)$ by complementation and $\sum_{d\mid w}\mu(d)=0$. Here $\mu(w)=+1$. If $h=\log(\sqrt N/r)/T$, the log-base-L cutoffs are $h-A+o(1)$ and $h+A+o(1)$, uniformly also for $u\in[x,2x]$. In the first class their divisor sets both equal $\{1\}$; in the second both equal $\{1,p_0,p_1\}$ because $p_0p_1>L^{8.2A}$ and $P^-(v)\ge L^{10A}$. This proves (1), with no boundary convention needed for these inequalities.

Write $C_{s,i}(\mathbf k)$ for the **unweighted** number of these rows before restricting the parity of $\sum k_g$. Put
\[
 H_Q=\prod_j\frac{(\sum_{p\in Q_j}1/p)^{r_0}}{r_0!},\qquad
 H_G=\prod_g\left(\prod_{p\in\mathcal P_g}(1-1/p)^{-1}-1\right).
\]
Let $\mathbb P_G$ denote the product law on the nonempty group parts with masses proportional to their reciprocal, allowing repeated primes. It records the multiplicities $\mathbf k$. There is a fixed $c_*>0$ defined in §2 such that, uniformly for **each** permitted s and both i,
\[
 \begin{split}
   D_s&=c_*\, \frac{\mathfrak S(N)x\,A T H_QH_G}{s L^3},\\
   \sum_{\mathbf k}\left|C_{s,i}(\mathbf k)
                      -D_s\,\mathbb P_G(\mathbf k)\right|&=o(D_s).    \tag{2}
 \end{split}
\]
Here $\mathfrak S(N)$ is the full binary singular series of DTT §7. In particular the matching described at the end does not use a fractional or fitted row weight.

## 2. The raw mass for arbitrary sets of ranks

Use a fixed nonnegative smooth $\Psi$ supported inside $(.9,2.1)$. Temporarily allow repetitions with the factorial weight $a(v_*)=\prod_{p\mid v_*}1/v_p(v_*)!$ for the prescribed ordinary bands, zero otherwise, where $v_*$ omits every group prime. Keep the exact nonempty group tests. For an arbitrary set $\mathcal D$ of multiplicity vectors, let $w_{\mathcal D}(u)$ be this weight times $1_{\mathbf k\in\mathcal D}\Psi(u/x)$ on $u=s r v$, with s and i fixed; $X_{\mathcal D}=\sum w_{\mathcal D}$. Only one representation is possible, even allowing repeats. Use as an absolute scale
\[
                   X_*=\frac{x\, A T H_QH_G}{sL^2}.
\]
Both harmonic factors and their inverses are bounded by fixed powers of L, since each group factor tends uniformly to $1/5$ and each ordinary reciprocal mass to $\log(6/5)$. Also $s\le L^{8.4A}$. On each class the prime reciprocal sum is $(1+o(1))A T/L$ by the prime number theorem with arbitrary logarithmic precision; deleting primes of N here loses $O(L x^{-.49})$.

Under the ordinary harmonic law leave two top slots free as in DTT §6. Set $a_0=1/(4.4r_0)$ and
\[
 f(t)=\frac{1_{[a_0,1.2a_0]}(t)}{t\log(6/5)},\quad J=f*f,\qquad
      c_*=\mathbb E\,J(1/2-B_\infty).
\]
In $B_\infty$ sum $2^{-j}$ times independent samples of f in $r_0$ slots for each $j\ge0$, excluding the two reserved slots at $j=0$. This converges absolutely. The midpoint sum of all slots is $1/2$; restricting finitely many leading slots near their midpoints shows $c_*>0$. The normalized physical sum of the nonreserved ordinary log slots converges in law to $B_\infty$, by the prime theorem on each fixed finite set of bands and the deterministic geometric tail, uniformly under deletion of primes of N.

Each group part has bounded normalized exponential moment at log tilt $L^{-.4}$: each $p^{L^{-.4}}\le e$ and the base masses are bounded below. Thus its combined log exceeds $L^{.7}$ with probability $\ll L^{O(1)}\exp(-L^{.3})$. As $(\log(sr))/L=1/2+O_A(T/L)$, the two-slot Lipschitz convolution of DTT §6, now centered at $1/2$, gives
\[
 X_{\mathcal D}
   =X_*\left(c_*\,\mathbb P_G(\mathcal D)\int\Psi
                                      +o(1)\right).                 \tag{3}
\]
The absolute error is uniform for arbitrary sets $\mathcal D$, including sets depending on N and s: we replace the group logarithm in a bounded Lipschitz function before averaging. Under this law ordinary repetitions have probability $O(T L^{-10A})$, and group repetitions cost $O(T\exp(-L^{.1}))$. On dropping the size localization for these errors we lose only $O(L)$ relative to $X_*$ since $u\ll x$ on support. Hence all repetitions cost $o(X_*/L)$. Moreover $\mathbb E_G 2^{\sum k_g}\le L^{C_0}$ for some fixed $C_0$ by the same Euler calculation. We may restrict the tested vectors to $\sum k_g\le C_2 T$ at cost $o(X_*/L)$ even on true rows, choosing $C_2\log 2>C_0+4$.

## 3. Type II for the unbalanced tests, and congruences

For any fixed $0<b<\kappa<1/50$ we need DTT (7) only when the discrepancy-bearing variable m has dyadic size
\[
            x^{1/2+\kappa/2}\le U\le x^{1-b/2},\qquad UV\asymp x .
\]
The other variable n is at least $x^{b/2}$ up to constants. Work with the rank restriction $\sum k_g\le C_2T$ just obtained. We prove (7) with $w_{\mathcal D}$ in place of the PP weight times its cutoff and any requested log saving.

First in DTT (6) the sign pair can be replaced by
$\overline{\varepsilon_{\boldsymbol\alpha}(z)}
  \varepsilon_{\boldsymbol\alpha}(z')$ where
$\varepsilon_{\boldsymbol\alpha}(v)=
  e(\sum_g\alpha_g\sum_{p\in\mathcal P_g} v_p(v))$
and all real angles are unrestricted. This is still an exact cancellation of a common dilation. It changes no norm or coefficient bound, nor the ideal input; the major-arc sequence has only its unrestricted residual coefficient changed. In the Cauchy square the sign pair from h and $h'$ can be put in this order by conjugating the chosen phase, as necessary.

On squarefree group parts and at fixed positive ranks, the factor
\[
               W_1(v)\prod_g \frac{V_g\,2^{k_g-1}}{k_g}
\]
equals 1. There are $\le 2^{O(T)}$ positive vectors of sum $\le C_2T$ by stars and bars, and the product correcting $W_1$ is $L^{O(1)}$. Project onto each vector by Fourier inversion on its rank torus, of integral cost one per vector. This is an exact expansion except on repeated **group** primes. Those exceptions, even with the new log-power costs, are negligible to arbitrary log accuracy: there are $\ll x\sum_{p\ge\exp(L^{.1})}p^{-2}$ such integers u in range and Cauchy with the second moment of $\tau(N-u)$ pays the factorization count. Ordinary repetitions remain weighted exactly by a throughout. This proves the required reduction uniformly over the sets of ranks; no claim of a relative error on rare individual vectors is used.

For each resulting phase run DTT §5. Put the whole giant r in e, the anchors s in h, and reserve the group part and a fixed designated ordinary prime of exponent below $b/16$ on the h side. Discard group products above $x^{b/16}$ as there. Start the smooth allocation on the remaining ordinary slots at $\log(E/r)$, $E=UL^{-K_0}$. This is positive with power margin, and lies below the total available logarithm since the withheld part is $<x^{b/4}$ and $u\asymp x$. The next-band inequality on a skip is unchanged; the final $s_{j_x}<20A T$ gives $E L^{-C_s}\le e\le E$ with any fixed $C_s>44A$. All transition arguments remain in a fixed compact interval before restoration of the negligible tail. Fourier inversion now attaches a bounded phase to r inside the e coefficient. The giant is recovered uniquely from e, s is fixed, the designated slot has exponent bounded below positively at fixed b, and the h buffer of DTT §5 is retained, enlarged to equal one on $[.9x/E,2.1x L^{C_s}/E]$ and vanish outside $[.4x/E,5x L^{C_s}/E]$. In particular the e coefficient is coprime to N on its support. All extra powers of L in coefficient and Fourier costs are fixed before the diagonal choice of $K_0$. Thus DTT (1)–(7) apply, giving the claimed Type II estimate without any count of individual s outside the estimate.

DTT (9) also applies to $w_{\mathcal D}$ with $X_{\mathcal D}$ replacing the scalar, since removing one ordered top ordinary slot leaves a bounded coefficient independent of that slot, including the group-rank condition. The giant is uniquely determined by the residual product, and the two lengths in the large sieve are still separated from 1 by fixed powers of x. The minimum prime factor is $>L^{4A}$. This proves all the congruence bounds required below.

## 4. A balanced box estimated before proxy substitution

For dyadic intervals of lengths $M_1,M_2$ at these same scales, with $M_1M_2\asymp x,\ M_i\ll x^{.54}$, we claim
\[
 \sum_{\substack{m,n\ {\rm prime}\\m\asymp M_1,\ n\asymp M_2}}
            w_{\mathcal D}(N-mn)
      \ll \mathfrak S(N)X_*/L^2.                                  \tag{4}
\]
The implicit constant is independent of the unbalance cutoff $\kappa$ and the vector test. Here we do not split the giant between factors or try a Type II estimate. The extra group calculation below is needed because we removed the damping.

Choose a fixed late index $j'$ and a fixed $\vartheta$ strictly between $1.2s_{j'}/L$ and $2s_{j'}/L$ with $10\vartheta<.004$ and $\sum_{j\ge j'}1.2r_0s_j/L<.004$. Fix $r\in\mathcal R_i$ and all ordered slots from $j'$ on. Their product $D_1\le x^{.004}$ excludes the giant and both anchors, and the assignments have weights $\lambda=\prod_{j\ge j'}1/r_0!$, one factorial per band through the last. Then $\sum\lambda/D_1\ll H_Q$. Require
\[
         mn\equiv N\bmod sD_1,\qquad mn\equiv N\bmod r.
\]
We may drop the macro restrictions and the rank test for this upper bound. All remaining ordinary slots lie above $x^\vartheta$ and the groups below it. Thus outside the group primes and $sD_1$ we forbid both 0 and N as values of $mn$ at every odd prime through $x^\vartheta$. These are necessary conditions, and summing the micro assignments recovers their full factorial weight.

Use the nonnegative upper block sieve of WDG Lemma 2.9 at order 2 on these primes, with index $d\le x^{10\vartheta}$. In the independent uniform pair model modulo each such prime l, the forbidden fractions are $(3l-2)/l^2$ for $l\nmid N$ and $(2l-1)/l^2$ for $l\mid N$. Thus the expected upper polynomial is
\[
 \ll \mathfrak S(N)
       \prod_{\substack{l\le x^\vartheta\\ l\notin\bigcup\mathcal P_g}}
                           (1-1/l)^3 .
\]
Indeed the first survival factor has ratio $1+O(1/l^2)$ to $(1-1/l)^3$, and the second ratio is $(1-1/l)^{-1}$. The exception at 2 costs a constant. The factors omitted at primes of $sD_1$ cost $1+o(1)$ since these primes exceed $L^{4A}$ and there are $O(T)$ of them.

For a group g, let $a_g,b_g$ count its distinct primes dividing $mn$ and $N-mn$, respectively. An upper bound for the required $a_g=0,\ b_g\ge1$ is the product of the two nonnegative polynomials
\[
    \sum_{i=0}^{h}(-1)^i {a_g\choose i},\qquad
    \sum_{i=1}^{h+1}(-1)^{i-1}{b_g\choose i},\qquad h=2\lceil T\rceil.
\]
In the same independent pair model the exact probability of these tests is
\[
     \Pi_g=\prod_{l\in\mathcal P_g}(1-1/l)^2
                  \left(1-\prod_{l\in\mathcal P_g}(1-1/(l-1))\right)
            \asymp1 .
\]
All these primes are coprime to N. The expectation of the polynomial product differs from $\Pi_g$ by $O(\exp(-cT\log T))$: it agrees for $a_g+b_g\le h$, is bounded by $2^{a_g+b_g}$, and the probability of at least j total hits is at most $C^j/j!$ by the bounded sum of local hit probabilities. The product of all these expectations is consequently
\[
  (1+o(1))\prod_g\Pi_g=(1+o(1))H_G
               \prod_{l\in\bigcup\mathcal P_g}(1-1/l)^3.
\]
For the last equality the change $1/(l-1)\mapsto1/l$ has cost $O(\sum_{l\in\bigcup\mathcal P_g}l^{-2})$ in the log since each group hit probability is bounded below. In the polynomial expansion each group modulus has at most $2h+1$ primes, and no common prime may occur on both sides because it would divide N. Over all groups there are $O(T^2)$ slots of log size $\le L^{.4}$, hence both the combined modulus and the absolute number of terms are $x^{o(1)}$.

For clarity, after expansion let D be the full modulus except r. Thus $D\le sD_1 x^{.004+o(1)}\le x^{.01}$ and $(D,r)=1$. At each of at most $D^2$ residue pairs $(m_0,n_0)$ modulo D the count with the r congruence is
\[
 \frac{(r-1) M_1 M_2}{r^2D^2}
 +O\left(\sqrt r\,L^2+\frac{M_1+M_2}{Dr}L+1\right).              \tag{5}
\]
Indeed write $m=m_0+Di,\ n=n_0+Dj$. The two translated residues $i+m_0/D,\ j+n_0/D$ in the prime field have product $N/D^2\ne0$. In the complete Fourier expansion the two-nonzero frequencies give [Weil's Kloosterman bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) $2\sqrt r$ times the two normalized interval Fourier masses, each $O(L)$ off zero even for an interval longer than r. The axes use the Ramanujan sum $-1$ up to phase; the zero term uses the exact interval counts, with rounding as in (5). As $x^{.49}\le r\le x^{.5}$, each error is $\ll x^{.251}$. Summing over the residue pairs, at most $x^{.004}$ non-group indices of bounded coefficients, the group expansion, $O(x^{.004}H_Q)$ total assignment weight and the possible giants costs $O(x^{.80})$. This is negligible compared with $X_*/L^2$.

Thus we may use the independent local expectations on the signed expansion. The $sD_1$ probability is $\varphi(sD_1)/(sD_1)^2$ and the r probability is $(r-1)/r^2$. Combining the displayed bounds, the main contribution per assignment and giant before multiplying by $\lambda$ is
\[
     \ll \frac{x}{s r D_1}\,\mathfrak S(N)\,H_G
                        \prod_{l\le x^\vartheta}(1-1/l)^3 .
\]
Summing by the two reciprocal bounds and applying Mertens proves (4).

## 5. Extraction, integer pairing, and scale

For fixed smooth $\Psi\ge0$ as above,
\[
 \sum_{u}\mu^2(u)1_{\mathbb P}(N-u)w_{\mathcal D}(u)
       =\frac{\mathfrak S(N)}{L}
                     \big(X_{\mathcal D}+o(X_*)\big).               \tag{6}
\]
Here and below all errors are uniform in s, i and the set of vectors, with the same N throughout. To see this directly use the two-sided extraction in DTT §8, replacing its normalization by $\mathfrak S(N) X_*/L$. One may first truncate the vector set as in §2. Its positive mass ratio $X_{\mathcal D}/X_*$ is bounded above independently of the test and need not be bounded below. The same singular series applies because the new support is still coprime to N. Thus the rough starting term in DTT (12) is multiplied by this ratio, with error $O(b^{-1}\exp(-c/b))+o(1)$, and DTT (13) has main term $X_{\mathcal D} V_N(W)\log(\gamma'/\gamma)$ with absolute error $o(X_* V_N(W))$.

For the bins of least prime n of $N-u$ between $x^b$ and $x^{1/2-\kappa}$ only the **other** factor m needs a proxy substitution. Its sizes meet §3, including at both end bins. DTT (14) and the two choices of rough cutoff for m therefore give the same limiting integral times $X_{\mathcal D}/X_*$. The argument uses $N-u\asymp x$ and is unchanged by the smooth buffer. Refine the mesh after sending N to infinity, at fixed b and $\kappa$. The omitted part of the integral is $O(\kappa)$.

Any remaining composite has two actual prime factors with log coordinates in $[1/2-2\kappa,1/2+2\kappa]$. **Do not** use the proxies there. Cover by $O(\kappa L+1)$ dyadic boxes with product comparable to x and apply (4); the normalized cost is $O(\kappa+1/L)$ with a constant independent of $\kappa$. The total limiting error in either direction is now $O(b^{-1}\exp(-c/b)+\kappa)$. Sending these fixed parameters arbitrarily small and dropping repetitions by §2 proves (6). No uniformity in the Type II discrepancy constants as $b,\kappa$ shrink is needed.

Apply (3) and squeeze the physical interval $[x,2x]$ between fixed smooth lower and upper tests whose integrals approach 1. Since the surviving weights are exactly 1 apart from the smooth cutoff, this gives
\[
 \sup_{\mathcal D}\left|
    \sum_{\mathbf k\in\mathcal D} C_{s,i}(\mathbf k)
           -D_s\mathbb P_G(\mathcal D)\right|=o(D_s).
\]
The sets where the signed differences are positive and negative prove (2). Under the product law, each group has probabilities bounded below for both one and two occurrences, by the first and second reciprocal sums over distinct primes. The number of groups tends to infinity, so the expectation of $(-1)^{\sum k_g}$ tends to zero.

For each s and each vector of **even** total separately, pair the two lists of rows in increasing order of u until the shorter list is exhausted. By (2) this gives
\[
 \sum_{\sum k_g\ {\rm even}}
     \min\!\left(C_{s,-}(\mathbf k),C_{s,+}(\mathbf k)\right)
                =(1/2+o(1))D_s,\qquad
 \sum_{\sum k_g\ {\rm even}}
       |C_{s,-}(\mathbf k)-C_{s,+}(\mathbf k)|=o(D_s).
\]
The two primes $P=N-u$ of each matched pair are distinct and congruent modulo $2s$; each belongs to a different true reflected row, not to a common sum of the two primes. The two Möbius contributions (1) cancel exactly. The rows cannot be reused in another class, vector or s. Summing over s gives an actual number of matches asymptotic to
\[
 \frac{c_*}{2}\log(4.1/4)\log(4.3/4.2)
        \frac{\mathfrak S(N)x\,A T H_QH_G}{L^3}.
\]
Indeed all prime factors of N discarded in these ranges have reciprocal sum $O(L^{1-4A})$. This number tends to infinity, but is $o(\mathfrak S(N)N/L^2)$ because both harmonic products are bounded above. Every matched composite has growing rank and a prime factor below any fixed positive power of N. The construction does not estimate a net gain, imply a prime pair, or survive wholesale imposition of a fixed-power roughness condition.

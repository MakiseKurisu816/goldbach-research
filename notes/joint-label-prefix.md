# A joint label estimate at a true least prime and a reflected moving prefix

We keep two **integer** labels at once. One is the complete cofactor of a measured least prime; the other is the product of the reflected integer's primes in a prescribed low band. The estimates of [LS](least-slot-wide-transfer.md) supply the energy input. Here the low-frequency cutoff is a small **power** of N and ordinary Bombieri–Vinogradov, not Siegel–Walfisz up to this power, supplies the low part. This permits tests depending jointly on the labels. No arbitrary dependence on the individual measured prime and no unrestricted dependence on the remaining reflected cofactor is asserted.

## 1. Statement and the two labels

Use even N growing first at each fixed sufficiently small $\eta>0$, then $\eta\downarrow0$. Write $L=\log N,\ \nu=\log_N,\ J=[N/L^8,N-N/L^8]$ on the integers, with strict halves $J_\pm$ at $N/2$. Use the original $B=\sqrt N/L^A$ at fixed $A\ge10^6$, and
\[
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}\prod_{p\nmid N}(1-1/(p-1)^2),
 \quad H=\frac{\mathfrak S(N)N}{2L^2},\quad
 \sigma=\eta^{.9995},\ \rho=\eta^{.9988},\quad
 Y=N^\sigma,\ Z=N^\rho,\ R=\log^2(1/\eta).
\]
A rapid error in units H has absolute normalized limsup $\ll_j\eta^j$ for every fixed $j>0$. All estimates are in this iterated order, not a moving-$\eta$ assertion. Choose any
\[
                 32\rho R\le u\le .0006 ,
\]
for example $u=\eta^{.9987}$ eventually. Use either fixed orientation of $m+n=N$ in J. For the first label write
\[
       m=ph,\quad p\ \text{prime},\quad N^u<p\le N^{.012},\quad p<P^-h .
\]
In particular p is the unique least prime and does not divide h. On the reflected endpoint put
\[
 R_Y(n)=\mu^2(n)1_{P^-n>Y},\quad s(n)=\prod_{Y<r\le Z,\ r\mid n}r,\quad
 M(n;X)=R_Y(n)\sum_{d\mid n,\ d\le X}\mu(d).
\]
Letters r in the band product are prime. Let s run over squarefree products from the band through N including 1. Define
\[
 F_s(X)=\sum_{x\mid s}\mu(x)\varrho\big(\log_Z(X/x)\big),
 \quad
 b_s(X)=1_{(s,N)=1}\frac{e^{-\gamma_E}\mathfrak S(N)}{\rho Ls} F_s(X)
\]
where $\varrho$ denotes Dickman's function, zero at negative arguments and one on $[0,1]$. The possible nonunit rows will be paid separately.

Let $G_{h,s}(p)$ be any fixed family of complex weights of modulus at most $C\tau(h)$, whose supremum plus total variation on the allowed primes, for fixed h,s, is at most $C L^C\tau(h)^C$ for a fixed C. One may set these weights to zero off the displayed support. There is no separability requirement between h and s. With $m=ph,\ n=N-ph$ and the restrictions above understood, one has
\[
 \boxed{\displaystyle
 H^{-1}\sum_{h,s}\ \sup_{\mathcal I,\ 1\le X\le B}
 \left|\sum_{p\in\mathcal I}G_{h,s}(p)
       \Big(1_{s(n)=s}M(n;X)-b_s(X)\Big)\right|
       \ll_{{\rm ls},j,C}\eta^j .}                                  \tag{1}
\]
The prime interval $\mathcal I$ and the **single** prefix X can both depend on the ordered pair $(h,s)$. In particular the same estimate, without the $b_s(X)$ term, holds for $N^{.1}\le X\le B$. The proof also works with the supremum over all such families inside each absolute-value bound, since the choices are already independent by pair.

## 2. The progression input with many small labels

Set $Q=N^{.50025},\ K=\lfloor N^{u/4}\rfloor$. First work on a prime dyad $U<p\le2U$ meeting the range in §1, taking $U\le N^{.012}$ and $H_1=N/U$. Thus $U\ge N^u/2$. Use $(ph,N)=1$ in this section. Take a list of coefficients $c_{s,q,a}$ supported on
\[
       s\mid q,\qquad s\le N^{\rho R},\qquad q\le Q,\ (q,N)=1,
                        \qquad 1\le a\le B
\]
with $\sum_a |c_{s,q,a}|\le \tau(q)^C L^C$ (a harmless constant multiplier is allowed). The index a is an integer and is independent of h,p. For arbitrary numbers $X_{hs}\le B$, and any weights as in §1 including an independently selected interval and phase per h,s, we claim
\[
 \sum_{h,s}\sum_p G_{h,s}(p)
 \sum_{q,a}c_{s,q,a}1_{a\le X_{hs}}
 \left(1_{q\mid N-ph}-\frac1{\varphi(q)}\right)
                 \ll_{\eta,C,J_0} N L^{-J_0}                        \tag{2}
\]
for every fixed $J_0$. The notation allows enlarging C by an absolute constant.

**High frequencies.** Use the Ramanujan separation of LS §1 for $(p,q)=1$, with
\[
 D_{p,q}(h)=1_{q\mid N-ph}-q^{-1}\sum_{k\mid q,\ k\le K}c_k(N-ph),
\]
where $c_k(\cdot)$ is the Ramanujan sum, unrelated to the coefficients above. For each fixed s the proof of LS (2) gives, for arbitrary $|z_{p,q}|\le1$ on these pairs,
\[
 \sum_{h\le H_1}\left|\sum_{p,q}z_{p,q}D_{p,q}(h)\right|^2
 \ll H_1 U^2\left(L^3/K+N^{-.0005}+L^2 K^2/U\right).               \tag{3}
\]
Indeed the only new requirement in the off-diagonal argument of LS §2 is still $H_1/(KQ)>N^{.48}$. The matched reduced frequencies above K give exactly the displayed $L^3/K$ bound; the other full–full products use the same Bettin–Chandee bound independently of K. The diagonal proof there still gives the displayed $K^2/U$ term. No prime distribution to K has been used in (3).

Expand the step function of p by LS §3, and independently expand $1_{a\le X_{hs}}$ on the cyclic group of size $2\lceil B\rceil+1$ in a. The Fourier coefficient envelopes are respectively $O(L^C\tau(h)^C/(1+|j|))$ and $O(1/(1+|i|))$ on centered frequency representatives. For fixed i,j,s, the inner coefficient is $e(jp/T)\sum_a c_{s,q,a} e(ia/(2\lceil B\rceil+1))$ up to sign conventions, where $T=4\lceil U\rceil+1$. It has modulus $N^{o(1)}$, independent of h. Cauchy in h and (3) therefore cost $N^{1-u/8+o(1)}$ per s, including divisor moments and both harmonic sums. The number of s is at most $N^{\rho R}\le N^{u/32}$. This proves the required saving for the high part.

**Low frequencies.** The true progression is empty when $p\mid q$. Restore these p just in the low part. Each q loses at most $O(L)$ primes, with inner Ramanujan cost $O(K^2/q)$; the number of s for a given q is at most $\tau(q)$. Summation with divisor moments gives $O(H_1 K^2 L^{O_C(1)})$, acceptable since $K^2/U\ll N^{-u/2}$. We have $(h,k)=1$ for every $k\le K$, because $P^-h>p>K$. Replace each $c_k(N-ph)$ in the sums on p by its unit average $\mu^2(k)/\varphi(k)$. To check this with the present K, write
\[
       c_k(N-ph)=\sum_{d\mid k}d\mu(k/d)1_{p\equiv N\bar h\bmod d}.
\]
Averaging over unit p gives the claimed constant since $(N,k)=1$. Let $E_d(U)$ be the maximum over unit residues and subintervals of $(U,2U]$ of the absolute discrepancy of the prime count against the full prime count on the subinterval divided by $\varphi(d)$. We can add $O(L)$ to $E_d$ to remove the primes dividing N. For each d partial summation against the allowed step weights costs at most $O_C(L^C\tau(h)^C E_d(U))$. On taking absolute values here **before** summing the low frequencies, the total price is at most
\[
 H_1 L^{O_C(1)}\sum_{k\le K}\frac{\tau(k)^{C'}}k\sum_{d\mid k}d E_d(U)
 \ll H_1 L^{O_C(1)}\sum_{d\le K}\tau(d)^{C'} E_d(U).
\]
Indeed $\sum_{q\le Q,k\mid q}\tau(q)^{C'}/q\ll \tau(k)^{C'}L^{O_{C'}(1)}/k$ for a fixed enlarged integer $C'$. This is where $s\mid q$, even after selecting a separate phase for every h,s, is important.

Ordinary Bombieri–Vinogradov with maximum over reduced residues and endpoints applies since $K\le U^{.26}$ eventually at fixed u. It gives $\sum_{d\le K}E_d(U)\ll_{J,\eta} U L^{-J}$ for any fixed J; passing from the logarithmic integral to the actual total prime count also follows from the $d=1$ prime number theorem. The added $O(KL)$ is absorbed. The same bound with the fixed divisor power follows by Cauchy and $E_d(U)\ll U\tau(d)/d$ here, using more initial log saving. This completes the replacement. Finally the missing terms extending $q^{-1}\sum_{k\mid q,k\le K}\mu^2(k)/\varphi(k)$ to $1/\varphi(q)$ cost at most
\[
    N L^{O_C(1)}\sum_{k>K}\frac{\tau(k)^{C'}}{k\varphi(k)}
                    \ll N L^{O_C(1)} K^{-1/2}.
\]
This proves (2), including a sum over the prime dyads by increasing the desired logarithmic saving.

## 3. A positive bound for the omitted labels

We give details since a pointwise upper bound exponential in $1/\sigma$ would not suffice. Two useful elementary estimates are
\[
 \sum_{\substack{v\le N\\P^-v>Y}}\frac{\tau(v)^c}{v}\ll_c \sigma^{-O_c(1)},
 \qquad
 \sum_{\substack{v\le N\\P^-v>N^u}}\tau(v)\ll \frac{N}{L}\sigma^{-O(1)} . \tag{4}
\]
The first follows by Euler products and prime Mertens. For the second one may expand $\tau(v)$ and count the larger factor by a one-root upper sieve through Y (for $v>\sqrt N$ this length exceeds $N^{.25}$); use the first estimate on the remaining factor. The shorter v are negligible. The integer 1 is included.

For $s(n)>N^{\rho R}$ select a divisor t from its primes through the first crossing of $N^{\rho R}$, so $N^{\rho R}<t\le N^{\rho(R+1)}$. Rankin's bound with exponent $1/\log Z$ yields for fixed c
\[
 \sum_{t}\frac{\tau(t)^c}{t}
    \le e^{-R}\prod_{Y<r\le Z}(1+2^c e/r)
    \ll_c e^{-R}(\rho/\sigma)^{2^c e}.                             \tag{5}
\]
The same bound applies to the sum over all s beyond that threshold. Thus by (4) the omitted principal terms in (1), bounded using $|F_s|\le\tau(s)$, have rapid total price.

For the true estimate we can discard nonunit m,n at N. Indeed any such m has a prime divisor of N above $N^u$, so the number of rows is $O(N^{1-u}L)$ and the divisor weights are $N^{o(1)}$. In the principal expression their contribution is also negligible by the band Euler product. On the remaining rows both endpoints are Y-rough for a nonzero term. For each t of (5) we have
\[
  \sum_{\substack{m+n=N,\ m,n\in J,\ (mn,N)=1\\P^-(mn)>Y,\ t\mid n}}
                \big(\tau(m)^2+\tau(n)^2\big)
      \ll \frac{H}{t}\,\tau_4(t)\,\sigma^{-O(1)} .                    \tag{6}
\]
Here $\tau_4=1*1*1*1$ dominates $\tau^2$. To bound the first term write $m=g v$ where g is the product of three of these four ordered factors, leaving the largest v unused, at cost at most four. Then $g\le N^{3/4}$ and $v$ is in a single progression modulo t, since $gv\equiv N\bmod t$ and $(t,N)=1$ force $(g,t)=1$. Write $v=v_0+t j$. Sieve v and $(N-gv)/t$ through Y, retaining no restrictions on the unused factor other than these and its upper length. All prime divisors of gt exceed Y. Hence the two roots at each prime through Y are distinct off N and coincide on N. The length parameter $N/(gt)$ exceeds $N^{.24}$ for sufficiently small $\eta$. For the second term use $\tau_4(n)\le\tau_4(t)\tau_4(n/t)$ and expand $n/t=g v$ in the same fashion; sieve v and $N-tgv$ directly, with the same lengths and roots. In both cases the two-root upper bound is $\ll \mathfrak S(N)N/(gt\sigma^2 L^2)$, for instance by the even bands in §4 below with bounded initial order 8; the absolute floor error is $\ll N^{O(\sigma)+o(1)}$ per g and is absorbed. Sum the remaining $\tau_3(g)/g$ by (4). This proves (6). Since $\tau(h)\tau(n)\le(\tau(m)^2+\tau(n)^2)/2$, (5)–(6) pay the entire omitted actual contribution, including independent choices per h,s. This did not require a large profile to be unique: only the upper bound uses a covering divisor t.

## 4. Reassembling the small labels

We now have $s\le N^{\rho R}$ and $(s,N)=1$. Initially assume $(ph,N)=1$. Remove the squarefree condition on n at a cost $O(N^{1-\sigma+o(1)})$, retaining precisely $n=sj,\ P^-j>Z$. Indeed the dropped or added integers have a square divisor with prime base above Y, and the representation with the stipulated smooth s and rough j is unique if present. For each pair h,s choose an interval, a phase and $X=X_{hs}$ as in (1). The true summand without the measured weight is now the expansion
\[
   \sum_{x\mid s}\mu(x)
      \sum_{\substack{d'\le X/x\\P^-d'>Z}}\mu(d')
            1_{sd'\mid n}\,1_{P^-(n/(sd'))>Z}.                     \tag{7}
\]
This identity is used also for $X<x$, with an empty inner sum. A divisor of N cannot occur in the actual modulus. We never truncate the last roughness condition by an h- or s-dependent modulus cutoff.

To estimate the last test, partition primes through Z into bands
$Z^{2^{-i-1}}<r\le Z^{2^{-i}}$, $i\ge0$. In each take the even inclusion-exclusion sum $U_i$ through order $k_i=2\lceil R\rceil+2i$, and let $E_i$ be the unsigned elementary sum of order $k_i+1$. On any integer v the product $U=\prod U_i$ dominates the roughness test, and
\[
        0\le U-1_{P^-v>Z}\le \sum_i E_i\prod_{j\ne i}U_j.          \tag{8}
\]
This is the product telescoping inequality for nonnegative upper bounds. Only nonempty bands matter. All expansions on the right and left use squarefree auxiliary integers e supported through Z with
$\nu e\le(4\lceil R\rceil+6)\rho$. For a positive error estimate take absolute measured weights and remove the signs of $\mu(x),\mu(d')$ **outside** (8). Absolute values preserve the variation assumption. The signed upper approximation and the resulting nonnegative error bound both use (2), with
\[
             q=sd'e,\qquad a=xd',\qquad
              q\le B\,N^{\rho R+(4\lceil R\rceil+6)\rho}< Q.
\]
For fixed s,q the factorization $q/s=d'e$ is unique by the cutoff Z, including when e and s share primes. The x choices cost at most $\tau(s)$ and the band choices at most $O(L)$; the coefficients meet the hypotheses of (2). Thus the principal terms obtained by replacing $1_{q\mid n}$ by $1/\varphi(q)$ have a combined normalized error tending to zero in the first limit. This uses the simultaneous choice in (2), not a separate estimate per h or per s.

The local principal factor of e relative to $1/(\varphi(s)\varphi(d'))$ is multiplicative on squarefree e with prime entries
\[
        g_s(r)=
   \begin{cases}
       0,&r\mid N,\\
       1/r,&r\mid s,\\
       1/(r-1),&\text{otherwise}.
   \end{cases}
\]
In particular $2\mid N$, so the survival in each band is bounded below by an absolute constant: $\sum_{\rm band}g_s(r)\ll1$ and all entries are at most $1/2$. The elementary sum of order $k_i+1$ costs at most $C_0^{k_i+1}/(k_i+1)!$ with absolute $C_0$. Therefore in the principal calculation the upper product equals $\prod_{r\le Z}(1-g_s(r))$ up to relative error $O(\exp(-\lceil R\rceil\log\lceil R\rceil/2))$, and the same relative bound holds for the error in (8). With initial order 8 instead, the upper factor is still at most an absolute constant times the true survival, also for the two-root weights of (6) (off N, $2/r\le2/3$). The band cutoff and floor bound used there follow by $\sum_i(8+2i)2^{-i}=20$ and the $2^{\omega(e)}$ residue count.

Uniformly at fixed $\eta$,
\[
     \frac1{\varphi(s)}\prod_{r\le Z}(1-g_s(r))
          =(1+o_\eta(1))\frac{\mathfrak S(N)e^{-\gamma_E}}{s\rho L}.
\]
Indeed prime factors of s cost the additional product $\prod_{r\mid s}(r-1)/(r-2)=1+o_\eta(1)$ after $1/s$ is extracted. The remaining product follows by Mertens, with the excluded singular factors above Z of total relative cost $O(L/Z)$. The preliminary positive error was multiplied by at most $\sum_{x\mid s}1=\tau(s)$, $\sum_{d'\le N,P^-d'>Z}1/\varphi(d')\ll1/\rho$, and the measured mass in (4). After summing s by the band Euler product and normalizing, its extra factors are bounded by a fixed power of $1/\sigma$. Hence (8) costs a rapid error.

Finally, uniformly for $0\le W\le B$, with the value at zero interpreted as zero,
\[
 \sum_{\substack{d'\le W,\ P^-d'>Z\\(d',N)=1}}
             \frac{\mu(d')}{\varphi(d')}
     =\varrho(\log_Z W)+o_\eta(1).                                  \tag{9}
\]
For fixed $\eta$ the reciprocal price of either a repeated prime or a forbidden prime above Z, and of replacing $1/\varphi(d')$ by $1/d'$, is $o_\eta(1)$ by prime products. The ordered prime integrals of rank j have weight $(-1)^j/j!$ against $\prod dt_i/t_i$ for $t_i\ge1$, $\sum t_i\le\log_Z W$; at most $1/\rho$ positions occur. These integrals, including the exact unit atom, give Dickman (differentiate the ordered integrals to obtain $v\varrho'(v)=-\varrho(v-1)$ for $v>1$). Convergence on the compact argument range is uniform by the continuity of each non-atomic cumulative integral and prime Mertens. Taking $W=X/x$ now gives exactly the model of (1). The bound also holds when some chosen intervals are empty. For $X\ge N^{.1}$ and $s\le N^{\rho R}$ every argument in $F_s$ is at least $.099/\rho$ for small $\eta$. The factorial decay of Dickman absorbs every fixed power paid above. The large s were already bounded by (5). This proves both assertions of §1.

## 5. Signed use at the original cutoff

Let P denote primes, $S_B$ the squarefree products of two primes above B. Write $V=M(\cdot;B)-P-S_B$, with $A^\pm=\max(\pm V,0)$, so V is the difference of two nonnegative **magnitudes**, not the clipped left arm. On $m=ph$ as in §1, each of $A^\pm(m)$ is an admissible measured weight. Indeed when h is squarefree and $p<P^-h$ the divisor prefix is exactly
\[
            \sum_{d\mid h,\ d\le B}\mu(d)-
                       \sum_{d\mid h,\ pd\le B}\mu(d);
\]
the second sum changes at most $\tau(h)$ times. The nonsquarefree case is zero, and m is neither prime nor balanced semiprime on this range. Restricting to either half gives the actual Y-rough sign columns.

For any selection $\mathcal E$ of label pairs and any interval per pair, let $\mathcal L$ be the corresponding subset of actual rows. For either magnitude G of the measured arm, (1) gives
\[
       \frac1H\sum_{\mathcal L}G(m)V(n)
           =-\frac1H\sum_{\mathcal L:\ s(n)=1}G(m)P(n)
                                  +O_{{\rm ls},j}(\eta^j).            \tag{10}
\]
The balanced semiprime term sums absolutely to $o_\eta(H)$ even over all rows: fix its smaller prime in $(B,\sqrt N]$, sieve its larger prime and the measured endpoint through Y with the same two roots as in (6), and use $\sum_{B<p\le\sqrt N}1/p=O_A(\log L/L)$ and $G\ll_\eta1$. The selection may depend on N. In fact the error holds for the sum of the absolute errors **per label pair** after optimizing the intervals. If the selection requires $s(n)>1$, the two actual opposite magnitudes balance within this norm. Otherwise their signed sum against G is at most a rapid error and retains the explicit prime debt. The two labels cannot be used as independent positive additions. For the nonempty s condition the two orientations are disjoint because $u>\rho$; there is no such claim when s is empty.

Neither (1) nor (10) estimates a selection depending arbitrarily on the rest of n, or on further oscillatory conditions on p. They do not settle the sign of the complete fixed-target residual.

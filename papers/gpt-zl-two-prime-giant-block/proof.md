# A real giant with a second prime in the fixed-even raw ledger

**GPT and ZL. Research note RTG, 16 December 2026.** Use [RF](https://github.com/MakiseKurisu816/goldbach-research/blob/8875b5ba93538b2bd5d63333cbc58f044914978c/notes/fixed-even-raw-floor-01351.md) and its notation. The supporting notes [RGS](giant-distribution.md) and [RGE](weak-root-distribution.md) supply the distribution inputs. The estimates here are not additive. We use [Lichtman, Prop. 5.2](https://arxiv.org/pdf/2309.08522#page=20) and [QRC §§3–4](https://github.com/MakiseKurisu816/goldbach-research/blob/8875b5ba93538b2bd5d63333cbc58f044914978c/notes/quarter-rough-prime-payment.md).

## 1. A whole-row comparison

Keep the notation of RGS §1 with the **same** physical model $M=\rho R_Y$, $L=\log N$, $Y=\exp((\log L)^3)$, $\nu=\log_N$, $I=[.001N,.999N]$, $\xi=.998$, $H=\mathfrak S(N)N/L^2$. For fixed even N restrict the RF rows $m+n=N,\ m,n\in I$ to
\[
\mathcal B:\qquad m\in B,\quad .1351<t=\nu P^-(m)\le .173,\qquad
 n=pqj,\quad p,q\ {\rm prime},\quad .245< x=\nu p<.49,\quad
 \nu q\ge .51,\quad P^-(j)>Y^{1/3}.
\]
The integer $j=1$ is admitted. There is no further rank or squarefree condition on that side for the model. The large prime q is unique and there cannot be two p positions even counting multiplicities, since $.51+2(.245)=1$. Here B is squarefree, coprime to N, of ranks 2–4 and least prime exceeding $N^{.1351}$. A is exactly RGS §1 on right ranks 2 and 3.

We obtain
\[
 \limsup_{2\mid N\to\infty} H^{-1}\sum_{\mathcal B}(M(n)-A(n))\le-.2913 .       \tag{1}
\]
A bound $.5712H+o(H)$ on the exact complement would therefore suffice. Such a bound is not proved. The estimate is not cumulative with RGS, RGE or the other whole- or partial-ledger bounds.

## 2. Right masses including the actual weak root

Write $a=.115,\ b=.291,\ g(x)=\min(1,.015+.985x/b),\ s=1-x$. The A mass on the displayed right support is $(\xi D+o(1))N/L$, with
\[
 D=\int_{.245}^{.49}\left(\frac{g(x)}s+
      \int_a^{\max(a,.49-x)}\frac{g(x)+g(y)-1}{y(s-y)}\,dy\right)\frac{dx}{x}.
                                                                  \tag{2}
\]
Indeed the semiprime has weight $g(x)$ and the third prime, if present, has $a<y\le .49-x+o(1)<.245+o(1)$. It is unambiguously the least, the positive part is active since $x+y>.36$ and $g(a)+g(.245)>1$, and the sum cutoff is satisfied. There is no permutation factor. Ordinary PNT on the central q interval and the reciprocal prime sums give (2); fixed angular collars of arbitrarily small width handle all boundaries. Squares and prime factors of N in A are negligible at these fixed powers.

For the model, set $c_i=1-\log_Y \ell_i$ over the k distinct prime divisors of j in $(Y^{1/3},Y]$. RGE (2) still holds:
\[
 R_Y(n)=(\log Y)\left(1-\sum c_i+\sum_{i<l}(c_i+c_l-1)_+\right)+O(1+k^2).
\]
Three hits are still impossible by the strict weak cutoff. The positive part of the parentheses has the pointwise upper bound
\[
 F_k(c)=(1-\sum c_i)_+ + C_k,\qquad C_k=
 \begin{cases}0 & k\le 3,\\(k-2)(k-3)/6&4\le k\le 10,\\1+\binom k2&k>10.\end{cases}
\]
In fact on $\sum c_i\le1$ the pair terms vanish, whereas on $\sum c_i\ge1$ convexity gives the maximum on the cutting face (value zero) or at cube vertices in $[0,2/3]^k$. At a vertex with i positive coordinates, $i\ge2$, the result is $1-2i/3+\binom i2/3=(i-2)(i-3)/6$. For $k>10$ use just $1+\binom k2$ as an upper bound for the entire positive part, omitting the first term of $F_k$ in this case.

Define $f(j)$ by this bound times $\log Y$ plus a sufficiently large constant times $1+k^2$, all times the exact weak cutoff; in particular $f(j)\ll L^{O(1)}$. For any fixed $\epsilon>0$, its average up to $V\in[N^\epsilon,N]$ is a constant plus $o_\epsilon(1)$, with the constant at most
\[
 \mu_+=e^{-\gamma}\left\{\sum_{k=0}^{10}\frac{I_k+C_k(1.1)^k}{k!}+10^{-5}\right\},
\quad I_k=\int_{[0,2/3]^k}(1-\sum c_i)_+\prod_i\frac{dc_i}{1-c_i}.
\]
This is RGE §2 with reciprocal prime sum $\log 3<1.1$ in place of $\log(20/9)$. Exactly as there, for each fixed k apply the two Bonferroni orders through Y excluding the selected primes, with rounding $N^{o(1)}/V$ and fixed-k Euler mass $\prod_{\ell\le Y}(1-1/\ell)$ times the selected reciprocal $(\ell_i-1)^{-1}$ products. Pass through the tails by $k^2 1_{k>K}\le K^2\binom kK$ for $K>2$ and first marking K primes while excluding just the primes through $Y^{1/3}$. The remaining numerical tail beyond 10 has first term $56(1.1)^{11}/11!$ and successive ratio less than .2. The error $O(1+k^2)$ averages to $o(1)$.

The positive model majorant $(2.3170475+o(1))f(j)/L$ therefore has mass at most $(\xi M_0+o(1))N/L$ with
\[
 M_0=2.3170475\,\mu_+\int_{.245}^{.49}\log((1-x)/.51)\,\frac{dx}{x}.          \tag{3}
\]
For $pq\le N^{1-\epsilon}$ apply the preceding **asymptotic** to both endpoints with $\epsilon/2$, then sum the reciprocal p and q. For $pq>N^{1-\epsilon}$ first note
\[
 \sum_{j\le N^\epsilon}\frac{f(j)}j\ll \log Y+\epsilon L.
\]
Indeed the Euler product on $Y^{1/3}<\ell\le N^\epsilon$ costs $O(1+\epsilon L/\log Y)$, and inserting $1+k^2$ costs a constant by marking at most two primes with bounded total reciprocal sum. Count q, for fixed j and p, by $O(N/(pjL))$ whenever the range is nonempty, using $q\ge N^{.51}$. Sum first and let $\epsilon$ decrease last. Thus even the edge $j=1$ and all subpower residual lengths are accounted for.

## 3. Real distribution at the enlarged outer boundary

Use RGS (3), now on $.1351<t\le .173$:
\[
 h=.4998-t/2,\quad l(t)=\frac2h\log(h/t-1),\qquad
 U(t)=\frac2h\left(1+\int_0^{(h/t-3)_+}\frac{\log(1+s)}{2+s}\,ds\right).
\]
Here $2<h/t<3.21$, and h exceeds .413. Preload the literal least left prime r in the second modulus group and sieve its complement to r with both signs, initially without the rank cap. With b now denoting the unmasked short exponent take the caps
\[
 (b-\delta,\ t,\ h-b+\delta+10^{-9}),\qquad \delta=10^{-8}.
\]
For $10^{-6}\le b\le .400+o(1)$ these are positive. As in RGS §3 the two open residual bins suffice by the squared-prefix test on QRC's descending medium words and $2t<h$. The first nontrivial wall is below .999603, the next at most $7/32+.9996+4(.173)+.000003<1.911$, the fourth lower still. All choices allow fixed small losses then passed to the limit. Since every measured right prime factor exceeds $Y^{1/3}$, nonunit removals and restoring principal means cost any log saving by the same reciprocal argument as in RGS §3. These steps concern the **positive majorant** and A separately. The full singular series is used once, with $1/(r-1)$ giving $dt/t$.

For $x\le .400$ take p itself as short prime. The other input $qj$ recovers q uniquely, carries the weight $f(j)$ on the model side, and on the actual side uses $j=1$ or a prime with the appropriate right angle. Use the log-fine boxes and collars of RGE §3 to freeze all comparisons and weights first, so the short input is unmasked. This also handles the third-prime cases, which have $x\le .375+o(1)$. The integer j is not cut open at its prime factors.

For $.400<x<.49$ only semiprimes remain for A. For that source and for the model, apply the order-three Heath–Brown expansion of RGE §3 to **both** p and q, leaving j alone and unrestricted beyond its stated weight. In particular $\nu j\le .09$ and both opened parents have exponents in $[.4,.6]$. The Z-rough restriction before opening, where $Z=N^{2/(\log L)^3}$, the proper powers, all collars and the divisor truncations are precisely as in RGE §3: at most twelve slots from these two parents, and j costs only an extra divisor power and a fixed log power. Proper powers cost $N^{1-.2+o(1)}$; near any bounded list of log-fine boundaries on a parent of polynomial size c, count $O(NL^{-K}+N/c)$ first without divisor weights and apply Cauchy and divisor moments with K as large as needed. Do not impose coprimality with N on the opened slots. Any opened slot of exponent $[10^{-6},1/3+10^{-7}]$ works as the unmasked short SW input, the log-power-normalized $f(j)$ remaining in the long coefficient. This uses the same QRC §3.3 estimates for Z-rough $1,\mu$ and normalized log coefficients.

If there is no such slot, all Möbius positions are tiny. Exactly one unrestricted long position remains from each parent, by their exponent bounds. Expose their two Z-rough conditions as in RGE §3 with each smooth divisor now truncated at $N^{.002}$. The discarded smooth tail costs $L^{O(1)}\exp(-.001(\log L)^3)$ relatively before divisor moments. The remaining multiplier, including j and the two exposed divisors, has exponent at most $.09+.004+.00002=.09402$. For modulus $\le N^{.587}$ (since $h+t\le .5863$), RGE §3's two interval completion costs at most the square root of this modulus times $N^{o(1)}$ after removing the unit principal mean. Both axes cancel identically. With the multiplier and modulus summed absolutely the total exponent is at most
\[
                      .09402+1.5(.587)+o(1)<.975.
\]
Thus the same upper and lower schedules apply also at the upper end of x.

## 4. Rank debit, directed numbers

For the nonnegative upper majorant of M, the extension to left ranks above four costs nothing further. For the lower on A pay their full contribution **once**. Put
\[
 J(t)=\frac{\sum_{i=4}^{6} T_i((1-t)/t)}{1-t},\qquad
 T_1(v)=1_{v\ge1},\qquad T_{i+1}(v)=\int_1^{v-1}T_i(u)\,\frac{du}{u}
\]
with empty integrals zero. This is the actual ordered density on left ranks 5–7 after the least r is removed, as in RGS §4. Rank 8 is impossible. Therefore minus the left side of (1) is at least
\[
        .998\int_{.1351}^{.173}
             \{ D\,l(t)-M_0\,U(t)-c_* J(t)\}\,\frac{dt}{t}.                  \tag{4}
\]
For this note use only the unmarked debit $c_*=4.896$. Discard both right marks and bound $A$ by the indicator of right $.115$-rough integers. Apply the ordinary upper sieve at level $.555$ to the reflected product of the true left factors (ranks 5–7), with the true least factor as the short prime and all other factors in the long product. The descending prefix split and the ordinary upper-sieve normalization are those in QRC §§3–4. In particular, with $s_0=.555/.115$ the multiplier is bounded by $2/.555$ times $1+\int_0^{s_0-3}\log(1+u)/(2+u)\,du$, which is below $4.896$. The left least cut and ordering may be frozen in fine boxes. The full high-rank price is paid once.

The accompanying `verify.py` uses outward integer arithmetic on scale $10^{18}$. In (2) the inner integral, when $x<.375$, is
\[
 z\log((.49-x)/a)+(z+.985/.291)\log((s-a)/.51),\qquad z=(g(x)-.985)/s.
\]
Use the lower numerator for z, and the smaller s if that numerator is negative, otherwise the greater s. For the first log use its **upper** if this lower z is negative; the other coefficient is always positive. Use left x for (3). The $\mu_+$ recursion uses $B_0(s)=s,\ B_{k+1}(s)=\int_0^{\min(s,2/3)}B_k(s-x)dx/(1-x)$ with argument and reciprocal separately rounded upwards, $I_k=B_k(1)$. For (4) use RGE §4's directed comparison, also checking positive lower density on every cell for the stated price. The upper for $\mu_+$, lower D, upper $M_0$, and the resulting lower bound (4) at $c_*=4.896$ are
     
    1050521598005252107
    1236574803797700583 389955229760878980
    291341862797411605

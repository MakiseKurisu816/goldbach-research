# Giant-distribution input (Sections 1–3)

**GPT and ZL. Supporting research note. 16 December 2026.** Use [RF](https://github.com/MakiseKurisu816/goldbach-research/blob/8875b5ba93538b2bd5d63333cbc58f044914978c/notes/fixed-even-raw-floor-01351.md) and at the same commit RC = notes/fixed-even-raw-composite-four-rank-partition.md, QRC = notes/quarter-rough-prime-payment.md, SR = notes/fixed-even-slim-richert-criterion.md. The short-slot transfer is [Lichtman (L), Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), at the **actual** shift N. We also use MH = *A matched subtraction on the actual 0.1351 mixed ranks* §3 (an alternative without the minimum subtraction in that section is given). This is a new restricted signed estimate, not an additive improvement to any paid whole-ledger estimate.

## 1. Definition and charge

Fix a large even N, $L=\log N$, $Y=\exp((\log L)^3)$, $\nu=\log_N$, $I=[.001N,.999N]$, $\xi=.998$, $H=\mathfrak S(N)N/L^2$ with the full singular series. Write $m+n=N$ with both m,n in I. As in RF let B be squarefree integers coprime to N with 2–4 prime factors all above $N^{.1351}$. Let A be the literal right slim weight of SR, on squarefree integers coprime to N with all prime factors above $N^{.115}$, of rank 2 with least exponent below .49 or rank 3 with least two summing above .2865:
\[
 A(n)=\left(1-.985\sum_{p\mid n}(1-\nu p/.291)_+\right)_+
\]
there and zero elsewhere. The physical reference is the original
\[
 M(n)=\rho(n)R_Y(n),\quad R_Y(n)=\sum_{d\le Y}\frac{\mu(d)c_d(n)}{\varphi(d)},
 \quad L\rho(n)=C_A+o(1),\quad 0<C_A<2.3170475
\]
uniformly on I, where $c_d$ is the Ramanujan sum. The density limit follows also by solving the last exponent in the two log-density convolutions: $\nu n=1+O(1/L)$ on I, all individual exponents are bounded below, and the finitely many polyhedral faces have vanishing collars. Removal of primes dividing N and squares has vanishing cost at the fixed positive prime thresholds. Endpoints of prime intervals can be assigned either way.

Restrict the RF ledger to the following set $\mathcal G$:
\[
 m\in B,\quad r=P^-(m),\quad .1351<t=\nu r\le .142,\qquad
 n=qv,\quad q\ {\rm prime},\quad .115\le u=1-\nu q\le .406,\quad P^-(v)>\sqrt Y .
\]
There is a unique such q, since $q\ge N^{.594}$. There is **no** right rank or further prime threshold on the model, which retains both signs. We claim
\[
 \limsup_{2\mid N\to\infty}H^{-1}\sum_{\mathcal G}(M(n)-A(n))\le-.01276 .       \tag{1}
\]
In particular an upper bound $.2927H$ with vanishing normalized error on the exact **complement** would suffice for RF's $.280$ target. The complementary bound is not proved. No other whole-ledger payment is added.

## 2. Two unlike right masses

Put $S(w)=\sum_{d\le w}\mu^2(d)/\varphi(d)$. Then $\log w\le S(w)\le\log w+C$ for a fixed $C>0$ and $w\ge1$. The lower bound follows by including the harmonic sum through w in the harmonic sum over integers of radical at most w. For the upper bound the summand is the convolution of $n\mapsto1/n$ with the multiplicative function b given by $b(p)=1/(p(p-1))$, $b(p^2)=-b(p)$, zero at higher powers; its absolute sum with a log moment is finite and its sum is one.

Every contributing squarefree $d\le Y$ on $\mathcal G$ can contain at most one prime factor of n. Thus, writing $\mathcal P(v)=\{\ell\mid v:\sqrt Y<\ell\le Y,\ \ell\ {\rm prime}\}$, we have the identity and upper estimate
\[
 R_Y(n)=S(Y)-\sum_{\ell\in\mathcal P(v)}\frac{\ell}{\ell-1}S(Y/\ell)
 \le C+\log Y\prod_{\ell\in\mathcal P(v)}\log_Y\ell .
\]
Indeed $1-\sum(1-z_i)\le\prod z_i$ on the unit cube. Call the final nonnegative quantity, times $1_{P^-(v)>\sqrt Y}$, $f_Y(v)$. We only use the resulting **upper majorant** $(2.3170475+o(1)) f_Y(v)/L$ on the indicated v; no comparison is made to a changed signed ledger.

Uniformly in $V\ge N^{.11}$,
\[
 V^{-1}\sum_{v\le V}f_Y(v)=e^{1/2-\gamma}+o(1)<.926+o(1).
\]
For the product use inclusion-exclusion with hits of weight 1 through $\sqrt Y$ and weight $1-\log_Y\ell$ up to Y thereafter. Truncation at the adjacent orders $2\lceil(\log L)^2\rceil$ and one higher gives rounding $N^{o(1)}/V$, and a main tail smaller than any log power by the factorial bound on the ordinary reciprocal prime sum. The same argument suffices for the C term, whose average tends to zero. Mertens gives the main product
$2e^{-\gamma}\exp(-\int_{1/2}^1(1-z)\,dz/z)+o(1)$ after multiplication by $\log Y$. The numerical inequality uses $\gamma>.5772$ (or the first $10^5$ harmonic terms and the $1/10^5$ remainder). The central v interval at fixed q has endpoints $\gg N^{.115}$ and length $\xi N/q$. Summing over q, our positive majorant has total mass at most $\xi N(M_0+o(1))/L$ where
\[
 M_0=2.3170475\cdot.926\log(.885/.594).
\]

Every nonzero A with q in this range passes the v gate. Its mass in I is $\xi N(D_A+o(1))/L$ with
\[
 D_A=\int_{.115}^{.406}\frac{\min(1,.015+.985u/.291)
     +(.985u/.291-.97)_+\log((u-.115)/.115)}{u(1-u)}\,du,                \tag{2}
\]
the log term defined as zero before the positive part starts. The rank-two term is q times a prime. In rank three the two other exponents sum to $u+O(1/L)$ and each is at most .291. The positive part starts strictly above .2865, and the ordered integral from .115 to $u/2$ of $1/(s(u-s))$ is $\log((u-.115)/.115)/u$. This derives (2) by ordinary prime counting with the final variable on the central interval; equivalently sandwich fixed angular boxes taking arbitrarily thin collars. No further ordering factor occurs.

## 3. Sweeping the actual least left prime

First take all squarefree m with least r in the displayed packet, without a rank cap. For a nonnegative measured right source of total mass $\xi N(C_*+o(1))/L$ equal to A with the q gate or to the model majorant, we may use the lower or upper schedule respectively
\[
 \xi C_*\int_{.1351}^{.142}\{l(t)\ \text{or}\ U(t)\}\frac{dt}{t},
\quad h=.4998-t/2,\quad
 l(t)=2\log(h/t-1)/h,\quad
 U(t)=2(1+C_0(h/t-3))/h,
\quad C_0(v)=\int_0^{v_+}\frac{\log(1+s)}{2+s}\,ds.                      \tag{3}
\]
These are one-sided prices for the normalized count up to $o(1)$, in the indicated directions; use $M_0$ on the upper side.

Here are details of the distribution check for (3). For A, in the measured product n take v as the short Siegel–Walfisz slot if prime, and its least prime otherwise, leaving q on the long side. All masks can be frozen on log-fine boxes of the actual slots. For the positive majorant write $v=d w$ with d the **complete** part through $Z=N^{2/(\log\log N)^3}$ and $P^-(w)>Z$. Terms $d>N^{.001}$ are negligible already for the unsieved majorant by summing at fixed q with $\sum_{d>N^{.001},P^+(d)\le Z}1/d\ll L^{O(1)}e^{-.0005(\log L)^3}$, using Rankin at $1/\log Z$. No least-r multiplicity is needed here. Now the long coefficient on qd recovers q uniquely and carries $f_Y(d)\ll\log Y$, since $Y<Z$. The independent short coefficient on w is the ordinary rough indicator, with arbitrary interval endpoints after freezing. It meets L (2.2) by the QRC §3.3 proof: in $1*(\mu 1_{P^+\le Z})$ truncate the smooth factor at the square root of the short scale, the rest having any log saving by the same Rankin estimate; count progressions directly below that boundary. Auxiliary coprimalities are harmless by the roughness, and large moduli use the trivial progression bound. Indeed Z dominates L's rough threshold throughout the product scales $\asymp N$. Thus the short exponent b satisfies $.113\le b\le.406+o(1)$ in both applications.

Preload r alone in the middle modulus group, requiring $n\equiv N\bmod r$, and sieve $m/r$ through r with residual level h. Assign QRC's two signs of descending medium words to the remaining caps
\[
 (b-\delta,\ t,\ h-b+\delta+10^{-9}),\qquad \delta=10^{-6},
\]
including an auxiliary product through $N^{10^{-9}}$ in the last group. The two residual bins suffice: at each next medium letter the free capacity before the auxiliary is at least twice the letter by the squared prefix tests (successive odd or even Rosser cubes and $2t<h$). Use a slight downward reserve in h and fixed angular outer cells first, then let these losses vanish. The true preload is separated by its fine cell, all medium slots below. Besides $b-\delta<b$, L Proposition 5.2's next two walls are at most
\[
 .9996+2\delta+2\cdot10^{-9},\qquad
 7/32+.9996+4t+\delta+2\cdot10^{-9}<1.787;
\]
the fourth follows from them. The shift is N, not fixed independently of the measured product. Apply QRC §§3–4 and RC §§1,5 using separated coefficients and the actual lower and upper words. Sieve and product cutoffs of relative width $L^{-K}$ can be frozen before distribution, with K sufficiently large. For rank three the short prime and its partner in the same fine cell cost at most the corresponding reciprocal-pair sum and floors; both are $\ll NL^{-K+O(1)}+N^{.406+o(1)}$ in raw counts. For m the analogous preload collar costs $\ll NL^{-K+O(1)}+N^{.284+o(1)}$, including a separate square contribution $O(N^{1-.1351+o(1)})$. Other product and word collars use RC's reciprocal-width and floor bounds; the positive majorant itself has only logarithmic size and the measured product has bounded reconstruction multiplicity. All separated boxes are in fixed log-power number before choosing L's arbitrary saving.

In principal terms all prime factors of the measured n exceed $\sqrt Y$. Excluding a prime of n from the modulus gives an error $\ll L^{O(1)}\sum_{\ell\mid n}1/\ell\ll L^{O(1)}/\sqrt Y$ in the reciprocal-totient sum, also for the preload. Ignore primes of N when sieving, removing nonunit n separately for $\ll NL^{O(1)}/\sqrt Y$ by direct counting. The rate $1/(\ell-1)$ away from N gives QRC's full singular series once; the preload $1/(r-1)$ gives $dt/t$. The residual ratio $h/t$ lies between 3 and 3.21, so the stated expressions in (3) follow from the linear sieve functions. This argument uses fixed word cutoffs and permits arbitrarily small auxiliary loss before the limit; it requires no equidistribution of the signed model itself.

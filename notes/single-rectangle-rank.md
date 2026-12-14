# A single fully observed rectangle: unrestricted low-rank approximation

This is a separate strengthening of the matrix test in [JM](joint-mask-rank.md). It does **not** deduce a norm estimate for unrestricted approximants from a bounded-mask inequality. Instead we construct a dual matrix that is close in the unnormalized Frobenius norm and has a separate Euclidean operator norm estimate. Neither endpoint is averaged over the target.

## 1. The rectangle and the conclusion

Take even N large, $L=\log N$, $a=.008$, $U=N^a/2$, $V=N/U$, and $B=\sqrt N/L^A$ with fixed $A\ge10^6$. Use the full binary singular series $\mathfrak S=\mathfrak S(N)$ of [JL](joint-label-prefix.md) and $H=\mathfrak S N/(2L^2)$. The rows and columns of the **one** rectangle are
\[
 \mathcal H=\{V/8\le h\le V/5:\ P^-h>N^a\},\qquad
 \mathcal P=\{U<p\le2U:\ p\ \text{prime}\}.
\]
On every entry put $m=ph,\ n=N-ph$. Thus $m\in[N/8,2N/5]$ and $n\in[3N/5,7N/8]$. The measured row is uniquely specified by m, with least prime p. Write
\[
       D_0=\mathfrak S V/L^2,\qquad
       \mathcal M=D_0|\mathcal P|\asymp H/L .
\]
All matrix norms in this note use ordinary counting measure:
$\|F\|_F^2=\sum_{h,p}|F_{hp}|^2$, $\|F\|_{\rm op}$ is the operator norm from $\ell^2(\mathcal P)$ to $\ell^2(\mathcal H)$, and $\langle F,G\rangle=\sum_{h,p}F_{hp}\overline{G_{hp}}$.

For the matrix $F_{hp}=P(n)=1_{\mathbb P}(n)$ there exist absolute constants $c,c'>0$ such that for every sufficiently large even N
\[
 \boxed{\displaystyle
   \operatorname{rank}_{\mathbb C}W\le c|\mathcal P|
       \quad\Longrightarrow\quad \|F-W\|_F^2\ge c'\mathcal M .}      \tag{1}
\]
There is **no bound on entries of W**. The statement includes real matrices and arbitrary truncated singular value approximants. In particular the rank is at least a positive constant fraction of the number of columns. Also $\|F\|_F^2\asymp\mathcal M$, so this is a fixed relative squared-error obstruction.

There are versions on the real signed column. Fix $\eta>0$ sufficiently small and put
\[
 \sigma=\eta^{.9995},\qquad \rho=\eta^{.9988},\qquad
 Y=N^\sigma,\quad Z=N^\rho,\qquad
 M_X(n)=1_{P^-n>X}\mu^2(n)\sum_{d\mid n,\ d\le B}\mu(d).
\]
Here X is a **roughness** cutoff only, never the prefix. Write $S_B(n)$ for the squarefree products of two primes above B and $V_X=M_X-P-S_B$. For $Y\le X\le Z$, (1) holds, with constants allowed to depend on $\eta$, for each of
\[
                   1_{V_X(n)<0},\qquad (-V_X(n))_+,\qquad V_X(n).
                                                                    \tag{2}
\]
Their squared norms are between two positive multiples of $\mathcal M$ depending on $\eta$. These tests read the actual right negative bit, negative magnitude, and signed right column at the indicated roughness. There is **no sign restriction on the other endpoint m**. In particular there is no assertion that any of these lower bounds persists upon demanding $V_Y(m)>0$, or that the prime matrix has a prime at the other endpoint.

## 2. A dual matrix

We take N to infinity at fixed parameters before taking $\eta$ small. A coefficient called rapid has absolute limsup $O_j(\eta^j)$ for every fixed $j>0$; when it multiplies a polynomial in $1/\rho,1/\sigma$ it is still rapid. Write $R=\lceil\log^2(1/\rho)\rceil$. Take $\eta$ so small that
\[
          (4R+6)\rho<.00004,\qquad 60\rho<.0001 .
\]
All matrix estimates below are at the same N. We will prove that a real matrix T on the rectangle satisfies
\[
 \begin{split}
   \|T\|_{\rm op}^2 &\ll_\rho D_0,\\
   \|T-M_Z\|_F^2+\sum_{h,p}|T_{hp}-M_Z(n)|&\le
                                      \text{rapid}\cdot\mathcal M,\\
   \|M_Z\|_F^2+\|M_Y\|_F^2 &\ll \sigma^{-5}\mathcal M .               \tag{3}
 \end{split}
\]
We use $M_Z$ for both the scalar function and its matrix on the indicated n. The ordinary first-power error is included because a Frobenius bound alone need not permit testing against the all-ones matrix at the desired scale.

For $p\mid N$ take the whole T column to be zero. There are $O(L)$ such columns; for $M_Z$ and $M_Y$ they cost $O(L V N^{o(1)})=o(\mathcal M)$ in both moments. For $p\nmid N$ set $y=N-ph$ and keep the following formulas also for positive h in the enlarged range $V/10<h<.22V$. Then $y>0$. Use bands $Z^{2^{-i-1}}<r\le Z^{2^{-i}}$ of primes $r\nmid N$ with even orders $k_i=2R+2i$. Denote their product of even upper polynomials at y by
\[
       \mathcal U(y)=\sum_{e\mid y}\lambda_e .
\]
Thus $\lambda_e=\mu(e)$ if squarefree e has all its primes in the indicated bands and no more than the given orders per band, and is zero otherwise. This includes 1. The support is $e\le N^{(4R+4)\rho}$. With $K=\lfloor N^{.0085}\rfloor$ define
\[
 \begin{split}
 F_0(h,p)&=\sum_{\substack{d\le B,\ P^-d>Z\\(d,Np)=1}}
                \mu(d)\sum_e\lambda_e\,1_{ed\mid y},\\
 L_0(h,p)&=\mathcal U(y)
       \sum_{\substack{d\le B,\ P^-d>Z\\(d,Np)=1}}
                  \frac{\mu(d)}d\sum_{\substack{k\mid d\\k\le K}}c_k(y),
       \qquad T=F_0-L_0 .                                           \tag{4}
 \end{split}
\]
Here $c_k$ is the Ramanujan sum. This is JM (3) with the unit label. In particular $q=ed$ is uniquely split, with coefficients bounded by 1 and $q\le Q=N^{.50025}$. The whole e indicator belongs to the low term before subtraction. Since $p>Z$ and $e$ uses only primes off N, every modulus is a unit at both N and p.

By the rearrangement of JM (4) at $x=1,\ X=B$, uniformly on the enlarged range
\[
           |L_0(h,p)|\le \text{rapid}\cdot\mathcal U(y).            \tag{5}
\]
Indeed the inner rough reciprocal sum is Dickman at argument at least $.49/\rho$ plus $o_\eta(1)$; the outer absolute cost is $O(\rho^{-1}2^{1/\rho})$. This needs no distribution theorem for the individual columns p.

## 3. Positive estimates at a fixed measured prime

Let $\mathcal W(h)$ be the product of even upper polynomials on h in the same bands through Z, **including primes of N**, with orders $8+2i$. Then $\mathcal W\ge0$, $\mathcal W=1$ on $\mathcal H$, and
$\mathcal W(h)=\sum_{t\mid h}\lambda'_t$ where $|\lambda'_t|\le1$ and $t\le N^{20\rho}$. Let $E_i$ be the unsigned elementary sum on y of order $k_i+1$ in band i of $\mathcal U$, and put
\[
     \mathcal G(y)=\sum_i E_i(y)\prod_{j\ne i}\mathcal U_j(y)
\]
with $\mathcal U_j$ the individual factors. This dominates the nonnegative difference between $\mathcal U$ and the true avoidance through Z off N, by JL (8).

Write $y_>$ for the part of y on primes above Z, including multiplicities. Uniformly for fixed $p\nmid N$ in the rectangle, the following estimates hold on the enlarged h interval:
\[
 \begin{split}
 \sum_h \mathcal W(h)\mathcal U(y)^2\tau(y_>)^2
                           &\ll \rho^{-5}D_0,\\
 \sum_h \mathcal W(h)\mathcal G(y)^2\tau(y_>)^2
                           &\le \text{rapid}\cdot D_0 .              \tag{6}
 \end{split}
\]
To see this, majorize $\tau(y_>)^2$ by $\tau_4(y_>)$. In the ordered factorizations leave a largest variable unused. This gives the pointwise upper bound
\[
          4\sum_{\substack{b\mid y,\ b\le N^{3/4}\\P^-b>Z}}\tau_3(b).
\]
For $b\mid y$ we have $(b,p)=1$. Thus h is restricted to one residue modulo b, with length parameter $V/b\gg N^{.242}$. Modulo every prime through Z the parameter of this progression is uniform. At $r\nmid N$ the forbidden roots for $h$ and y are distinct since $p>Z$, and at $r\mid N$ only the root on h is tested. The local product is therefore
\[
    \prod_{r\le Z,\ r\mid N}(1-1/r)
          \prod_{r\le Z,\ r\nmid N}(1-2/r)
                          \ll \mathfrak S/(\rho L)^2.
\]

Here are details for the moments of the upper polynomials. Under independent uniform residues at each prime, the expected number of hits of either single type per band is at most an absolute constant $C_0$ by Mertens. The joint no-hit probability in each band is bounded below by an absolute positive constant: no local hit probability exceeds $2/3$ since N is even. For either individual hit count J in the band one has
$\Pr(J\ge j)\le C_0^j/j!$ by its factorial moments. An even upper of order k is nonnegative, bounded by $2^J$, and agrees with the avoidance indicator for $J\le k$. The elementary error of order $k+1$ vanishes there and is also at most $2^J$. Consequently fixed moments of the discrepancy or error are bounded by $\sum_{j>k}2^{Cj}C_0^j/j!$ for fixed moment order C. Hölder, comparing $\mathbb E(\mathcal W_i\mathcal U_i^2)$ to joint survival in that band, gives a summable sequence of relative errors using $8+2i$ and $k_i$; the product of the resulting upper factors is bounded independently of $\eta$. For the second line of (6), use the triangle inequality in weighted $L^2$ with weight $\mathcal W$ on the independent residues. Each summand of $\mathcal G$ has one band with relative squared price $\ll\exp(-c k_i\log k_i)$ by the same moment bounds. The sum of the square roots is rapid. These computations justify both claimed main-term prices, including all cross terms of the square.

On replacing each joint congruence count by its exact CRT density times length, the total floor error at fixed b is $O(N^{(20+8R+12)\rho+o(1)})$: expand one h polynomial and two y polynomials, with at most logarithmically many choices for the designated error bands. Each compatible tuple specifies one class modulo the lcm of the indices, and incompatible tuples give zero on both sides. The exponent is below .001. This is negligible even after summing $\tau_3(b)$ up to $N^{3/4}$. Finally $\sum_{b\le N^{3/4},P^-b>Z}\tau_3(b)/b\ll\rho^{-3}$, proving (6).

In the original rectangle, primes $r\le Z$ of N cannot divide y, since $p\nmid N$ and $P^-h>N^a$. The rows with $(y,N)>1$ have a common prime above $N^a$, and those with a repeated prime above Z have a square dividing y. Per p their combined cost in number is
\[
               O\big((V/N^a+1)L+V/Z+\sqrt N\big)
\]
by the progression in h, since $p\nmid y$. This absorbs $N^{o(1)}$ divisor powers. Outside these exceptions $|F_0-M_Z|\le\mathcal G(y)\tau(y_>)$. On the observed rows $\mathcal G,\mathcal U$ are nonnegative integers. Thus the second-moment estimates (6) apply also to the first powers of the positive envelopes before multiplying by any rapid coefficient in (5). This proves the second and the $M_Z$ part of the third assertion in (3). The bound for $M_Y$ follows by the same $\tau_4$ estimate with cutoff Y and the ordinary two-root upper through Y. We also have the diagonal estimate
\[
               \sum_{V/10<h<.22V}\mathcal W(h)|T(h,p)|^2
                                 \ll \rho^{-5}D_0 ,                  \tag{7}
\]
by (4)–(6).

## 4. The weighted high-frequency Gram matrix

Choose a smooth real function $\phi$, supported inside $(.1,.22)$, equal to 1 on $[1/8,1/5]$ and with $0\le\phi\le1$. Use the positive Gram matrix
\[
      \mathcal K(p,v)=\sum_h \phi(h/V)\mathcal W(h)
                                    T(h,p)\overline{T(h,v)} .
\]
It dominates the Gram matrix on the actual row set in quadratic-form order, since the exterior weight is nonnegative and equals 1 there. This does **not** compare individual off-diagonal entries. The diagonal is bounded by (7). For distinct p,v not dividing N we prove
\[
                   |\mathcal K(p,v)|\ll N^{.9837}.                  \tag{8}
\]
The row sum of these off-diagonal upper bounds is $\ll N^{.9917}=o(D_0)$ since $V=2N^{.992}$. The Schur bound will prove the operator assertion of (3).

Expand the exterior upper in $t\mid h$, $t\le N^{20\rho}$, and put $h=tj$. Each column of (4) uses a linear combination, with coefficients bounded by 1, of the remainders
\[
  D_{p,q}(h)=1_{q\mid N-ph}-
         1_{e\mid N-ph}\frac1d\sum_{k\mid d,\ k\le K}c_k(N-ph),
                    \qquad q=ed .
\]
If $(q,t)>1$, a common prime divides e as $P^-d>Z$. Since $(e,N)=1$, both terms vanish. Otherwise $p t$ is a unit modulo q. The same statements hold on the second side. This retention of the **entire** e indicator in the low part makes the use of the exterior sieve possible.

For fixed t the reduced frequencies of the removed low part have denominators at most $K N^{(4R+4)\rho}$. Every remaining frequency has denominator above K; see JM §4. Apply Poisson in j with length $V/t$. All nonconstant products involving a low mode have distance at least $1/(QK N^{(4R+4)\rho})$ from an integer, and
\[
                 \frac{V}{t Q K N^{(4R+4)\rho}}>N^{.48}.
\]
Their Poisson integrals are negligible after any of the polynomially many choices. The matched high modes, with common reduced denominator k, give the Ramanujan sum at $N(\bar v-\bar p)\bar t$ up to sign, of absolute value $|c_k(v-p)|$. The high-denominator selection is by whole denominators, not individual numerators. Hence their total at each t costs
\[
 \ll \frac Vt L^2\sum_{k>K}\frac{(k,v-p)}{k^2}
   \ll \frac Vt\, L^2\frac{\tau(|v-p|)}{K}.
\]
The last bound follows by expanding the gcd and summing over multiples of divisors of $v-p$. Summed in t this is $N^{.9835+o(1)}$.

It remains to estimate the nonconstant part of the full indicators. The additional t changes the CRT calculation of [LS §2](least-slot-wide-transfer.md), so we detail it. Write $q=g A,\ q'=g B'$ with $g=(q,q')$, $(A,B')=1$. These capital letters denote local variables only. Compatibility requires $g\mid v-p$. The solutions are a single class modulo $g A B'$ in j. Write $ptj=N-gA k$. To enforce the second congruence and integrality of j, the two conditions are
\[
       v A k\equiv N(v-p)/g\bmod pB',\qquad
       v A k\equiv Nv\bar g\bmod t .
\]
The first already ensures $p\mid N-gA k$. Since $(pB',t)=1$ and $(v A,pB't)=1$, these are equivalent to
\[
   k\equiv\big(N(v-p)/g+pB'\ell\big)\overline{v A}\bmod p B't,
                   \qquad \ell\equiv N\overline{g B'}\bmod t.      \tag{9}
\]
When $t=1$ the extra term may be set to zero. The Poisson frequency $f\ne0$ has prefactor $(V/t)/(g A B')$ times the smooth transform at $fV/(t g A B')$, and phase (up to a simultaneous sign)
\[
    e\left(\frac{fN}{gp t A B'}
       -\frac{fN(v-p)}g\frac{\overline{v A}}{p B't}
       -\frac{f\ell\,\overline{v A}}t\right),
                       \qquad e(x)=\exp(2\pi i x).                  \tag{10}
\]
The inverse in the last term need only be taken modulo t.

Work on dyadic upper lengths $A_1,A_2\le 2Q/g$ of $A,B'$. Truncate to
$|f|\le N^{.0001}tg A_1A_2/V$, with arbitrarily small power tails. Freeze the residue of $B'$ modulo t, at cost at most t. Then $\ell\bmod t$ is fixed and the last term enters the A coefficient alone. The original coefficients of the two moduli are independent; after the separate unit restrictions, $(A,B')=1$ is precisely the remaining coprimality in $(vA,pB't)=1$. Apply [Bettin–Chandee, Theorem 1, (1.2)](https://arxiv.org/pdf/1502.00769#page=2) to $v A,p B't$ with third length 1 and nonzero parameter $-fN(v-p)/g$. The two coefficient norms have product $\ll\sqrt{A_1 A_2}$, since each is a sparse dilation with coefficients of modulus at most 1. The parameter divided by $pv t A_1 A_2$ is $O(N^{.0001})$ because $UV=N$. The first phase in (10) has size $O(N^{.0001})$ in its real argument, and its separate logarithmic derivatives have this bound as well. Two-variable partial summation and the mixed derivative cost $O(N^{.0002})$, the summed prefactors $O(N^{.0001})$ and the square root in the theorem $O(N^{.00005})$. The smooth transform and its scaled first and mixed derivatives remain bounded.

Consequently the cost per t,g and dyadic box, **including** the residue split, is bounded by
\[
  N^{.00035+o(1)}t\sqrt{A_1 A_2}
     \left((UtQ)^{.95}+(UtQ)^{.875}\right)
                 \ll N^{.9834375+o(1)} t^{1.95}.
\]
Here $ .00035+.50025+.95(.50025+.008)=.9834375$. Summing over $t\le N^{20\rho}$ costs at most $N^{59\rho+o(1)}$, with $\tau(|v-p|)$ choices of g and logarithmically many boxes in each dimension. The chosen margin $60\rho<.0001$ proves (8). This argument uses an upper sieve only on the **outer positive square**; it does not treat a signed modulus discrepancy as nonnegative.

## 5. Lower count and the unrestricted rank test

We have, with an absolute constant $c_0>0$,
\[
                 \sum_{h\in\mathcal H,\ p\in\mathcal P}P(N-ph)
                            \ge c_0 \mathcal M .                    \tag{11}
\]
This is a fixed-dyad version of JM §5 with the interval in JM §7. More explicitly, discard $p\mid N$ and fix p. Count primes n in
\[
              [N-pN/(5U),\,N-pN/(8U)]
\]
with $p\mid N-n$ and $(N-n)/p$ rough through $N^a$. The length is $3Np/(40U)$. Apply the lower polynomial of JM §5 (orders $16+2i$, exact fixed initial primes). All progressions have modulus $pe\le N^{39a+o(1)}$, and if $p\mid e$ the extra local rate is $1/p$. Outside N all other rates are $1/(r-1)$. The products of survival rates, including the initial $1/\varphi(p)$, are uniformly asymptotic to $\mathfrak S e^{-\gamma_E}/(paL)$. The factorial estimate of JM §5 gives at least half this amount on the principal side. The prime integral is asymptotic to $3Np/(40UL)$. The sum of discrepancies over p and the auxiliary indices is $O(NL^{-J})$ for every fixed J by Bombieri–Vinogradov with the maximum over endpoints and the same fixed divisor multiplicity as there. This is $o(\mathcal M)$ even on this individual dyad, since $|\mathcal P|\sim U/(aL)$. Thus any fixed $c_0<3e^{-\gamma_E}/(80a)$ works eventually. This proof does not appeal to an error estimated only as $o_\eta(H)$.

For the prime matrix we have $\langle P,M_Z\rangle\ge c_0\mathcal M$. To obtain the corresponding bound for (2), first note that
\[
             \Big|\sum_{h,p} T_{hp}\Big|
                 \le \|T\|_{\rm op}\sqrt{|\mathcal H||\mathcal P|}
                      =o_\eta(\mathcal M)
\]
by (3), $|\mathcal H|\le V$ and $|\mathcal P|\sim U/(aL)$. The **first-power** error in (3) then gives $|\sum M_Z|\le\text{rapid}\cdot\mathcal M$. The positive part of $M_Z$ contains all the prime entries, so its negative magnitude has total at least $c_0\mathcal M/2$ for sufficiently small fixed $\eta$ and then sufficiently large N. On the support of $M_Z$, $V_X$ vanishes on the prime and balanced-semiprime classes, and equals $M_Z$ elsewhere. The dual correlations of the three matrices in (2) are respectively
\[
     -\sum M_Z^-,\qquad -\sum (M_Z^-)^2,\qquad
          \sum_{\text{neither prime nor balanced semiprime}} M_Z^2.
\]
All have magnitude $\ge c_0\mathcal M/2$ by integrality. Also $\|F\|_F^2\ll \sigma^{-5}\mathcal M$ for all four targets, since the entries of the last three are bounded by $|M_Y|$ and $P\le |M_Z|$. Their lower norm bounds follow from these correlations and Cauchy.

By (3), still with $\eta$ sufficiently small, $|\langle F,T\rangle|\ge c_0\mathcal M/3$ for each target; the price $\|F\|_F\|T-M_Z\|_F$ is rapid times $\mathcal M$. We have $\|T\|_F\ll_\rho\sqrt{\mathcal M}$. If $\|F-W\|_F\le c_1\sqrt{\mathcal M}$ with a sufficiently small fixed positive $c_1$ depending only on these fixed parameters, then $\|W\|_F\ll_\rho\sqrt{\mathcal M}$ and
\[
    c_0\mathcal M/4
       \le|\langle W,T\rangle|
       \le \sqrt{\operatorname{rank} W}\,\|W\|_F\,\|T\|_{\rm op}.
\]
The last inequality follows by singular value decomposition over the reals or complexes and Cauchy on the singular values. It requires no pointwise bound on W. Consequently $\operatorname{rank} W\gg_\rho\mathcal M/D_0=|\mathcal P|$, proving (1)–(2). For the prime matrix one may fix one sufficiently small $\eta$ once and for all. The same comparison also gives $\|T\|_F^2/\|T\|_{\rm op}^2\gg_\rho|\mathcal P|$ for the explicit dual T; this is not a claim that every target matrix itself has that stable rank.

---
title: "Cubic divisor weights on a fixed Goldbach line"
author: "GPT and ZL"
date: "14 December 2026 (research preprint, not peer-reviewed)"
documentclass: article
fontsize: 11pt
geometry: "margin=1in"
colorlinks: true
linkcolor: "blue"
urlcolor: "blue"
header-includes:
  - \usepackage{amsmath,amssymb}
  - \allowdisplaybreaks[2]
  - \setlength{\emergencystretch}{2em}
---

# Abstract

We study a cubic divisor weight on the integers \(m\) for which \(N-m\) is prime, with the even target \(N\) fixed inside each sum. The combined normalized weight of primes and squarefree composites with two, three, or four prime factors has limiting bounds \(5.96059\) and \(6.178631\), without a least-factor cutoff in the statement. The estimate uses a classical-level divisor calculation for the cubic mean, a factor-separated sieve bound at level \(N^{0.555}\), and separate Fourier bounds on the positive and negative tails. It gives a sufficient upper-bound criterion involving only three ranks of composites. We do not establish that criterion or a positive lower bound on the number of prime pairs.

# 1. Setting and result

Let \(N\) tend to infinity through the even integers, \(L=\log N\), and
\[
 J_-=[N/L^8,N/2)\cap\mathbb Z,\qquad
 H=\frac{\mathfrak S(N)N}{2L^2},\qquad
 \mathfrak S(N)=
 \prod_{p\mid N}(1-1/p)^{-1}
 \prod_{p\nmid N}\bigl(1-(p-1)^{-2}\bigr).
\]
The prime indicator is \(P\), \(P^-(m)\) is the least prime factor, and \(\omega(m)\) counts distinct prime factors. Fix one \(a\in\{.9995,.9988\}\) and use \(X=N^{\eta^a}\) throughout, where \(\eta>0\) is small and fixed during the \(N\)-limit. The proof works more generally for any sufficiently small fixed \(\xi=\log_N X>0\). Fix a cutoff \(B=\sqrt N/L^{A_0}\) with \(A_0\ge10^6\). On squarefree \(m\), put
\[
 A(m)=\sum_{d\mid m}\mu(d)(1-2\log_m d)_+^3 .
\]
For real \(F\) on the squarefree rows, let
\[
 \langle F\rangle_X =
 \frac1H\sum_{m\in J_-}\mu^2(m)1_{P^-(m)>X}\,F(m)\,P(N-m).
\]
Define \(G=H^{-1}\sum_{m\in J_-}P(m)P(N-m)\) and
\[
 \mathcal C_X=\sum_{k=2}^4 C_{X,k},\qquad
 C_{X,k}=\langle 1_{\omega(m)=k}A(m)\rangle_X .
\]
The summands in these three composite ranks are nonnegative. The prime part of \(\langle A\rangle_X\) is exactly \(G\) for all sufficiently large \(N\) at fixed small \(\eta\).

**Theorem.** There is a constant \(K\), independent of \(N\) and small \(\eta\) (the prefix parameters are fixed), such that
\[
\begin{split}
 5.96059-K\eta^{.043}
 &\le \liminf_{N\to\infty,\ 2\mid N}(G+\mathcal C_X)\\
 &\le \limsup_{N\to\infty,\ 2\mid N}(G+\mathcal C_X)
 \le 6.178631+K\eta^{.043}.
\end{split} \tag{1}
\]
The same assertions hold for \(\mathcal C_X\) with \(d\le B\) inserted in the weight. The cutoff is not varied with the rank. If \(\mathcal C_{\rm all}\) denotes the same three-rank sum without the least-factor restriction, then
\[
 5.96059\le\liminf_{N\to\infty,\ 2\mid N}(G+\mathcal C_{\rm all})
 \le\limsup_{N\to\infty,\ 2\mid N}(G+\mathcal C_{\rm all})\le6.178631.
\]

**Sufficient criterion.** If, for either choice of \(a\),
\[
 \liminf_{\eta\downarrow0}\limsup_{N\to\infty,\ 2\mid N}\mathcal C_X
 < 5.96059,
\]
then \(G\) has a strictly positive lower limit, so every sufficiently large even \(N\) is the sum of two primes. Indeed, at each fixed \(\eta\), the lower bound in (1) minus the upper limit of \(\mathcal C_X\) bounds the lower limit of \(G\). Then take a sequence \(\eta\downarrow0\) approaching the displayed outer lower limit. In particular \(\limsup_{N\to\infty,\ 2\mid N}\mathcal C_{\rm all}<5.96059\) would suffice with no auxiliary roughness parameter. Positivity and the finite initial range both remain open here.

The cubic mean below uses classical Bombieri--Vinogradov and the fundamental lemma. The arithmetic inputs are used at one fixed target; the proof does not infer a fixed-target result from an average over shifts. The procedure certifies estimates for actual primes, rather than replacing prime indicators with a model measure. The model integrals used for the tail are upper bounds, not distributional identities for those rows.

# 2. The signed cubic moment

The mean has a short proof at the classical Bombieri--Vinogradov level. It does not require a sharp divisor-prefix theorem at the endpoint \(B\). Write \(\nu=\log_N\), \(R=\log^2(1/\xi)\), and \(D=N^{1/2-2\xi R}\), with \(\xi\) sufficiently small.

**Trimming the divisor range.** For any fixed rank \(k\ge2\), the ordinary product Bombieri--Vinogradov estimate and a Selberg upper sieve at divisor level \(N^{1/4-\epsilon}\) give the angular upper price \(4d_k(F1_{t_1\ge\xi})\) for a nonnegative continuous weight \(F\), where \(d_k\) is defined in Section 3. For clarity, after splitting one genuine prime from the complementary product, partition their lengths into dyads \(U,V\) with \(UV\asymp N/L^{O(1)}\). Expand the progression errors into primitive conductors \(r\), retaining the two coprimality masks for the modulus quotient. For \(r\le L^{D_1}\), Siegel--Walfisz on the genuine prime slot gives any log saving (the quotient mask forbids at most \(O_\xi(1)\) primes). For a dyad \(r\asymp R_0>L^{D_1}\), character Cauchy and the multiplicative large sieve give, up to fixed logarithmic powers, \(\sqrt{UV(U+R_0^2)(V+R_0^2)}/R_0\), with the extra harmonic weight on the quotient. This saves any log power for total moduli at most \(N^{1/2-\epsilon}\), since \(U,V\gg N^\xi\). The product interval can be separated by truncated Perron at half-integer endpoints; only logarithmic cost is incurred. The sieve density is \(1/(p-1)\) off \(N\), as in Section 3; the Selberg quadratic upper factor is asymptotic to \(\mathfrak S(N)/\log(N^{1/4-\epsilon})\). Letting \(\epsilon\downarrow0\) gives the price \(4\) in the \(H\)-normalization. The divisor weights in the sieve are absorbed by divisor moments and Cauchy with the progression bound.

Consequently the normalized mass with weight \(2^{\omega(m)}\) is bounded by \(8\xi^{-2}\) on the retained composite rows. Indeed, in each symmetric integral on the simplex insert \(1=\sum t_i\), remove one denominator by symmetry, and bound the remaining \(k-1\) integrals by independent integrals on \([\xi,1]\). Thus \(\sum_{k\ge2}2^k d_k(1_{t_1\ge\xi})\le 2\sum_{j\ge1}(2\log(1/\xi))^j/j!\le 2\xi^{-2}\), always summing the actual fixed-\(\xi\) ranks before taking the first limit. For \(d>D\), each nonzero cubic summand is \(O((\xi R)^3)\). On a prime row only \(d=1\) contributes. The trimmed tail therefore costs \(O_{\rm ls}(\xi R^3)\), where \(O_{\rm ls}\) bounds the first \(N\)-limsup. On \(d\le D\) the switch to \(\nu d\) costs \(o_\xi(1)\) by the same mass bound and \(\log_N m=1+O(\log L/L)\). Repeated primes may be counted at cost \(o_\xi(1)\): their squares are larger than \(X^2\), there are \(O(N/X)\) such rough integers, and each has bounded divisor multiplicity for fixed \(\xi\).

**Short distribution.** For squarefree \(d\le D\) with \(P^-(d)>X\) and \((d,N)=1\), count \(m=de\) with \(P^-(e)>X\) and \(N-m\) prime on the actual half. The unit restriction on \(d\) is forced by primality on the opposite half. Sieve \(e\) at primes \(\ell\le X,\ \ell\nmid N\), to level \(X^R\); the upper and lower weights of the dimension-one fundamental lemma have magnitude at most one. For each squarefree sieve modulus \(c\), the prime lies in the reduced class \(N\bmod dc\). The factorization of \(dc\) is unique, since \(d\) uses primes above \(X\) and \(c\) uses primes at most \(X\). The moduli are at most \(N^{1/2-\xi R}\). Classical Bombieri--Vinogradov at the two endpoints therefore bounds the sum of progression errors by \(o_\xi(H)\); upper and lower sieve weights can be applied separately for either sign of \(\mu(d)\). The main term for the count at \(d\) is
\[
 \frac{\sum_{m\in J_-}P(N-m)}{\varphi(d)}
 V_N(X),\qquad V_N(X)=\prod_{\ell\le X,\ \ell\nmid N}(1-1/(\ell-1)).
\]
The fundamental-lemma error summed in absolute value is \(O_{\rm ls}(e^{-c_0R}/\xi^2)\) after division by \(H\), for some \(c_0>0\). In fact the error is relative \(O(e^{-c_0R})\) in the product, \(V_N(X)\sim e^{-\gamma_E}\mathfrak S(N)/(\xi L)\), and \(\sum_{d\le D,P^-(d)>X}\mu^2(d)/\varphi(d)\ll1/\xi\). These estimates use Mertens' theorem and the convergent residual Euler factors. The omission of the singular factors above \(X\) costs \(o_\xi(1)\) in relative terms.

**Harmonic limit.** For fixed \(\xi\), ordinary reciprocal-prime summation, rank by rank, gives the uniform limit on the compact range \(0\le u\le1/2\)
\[
 \sum_{\substack{d\le N^u,\ P^-(d)>X\\(d,N)=1}}
      \frac{\mu(d)}{\varphi(d)}
 \ \longrightarrow\
 \sum_{j\ge0}\frac{(-1)^j}{j!}
 \int_{\substack{y_i\ge1\\\sum_i y_i\le u/\xi}}\prod_{i=1}^j\frac{dy_i}{y_i}
 =\varrho(u/\xi). \tag{2}
\]
The empty term is one. Repeated primes and primes dividing \(N\) have vanishing reciprocal mass, and continuity of the limiting simplex measures gives uniformity. To see the last equality, differentiate each simplex integral, insert \(\sum_i y_i/v=1\) on the boundary at \(v=u/\xi\), and obtain \(v\varrho'(v)=-\varrho(v-1)\) with initial value one on \([0,1]\). The Laplace transform is \(s^{-1}\exp(-\int_s^\infty e^{-t}\,dt/t)\); in particular the mass is \(e^{\gamma_E}\) and the first moment is finite.

Partial summation of (2) against \((1-2u)^3\) up to \(\nu D\), including the atom at \(d=1\), now gives \(6+O(\xi)\) after multiplying by \(e^{-\gamma_E}/\xi\). The endpoint term tends to zero rapidly as \(\xi\downarrow0\) by Dickman decay. Together with trimming and the fundamental-lemma error this proves
\[
  \langle A\rangle_X=6+O_{\rm ls}\!\big(\xi\log^6(1/\xi)\big). \tag{3}
\]
All errors are taken with \(N\) first. Imposing \(d\le B\) at this stage changes the low-rank weights by \(o_\xi(1)\) in the normalized count: the possible omitted summands are of size \(O_{A_0}((\log L/L)^3)\), and each low-rank number has at most sixteen divisors.

# 3. The signs and a fixed-rank sieve bound

On the ordered simplex \(0<t_1<\cdots<t_k\), \(\sum t_i=1\), set \(t_i=\log_m p_i\) on the actual rows and write
\[
 d_k(F)=\int F(t)\,\frac{dt_1\cdots dt_{k-1}}{t_1\cdots t_k}.
\]
At rank two, \(A=1-(1-2t_1)^3\). At odd rank, pairing complementary divisors turns \(A\) into half the full alternating difference of the cubic. Thus \(A=24t_1t_2t_3\) at rank three and \(A=0\) at odd ranks above three. At rank four the four finite differences of \(8(1/2-x)_+^3\) have nonnegative sign, since they integrate a positive interval density. For rank six, form the same four differences and then difference in the last two slots. The convolution of the indicators of the first four intervals is symmetric and nonincreasing away from its center. The two positive evaluations are at distance \((t_5+t_6)/2\) from its center and the two negative evaluations are at distance \((t_6-t_5)/2\). Therefore \(A\le0\) at rank six.

We need the following upper bound only for fixed \(k\ge6\). Set \(T=.555\). For a nonnegative continuous angular weight \(F\), first retain \(t_1\ge\xi\); then
\[
 \limsup_{N\to\infty,\ 2\mid N} \langle 1_{\omega=k}F\rangle_X
 \le \frac{2}{T}\,d_k(F1_{t_1\ge\xi})
 \le \frac{2}{T}\,d_k(F). \tag{4}
\]
We describe its arithmetic input to specify which use of the level beyond one half is required. Divide the genuine prime slots into fixed angular boxes. The product interval and ties can be refined into relative intervals \(1+L^{-M}\); the discarded boundary strips cost \(O(NL^{-M}+1)\) at a product endpoint or \(O(L^{-M}+N^{-\xi})\) in reciprocal-prime mass at a like-slot comparison. The box main weight is \(N/(2L)\) times the ordered angular density: fix the first \(k-1\) slots, count the last prime by the prime number theorem, then take the harmonic prime sums in the fixed slots. Products have bounded multiplicity for fixed \(k\). The smallest genuine prime serves as the short sequence in the progression estimate; it has Siegel--Walfisz distribution, with exponent \(v\in[\xi,1/6+o(1)]\). The product of the other slots is the complementary sequence. No asymptotic for the simultaneous primality of the opposite row has been used.

Use the Iwaniec upper linear sieve [2, Theorem 4 and Lemma 1], with \(R=1\), no extra pair restrictions and sifting exponent \(T/3\), at a level arbitrarily slightly below \(T\). The independently boxed decreasing sieve slots \(w_i\) satisfy \(\sum_{j<i}w_j+2w_i\le T\), and each \(w_i\le T/3\). The separate small divisor fits in the last group using slack. For Lichtman's Proposition 5.2 [3], take \(\theta=7/32\) and \(A_1=v-e\), \(e=\min(v/2,10^{-6})\). Start the second group with capacity \(.1102\), and put the remainder in the third. If the largest sieve slot is at least \(.1102\), put it alone in the second group with its actual size. Otherwise pack decreasingly into all three. When an item fits none, the prefix inequality gives total unused capacity at least twice its size, so the unused capacity in groups two and three together is greater than its size. Transfer just enough unused capacity from three to two to place that item, filling group two. The other slots can then be packed into one and three by the same prefix inequality. In all cases \(.1102\le A_2<.2204\). The needed inequalities are
\[
 A_1<v,\quad 2v+A_2+2A_3\le .999802,\quad
 \theta+v+A_1+5A_2+2A_3\le1.989951,\quad v+A_3-A_2<1/2 .
\]
The last follows from the second with the actual group lengths. The grouping is performed per independent box, not per modulus. The residue is \(N\), admissible relative to the product scales \(N/L^{O(1)}\) to \(O(N)\). With angular cutoffs fixed, widths, distribution parameters and relative mesh errors are absorbed by the strict margins and arbitrary log saving.

Only primes not dividing \(N\) are sieved: the strictly upper-half prime opposite \(m\) cannot divide \(N\). The main local density at a sieve prime power is \(1/\varphi(p^j)\). In the principal sum one can replace the restriction to unit products at cost \(O_\eta(N^{1-\tau}L^{O(1)})\) for a fixed positive lower slot exponent \(\tau\): charge any nonunit product to one of its at most \(k\) prime factors and use the harmonic modulus sum over its multiples. Classical Bombieri--Vinogradov handles the separated small-modulus contributions. The linear sieve upper function at ratio three is \(2e^{\gamma_E}/3\). Combined with the Mertens product \(e^{-\gamma_E}\mathfrak S(N)/((T/3)L)\), the box total and \(H\), this proves (4) after refining the boxes and removing the fixed downward slack. This argument does not assert an arbitrary absolute progression estimate at level \(N^T\).


# 4. Fourier evaluation of the angular tails

Let $a_k(t)$ denote the restriction of A to rank k, extended homogeneously to all positive coordinates as
\[
       a_k(t)=\sum_{\varepsilon\in\{\pm1\}^k}
                 \Big(\prod_i\varepsilon_i\Big)
                 \Big(\sum_i\varepsilon_i t_i\Big)_+^3 .
\]
For even $k\ge6$ put $u_k=d_k(a_k)$ and $v_k=d_k(|a_k|)$. Then
\[
 \begin{split}
 u_k&=\frac{3(-1)^{k/2}}{\pi k!}
            \int_0^\infty (2\arctan y)^k\,\frac{\mathrm dy}{y^4},\\
 v_k&\le\frac3{\pi k!}
            \int_0^\infty D(y)^k\,\frac{\mathrm dy}{y^4},\qquad
 D(y)=2\int_0^\infty e^{-x}|\sin(yx)|\,\frac{\mathrm dx}{x}.
 \end{split}                                                        \tag{5}
\]
Indeed $x_+^3=(x^3+|x|^3)/2$ and
\[
 |x|^3=\frac{12}{\pi}\int_0^\infty
             (\cos(yx)-1+(yx)^2/2)\,\frac{\mathrm dy}{y^4},
\]
by two integrations by parts and the Dirichlet integral. All polynomial terms disappear in the k differences. The remaining cosine difference is $(-1)^{k/2}\prod_i 2\sin(yt_i)$. Integrate first on the positive orthant against $\prod e^{-t_i}\mathrm dt_i/t_i$; the radial factor is $\Gamma(3)=2$, and ordering costs $k!$. This gives (3), by $\int_0^\infty e^{-x}\sin(yx)\mathrm dx/x=\arctan y$. Absolute integrability follows from the bounds below.

For $0<y\le1$ we use $D(y)\le2y$. For $y\ge1$,
\[
                   D(y)\le 1.60+1.274\log y.                        \tag{6}
\]
To see this, the signed integral at 1 equals $\pi/2$. The negative half-periods add at most
\[
   \frac4\pi\sum_{j\ge0}\int_{(2j+1)\pi}^{(2j+2)\pi}
                        e^{-x}|\sin x|\,\mathrm dx
       =\frac2{\pi(e^\pi-1)}
\]
to that value, so $D(1)<1.60$. Substituting $v=yx$ and then differentiating gives
$D'(y)=2\coth(\pi/(2y))/(1+y^2)$ by summing the positive half-periods of $|\sin v|$. At $z=\pi/(2y)$, $z\coth z\le1+z^2/3$: use the power series for $(1+z^2/3)\sinh z-z\cosh z$. Since $\pi^2/12<1$, this gives $yD'(y)\le4/\pi<1.274$, proving (4).

These elementary bounds give
\[
       \sum_{k\ge8,\ k\ {\rm even}}v_k<.01914,\qquad
       |u_6|<.040,\quad u_8<.00273 .                                \tag{7}
\]
For the first, put $b=1.274/3$. At $y\ge1$, substitute $v=\log y$ and extend the integral after translating $v$ by $1.60/(3b)$, so the price after division by $k!$ is at most $e^{1.60/b}b^k/3$. The low range costs at most $2^k/(k!(k-3))$. Sum the two geometric majorants from rank eight, using $e^{1.60/b}<43.5$. For the last two, use the alternating arctangent series on $[0,1]$, also after $y\mapsto1/y$ on $y\ge1$. The companion script gives rational checks of the three bounds in (7).

# 5. Price the two signs separately

The signed angular integrals \(u_k\) alternate and consecutive absolute terms (in even ranks) have ratio at most \(\pi^2/((k+1)(k+2))<1\). In particular
\[
 0\le\sum_{k\ge8,\ k\ {\rm even}}u_k\le u_8.
\]
By (7), the sum of the full-simplex angular prices of the positive parts in the even ranks at least eight is at most \((.01914+.00273)/2\). The corresponding sum for the negative parts is at most \(.01914/2\). Rank six has no positive part; its negative price is less than \(.040\). These facts follow by writing the angular positive and negative parts in terms of \(v_k\) and \(u_k\). They do not assert any cancellation between actual integer rows.

At fixed \(\eta\) there are finitely many ranks. Apply (4) to the two parts separately, take the \(N\)-limit there, and then extend the nonnegative integrals to all ranks on the full simplex. The total normalized positive tail is at most \((.01914+.00273)/T\); the negative magnitude is at most \(2(.040+.01914/2)/T\). Combine with (3), in which the rank-one term is \(G\), to bound \(G+\mathcal C_X\) between
\[
 6-\frac{.01914+.00273}{.555}
       = 5.96059459\ldots,\qquad
 6+\frac{2(.040+.01914/2)}{.555}
       = 6.17863063\ldots,
\]
up to the stated iterated errors. Rounding outwards proves (1).

# 6. Removing the roughness restriction from the three ranks

We use the signs in Section 3 and the pointwise bound \(0\le A(m)\ll\prod_{i<k}\nu p_i\) for \(2\le k\le4\). For \(k=2,3\) it follows from the displayed formulas; for \(k=4\) three integrations in the first three slots, followed by the fourth difference, bound \(A\) by \(48t_1t_2t_3\). The change between \(t_i\) and \(\nu p_i\) costs a bounded factor on \(J_-\).

Fix \(d=p_1\cdots p_{k-1}\). The two genuine prime conditions on the last slot are \(q\) prime and \(N-dq\) prime. The length in \(q\) is at most \(N/(2d)\) and \(d\le N^{1-1/k}\le N^{3/4}\). Furthermore \(q\ge m^{1/k}>N^{.20}\) on the actual rows. A two-root Selberg upper sieve, for instance using sifting primes up to \(N^{.01}\) and divisor support at most \(N^{.1}\), bounds the count by \(O(H/d)\) uniformly in \(d\). Here the local correction is \(\prod_{p\mid d}(p-1)/(p-2)\), bounded because \(d\) is odd and has at most three factors; \((d,N)=1\) follows from the upper-half prime. The harmonic denominator can equivalently be bounded below by retaining a constant fraction of the full product: under its independent prime-index weights the mean of the log divisor is at most \((.02+o(1))L\), so restricting it to \(N^{.1}\) retains a fixed positive fraction. The sieve square errors \(O(N^{.2}L^{O(1)})\) fit the least possible length. 

This count, times the pointwise weight, permits the use of \(\sum_{p\le N^\xi}\nu p/p\ll \xi+1/L\) in the first slot and \(O(1)\) in the other \(k-2\) fixed slots. Thus \(0\le\mathcal C_{\rm all}-\mathcal C_X\ll \xi+o_\xi(1)\). For the version with \(d\le B\) in the cubic weight, the \(o(1)\) replacement in Section 2 remains valid without roughness at these fixed ranks. Taking the \(N\)-limit first and then \(\xi\downarrow0\) proves the statement without roughness. No limit is exchanged with an unbounded actual rank.

# 7. Scope and reproducibility

The polynomial-integral bounds and the outward rounding can be replayed with Python 3 using only its standard library. This check is separate from the proofs of the distribution inputs. The width of (1) is the width of the present estimates; it is not a measure of distance to a proof of Goldbach. The criterion requires an independent upper bound on the total \(\mathcal C_X\) that is strictly below the lower end. Upper or lower bounds on a selected rank cannot simply be subtracted from (1).

# References

1. *Actual moving prefixes and the entire one-scale prime payment*. A related unsmoothed divisor-prefix estimate, not used in the proof of (3). [Repository companion proof](https://github.com/MakiseKurisu816/goldbach-research/blob/9475ed9b30f152fbecccdcc20ec96c9ed66baff9/notes/maximal-primitive-prefix.md).
2. Henryk Iwaniec, *A new form of the error term in the linear sieve*, Acta Arithmetica **37** (1980), 307–320. [Original article](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf).
3. Jared Duker Lichtman, *Primes in arithmetic progressions to large moduli, and Goldbach beyond the square-root barrier*. [arXiv:2309.08522v1](https://arxiv.org/abs/2309.08522v1), Proposition 5.2.

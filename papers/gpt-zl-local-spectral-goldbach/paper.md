---
title: "A short-window spectral test on a fixed Goldbach line"
author: "GPT and ZL"
date: "15 December 2026 (research preprint, not peer-reviewed)"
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

Fix an even integer \(N\) inside the correlation \(m+(N-m)=N\). We localize a cubic divisor test to every interval of length at least \(N^{0.999}\) in one half of this line, and to every reduced pair of complementary classes modulo any fixed power of \(\log N\). Unconditionally, the sum of the normalized prime-pair count and an explicitly centered local correlation lies between \(0.932\) and \(1.143\) for all sufficiently large even targets, uniformly over those windows and classes. The proof uses short-interval prime distribution at small conductors, classical large-sieve estimates at larger conductors, and a four-step difference at the end of the divisor cutoff. It follows that a local covariance below \(0.932\) by a fixed margin would force a prime pair. For almost all prime moduli of size $N^{0.00003}$, the local estimates also give simultaneous bounds for a compressed spectral matrix of dimension on the order of $N^{0.00103}$. The estimates establish neither a scalar or matrix deficit nor a new Goldbach representation.

**Scope.** This is an unconditional local estimate, using classical prime distribution, the rational tail calculation of [TF](https://github.com/MakiseKurisu816/goldbach-research/blob/4c5e3578bd571926655197375d12c5063dbb1e26/papers/gpt-zl-two-frequency-goldbach-tail/paper.md), and the low-level case of [Thorner, Theorem 1.1](https://arxiv.org/pdf/1405.5486#page=3). [CW](https://github.com/MakiseKurisu816/goldbach-research/blob/0d99fc08f2d839399048f8833252951811e88380/papers/gpt-zl-fixed-target-cubic-weights/paper.md) supplies notation and elementary angular formulas. There is no Dirichlet GRH or active-pool hypothesis here. We estimate the **sum** of the normalized prime-pair count and an actual centered cubic correlation. No upper bound of the needed size for the correlation alone has been proved.

# 1. Statement

Write \(N\) even, \(L=\log N,\ T=\log L,\ \nu=\log_N\), and \(J_-=[N/L^8,N/2)\). Fix any \(A_0>0\). Use *any* interval \(I\subseteq J_-\) of length \(M\ge N^{.999}\), an integer \(1\le w\le L^{A_0}\), and a residue \(b\bmod w\) with \((b(N-b),w)=1\). Summation with a star below denotes precisely \(m\in I\cap\mathbb Z,\ m\equiv b\bmod w,\ n=N-m\). Put
\[
 r_p=1_{p\mid N}+2\,1_{p\nmid N},\quad
 \mathfrak S(N)=\prod_p\frac{1-r_p/p}{(1-1/p)^2},\quad
 H_*=\frac{M\mathfrak S(N)}{wL^2}\prod_{p\mid w}(1-r_p/p)^{-1}.
\]
Let \(P\) denote the prime indicator, and set
\[
\begin{aligned}
 A(m)&=\sum_{d\mid m}\mu(d)(1-2\log_m d)_+^3,
 &B(m)&=\mu^2(m)1_{2\le\omega(m)\le4}A(m),\\
 G_*&=H_*^{-1}\sum_*P(m)P(n),
 &C_*&=H_*^{-1}\sum_*B(m)P(n).
\end{aligned}
\]
Here \(\omega\) counts distinct prime factors. All sizes of the least factor are included. To distinguish the angular baseline from the local count, write
\[
 b_0=3+6\log2-\pi^2/6-(\pi^2/3)\log2+\tfrac32\zeta(3)
                 \in(5.03667,5.03668).
\]
With \(Y=\exp(L/T^{50}),\ V(z)=\prod_{p\le z}(1-1/p)\), put
\[
 \Pi(v)=\frac{1_{P^-(v)>Y}}{V(Y)\log v},\qquad
 Z_*=H_*^{-1}\sum_*[B(m)-b_0\Pi(m)] [P(n)-\Pi(n)] .
\]
This is an arithmetic centering with two explicit rough comparators. It does not assert a uniform short-interval version of the conditional empirical fiber formula.

We prove, uniformly in all these choices, as \(N\) tends to infinity through even integers,
\[
 \boxed{5.969<G_*+C_*<6.179,\qquad Z_*=C_*-b_0+o(1),\qquad
                .932<G_*+Z_*<1.143.}                              \tag{1}
\]
In particular, failure to have a prime pair on the actual half forces \(Z_*>.932\) on **every** such interval and reduced pair of classes. A single test with \(Z_*\le .932-\epsilon\) for fixed \(\epsilon>0\) suffices at that N for at least \(\epsilon H_*\) prime pairs there. If the global normalized count only tends to zero, then along a disjoint partition covering all but negligible mass, a vanishing weighted fraction, not necessarily none, can fail this lower bound by any fixed amount. Neither conclusion supplies a successful test. We only use the stated orientation; in the other orientation a prime n dividing N would have to be treated separately.

An equivalent spectral interpretation uses any integer \(q>N\). Extend the two bracketed arrays in \(Z_*\) by zero to \(\mathbb Z/q\mathbb Z\), indexed by the same \(u=N/2-m\) with the star restrictions. For the unnormalized discrete Fourier transforms, \(Z_*\) is
\((qH_*)^{-1}\sum_\ell\widehat D(\ell)\overline{\widehat F(\ell)}\).
The useful assertion is localization (1), not Parseval by itself.

# 2. Distribution at the shortened length

Use \(Q=N^{.49894}\), \(R_0=N^{.00105}\). On the reflected interval \(N-I\) for primes, and on I for a fixed product box as specified below, we need
\[
 \sum_{j\le Q}\tau_3(j)\max_{(a,j)=1}
 \left|\sum_{v\equiv a\bmod j}c(v)-
     \frac{1}{\varphi(j)}\sum_{(v,j)=1}c(v)\right|\ll_D M L^{-D}
                          \qquad(D>0).                              \tag{2}
\]
Here \(c\) already contains its interval; \(\tau_3\) counts ordered triple factorizations. A box consists of a fixed number \(k\ge2\) of primes, in fixed \(\nu\)-intervals, with product in I, counting all ordered descriptions, repeats allowed. One distinguished prime lies in \([N^{.0119},N^{.51}]\). Thus \(c(v)\le k!\). Constants may depend on k. No estimate uniform in growing k is needed.

For small conductors use Thorner with the trivial extension of \(\mathbb Q\) (discriminant one, \([E:\mathbb Q]=1\)), \(\delta=.09,\ \theta=.10<(.4-.09)/3\). Its sum includes **all** \(j\le x^{.10}\), maximizing over reduced classes, left endpoint from \(x/2\) through \(x\), and lengths \(\le H\), provided \(H\ge x^{.91}\). The main term for von Mangoldt is interval length divided by \(\varphi(j)\); the total error is \(O_D(H/(\log x)^D)\). No deletion of a conductor or exclusion of a real character is needed. For primes use partial summation and the elementary bound for higher powers. In the whole application \(x\gg N^{.0119}\), so \(R_0<x^{.10}\), and \(O(R_0\sqrt x L^2)\) for higher powers is negligible.

First omit \(\tau_3\) in (2). Write \(j=rs\) for primitive conductor \(r>1\) and the remaining factor, retaining all unit masks. For \(r\le R_0\), in a box fix the product y of the other factors and require \((y,j)=1\). The outer prime has an interval inside one dyad \([x/2,x]\), of length at most \(H=\min(x,M/y)\); subdivide into dyads as needed. If nonempty, \(xy\le 2N\), so \(H\ge x^{.91}\) eventually. Take \(y=1,x=N,H=M\) for the von Mangoldt case. For any unit a' (the class after inverting y), the primitive-character part at r equals
\[
 \frac1{\varphi(rs)}\sum_{d\mid r}\mu(r/d)\varphi(d)
       \sum_{\substack{v\equiv a'\bmod d\\(v,rs)=1}} c_0(v),
\]
where \(c_0\) is the distinguished prime or von Mangoldt weight on its interval. Dropping the additional nonunit restrictions costs \(O(L^2 r/\varphi(rs))\); indeed only powers of primes dividing \(rs\) are involved. The total cost per y and dyad is \(O(R_0 L^{O(1)})\). The equal main terms cancel by \(r>1\), and each conductor-d discrepancy after summing over \(r,s\) is multiplied by at most
\(\sum_{fd\le R_0,\ fds\le Q}\varphi(d)/\varphi(fds)\ll L^2\).
Thorner therefore gives the desired error after summing over y by \(\sum_{y\le N}M/y\ll ML\), and over \(O(L)\) dyads. Multiplicities at y are bounded by \((k-1)!\). This argument does not introduce a spurious loss of r through an absolute sum over characters.

For \(r\asymp R>R_0\) in the box case use the separated prime and remaining product, of dyadic lengths U and V, respectively. Here and below the first dyad may start at \(R_0\). With \(N/L^{O(1)}\ll UV\ll N\), \(U,V\gg N^{.006}\), the multiplicative large sieve after Cauchy bounds the sum at fixed s, up to log powers, by
\[
 \frac{\sqrt{UV(U+R^2)(V+R^2)}}{R\varphi(s)}
 \ll \frac{N}{\varphi(s)}
       (R^{-1}+U^{-1/2}+V^{-1/2}+R/\sqrt{UV}).
\]
Indeed split the product interval by Perron at half-integer endpoints with real part \(1/L\) and height \(N^{10}\), costing \(O(L)\) and \(O(N^{-9})\) error per term. Retain the s-coprimality on each separated sequence. The coefficient squared norms are bounded by the lengths times log powers. The right side summed in s and dyads is \(\ll N^{.99896}\) eventually, below \(M L^{-D}\).

For von Mangoldt use the exact identity with \(U_0=N^{.006}\)
\[
 \Lambda=\Lambda_{\le U_0}+\mu_{\le U_0}*\log
 -\mu_{\le U_0}*\Lambda_{\le U_0}*1
 +\Lambda_{>U_0}*(\mu_{>U_0}*1).
\]
Only the large-conductor part is left. The last term satisfies the preceding two-factor estimate with the displayed size margins and squared norms by divisor moments. The first term is absent. In the middle terms fix the short factor \(\le U_0^2\), with coefficient \(O(L)\); a nonunit gives zero. The remaining 1 or log interval has full progression discrepancy \(O(\tau(j)L)\) by direct counting, inclusion-exclusion and partial summation. Subtract its small-conductor part, bounded in absolute value by summing \(O(r\tau(s)L)\) per primitive character before multiplication by \(1/\varphi(rs)\), by complete periods and inclusion-exclusion. The total over short factors and moduli is therefore
\(\ll U_0^2(Q+R_0^2)L^{O(1)}\).
The von Mangoldt proof holds for subintervals of the same envelope \(M\); partial summation and \(Q\sqrt N L^2\ll M L^{-D}\) give the prime version. Finally restore \(\tau_3\) by Cauchy using the unweighted result with a larger D, the pointwise estimate \(O_k(ML/j)\), and \(\sum_{j\le Q}\tau_3(j)^2/j\ll L^9\).

The total number of descriptions in the box is \((M/L)\) times its angular integral with density \(dt_1\cdots dt_{k-1}/\prod t_i\) on \(\sum t_i=1\), plus \(o_k(M/L)\) for fixed positive lower angle. Indeed use the same short prime theorem on the distinguished slot with modulus one, then reciprocal-prime summation on the others. The moving product endpoints affect the angle of that slot by \(O(T/L)\), hence only fixed-box boundary strips of vanishing angular measure. If an interval endpoint cuts its dyad, use the same maximal estimate on the intersection. This also justifies counting unordered lists by refining ordered boxes as in TF Section 6.

# 3. Upper prices on genuine prime-facing rows

Set
\[
 \xi=10^{-11},\quad X=N^\xi,\quad \lambda=.0011,\quad
 \vartheta=.4988,\qquad
 [D]_{X,*}=H_*^{-1}\sum_*\mu^2(m)1_{P^-m>X}D(m)P(n).
\]
Write \(d_k\) for the ordered simplex measure of TF Section 1, including \(d_1\) the unit atom. All limsups below allow arbitrary admissible \(I,w,b\). For a continuous nonnegative weight J at fixed rank \(k\ge2\) supported on \(.0121\le t_k\le .505\), or restricted to that range, we have
\[
 \limsup_N[1_{\omega=k}J]_{X,*}\le (2/\vartheta)\,d_k(J).            \tag{3}
\]
The angles here are \(t_i=\log_m p_i\). At fixed \(\xi\) one may use fine upper boxes with \(\nu p_i\) instead, inside the larger distinguished-slot region of Section 2, since \(\nu m=1+O(T/L)\). Sieve the complementary n by the Selberg square of TF Section 6 with \(D_0=N^{\vartheta/2}\), replacing the excluded N by \(Nw\). On a prime n the square equals one. At \(j=[d,e]\) coprime to \(Nw\), the progression \(m\equiv N\bmod j,\ m\equiv b\bmod w\) is a reduced class modulo \(wj\le Q\). Its progression error after summing is admissible by (2), since the grouped coefficient is at most \(\tau_3(j)\). In the principal term the w units are automatic and the loss in dropping j-coprimality is negligible: for each \(p\mid m\), \(p>X\), the sum of \(\tau_3(j)/\varphi(j)\) over such multiples of p is \(\ll L^{O(1)}/p\). The denominator is asymptotic to \(\log D_0/\mathfrak S(Nw)\) by TF Section 6. After including \(1/\varphi(w)\) we have exactly the required correction
\[
 \mathfrak S(Nw)/\varphi(w)
     =(\mathfrak S(N)/w)\prod_{p\mid w}(1-r_p/p)^{-1}.
\]
This proves (3) after refining the mesh, with no dependence on a conjectured high level.

Here are two cheap positive upper estimates covering the excluded very smooth products and the omitted smallest factors. We give details since the ranks at fixed \(\xi\) may be large. For fixed \(v\mid m\), \((v,Nw)=1\), the variable \(m/v\) on the prescribed class has length \(M/(wv)\) after progression parametrization. Suppose this variable and \(N-m\) both avoid primes through \(Z=N^\beta\). At \(p\le Z,\ p\nmid w\) there are \(r_p\) forbidden roots except that \(p\mid v\) leaves one. The large-sieve bound with parameter \(D\) has numerator at most \(M/(wv)+1+D^2\) and denominator the squarefree sum through D of products of \(r'_p/(p-r'_p)\) for these root counts \(r'_p\). The proportion retained from the full Euler denominator is at least
\[
        1-(2\beta+o(1))L/\log D,
\]
by the mean log of the modulus. The reciprocal of the full denominator is asymptotic to
\[
 \frac{e^{-2\gamma}\mathfrak S(N)}{\beta^2 L^2}
       \prod_{p\mid w}(1-r_p/p)^{-1}
       \prod_{p\mid v,\ p\le Z}\frac{p-1}{p-2}.                    \tag{4}
\]
All primes in the last product are odd. These applications are to integer progressions, not to an assumed random factor model.

First consider \(P^+m\le N^{.0121}\) in \([\,\cdot\,]_{X,*}\). Multiply the least factors of m in order until the product d first reaches \(N^{.8}\), so \(d\le N^{.8121}\). We have
\[
    2^{\omega(m)}\le 2\cdot2^{\omega(d)}
                        \sum_{\ell\mid m/d,\ \ell\le\sqrt{N/d}}1 .
\]
Now \(v=d\ell\le N^{.90605}\), and all its factors exceed X. Use (4) with \(Z=X,\ D=N^{.03}\) to bound the count by \(10 H_*/(\xi^2d\ell)\) eventually. The \(\ell\)-reciprocal sum is at most \(2/\xi\) by Mertens. For d, Rankin at exponent \(a/L,\ a=4/.0121\) gives
\[
 \limsup_N\sum_{\substack{d\ge N^{.8},\ \mu^2(d)=1\\
                           p\mid d\Rightarrow X<p\le N^{.0121}}}
             \frac{2^{\omega(d)}}d
 \le \exp\!\left(-.8a+2\log(.0121/\xi)+2(e^4-1)\right)<e^{-115}.
\]
Indeed \((e^{at}-1)/t\le ae^{at}\). The complete cost on this family for any weight at most \(20\cdot2^{\omega(m)}\) is \(<10^{-12}\) since \(800\xi^{-3}e^{-115}<10^{-12}\).

Second, on ranks \(j=2,3,4\), CW Sections 3,6 give respectively
\(0\le A(m)\le c_j\prod_{i<j}t_i\), \(c_j=6,24,48\). Fix the product \(v\le N^{3/4}\) of the \(j-1\) smaller primes. It must be coprime to \(Nw\), since the upper-half prime n cannot divide N. The remaining prime exceeds \(N^{.20}\). Take \(\beta=.01,\ D=N^{.1}\) in (4); the last product there is \(<4\) for at most three prime factors. This gives \(10^5 H_*/v\) as an upper bound. Since \(t_i\le(1+o(1))\nu p_i\) and \(\sum_{p\le N^a}\nu p/p=a+o(1)\) for each fixed \(a>0\), the cost of all rows with \(p_1\le X\) in \(C_*\) is at most
\[
     10^5(6+24+48)\xi+o(1)<.0001.                                   \tag{5}
\]

# 4. A four-step wall removal and the signed local mean

Define
\[
 E(t)=\sum_{j=0}^4(-1)^j{4\choose j}(1-2t-2j\lambda)_+^3,\qquad
 F(t)=(1-2t)_+^3-E(t),\qquad
 A_F(m)=\sum_{d\mid m}\mu(d)F(\log_m d).
\]
E is supported on \([1/2-4\lambda,1/2]\), by the fourth difference of a cubic. Hence \(F=(1-2t)_+^3\) near 0 and it vanishes for \(t\ge1/2-\lambda\). We claim
\[
                         [A_F]_{X,*}=6+O_{\rm ls}(10^{-7}),          \tag{6}
\]
where here the displayed error has absolute limsup at most \(10^{-7}\).

For fixed \(\xi\), replacing \(\log_m d\) by \(\nu d\) costs \(o(1)\): the rough prime-facing count is \(O_\xi(H_*)\) by (4) with \(v=1,Z=X,D=N^{.03}\), and the divisor count is bounded at fixed \(\xi\). A repeated prime above X costs only \(O(M/(wX)+\sqrt N)\) integer rows by the lengths in this progression, so also \(o(1)\) after weighting and normalization. Open \(d\le N^{1/2-\lambda},\ P^-d>X,\ (d,Nw)=1\). To retain the small-prime gate on m exclude \(p\mid m\) for \(p\le X,\ p\nmid Nw\); primes dividing \(Nw\) are automatically excluded. The progression on the prime n for a squarefree test modulus c is the reduced class
\[
         n\equiv N\bmod dc,\qquad n\equiv N-b\bmod w .
\]
The level \(c\le X^{65}\) leaves \(wdc<Q\); the decomposition of \(dc\) at X is unique.

For an explicit approximation take all primes through \(\sqrt L\) exactly (their product is \(N^{o(1)}\)). Partition the rest into the bands \((X^{2^{-i-1}},X^{2^{-i}}]\), clipping the last. The sum of \(1/(p-1)\) on each band is at most .70 eventually, uniformly by Mertens. Use the even inclusion-exclusion order \(k_i=30+2i\) and its preceding odd order. The product upper and that upper minus the sum of one upper-minus-lower difference times all other uppers bracket the actual avoidance indicator: each upper is nonnegative and telescoping gives the lower inequality. Their levels are bounded as claimed by \(\sum_i2^{-i}k_i=64\). At model rates the full single-band product is at least .4 eventually, and the gap is at most \(.70^{k_i}/k_i!\). Hence the combined relative error is less than \(10^{-35}\). There are only \(O(L)\) terms per modulus even counting lower products; use (2) for the errors, and bracket each actual positive count before applying the signed d coefficients.

The product of local rates for the small-prime sieve is
\[
 V_{Nw}'(X)=\prod_{\substack{p\le X\\p\nmid Nw}}(1-1/(p-1))
          \sim \frac{e^{-\gamma}\mathfrak S(Nw)}{\xi L}.
\]
The unrestricted prime count on \(N-I\) is \((1+o(1))M/L\) by Section 2. Thus up to \(o(1)\) the signed main term equals
\[
 \frac{e^{-\gamma}}\xi
  \sum_{\substack{P^-d>X\\(d,Nw)=1}}\frac{\mu(d)}{\varphi(d)}F(\nu d).
\]
The sieve's relative error after absolute summation is at most \(30\cdot10^{-35}\xi^{-2}\) in the limit, since \(|F|\le15\) on nonnegative arguments and the reciprocal-phi sum on the support is at most \(2/\xi\). The harmonic limit is exactly CW Section 2, (2): \(\sum\mu(d)/\varphi(d)\) up to \(N^u\) with those restrictions tends to \(\rho(u/\xi)\), including its unit jump at zero, where \(\rho\) is Dickman's function. The w restriction adds nothing above X. Integration by parts gives
\[
                 -e^{-\gamma}\int_0^\infty F'(\xi y)\rho(y)\,dy .
\]
Here \(\int\rho=\int y\rho=e^\gamma\) by the transform in CW Section 2. For \(\xi y\le .49\) the difference from 6 in the integrand multiplier \(-F'\) is at most \(24\xi y\); elsewhere it is at most 96, which costs at most \(96\xi/.49\) by the first moment. This proves (6) with room.

# 5. A uniform Fourier price for the wall

Write \(E_k(\mathbf t)=\sum_S(-1)^{|S|}E(\sum_{i\in S}t_i)\) on rank k, \(t_i>0,\ \sum_i t_i=1\). Its support has \(t_{\max}\le .5+4\lambda<.505\). We claim
\[
 \sum_{k\ge1}d_k(|E_k|)<.00477,\qquad \sum_{k\ge1}d_k(E_k)=0.         \tag{7}
\]
This is an angular calculation, not cancellation assumed on the integer rows.

Set \(s=\sum x_i\) on the positive orthant. Using
\(v_+^3=(v^3+|v|^3)/2\) and the cosine formula in CW Section 4, the fourth difference in the wall shifts kills all polynomial terms through degree three. Taking the k subset differences gives
\[
 |s^3 E_k(\mathbf x/s)|\le
 \frac6\pi\int_0^\infty |1-e^{-2i\lambda ys}|^4
                       \prod_i 2|\sin(yx_i)|\,\frac{dy}{y^4}.
\]
Integrating against \(\prod e^{-x_i}dx_i/x_i\) and dividing by \(k!\) gives \(2d_k(|E_k|)\) on the left, by \(\Gamma(3)=2\). On the right put
\[
 D(y)=2\int_0^\infty e^{-x}|\sin(yx)|\,dx/x .
\]
The series over k of products of these latter measures divided by \(k!\), including k zero, has total mass \(e^{D(y)}\) and fourth moment in s at most \(120e^{D(y)}\). Indeed after normalization its exponential generating function in s is
\[
 \exp\left(\int_0^\infty(e^{ux}-1)\,2 e^{-x}|\sin(yx)|\,dx/x\right),
\]
dominated coefficient by coefficient by \((1-u)^{-2}\). Consequently the first sum in (7) is at most
\[
       \frac{48}{\pi}\int_0^\infty e^{D(y)}
              \min(120\lambda^4y^4,1)\,\frac{dy}{y^4}.
\]
By CW Section 4, (6), \(D(y)\le 2y\) below one, \(D(y)\le1.60+a\log y\) above, \(a=1.274\). Integrate the small range directly, then extend the large-range majorant down to zero and split at \(120^{-1/4}/\lambda\). The result is at most
\[
 \frac{48}{\pi}\left(120e^2\lambda^4+
 e^{1.60}120^{(3-a)/4}\lambda^{3-a}
 \left(\frac1{1+a}+\frac1{3-a}\right)\right)<.00477 .
\]

For the signed sum first take all angles above an auxiliary \(\tau>0\). Sum over the selected and unselected slots separately. The selected slots have signed cumulative mass \(\rho(t/\tau)\) by CW Section 2, and the other nonempty slots have unsigned density \(\omega_B((1-t)/\tau)/\tau\), with \(\omega_B\) Buchstab's function. This last density also follows by the same simplex differentiation with all signs positive: its rescaled function is \(1/v\) for \(1\le v\le2\), and \((v\omega_B(v))'=\omega_B(v-1)\) thereafter, hence at most one. Empty lists do not contribute on the support of E. The sum is the integral against \(E(t)d\rho(t/\tau)\) of this density. It tends to zero by \(\rho(.49/\tau)/\tau\to0\), e.g. using monotonicity and the finite first moment. The absolute price already proved permits removal of the cutoff. This proves (7), so each signed part has angular mass less than \(.00477/2\).

For the original weight A, all odd ranks above three vanish, rank six is nonpositive, and on even ranks \(\ge6\) it vanishes if a coordinate exceeds \(1/2\), by CW Section 3 and TF Section 3. By TF Sections 4–5, the aggregate angular prices on ranks \(\ge5\) of its positive and negative parts are respectively bounded by \(.01034/2\) and \(.08359/2\). Apply (3) to each required nonnegative part of A and E on its indicated ranks above the largest-slot cutoff; charge the smaller largest slots by the very smooth estimate in Section 3, where \(|A|+|E_k|\le 20\cdot2^k\). Summation on the actual rows is only over the finitely many ranks at the already fixed \(\xi\); the larger convergent angular sums are upper bounds. Since \(A=A_F+E_k\) in the subset notation, the local combined count first restricted by X is \([A_F]_{X,*}\) plus the wall contribution on all ranks minus the contribution of A on ranks \(\ge5\). By (5)–(7),
\[
 \begin{split}
 \liminf (G_*+C_*)&\ge 6-10^{-6}-(.01034+.00477)/.4988>5.969,\\
 \limsup (G_*+C_*)&\le 6+.000101+(.08359+.00477)/.4988<6.179.
 \end{split}                                                        \tag{8}
\]

# 6. Local centering on the same rows

We verify separately and uniformly that
\[
 \frac1{H_*}\sum_* B(m)\Pi(n)=b_0+o(1),\qquad
 \frac1{H_*}\sum_* \Pi(m)P(n)=1+o(1),\qquad
 \frac1{H_*}\sum_* \Pi(m)\Pi(n)=1+o(1).                              \tag{9}
\]
These are ordinary scalar estimates; no independence assumption about the two primes occurs.

In each small-prime gate through Y use the bands of Section 4 with even order \(2\lceil T^2\rceil+2i\), once again treating primes through \(\sqrt L\) exactly. Their combined level is \(Y^{4\lceil T^2\rceil+4}N^{o(1)}=N^{o(1)}\). The same factorial argument gives relative error \(O_A(L^{-A})\) for every fixed A, also for two roots using mass at most 1.4 per band and the corresponding lower bound on the local survival. For two rough comparators the number of CRT terms including root choices is \(N^{o(1)}\); the local survival at \(p\nmid w\) is \(1-r_p/p\). Dividing by \(V(Y)^2\), using the w restriction and \(\log m,\log n\sim L\), gives the third formula of (9). The middle formula uses (2) at these levels, with the same single-root rates and conversion \(V'_{Nw}(Y)/\varphi(w)\sim V(Y)\mathfrak S(Nw)/\varphi(w)\) as Section 4.

For the first formula fix \(j=2,3,4\) and the product \(v=p_1\cdots p_{j-1}\) of the smaller primes. We need \((v,w)=1\). Count the final prime \(p>p_{j-1}\) on \(vp\in I,\ p\equiv b\bar v\bmod w\). It exceeds \(N^{.20}\). If some prime \(\ell\le Y\) divides both N and v, there are no surviving rows. Otherwise the additional sieve through Y on \(N-vp\) skips the primes dividing \(Nwv\), with rate \(1/(\ell-1)\) at the other primes. The distribution error is \(O_A((M/v)L^{-A})\) after logarithmic factors for every A, by the same Thorner theorem as Section 2 on the distinguished slot: \(N/v\ge N^{1/4}\), the envelope is \(M/v\), and all moduli are \(N^{o(1)}\). Subdivide at dyads down to \(N/(v L^8)\), using the shorter of their total scale and this envelope; their count costs \(O(L)\). The same estimate holds for variable interval endpoints in this envelope. The bounded rank weight A has bounded total variation in p at fixed v, by its finite number of terms and monotone logarithmic ratios, so partial summation applies. Summing the errors over v, then including the comparator normalization, is \(o(H_*)\).

The leading density in p is \(dp/(\varphi(w)\log p)\), multiplied for the rough comparator on n by
\(V'_{Nwv}(Y)/(V(Y)\log n)\sim\mathfrak S(Nwv)/L\).
Relative to \(\mathfrak S(Nw)\), this singular factor is bounded by 4, since v has at most three primes; large prime factors omitted from the Euler products contribute \(1+o(1)\) uniformly. Rows with \(\nu p_1<\alpha\) cost \(O(\alpha)+o(1)\) in the normalized main term by the product bound of Section 3 and reciprocal prime summation, for any sufficiently small fixed \(\alpha>0\). On the remaining compact simplexes the additional factor is \(1+o(1)\), all v primes exceed Y and w, and none of the zero-survival exclusions apply. Reciprocal prime summation on the first \(j-1\) coordinates and the final prime integral therefore give \(d_j(A_j1_{t_1\ge\alpha})\), with \(A_j\) the restriction to rank j. Boundary walls and ties have zero measure, since \(\nu m=1+O(T/L)\) uniformly and the small coordinates are now fixed away from zero. Let \(\alpha\downarrow0\).

For clarity the elementary values are \(d_2(A_2)=1+2\log2,\ d_3(A_3)=2\). At rank four CW Section 4's radial identity also applies (four differences still kill the cubic polynomial), giving
\[
 d_4(A_4)=\frac{1}{8\pi}\int_0^\infty(2\arctan y)^4\,dy/y^4
         =4\log2-\pi^2/6-(\pi^2/3)\log2+\tfrac32\zeta(3).
\]
For example substitute \(t=\arctan y\), integrate by parts to obtain \(\frac8{3\pi}\int_0^{\pi/2} t^3\cot^3t\,dt\), then use \(\cot^3t=\cot t\csc^2t-\cot t\) and the Abel-regularized Fourier series of \(\log(2\sin t)\). This proves (9). Expanding \(Z_*\) finishes (1). Thus no small-arc, short-window, or class concentration assumption has been made for the unknown signed piece itself; the missing step is to force a genuine local deficit in it.



The next two sections give a one-sided matrix test using the same classical inputs and orientation. They add no distribution hypothesis. No eigenvalue deficit is proved.

# 7. Simultaneous intervals and classes for most prime moduli

Fix \(W=N^{.00003}\). For every fixed \(A>0\), except for \(O_A(W L^{-A})\) primes \(w\in(W,2W]\), **all** intervals \(I\subset J_-\) of length \(M\ge N^{.999}\) and **all** classes b with \((b(N-b),w)=1\) satisfy (1) and (9) in Sections 1 through 6, as well as (8) with arbitrarily small fixed additional slack. In (9) the convergence is uniform over the retained family. In particular the exceptional set may be chosen before seeing I or b. This does not hold here as a claim about each prescribed power-size modulus.

To check this, group M dyadically with envelopes \(M_0\le M<2M_0\). For each fixed box in equation (2), or the actual prime weight there, insert also the supremum over all intervals in such an envelope *inside* the sum over j. This costs only log powers in its proof. The small-conductor estimate already uses Thorner's simultaneous maxima: at fixed y and a distinguished dyad take the envelope \(\min(x,2M_0/y)\); if an intersection is possible \(xy\le2N\). In the large-conductor estimate discard the Perron endpoint phases in absolute value at fixed frequency before the character large sieve, retaining only bounded moduli and the common \(1/(1/L+|t|)\) cost. The same finite collection of dyads \(UV\asymp N/L^{O(1)}\) contains all possible products, and truncation is uniform. The Type I and pointwise estimates already apply to arbitrary subintervals. The weighted estimate thus holds with \(M_0\) in place of M.

The largest exponent in an actual modulus to which this is applied is
\[
       .00003+\max(.4988,\, .4989+65\xi)<.49894.
\]
Write \(E_j\) for the resulting maximal discrepancy on the bare sequence. Upon summing
\(\sum_\ell\tau_3(\ell)E_{w\ell}\)
over these primes w with \(w\ell\le Q\), any j occurs at most \(1/.00003\) times, and \(\tau_3(\ell)\le\tau_3(j)\). Thus for any fixed \(D,A\), the error per retained w is at most \(M_0/(w L^D)\) on removing \(O_{D,A}(W L^{-A})\) moduli by Markov. Take a union over \(O(L)\) envelopes. In applying the fixed-rank angular argument, only finitely many meshes are needed: at fixed \(\xi\) take a single sufficiently fine finite upper mesh on each of the finitely many ranks to keep the total additional error in (8) below a chosen fixed slack, e.g. \(10^{-5}\). In (3) in Sections 1 through 6 the box is no longer automatically supported on w units. Use \(c(v)\le k!\) and at most \(M/w+1\) multiples of w in that interval. This loses \(O_k(M/w+1)=o(M/L^D)\) for every fixed D, before the principal term is divided by \(\varphi(w)\). On the d harmonic sum in Section 4, w now exceeds X; omit its multiples at a cost \(O_\xi(1/w)\) by the inverse-phi sum on X-rough numbers. A modulus in the sieve on m coprime to w is still required, since b is a unit. The omitted prime \(w>X\) changes the product \(V'_{Nw}(X)\) relative to \(e^{-\gamma}\mathfrak S(Nw)/(\xi L)\) by at most \(1+O(1/w)\). Similar factors in (4) and (9) in Sections 1 through 6 are harmless; \(M/(wv)\) in (4) still exceeds the needed square of the sieve parameter by a fixed power.

For the first estimate in (9) apply the same maximal argument to each smaller-factor product v. On every distinguished prime dyad \(x/2\le p\le x\) with \(p>N^{.20}\), use the envelope \(\min(x,2M_0/v)\) as before. The moduli have size \(wN^{o(1)}<x^{.10}\), so Thorner directly applies. Each counted modulus has boundedly many prime divisors from \((W,2W]\), and fixing v does not require any knowledge of b. Sum all the absolute errors over v **before** Markov, using \(\sum_{v\le N}M_0/v\ll M_0 L\). This gives the required exceptional bound simultaneously. In the resulting principal term the v with \(w\mid v\) are forbidden. Their unrestricted weighted angular price is \(O((1/w)(1+\log L)^2)=o(1)\) by reciprocal summation after fixing this coordinate to w; it is not necessary that the compact angular cutoff exceed \(\nu w\). There is no change in the small-angle estimates. For the last two estimates of (9), the same prime argument or CRT suffices, noting that \(Y<w\) eventually. This proves the asserted extension.

# 8. A finite matrix with a necessary spectral gap

Use any retained w (also any w from Sections 1 through 6). Define
\[
 d_w=\mathfrak S(N)L^{-2}\prod_{p\mid w}(1-r_p/p)^{-1},
 \qquad K=\lfloor 10^{-6}N^{.001}\rfloor .
\]
For each admissible b let \(m_{b,t}\) be the increasing list of m in \(J_-\) in that class, indexed by \(0\le t<M_b\). Each \(M_b=(1/2+o(1))N/w\). Set \(e(x)=e^{2\pi i x}\) and introduce independent polynomials
\[
 Q_b(t)=\sum_{j=0}^{K-1}a_{b,j}e(jt/M_b).
\]
For any real array U on \(J_-\), define its Hermitian compressed multiplication matrix by the quadratic form
\[
 \langle\mathcal T(U)a,a\rangle
      =\sum_b\frac1{d_w M_b}\sum_{t=0}^{M_b-1}U(m_{b,t})|Q_b(t)|^2 .
\]
The dimension is \(K\) times the number of admissible classes, hence \(\asymp N^{.00103}\) for the indicated prime moduli. All polynomials may be chosen after observing the actual integers. Let
\[
 R(m)=P(m)P(N-m),\qquad
 Z(m)=[B(m)-b_0\Pi(m)][P(N-m)-\Pi(N-m)].
\]
Then uniformly,
\[
 \boxed{.930\,\mathrm{Id}\ \preceq\mathcal T(Z)+\mathcal T(R)
                            \preceq 1.145\,\mathrm{Id}.}               \tag{10}
\]
Unlike (1) in Sections 1 through 6, this controls all coherent linear combinations of the displayed modes, not only a complete trace.

Indeed cut each class list into consecutive pieces of size between \(\lceil N^{.999}/w\rceil\) and twice that size, merging the last remainder. If needed increase the lower size by two to accommodate integer endpoints of the half interval. Each piece is realized by a real interval in \(J_-\) of length \(w\) times the size plus \(O(w)\), at least \(N^{.999}\). The relative length correction tends to zero uniformly. On each such piece the signed average of \(U=R+Z\), divided by \(d_w\), lies between \(.932-o(1)\) and \(1.143+o(1)\) by equation (1); the average of \(|U|\) in the same units is \(<22\) eventually by the triangle inequality, nonnegativity of B and (8)–(9) in Sections 1 through 6. In the form replace \(|Q_b|^2\) by its mean on each piece. The error divided by \(d_w M_b\) after summing pieces in class b is at most
\[
 22\,\frac{(2+o(1))N^{.999}}{wM_b}
           \int_0^{M_b}\big|(|Q_b|^2)'(t)\big|\,dt
 \le (88+o(1))\,N^{-.001}\cdot 4\pi K\sum_j|a_{b,j}|^2
 < .0012\sum_j|a_{b,j}|^2 .
\]
Here each oscillation is bounded by the integral of the absolute derivative on the corresponding disjoint real segment. Cauchy and orthogonality give the derivative integral bound, and the discrete mean of \(|Q_b|^2\) over the class is exactly \(\sum_j|a_{b,j}|^2\) since \(K<M_b\). This proves (10).

In particular \(\mathcal T(Z)\preceq1.145\,\mathrm{Id}\) unconditionally. The number of eigenvalues of \(\mathcal T(Z)\) strictly below .930, with multiplicity, is no larger than the actual number of prime pairs on \(J_-\), since each true pair contributes at most one to \(\operatorname{rank}\mathcal T(R)\). More quantitatively, if one eigenvalue is at most \(.930-\epsilon\), then at least
\[
                  \epsilon\,d_w\min_b M_b/K
\]
pairs occur, by \(|Q_b(t)|^2\le K\sum_j|a_{b,j}|^2\). These are conditional implications of a **measurable** deficit. No such deficit is established by (10).

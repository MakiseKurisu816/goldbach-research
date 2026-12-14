---
title: "A one-seventh divisor window and a finite test on a fixed Goldbach line"
author: "GPT and ZL"
date: "14 December 2026 (research preprint, not peer-reviewed)"
documentclass: article
fontsize: 11pt
geometry: "margin=0.82in"
colorlinks: true
linkcolor: "blue"
urlcolor: "blue"
header-includes:
  - \usepackage{amsmath,amssymb,mathrsfs}
  - \allowdisplaybreaks[2]
  - \setlength{\emergencystretch}{2em}
  - \renewcommand{\labelitemi}{\(\bullet\)}
  - \renewcommand{\labelitemii}{\(\circ\)}
---

# Abstract

For each sufficiently large even integer $N$ we study squarefree rough $m$ on the lower half of $m+n=N$ with $n$ prime. We count a prime divisor of $m$ of logarithmic size $x<1/7$ together with an integer divisor of the remaining factor of logarithmic size $1/2-x<y<(1-x)/2$. The two marked factors have product above the half level. We obtain an asymptotic with an absolute normalized error smaller than any power of the roughness exponent in an iterated limit. A variant inserts a smooth Möbius sum on the marked quotient.

The application is a one-sided sufficient condition. If the normalized prime-pair count tends to zero along a sequence, the lower limit of the excess in a single signed test is at least $.023$. The test uses a finite set of ranks at least four opposite a prime, away from all zero-angle faces. The rank and face cutoffs are existential. We do not bound the excess from above, and we do not prove a positive lower bound for prime pairs.

# 1. The two measurements and the finite test

Let $N$ be even, $L=\log N$, $\nu u=(\log u)/L$,
\[
\begin{gathered}
 J_-=[N/L^8,N/2)\cap\mathbb Z,\qquad J_+=N-J_-,\\
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
             \prod_{p\nmid N}(1-(p-1)^{-2}),\qquad
 H=\mathfrak S(N)N/(2L^2).
\end{gathered}
\]
Let $P$ indicate primes and $G=\#\{m\in J_-:m,N-m\text{ prime}\}$. Write $P^-$ for the least prime factor, with $P^-(1)=+\infty$. For small fixed $\xi>0$ put
\[
 X=N^\xi,\qquad R_X=\mu^2 1_{P^->X},\qquad
 [A,B]_\xi=\frac1H\sum_{m\in J_-}R_X(m)R_X(N-m)A(m)B(N-m).
\]
We take $N\to\infty$ first, then $\xi\downarrow0$. In particular either prescription $\xi=\eta^{.9995}$ or $\eta^{.9988}$, with $\eta$ sent to zero after the $N$ limit, is allowed. A normalized error is **rapid** if for every $M>0$ its absolute limsup in the first limit is $O_M(\xi^M)$. An error $o_{\rm it}(1)$ has absolute limsup tending to zero in the second limit. We write $o_\xi(1)$ for convergence to zero in the first limit with $\xi$ fixed.

The rank of a squarefree integer $m$ is $\omega_{\rm ar}(m)$, its number of prime factors. Its ordered angles are $t_i=\log_m p_i$ at the primes $p_1<\cdots<p_j$ composing it. Put
\[
\begin{gathered}
 d_j=\frac{dt_1\cdots dt_{j-1}}{\prod_{i=1}^j t_i}
     \quad (0<t_1<\cdots<t_j,\ \sum_i t_i=1),\\
 d_\xi=\sum_{j\ge1}1_{t_1>\xi}d_j,\qquad
 E_\xi(A,B)=[A,B]_\xi-d_\xi(A)d_\xi(B),
\end{gathered}
\]
where $d_1$ is the unit atom at 1. An integer-divisor test evaluated on this reference measure is the corresponding subset test on the angles. For example, $\log_m d$ for a divisor $d$ becomes the sum of the positions in its subset. Thus $d_\xi(P)=1$ and $[P,P]_\xi=G/H$ for large $N$.

Consider the open triangle
\[
                 0<x<1/7,\qquad 1/2-x<y<(1-x)/2.                    \tag{1}
\]
Let $D$ be a fixed closed polygonal region compactly contained in (1). For squarefree $m$ put
\[
 B_D(m)=\sum_{\substack{ab\mid m\\a\ {\rm prime}}}
                   1_D(\log_m a,\log_m b).
\]
The integer $b$ need not be prime. The integer $c=m/(ab)$ has no additional primality restriction either. We count all assignments, not their union.

**Theorem 1.** With $\gamma_E$ Euler's constant,
\[
          [B_D,P]_\xi
             =\frac{e^{-2\gamma_E}}{\xi^2}
                     \iint_D\frac{dx\,dy}{x}+\text{rapid}
             =d_\xi(B_D)+\text{rapid}.                              \tag{2}
\]
For a sufficiently small fixed $\sigma>0$ depending on $D$ and a real smooth function $\Phi$ supported in $[-\sigma,\sigma]$ with $0\le\Phi\le1$, $\Phi(0)=1$, put
\[
 B_D^\Phi(m)=
   \sum_{\substack{ab\mid m\\a\ {\rm prime}}}
      1_D(\log_m a,\log_m b)\sum_{d\mid m/a}\mu(d)\Phi(\log_m d).
\]
Then
\[
                         E_\xi(B_D^\Phi,P)=\text{rapid}.              \tag{3}
\]
The inner sum includes the unit and may use prime factors of $b$. In both estimates $N$ is the actual shift, not a variable averaged in the result. The estimates are for a marked statistic and do not give a general level of distribution.

For the application fix
\[
 \kappa=10^{-7},\qquad D_\kappa=
 \{\kappa\le x\le1/7-\kappa,\quad 1/2-x+\kappa\le y\le(1-x)/2-\kappa\},
 \qquad \sigma=\kappa/10 .
\]
Use $D=D_\kappa$ in the rest of this section. Let $C'$ indicate rank three, $t_3<1/2$, $(t_1,t_2)\notin D$. Put
\[
 T_\xi=1-\sum_i1_{t_i<1/2-\sqrt{\xi}}
             +\sum_{i<j}1_{t_i+t_j<1/2-\sqrt{\xi}},\qquad
 V_\xi^{\,0}=1_{\omega_{\rm ar}\ge4}(T_\xi+2B_D).
\]
To define a test independent of the roughness parameter, take $\Phi$ as above. For $0<e<.001$ take a compactly supported real smooth function $0\le F_e\le1$, equal to one on $[0,1/2-2e]$, zero on $[1/2-e,\infty)$, with derivative $O(1/e)$, by rescaling a fixed smooth transition. Define
\[
 Z_e(m)=\sum_{d\mid m}\mu(d)F_e(\log_m d),\quad
 V_e=1_{\omega_{\rm ar}\ge4}(Z_e+2B_D^\Phi),\quad
 V_{e,K,\delta}=V_e1_{\omega_{\rm ar}\le K}1_{t_1\ge\delta}.
\]

**Theorem 2.** We have
\[
 \frac GH+ E_\xi(V_\xi^{\,0},P)
        =1-2d_\xi(C')+2[C',P]_\xi+o_{\rm it}(1),
       \qquad d_\xi(C')<.48836 .                                   \tag{4}
\]
For each fixed $r>1$, $K\ge4$ and $0<\delta<\kappa/4$,
\[
 \frac GH+E_\xi(V_{e,K,\delta},P)
  \ge .0232+2[C',P]_\xi-O(e(1+\log(1/e)))
               -O_{e,\Phi,r}(r^{-K}+\sqrt\delta)+o_{\rm it}(1).         \tag{5}
\]
In particular there are fixed $e,K,\delta$ such that for all sufficiently large even $N$,
\[
              \boxed{\displaystyle
                   \frac GH+E_\xi(V_{e,K,\delta},P)\ge .023 .}         \tag{6}
\]
The left side of (6) is independent of $\xi$ once $\xi<\delta/2$ and $N$ is sufficiently large. One may choose $e$ small first, $K$ large second, and $\delta$ small last. No practical numerical values of $K,\delta$ are asserted. A uniform upper bound on this last discrepancy below $.023$ by a fixed margin would suffice for a positive lower bound on $G/H$. The upper bound remains open.

## Plan of proof

Sections 2–4 give the analytic estimate. There are two choices of which part of the modulus to keep inside a dispersion square. Keeping a marked rough factor inside permits short subproducts with no lower length requirement relative to that factor; keeping it outside allows a longer subproduct. Their ranges overlap up to the first seventh. The square uses a modified center before any removal of a unit condition. After two Poisson summations the modulus in the trace formula is associated with an exact-divisor cusp. Sections 5–7 combine these estimates with the prime identity and sifting on the original line. Sections 8–9 prove the signed projection, the mass bound and the absolute tail estimates.

# 2. Inputs and a dispersion lemma

We use the following two inputs from [Collapsing the two Hecke legs; a large smooth divisor switch](https://github.com/MakiseKurisu816/goldbach-research/blob/300c04a91653d22482ea9b6ff4da942bc9015f22/notes/collapsed-hecke-switch.md) (CHS). We state the exact parts needed here. The underlying trace formula uses [Drappeau, Sections 4.1–4.2](https://arxiv.org/pdf/1504.05549#page=10); the transform bounds follow [Lichtman, Section 8](https://arxiv.org/pdf/2309.08522#page=33). We also use the usual prime number theorem, prime Siegel–Walfisz and Bombieri--Vinogradov estimates, and the multiplicative large sieve. All large-sieve uses below involve ordinary unweighted primitive character sets, not a hypothesis on individual characters.

Throughout the analytic estimates $x\sim X_0$ denotes $X_0<x\le2X_0$ up to bounded changes of scale. $N^{o(1)}$ permits any arbitrarily small fixed power and is used only where a power margin is available. Fixed divisor moments on a length $Y$ cost fixed log powers: one can use $\tau^j\le\tau_{2^j}$ at prime powers and sum the ordered divisor function. The corresponding reciprocal moments cost fixed log powers as well.

**Spectral input, CHS (1).** At level $z$, use the cusps infinity and $\mathfrak b$ scaled by an Atkin–Lehner matrix for an exact divisor of $z$, with trivial character. For $A\ge1$ coprime to $z$, dyads $h\sim H_1,k\sim K_1$, $H_1,K_1\ge1$, and coefficients bounded by one,
\[
 \int_{\mathcal P(T)}
    \left|\sum_h w_h c_{\pi,\infty}(Ah)\right|
    \left|\sum_k b_k c_{\pi,\mathfrak b}(\pm k)\right|\,d\omega_\pi
 \ll N^{o(1)}T^2
    \left(1+\frac{\sqrt A}{z}\right)^{1/2}
    (1+H_1K_1/z)^{1/2}\sqrt{H_1K_1}.                                \tag{7}
\]
Here $T\ge2$, the lengths and indices are bounded by fixed powers of $N$, and $\mathcal P(T)$ includes the cuspidal Maass spectrum through height $T$, including oldforms and exceptional parameters. In Whittaker convention the normalized coefficients are $\sqrt{|n|}\rho_{\pi,\mathfrak b}(n)$; the spectral weight includes $1/\cosh(\pi t_\pi)$ but not the test transform. For the continuous and holomorphic families in their trace normalizations, omit the first parenthetical factor; only the positive sign is used for holomorphic forms. No coprimality of $h,k$ to the level is needed.

**Smooth switch, CHS (4).** Let $a,c$ be fixed coprime positive integers, $z=ac\le\sqrt N$, $c D T\asymp N$, $D\le T$, and $D,T,R,N/(aR)\ge N^\zeta$ with fixed $\zeta>0$. With smooth weights $W_1(x/D)W_2(t/T)W_3(v/R)$ compactly supported on positive dyadic ranges, with fixed log-power bounds on every fixed scaled derivative, suppose $cxt<N$ throughout the support. Then
\[
 \sum_{\substack{x,t,v\\ (cx,av)=1}}
 W_1(x/D)W_2(t/T)W_3(v/R)
  \left(1_{av\mid N-cxt}-\frac{1_{(t,av)=1}}{\varphi(av)}\right)
 \ll\frac{N^{1+o(1)}}{ac}
     \left(\sqrt{(N,z)}\sqrt{\frac{z}{\sqrt N}}+(N,z)N^{-\zeta}\right).
                                                                    \tag{8}
\]
In particular $(v,N)=1$ is **not** present in this formula.

**Lemma 3 (two placements of the marked modulus).** Write
\[
   Q=N^\theta,\quad A=N^\alpha,\quad R=N^\beta,\quad U=N^u,\quad UV\asymp N.
\]
Let $\theta,\alpha\ge0$ and suppose, with fixed margins in the strict inequalities, that
\[
 \theta+\alpha+\beta>1/2,\qquad \theta+\alpha+2\beta<1,\qquad
                  \theta<u,\qquad \theta+4\alpha+3u<1.               \tag{9}
\]
Bounded dyad changes and $o(1)$ perturbations preserving those margins are allowed. Use $q\sim Q$, including a possible singleton 1. The second modulus variable $a$ is either the singleton 1 with $\alpha=0$, or $a\sim A$ with $\alpha>0$, $P^-(a)>N^\chi$ for some fixed $\chi>0$. Require $(q,a)=1$. On $i\sim U,v\sim V$ let $\gamma_i,\lambda_v$ be bounded by fixed divisor and log powers. Require $\gamma_i$ supported on $(i,N)=1,\ P^-(i)>N^\omega$ for a fixed $\omega>0$, and suppose for every fixed $M,B$, primitive nonprincipal character $\chi_0$ modulo $f\le L^B$, and positive integer $l\le N^3$,
\[
                \sum_{(i,l)=1}\gamma_i\chi_0(i)\ll_{M,B}U L^{-M}.       \tag{10}
\]
There is a smooth majorant $\psi(v/V)\ge1$ on the v support, nonnegative, bounded, and supported where $iv<N$ for every supported i. The weights $W_{q,a}(r/R)$ and $\psi(v/V)$ are supported on fixed compact positive scaled intervals with bounds by fixed log powers on each fixed scaled derivative including order zero. The former may vary with $(q,a)$. Allow coefficients $|\vartheta_{q,a}|\le L^C\tau(q)^C$ for fixed C. Then for each fixed M,
\[
 \sum_{\substack{q\sim Q,\ a\sim A\\(q,a)=(qa,N)=1}}\vartheta_{q,a}
  \sum_{(r,N)=1}W_{q,a}(r/R)
     \sum_{i,v}\gamma_i\lambda_v
      \left(1_{iv\equiv N\bmod qar}-\frac{1_{(iv,qar)=1}}{\varphi(qar)}\right)
                    \ll_M N L^{-M}.                                 \tag{11}
\]
The displayed sum uses the support on $a$ just specified. The weight in the large modulus variable r is smooth, not an arbitrary arithmetic sequence. No individual bound with an extra factor $1/q$ is claimed.


# 3. Dispersion: the orbit center and the zero frequency

Choose $\lambda>0$ smaller than $1/100$ of $\omega$, of $\chi$ when used, and of all gaps in (9). Notice that
\[
 1-u-\theta-\alpha-\beta>(1-\theta-\alpha)/2-u>
                    (1-\theta+5\alpha)/6>0 .
\]
In particular $QAR\ll VN^{-c}$ for some fixed $c>0$. Also $\theta+\alpha<1/4$ and $\beta>1/4$.

For $(i,N)=1$ extend the discrepancy to moduli not necessarily coprime to $N$ by
\[
 D_M(i,v;N)=1_{iv\equiv N\bmod M}
  -1_{(i,M)=1}\frac{1_{(v,M)=(N,M)}}{\varphi(M/(M,N))}.
\]
Both terms vanish if $(i,M)>1$. With this extension expand the condition $(r,N)=1$ as a sum of $\mu(w)$ over $w\mid(r,N)$. The cost per $w>N^\lambda$ is $O(N^{1+o(1)}/w)$, since the count in $v$ or the absolute model sum at fixed $q,a,r,i$ before coefficients is $O(N^{o(1)}(V/(QAR)+1))$. There are at most $N^{o(1)}$ divisors of $N$. For smaller $w$, both terms require $w\mid v$. Replacing $r,v$ by $wr,wv$ leaves exactly $D_{qar}(i,v;N')$ with
\[
              N'=N/w,\qquad V'=V/w,\qquad R'=R/w .
\]
There is now no unit condition at $N$ on $r$.

Write $\vartheta_{q,a}=\tau(q)^C\theta_{q,a}$ with $|\theta_{q,a}|\le L^C$, taking zero weights on inadmissible pairs. Apply Cauchy only in $q,v$; for every $M$ it suffices to prove
\[
 \sum_{\substack{q\sim Q\\(q,N)=1}}\sum_v\psi(v/V')
  \left|\sum_a\theta_{q,a}\sum_r W_{q,a}(r/R')
          \sum_i\gamma_iD_{qar}(i,v;N')\right|^2
              \ll_M D_* L^{-M},\qquad D_*=\frac{U^2V'}Q.              \tag{12}
\]
Indeed $\sum_{q,v}|\tau(q)^C\lambda_{wv}|^2\ll QV'L^{C'}\tau(w)^{C'}$ for a fixed $C'$, and $\sum_{w\mid N}\tau(w)^{C'}/w$ costs a fixed log power.

In the expanded square put
\[
 M_1=ar_1,\quad M_2=br_2,\quad d=(M_1,M_2),\quad K=qd,\quad
                K_0=K/(K,N')=qd',\qquad d'=d/(d,N').
\]
Here $b$ denotes a second copy of the inside factor $a$. We need $(i,qM_1)=(j,qM_2)=1$. The zero frequency at fixed indices, suppressing all coefficients, is
\[
        V'\widehat\psi(0)\frac{K}{q^2M_1M_2}
              \left(1_{i\equiv j\bmod K_0}-\frac1{\varphi(K_0)}\right).
                                                                    \tag{13}
\]
In fact the true residues have a common image modulo $K$ exactly under the stated congruence. The model is the uniform distribution on the orbit of $N'$ under multiplication by units. Its projection onto the corresponding orbit at $K$ is uniform by surjectivity on units; the latter orbit has size $\varphi(K_0)$. Each mixed term and the double model term therefore have compatibility probability $1/\varphi(K_0)$. Every compatible pair has density $K/(q^2M_1M_2)$.

For the three terms involving at least one model we may use just this mean times the integral with total rounding error $\ll N^{o(1)}U^2 A R'$. An orbit test at modulus $M$ expands into at most $\tau(M)$ divisibility conditions. Rounding the joint progression and using partial summation costs $O(N^{o(1)}(M,N')/M)$ on the averaged side of a mixed term, and the product of the two such factors on the double model term. Sum using $(qa,N')=1$ and $\sum_{r\asymp R'}(r,N')\ll N^{o(1)}R'$. The resulting error saves a power against $D_*$ by $QAR'/V'\ll N^{-c}$.

For $d>N^\lambda$, there are $\ll AR'/d$ choices per $M_i$ and $N^{o(1)}$ factorizations each. The congruence in (13) admits $\ll U+U^2/K_0$ pairs of indices; the model obeys the same bound up to a divisor cost. After summing, the total is
\[
 \ll N^{o(1)}D_*\left(\frac QU+
                 \sum_{d>N^\lambda}\frac{(d,N')}{d^2}\right)
 \ll N^{o(1)}D_*(Q/U+N^{-\lambda})
\]
by expanding the gcd over divisors of $N'$. This estimate applies separately to the true zero and the model zero.

When $d\le N^\lambda$, the roughness of the inside factors gives $(ab,d)=1$, $r_1=dr,\ r_2=dt$, $(ar,bt)=1$, and $r,t\asymp R_1:=R'/d$. This includes $a=b=1$. Define
\[
 B(M;l)=\frac1{\varphi(M)}\sum_{\substack{\chi\bmod M\\\chi\ {\rm nonprincipal}}}
                 \left|\sum_{(i,l)=1}\gamma_i\chi(i)\right|^2.
\]
Character orthogonality bounds the $i,j$ sum of the parentheses in (13), with the unit conditions and coefficients, by $\tfrac12(B(K_0;ar)+B(K_0;bt))$. Primes dividing $K/K_0$ are already avoided by the supported indices. For fixed $l=ar$ or $bt$ and every $M_*>0$,
\[
             \sum_{M\asymp Qd'} B(M;l)\ll_{M_*}U^2 L^{-M_*}.           \tag{14}
\]
Indeed write $M=fe$ by primitive conductor. For $1<f\le L^{B_0}$ use (10) with the condition $(i,el)=1$, noting $el<N^3$. At fixed $e$ and $f\sim F>L^{B_0}$ the multiplicative large sieve gives
$\ll (U+F^2)U L^{O(1)}/(F\varphi(e))$,
since $\varphi(fe)\ge\varphi(f)\varphi(e)$. Sum over $e$ and conductor dyads, using $Qd'\ll UN^{-c_1}$ for some $c_1>0$ and taking $B_0$ large enough. This is an average over the outside modulus, not a pointwise estimate for each $q$.

The coefficient in (13) is $V'\widehat\psi(0)/(q d a b r t)$. After (14) the reciprocal sums on $a,b,r,t$ are bounded on the indicated dyads, the $d$ sum costs $O(L)$, and the weights outside the $i,j$ sum cost only log powers. This proves the bound required for the full zero frequency.

# 4. The remaining dispersion: two Poisson summations and the spectrum

## 4.1. Removing singular pairs

We now estimate the true-true term minus **its own** zero frequency, removing exceptional pairs from both parts. Costs $N^{o(1)}$ here multiply power savings. The number of first solutions $(q,a,r_1,i,v)$ is
\[
            \ll QAR'U\left(\frac{V'}{QAR'}+1\right)\ll UV'.
\]
A second solution requires $j\equiv i\bmod q$ and $br_2\mid N'-jv$. The latter dividend is strictly positive on the enlarged support. Each of the $O(U/Q+1)$ candidates $j$ therefore gives $N^{o(1)}$ choices for the other factors. If $d>N^\lambda$, choose $d\mid M_1$. Either $d'>N^{\lambda/2}$, when $K_0\mid i-j$ leaves $O(U/(QN^{\lambda/2})+1)$ candidates, or $r_1$ contains a divisor of $N'$ above $N^{\lambda/2}$, saving $N^{\lambda/2}$ in the first count. The matching true zero was bounded in Section 3.

For $(i,j)>1$ choose a prime $p\mid i,j$; then $p>N^\omega$ and $p\nmid q$. This leaves $O(U/(QN^\omega)+1)$ candidates per prime. Also discard $(ab,i-j)>1$: for $p\mid a$ use $p>N^\chi$, $p\nmid q$, and $j\equiv i\bmod qp$, interchanging the copies for $p\mid b$. This last exclusion is vacuous for $a=b=1$. All these losses save powers relative to $D_*$. In the true zero with $d\le N^\lambda$ the same candidate bounds apply since $q\mid i-j$ and the remaining $d$ sum in the prefactor is harmonic. These exclusions were not imposed in (14).

## 4.2. Exact residue and completions

Fix the remaining $q,a,b,d,i,j$. We have $i\ne j$, $K_0\mid i-j$, $(i,Ka)=(j,Kb)=1$ and $(a,b)=1$. Set
\[
 \mathcal A=i b,\qquad \mathcal B=j a,\qquad
 F=\frac{N'(i-j)}K,\qquad z_0=\mathcal A\mathcal B .
\]
Then $(\mathcal A,\mathcal B)=1$ and $F$ is a nonzero integer coprime to $z_0$. There is no need for $(i,b)=(j,a)=1$. The remaining conditions on $t,r$ are exactly $(t,\mathcal B)=1$ and $(r,\mathcal A t)=1$. For the simultaneous residue $v_0$ write $iv_0=N'+Kar z_1$, $jv_0=N'+Kbt z_2$. We obtain $\mathcal B r z_1=F+\mathcal A t z_2$ and hence
\[
 \frac{v_0}{Kabrt}\equiv
       \frac{N'}{iKabrt}+\frac{F\,\overline{\mathcal B r}}{\mathcal A t}
             \pmod1.                                                \tag{15}
\]
The inverse is modulo $\mathcal A t$. In particular $(K,rt)=1$ is not required.

Use $e(s)=\exp(2\pi\mathrm i s)$, $\widehat f(y)=\int f(x)e(-xy)\,dx$, and
$S(m,n;c)=\sum_{x\bmod c}^* e((mx+n\bar x)/c)$.
Apply Poisson first on $v$ by (15), then on $r$ in classes modulo $\mathcal A t$. Put
\[
 H_0=KabR_1^2/V',\quad
 \Omega(\rho,y,z)=\frac{\overline{W_{q,b}(\rho)}}{\rho}
  \int_0^\infty\frac{W_{q,a}(x)}x
      \widehat\psi\left(\frac{y}{\rho x}\right)
      e\left(\frac{N'y}{iV'x\rho}-\frac{zx}\rho\right)dx .
\]
The contribution with $\gamma_i,\overline{\gamma_j},\theta_{q,a},\overline{\theta_{q,b}}$ suppressed is
\[
  \frac{V'}{KabR_1}
     \sum_{\substack{t\asymp R_1\\(t,\mathcal B)=1}}
       \sum_{h\ne0,\ k\in\mathbb Z}
      \frac{S(k,hF\overline{\mathcal B};\mathcal A t)}{\mathcal A t}
                 \Omega(t/R_1,h/H_0,k/\mathcal A).                  \tag{16}
\]
Indeed the first completion gives $V'/(Kab t)$ outside the $r$ sum weighted by $1/r$; the second gives $1/(\mathcal A t)$ with $dr/r=dx/x$.

Since $N'/(iV')\asymp1$, the weight and each fixed derivative are Schwartz in the last two arguments, with fixed log powers for the seminorms, by Fourier decay and integration by parts. For small fixed $\varepsilon>0$ truncate at $|h|\le N^\varepsilon H_0$, $|k|\le N^\varepsilon\mathcal A$ to arbitrary power accuracy. The scales satisfy
\[
 H_0\asymp\frac{N^{u-\theta+2(\theta+\alpha+\beta-1/2)}}{dw},
 \qquad
 H_0/\mathcal A\asymp\frac{N^{\theta+\alpha+2\beta-1}}{dw}.          \tag{17}
\]
Thus $H_0,\mathcal A/H_0$ exceed fixed positive powers. The $k=0$ axis costs $\ll N^{\varepsilon+o(1)}H_0/(U A R_1)$ relative to $V'/(Kab)$: the Ramanujan divisor formula gives $\sum_{0<|h|\le Y}|S(0,hF\overline{\mathcal B};\mathcal A t)|\ll Y\tau(\mathcal A t)(F,\mathcal A t)$, and $\sum_{t\asymp R_1}(F,\mathcal A t)=\sum_{t\asymp R_1}(F,t)\ll N^{o(1)}R_1$.

## 4.3. The two nonzero frequencies

Take signed dyads $|h|\asymp H_1,\ |k|\asymp K_1$ with both nonzero. At level $z_0$ take the second cusp $1/\mathcal A$ with exact divisor $\mathcal B$ and scaling
\[
  \frac1{\sqrt{\mathcal B}}\begin{pmatrix}
            \mathcal B&b_1\\ \mathcal A\mathcal B&\mathcal B d_1
          \end{pmatrix},\qquad \mathcal B d_1-\mathcal A b_1=1.
\]
By the exact-divisor calculation of CHS Section 2 the moduli are $\mathcal A t\sqrt{\mathcal B}$ with $(t,\mathcal B)=1$. After exchanging the two entries of $S$ and changing signs together if needed, the sum is $S(|Fh|\overline{\mathcal B},\pm|k|;\mathcal A t)$ up to a phase only on $k$ for these fixed indices. Inserting the trace denominator costs $\sqrt{\mathcal B}$. A diagonal equality cannot occur, since $|F|\ge N'/K\gg\mathcal A N^\varepsilon$. The trace argument has inverse scale
\[
 \mathscr Y=\frac{\mathcal A R_1\sqrt{\mathcal B}}{\sqrt{|F|H_1K_1}}
      \asymp\left(\frac{U}{|i-j|}\frac{H_0\mathcal A}{H_1K_1}\right)^{1/2}.
\]
By (17), $\mathscr Y^{-1}\ll N^\varepsilon$ and $H_1K_1\ll z_0$. Replace $t/R_1$ in $\Omega$ by its expression in the trace argument and the two frequencies. Fourier separation in the logarithms of the normalized frequencies on the dyad costs a summable norm for each required scaled derivative, by two further integrations by parts in each logarithm and the seminorm bounds following (16). Apply (7) with multiplier $|F|$ and indices $|h|,\pm|k|$. As in CHS Section 2, the transforms cost $N^{O(\varepsilon)+o(1)}(1+\mathscr Y^{7/32})$ times the unit-height bound: exceptional parameters have imaginary parts at most $7/64$, ordinary dyads above $N^{3\varepsilon}$ cost log powers times $T^{-5/2}+\mathscr Y^{-1}T^{-3}$, summable against $T^2$, and high holomorphic orders decay rapidly. This step uses (7), not (8), whose level restriction would be unsuitable here.

The resulting cost relative to $V'/(Kab)$ is
\[
 \ll N^{O(\varepsilon)+o(1)}
  \frac{\sqrt{UA}}{R_1}\left(1+\frac{\sqrt{|F|}}{(UA)^2}\right)^{1/2}
       \sqrt{H_1K_1}(1+\mathscr Y^{7/32}).
\]
Define
\[
 \Theta=\frac{K A^4 U^2}{V'}\asymp qdw N^{4\alpha+3u-1}\ll N^{-c_2}
\]
for some $c_2>0$ by (9). We have $\sqrt{UA}\sqrt{H_0\mathcal A}/R_1\asymp\sqrt\Theta$ and $\sqrt{|F|}/(UA)^2\ll\Theta^{-1/2}$. Even on the shortest dyads there remains
\[
              \ll N^{O(\varepsilon)+o(1)}
                   \Theta^{1/4}(U/|i-j|)^{7/64}.                    \tag{18}
\]
For fixed $i$ the last factor sums to $O(U/K_0)$ over $j\ne i$ with $K_0\mid i-j$ by $K_0\ll U$ and $7/64<1$. Finally
\[
 \sum_{\substack{q\sim Q\\(q,N)=1}}\sum_{a,b\sim A}\sum_{d\le N^\lambda}
       \frac{V'}{K a b}\frac{U^2}{K_0}
       \ll D_*\sum_{d\le N^\lambda}\frac{(d,N')}{d^2}
       \ll N^{o(1)}D_* .
\]
The axis bound also has a fixed power saving. Choosing $\varepsilon$ sufficiently small proves (12), hence Lemma 3.

# 5. The marked factorization and the principal term

Return to Theorem 1. We prove (2) and (3) together. In (2) retain only the unit term $d=1$ in the weighted calculation. On a squarefree row $m=abc$ the divisor $d\mid m/a$ splits uniquely as $d=d_b d_c$, with $d_b\mid b$, $d_c\mid c$. Thus use the actual labels
\[
              A_0=a d_b d_c,\qquad b=d_b b',\quad c=d_c c',
                    \qquad m=A_0 b' c'.                            \tag{19}
\]
Require $A_0$ squarefree with all primes above $X$, $a$ prime and $(A_0 b',N)=1$. These conditions hold on the original rows because the opposite prime is larger than $N/2$. Keep them while allowing repetitions in $b',c'$ and between these and the marked factor. The error with the rough tests present is $O(N^{1-\xi+o(1)})$ before normalization, by summing $p^2\mid m$ over $p>X$ with fixed divisor multiplicities.

First use $\nu$ for the angles. For the smooth coefficient $\mu(d)\Phi(\log_m d)$ this change costs $o_\xi(1)$ after normalization: the uniform shift is $O(\log L/L)$, label counts on rough rows are bounded in terms of fixed $\xi$, and the two-root upper through $X$ costs $O_\xi(H)$ on the line, as detailed in Section 7. Polygon boundaries will be handled below. Write
\[
 x=\nu a,\quad y=\nu b,\qquad x'=x+\nu d,\quad y'=y-\nu d_b .
\]
For sufficiently small $\sigma$ the primed point stays in a fixed compact subset of (1) when $(x,y)$ is in a small fixed enlargement of $D$. In particular for $D_\kappa$ itself,
\[
     x'\le1/7-\kappa+\sigma,\qquad x'+y'\ge1/2+\kappa,\qquad
                         x'+2y'\le1-2\kappa+\sigma .
\]
Both $b'$ and $c'$ have positive exponents bounded away from zero.

Take
\[
 K_0=2\lceil\log^2(1/\xi)\rceil,\qquad
 \omega=2^h\xi\in[\sqrt\xi/2,\sqrt\xi],\qquad Y_0=N^\omega
\]
with $h$ a nonnegative integer. For a cutoff $Z$ use bands $(Z^{2^{-j-1}},Z^{2^{-j}}]$, $j\ge0$. In each band majorize the no-hit test by the even Bonferroni sum through degree $K_0+2j$. With $l$ hits this sum is nonnegative and its error is bounded by $\binom l{K_0+2j+1}$. The product opens into signed divisors $e$ with $\nu e\le(2K_0+4)\nu Z$. We have $(2K_0+6)\omega\to0$.

Open the roughness of $c'$ through $X$ in this way, omitting primes dividing $N$, which cannot occur on the original prime row. Keep $b'$ genuinely $X$-rough for now. The replacement cost is proved in Section 7. Put $M=A_0 b'e_c$, where $e_c$ is the sieve divisor. Apart from the principal term it remains to bound, by a rapid error, the expression
\[
 \frac1H\sum_{a,d_b,d_c,b',e_c}
  1_D(x,y)\mu(d)\Phi(\nu d)\mu(e_c)
  \sum_{n\in J_+}P(n)
        \left(1_{n\equiv N\bmod M}-\frac{1_{(n,M)=1}}{\varphi(M)}\right)
                                                                    \tag{20}
\]
with the restrictions just specified. In particular the modulus in the first term records the required $e_c\mid c'$, not just $e_c\mid m$ without the other factors.

In the principal term $n>M$ on the prime support. At fixed $A_0,b'$,
\[
 \begin{split}
 \sum_{e_c}\frac{\mu(e_c)}{\varphi(A_0b'e_c)}
    &=\frac{1+O(\exp(-K_0\log K_0/2))}{\varphi(A_0 b')}
                \prod_{\substack{p\le X\\p\nmid N}}(1-1/(p-1))\\
    &=\frac{\mathfrak S(N)e^{-\gamma_E}}{\xi L A_0 b'}
                (1+O(\exp(-K_0\log K_0/2))+o_\xi(1)).               
 \end{split} \tag{21}
\]
Each band of rates $1/(p-1)$ has bounded sum and product of complements bounded below, since $N$ is even. The sum of the relative factorial errors gives the first equality. The second follows by Mertens' theorem, the uniform large-prime bound $\sum_{p>X,\ p\mid N}1/p=O(L/X)$, and roughness of $A_0 b'$. The harmonic cost for all $A_0$ with their descriptions is at most
\[
          \sum_{\nu a\in I_*}\frac1a\prod_{X<p\le N}(1+2/p)
                    \ll_D \xi^{-2},                                \tag{22}
\]
where $a$ runs over primes and $I_*$ is a fixed compact containing interval away from zero. The two possible assignments to $d_b,d_c$ account for the factor 2.

For later use the limiting harmonic density of a nonempty list of primes above $X$ with total exponent $v>0$, dividing out the factorial of the list length, is $\omega_B(v/\xi)/\xi$, with $\omega_B$ Buchstab's function. Indeed at fixed $\xi$ there are finitely many terms on bounded scales, repetitions are negligible, and the prime harmonic theorem gives each element measure $dt/t$. With $f(t)=1_{t>1}/t$ the rescaled density $\sum_{j\ge1}f^{*j}/j!$ is $\omega_B$: multiplication by the argument $u>1$ gives $1+\int_1^{u-1}\omega_B(v)\,dv$, the integral zero below 2. It converges factorially to $e^{-\gamma_E}$. To see the rate, on $[j,j+1]$ for $j\ge2$ use $u\omega_B(u)=j\omega_B(j)+\int_j^u\omega_B(t-1)dt$; its range lies in that of the previous interval, and the derivative formula bounds its oscillation by the previous one divided by $j$. The limit follows as $s\downarrow0$ from
$1+\int_0^\infty e^{-su}\omega_B(u)du=\exp(\int_1^\infty e^{-st}dt/t)$.

By (21), the prime number theorem on $J_+$ and harmonic summation, the normalized principal term therefore has these factors, up to a rapid error:

* $dx/x$ at $a$;
* two lists of angles above $\xi$ at $d_b,d_c$, each with measure $\prod dt_i/t_i$ divided by its factorial, and joint weight $(-1)^{\omega_{\rm ar}(d)}\Phi(\nu d)$, allowing both empty lists;
* $\omega_B((y-\nu d_b)/\xi)\,dy/\xi$ at $b'$ and $e^{-\gamma_E}/\xi$ at $c'$.

Here $\nu d$ and the other list exponents in the integral stand for the corresponding sums of angles. The restrictions on primes dividing $N$ do not affect the limit by the large-prime bound in (21). Replacing the last factor by $\omega_B((1-x-y-\nu d_c)/\xi)/\xi$ gives exactly $d_\xi(B_D^\Phi)$: label the single prime $a$ and partition the other positions into four lists, then divide by the overall factorial. The remaining exponent is bounded below, so this change is rapid even after (22). Taking $d=1$ and using the same approximation at $b'$ gives the first integral in (2).

# 6. Dispersion and switching in the opened boxes

Within (20) replace the roughness of $b'$ by the same upper through $X$, retaining $(b',N)=1$. Write
\[
        b'=e_b r,\qquad q=A_0 e_b e_c,\qquad M=qr,\qquad
                          (q,N)=(r,N)=1 .
\]
There is **no** coprimality requirement between $e_b,e_c$ or between $q,r$. Keep the actual principal denominator $\varphi(qr)$. On $n$ replace $P$ by $1_{P^->Y_0}\Lambda/\log$ at a cost $N^{1/2+o(1)}$ before normalization: nonprime powers are sparse, actual multiplicities are divisor bounded and the model has a fixed log-power reciprocal bound.

Use the order-ten identity
\[
 \Lambda=\sum_{j=1}^{10}(-1)^{j-1}\binom{10}{j}
     \mu_{\le N^{.101}}^{*j}*1^{*(j-1)}*\log\qquad(n\le N)
\]
with Dirichlet convolution and $1$ the constant function here. Indeed $\mu_{\le N^{.101}}*1$ agrees with the convolution unit through $N^{.101}$, so the tenth convolution power of their difference vanishes through $N$; convolve the resulting identity with $\Lambda$. Each elementary position must be $Y_0$-rough. There are at most twenty positions, either truncated Möbius positions or free positions with at most one logarithm.

Use nonnegative smooth partitions of unity of relative width $O(L^{-T})$ on $b'$ and the free positions. Split off an actual unit if necessary. Partitions of truncated positions and of $a,d_b,d_c$ can be sharp; retain the exact restrictions on the latter labels. Freeze the $n$ interval and its log denominator on product boxes, keeping the logarithm on its own free position. Omit endpoint layers of relative width $O(L^{-T})$ so small enlargements still keep $n<N$. For the polygon omit boxes meeting its edges, or enclose them from outside. Their total cost and the freezing error are $o_\xi(H)$ before normalization for sufficiently large fixed $T$. Here are details of the bounds:

* At fixed $n$ the actual multiplicity is at most fixed divisor powers on $n,N-n$, the model total at most fixed log powers times a divisor power on $n$ by reciprocal summation. Cauchy and divisor moments cover the $n$ endpoints.
* At a nonvertical polygon edge, for fixed $a$ the integer $b$ lies in a relative $O_D(L^{-T})$ layer, of reciprocal mass $O_D(L^{-T})$ since its exponent is bounded below. At a vertical edge use the corresponding layer on $a$. The unweighted count on the line is bounded by $N\sum 1/(ab)$ on the layer since $ab\mid m$. Cauchy again absorbs divisor weights. In the model use $\varphi(A_0 b'e_c)^{-1}\ll L/(A_0 b'e_c)$ and $A_0 b'=ab d_c$, sum auxiliary factors with divisor-weighted reciprocal bounds, and apply Cauchy on the harmonic layer.
* The mesh sums on the remaining separated estimates cost only fixed log powers at fixed $\xi$. They are not charged to a rapid sieve error. In particular we may use the unsigned bound, with $|\mu(d)|\Phi(\nu d)$ in place of the signed coefficient, for the difference of fixed inner and outer polygonal neighborhoods. Its principal integral is absolutely continuous in $x,y$ at fixed $\xi$, and Section 7 bounds errors by the same unrestricted estimates for all such neighborhoods. Since $\log_m$ differs from $\nu$ by $O(\log L/L)$ on these factors, taking the neighborhood widths to zero after the first limit justifies the original angular convention.

Normalize the elementary $n$ exponents at each box to sum to one, a change $o_\xi(1)$ since $n\in J_+$. Fix a small $\rho>0$ uniform in the slightly enlarged primed region such that
\[
   7x'+4\rho<1,\qquad 1/2+x'+5\rho<2/3,\qquad
               (1-x')/3-\rho>.27 .                                  \tag{23}
\]
Choose the first applicable test below by fixed tie-breaking on these elementary boxes, before the choices of $e_b,e_c$ and any later sieve divisors.

**First placement.** If a subproduct $i$ has exponent $u$ with
\[
                       x'+\rho<u<(1-x')/3-\rho ,
\]
take its complement as $v$ and use Lemma 3 with outside variable $q=A_0e_be_c$, inside variable 1. Up to $o_\xi(1)$ perturbations the parameters are
$\theta=x'+\nu e_b+\nu e_c$, $\alpha=0$, $\beta=y'-\nu e_b$. Both inequalities involving $\beta$ in (9) follow from (1) at $x',y'$ and the small support of $e_b,e_c$. The two other margins follow from the displayed range.

**Second placement.** If some position exceeding 1 has $u\le x'+\rho$, use that position as $i$. We have $u\ge\omega-o_\xi(1)$. Take the outside variable in Lemma 3 to be $q_0=e_b e_c$, the inside variable $A_0$, and $\beta=y'-\nu e_b+o_\xi(1)$. Now $\theta\le(4K_0+8)\xi+o_\xi(1)<\omega/1000$, $\alpha=x'+o_\xi(1)$, and the two modulus inequalities are the same. We have $\theta<u$ and $\theta+4\alpha+3u<1$ by (23). The inside variable is rough through $X$ and coprime to $q_0$. In Section 3 the small divisor cutoffs used with this choice must respect $\chi=\xi$, not just $\omega$; for example take $\lambda=\xi/1000$ for sufficiently small $\xi$.

For both placements the grouped weights are bounded by fixed divisor and log powers. Remove $(i,N)>1$ while $i$ is still rough at cost $N^{1-\omega+o(1)}$ by the large-prime divisor bound on the line and the same bound in the model. To check (10), list the prime factors of each grouped position. Their number is bounded at fixed $\xi$. Repetitions cost $U N^{-\omega+o(1)}$ by square divisibility. Fixing all but one prime leaves interval conditions from ordering and product cuts, and a remaining prime above $Y_0$. Prime Siegel–Walfisz, partial summation on the mesh weights, reciprocal summation over fixed primes, and omission of the $O(L)$ primes dividing $N$ or the auxiliary integer give (10) with arbitrary log saving. The smooth majorant of $v$ can be supported on a slightly enlarged product box.

Preselect dyads for $e_b,e_c$ to fix the scale of $r$ within bounded ratios. The smooth $b'$ mesh weight becomes a smooth weight on $e_b r$. For given outside and inside variables, descriptions of their product have multiplicity at most fixed divisor powers on $q$ in the first placement, or on $q_0$ and $A_0$ in the second. Here $\tau(A_0)^C\ll_\xi1$. The short and long grouped coefficients are independent of these descriptions. Select a maximizing absolute discrepancy at each such pair of variables and its phase, absorbing the multiplicity into the outside coefficient; this is permitted by the uniform smoothness conditions in (11). It does not assert pointwise distribution for a prescribed $q_0$.

**Remaining positions.** All nonunit positions now have exponent at least $(1-x')/3-\rho>.27$. There are at most three, all free. If there is only one, replace its roughness by the upper through $Y_0$ detailed in Section 7. Write the position as the sieve divisor times a smooth integer of length at least $N^{.79}$. Since $M\le N^{.58}$, ordinary progression rounding and partial summation, with unit inclusion-exclusion in the model, cost $N^{o(1)}$ per fixed modulus and fixed factor, or give zero together if that factor is not a unit. The number of choices of the fixed factor is $\ll N^{(2K_0+4)\omega}$, so summing the rounding errors with divisor multiplicities saves a power.

Otherwise the two largest exponents sum to at least $2/3$. Free both by the same band replacement. Write $n=c_* d_1 t$, with $d_1,t$ the two smooth integers and $c_*$ containing both sieve divisors and the remaining positions. Impose coprimality to $N$ on the remaining positions before freeing the chosen ones, by the same rough large-prime estimate as above. With the two lengths $D_1,T_1$ ordered smaller first, we have
\[
 c_* D_1 T_1\asymp N,\qquad
 \nu(qc_*)\le x'+1/3+O((K_0+1)\omega)+o_\xi(1)<1/2-3\rho ,
 \qquad (N,c_*)\le N^{2(2K_0+4)\omega}.
\]
Since $(qr,N)=1$ we can insert the common condition $(c_*d_1,qr)=1$ in both actual and principal terms, with only $1_{(t,qr)=1}$ left in the latter numerator. **Keep that common condition** when expanding $(r,N)=1$ over $w\mid(r,N)$. For $w>N^\lambda$ with sufficiently small fixed $\lambda>0$ the cost per $w$ is $O(N^{1+o(1)}/w)$: in an actual solution $w\mid n$ and all multiplicities are divisor bounded on $n,N-n$; the principal term admits the same bound by reciprocal summation. For smaller $w$ substitute $r=wr'$ and apply (8) with
\[
              a_{\rm switch}=qw,\qquad c_{\rm switch}=c_*,
                      \qquad (x,t,v)_{\rm switch}=(d_1,t,r').
\]
If $(qw,c_*)>1$ both sides vanish. Otherwise the three smooth lengths and the complementary scale $N/(qw\,{\rm length}(r'))$ all exceed $N^{.2}$. The level $qwc_*<N^{1/2-2\rho}$ and $(N,qwc_*)\le N^{\lambda+2(2K_0+4)\omega}$ give a fixed power saving against $N/(qwc_*)$ by taking $\lambda$ and then $\xi$ small enough. Reciprocal divisor moments pay the fixed-factor multiplicities with log powers. This exhausts the opened boxes.

# 7. Sieve errors on the two original arms

The estimates here are aggregate estimates. Pool the nonnegative partitions when bounding absolute errors. Which positions are freed has already been decided independently of the auxiliary divisors. Write each band upper as its no-hit test plus its nonnegative error. For a replacement error at least one band must contribute an error. On the actual line expand any preceding $b',c'$ upper in this way as well. At most four variable positions are involved, including $b',c'$. This applies to the initial $c'$ replacement, the $b'$ replacement in (20), and the later replacements on the $n$ side.

Index bands down from $Y_0$; the $X$ bands start at $h$. In each band $j$ where errors occur, designate the required distinct prime hits for **one** of the errors, on $m$ or $n$. Their number is at least $K_0+2\max(0,j-h)+1$ and at most $K_0+2j+1$. The total exponent of all designated primes is $\le(2K_0+6)\omega$. Further binomial counts and the elementary tuple and marker counts are bounded by fixed divisor powers on $m,n$; choices of patterns cost at most a constant per marked band. At every unmarked prime through $X$ both integers must avoid that prime, including $p\mid N$ because then $p\mid m$ if and only if $p\mid n$. Unmarked primes above $X$ can be ignored for this bound.

For positive $l\le N$ use
\[
            \tau(l)^C\ll_C
                \sum_{\substack{d\mid l\\d\le N^{.1}}}\tau(d)^{21C}.
\]
Separate the at most ten prime factors above $N^{.1}$ counted with multiplicity. Greedily pack the other primes into packets up to $N^{.1}$; consecutive packets have combined product greater than $N^{.1}$, so there are at most 21. Use submultiplicativity and the packet with largest divisor count. Once these short labels on both arms and the designated primes are fixed, the imposed classes are incompatible or give one progression modulo their lcm $D_0\le N^{.21}$. No unmarked prime through $X$ may divide $D_0$. For the set $\mathcal J$ of marked bands the upper on this progression is
\[
                   \ll C_1^{1+|\mathcal J|}\frac{H}{\xi^2 D_0}.       \tag{24}
\]
Indeed the local excluded proportion is $2/p$ for $p\nmid N$, $1/p$ otherwise; missing bands cost a bounded factor per band in the product. Even orders $8+2j'$ on the $X$ bands $j'\ge0$ give an upper bounded by a constant times that product by the summable relative factorial errors. The sieving divisors are $\le N^{20\xi}$, so integer rounding is negligible even allowing two residue choices at each prime.

In the sum of (24) the local factors for short labels at primes above $X$ are $1+O_C(1/p)$ up to $N$, costing at most a polynomial in $1/\xi$. Free choices in a marked band cost a constant. For a designated prime the local denominator exponent is $\max(i_1,i_2,1)$ for short label exponents $i_1,i_2$; summing these with their weights still costs $O_C(1/p)$. Selecting $s$ distinct primes in a band therefore costs at most $C_2^s/s!$. There are $O(\log(1/\xi))$ initial bands needing the common lower bound $K_0+1$, after which the required number increases by two per band. The total over nonempty $\mathcal J$ is rapid even with the polynomial losses.

On the model side sum $e_c$ **with its sign first** at fixed $n,A_0,b'$. When $(n,A_0b')>1$ the term is zero. Otherwise at $p\le X,\ p\nmid N$ the local rate is zero for $p\mid n$, $1/p$ for $p\mid b'$ and $1/(p-1)$ elsewhere. This includes $p\mid e_b$ after opening $b'$; it is important that $e_b,e_c$ were allowed to overlap. The relative adjustment from the $1/p$ rate is $1+O(1/p^2)$. As in (21), the resulting positive multiplier is at most
\[
    \ll \frac{\mathfrak S(N)}{\xi L A_0b'}
                  \prod_{\substack{p\le X\\p\mid nb'}}(1+O(1/p)).
\]
The extra product costs a constant per marked band. For $n$ alone use the same short-label and designated-hit argument with a one-root upper $O(C_3^{1+|\mathcal J|}N/(\xi L D_0))$. The harmonic sum over the still-rough $A_0$ is bounded by (22). For $b'$ use its reciprocal weight: no unmarked prime through $X$ is allowed, the Euler sum with fixed divisor multiplicities at primes above $X$ is $1+O_C(1/p)$, and each marked band costs a bounded factor before designation. A prime designated for a $b'$ error costs $O_C(1/p)$ even allowing arbitrary powers in $b'$. The same factorial summation therefore works on this side. No unsifted absolute sum of $1/\varphi(e_c)$ was used against a rapid error. This proves (20) with rapid error and completes Theorem 1.

# 8. The low ranks and the numerical bound

## 8.1. Proper divisor sums below the half level

We claim that
\[
                E_\xi(T_\xi,P)=o_{\rm it}(1),\qquad
                E_\xi(Z_e,P)=o_{\rm it}(1)                           \tag{25}
\]
for each fixed $e$ in the latter assertion. For the first claim mark $s=1$, a prime or a product of two distinct primes, all prime factors above $X$, with $s<N^{1/2-\sqrt{\xi}}$. For the second use every squarefree $s$ with all prime factors above $X$ up to $N^{1/2-e}$, with weight $\mu(s)F_e(\nu s)$. We may impose $(s,N)=1$ on the actual line. Square divisors above $X$ have negligible cost as in Section 5.

On $m=N-n$ the further sieve through $X$ away from $N$ uses the upper of Section 5 and a lower obtained by subtracting, for each band, its upper-minus-lower difference times the other uppers. Indeed the product of the true tests lies between these two expressions by telescoping, using the nonnegative uppers. Take the lower through degree one higher than the even upper on its band. The largest sieve divisor has exponent at most $(2K_0+6)\xi$, smaller than both $\sqrt{\xi}/2$ and $e/2$ for sufficiently small $\xi$. The moduli in either case are therefore below the half level by a fixed power for each fixed $\xi$. Split signed weights into positive and negative parts before sieving. The product $s$ is exactly the above-$X$ part of the modulus; there is no placement multiplicity, and the band carrying the extra degree in a lower term is unique. Ordinary Bombieri--Vinogradov for primes on the two endpoints of $J_+$ thus suffices, using the actual residue $N$ for every modulus.

The local product and the relative factorial errors are those of (21). In the reference measure the remaining exponent is at least $1/2$ and its density is the Buchstab density of Section 5. The marked reciprocal cost is $O(1+\log^2(1/\xi))$ in the first case and at most $\prod_{X<p\le N}(1+1/(p-1))\ll1/\xi$ in the second, harmless against the factorial errors. These computations again use the list factorials, with a singleton term for $s=1$. The actual angular normalization in $T_\xi$ follows by bracketing the endpoints for each positive mark within the sieve margin, then taking their distances to zero at fixed $\xi$. For $Z_e$ use its Lipschitz bound and bounded rank at fixed cutoff as in Section 5. This proves (25).

## 8.2. Signs and walls

Let $C$ indicate rank three with largest angle $<1/2$. On ranks one to three and off $|\max t_i-1/2|\le\sqrt\xi$ we have
\[
                  T_\xi+2B_D=P-2C'.
\]
Indeed on rank two exactly one singleton is counted. In a noncentral triple there are two singletons and precisely their pair. In a central triple there are three singletons and no pair. A mark in (1) requires both $b$ and the remaining cofactor to have angles larger than that of $a$, with the angle of $b$ smaller than the last angle. Thus at rank three only $a=p_1,b=p_2$ is possible, and at ranks one and two no mark is possible.

The wall has reference mass $O(\sqrt\xi(1+\log(1/\xi)))$ in these ranks by integration. For the actual count fix a prime $p$ on the wall and, if present, the smallest prime $f$ of angle below $.01$; take $f=1$ otherwise. No other prime can have angle below $.01$ on this wall at these ranks. The progression $pf\mid m$ has length $\gg N^{.47}$. Require the remaining factors and $N-m$ to have no prime divisor below $N^{.001}$ off $pf$. The same upper as (24) costs $O(H/(pf))$; skipping factors at $pf$ costs $1+o_\xi(1)$ as $p,f$ have no prime factors at most $X$. The reciprocal sum on $p$ is $O(\sqrt\xi)+o_\xi(1)$, that on $f$ is $O(1+\log(1/\xi))$. Thus the bounded low-rank wall error is negligible. Subtracting the low part from (25) and (2) gives (4) with both signs as displayed there.

For the smooth test, $B_D^\Phi=B_D$ on ranks one through three, because every prime in $m/a$ at a possible mark has angle above $1/2-1/7>\sigma$. The desired value of $Z_e$ there is $P-2C$, attained outside $|\max t_i-1/2|\le2e$. On rank two the error is bounded on an interval of length $O(e)$. On rank three with least angle $x\ge .01$ the same is true with bounded angular density. For $x<.01$ the other angles $y<z$ stay above $.48$ on the wall. If central, $z$ is within $x$ of $1/2$ and the error is bounded. Otherwise
\[
           Z_e=F_e(x+y)-F_e(y),\qquad |Z_e|\ll\min(1,x/e),
\]
since $F_e(x)=1$ and $z\ge1/2$. Together the two small-$x$ regions cost
\[
       \ll\int_0^{.01}\frac{\min(2e,x)+2e\min(1,x/e)}x\,dx
                      \ll e(1+\log(1/e)).
\]
For the actual version fix all but the largest prime, of product $f$. The last prime and its reflected partner are two linear prime tests in a range of length $O(N/f)$ with $N/f\ge N^{1/3}$ and $(f,N)=1$. The two-root upper through $N^{.001}$ costs $O(H/f)$. Taking the harmonic limits on the fixed primes gives the same estimates: at fixed $\xi$ the angles differ by $O(\log L/L)$ from their $\nu$ values and the largest angle is their complement. We can thus enlarge the finitely many walls and amplitude bounds by a vanishing amount before taking that limit. Consequently (25) and (3) give
\[
 \frac GH+E_\xi(V_e,P)
   =1-2d_\xi(C')+2[C',P]_\xi+
                   O(e(1+\log(1/e)))+o_{\rm it}(1).                  \tag{26}
\]

## 8.3. Area left in the central triples

For least angle $x\ge1/7$ the entire central mass is
\[
 I_0=\int_{1/7}^{1/3}
 \frac{\log((1-x-u(x))/u(x))}{x(1-x)}\,dx,\qquad u(x)=\max(x,1/2-x).
\]
For $0<x<1/7$ the $y$ interval has length $x/2$ and $1/(yz)\le7$ with $z=1-x-y$. The two margins in $x$ cost at most $7\kappa$, those in $y$ at most $14\kappa\log(1/\kappa)$. We have $I_0<.488329$ by the rational calculation below, hence $d_\xi(C')<.48836$ and $1-2d_\xi(C')>.0232$.

On a mesh interval $[l,r]$ use $a=\max(l,1/2-r)$, so that $x(1-x)\ge l(1-l)$ and the log ratio is at most $\log R$ with $R=(1-l-a)/a$. Set $t=(R-1)/(R+1)$, use the positive odd series through order 15 with the geometric upper remainder $2t^{17}/(17(1-t^2))$, and round each charge upwards at scale $10^{12}$.

```python
from fractions import Fraction as F
from math import ceil
n, S = 4096, 10**12
w = F(4,21*n)
B = 0
for i in range(n):
    l = F(1,7)+i*w
    r = l+w
    a = max(l,1-r-F(1,2))
    R = (1-l-a)/a
    t = (R-1)/(R+1)
    assert 0 <= t < 1
    u = 2*sum(t**(2*j+1)/(2*j+1) for j in range(8))
    u += 2*t**17/(17*(1-t*t))
    B += ceil(S*w*u/(l*(1-l)))
print(B)
assert B == 488328807888
assert B < 488329*S//10**6
```

# 9. Uniform tails of the compact test

The last requirement is a truncation whose cost does not depend on the roughness cutoff. For every fixed $r>1$ we prove
\[
 \begin{split}
 &\limsup_{\xi\downarrow0}\limsup_{2\mid N\to\infty}
    \left([r^{\omega_{\rm ar}}|V_e|,P]_\xi+
                     d_\xi(r^{\omega_{\rm ar}}|V_e|)\right)\ll_{e,\Phi,r}1,\\
 &\limsup_{\xi\downarrow0}\limsup_{2\mid N\to\infty}
    \left([r^{\omega_{\rm ar}}|V_e|1_{t_1<\delta},P]_\xi+
               d_\xi(r^{\omega_{\rm ar}}|V_e|1_{t_1<\delta})\right)
                   \ll_{e,\Phi,r}\sqrt\delta\qquad (0<\delta<\kappa/4).
 \end{split}                                                        \tag{27}
\]
On a squarefree row of rank $k\ge4$ use Fourier inversion in $F_e$ or $\Phi$. At frequency $v$ the signed divisor sum becomes a product of $1-\exp(\mathrm i v t_i)$ over all slots, except for the one marked prime in $B_D^\Phi$. The omission is legitimate because the divisor $d\mid m/a$ is independent of the choice of $b$ at that $a$. There are at most $1+k2^k$ terms before the factor 2 in $V_e$, and each unexposed factor costs at most two. For any exposed position $x=\nu p$ use
\[
                      W_v(x)=\min(2,2|v|x)+1_{x\ge\kappa/2}.
\]
This also allows the omitted mark, since $\nu m\ge1/2$ and the mark has angle at least $\kappa$. Both transforms, including the normalization constants, are Schwartz.

Expose the first $j=\lfloor k/2\rfloor\ge2$ primes $p_i$ in order, $x_i=\nu p_i$. Their product $d_*$ is at most $\sqrt N$. On $d_*\mid m$ we have $(d_*,N)=1$, and the progression has length $\gg\sqrt N$. Sieve the remaining positions of $m$ through $N^u$, $u=\min(.001,x_j)$, and $N-m$ through $N^{.001}$, skipping the primes of $d_*$. The cost is
\[
                         \ll H/(u d_*).                              \tag{28}
\]
There are two roots up to the smaller cutoff, merging at primes of $N$, and a single root above it. For example the Selberg upper square with legs through $N^{.02}$ retains a fixed fraction of the full Euler denominator: the mean log under the product weights $g(p)/(1-g(p))$ on squarefree divisors, for excluded proportion $g(p)$, is $\sum g(p)\log p\le .002L+O(1)$. Markov's inequality then gives the fraction, with total rounding $N^{.04+o(1)}$ by the divisor bound for the sieve weights and root counts. The skipped primes cost $1+o_\xi(1)$ uniformly at fixed $\xi$. The remaining primes really do exceed $p_j$ by squarefreeness. Finally $1/u\le1000/\sqrt{x_1x_2}$.

Drop the order on the first two exposed positions and retain it on the last $j-2$ of them. After the $N$ limit the true absolute contribution at frequency $v$ with tilt $r^k$, normalized by $H$, is bounded by a constant times
\[
 k(4r)^k
   \left(\int_0^1 W_v(x)\frac{dx}{x^{3/2}}\right)^2
   \frac{\left(\int_0^1 W_v(x)\frac{dx}{x}\right)^{j-2}}{(j-2)!}.      \tag{29}
\]
At fixed $\xi$ there are finitely many ranks and the prime harmonic theorem applies away from zero. For that first limit one may use the bound of two per divisor factor and the finite label count as a majorant against the transforms. The squared factor in (29) is $O_\kappa(1+|v|)$, and the second base is $O_\kappa(1+\log(1+|v|))$. Since $k=2j$ or $2j+1$, the sum over ranks has at most polynomial growth in $1+|v|$ for every fixed $r$, integrable against the transforms. On $t_1<\delta$ restrict one of the first two integrals to $0<x\le\delta$; that integral costs $O(|v|\sqrt\delta)$.

For the reference measure eliminate the largest angle at cost at most $k$, retaining the order and the factors $W_v$ on all earlier positions. The resulting integral is bounded by the $(k-1)$-st power of the second base divided by $(k-1)!$. On the face integrate one position separately at cost $O(|v|\delta)$. This gives the same absolute summability and proves (27).

Using $1_{k>K}\le r^{k-K}$ in (27), we can replace $V_e$ in (26) by $V_{e,K,\delta}$ at the cost in (5). This proves Theorem 2. The result identifies a signed comparison on finitely many compact regions opposite an actual prime. It does not exclude a positive discrepancy of the size needed to offset the predicted prime-pair contribution.

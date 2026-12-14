# A sparse product sieve for the prime-slot trace

The multiplier in the dispersion estimate is not small. We first merge the two short spectral indices, as in [OSM](one-smooth-merged.md). The extra point is that one of the merged sequences is a **complete smooth interval** and the other is sparse at each fixed level. A second Kuznetsov formula, now at infinity against infinity, permits two Poisson summations. This estimate concerns separated progression weights, not a positivity assertion.

## 1. The large sieve used here

Write $e(x)=\exp(2\pi i x)$. We use the level-z spectral normalization of [H4 §3](hecke-fourth-lift.md), trivial character, $c_{\pi,\infty}(m)=\sqrt{|m|}\rho_{\pi,\infty}(m)$ and $d\omega_\pi=1/\cosh(\pi t_\pi)$, with all old forms included. All scales are polynomially bounded in a large parameter X, and $X^{o(1)}$ permits arbitrarily small fixed powers. Let $z\ge2$, $M,D\gg1$, and suppose
\[
                M^2\le X^\lambda z,\qquad \lambda\ge0 .
\]
For $b_d$ supported on positive $d\asymp D$ with $(d,z)=1$ and $W$ smooth on a fixed compact subinterval of the positive reals, put $C_W=1+\max_{0\le j\le 8}\|W^{(j)}\|_\infty$. For $T\ge2$, we claim
\[
 \begin{split}
 \sum_{|t_\pi|\le T}\left|\sum_{m,d}W(m/M)b_d c_{\pi,\infty}(md)\right|^2d\omega_\pi
 &\ll X^{\lambda+o(1)} T^{32} C_W^2
             \left(M\|b\|_2^2+\frac{MD}{z}\|b\|_1^2\right).       \tag{1}
 \end{split}
\]
The coarse T dependence will be used only at low heights. In particular, if $b$ has J nonzero positions, its extra **squared** price over $M\|b\|_2^2$ is at most $1+DJ/z$, rather than $1+DM/z$. We need the smooth m coefficients, not arbitrary coefficients on the merged support.

### The spectral test and its geometric transform

Use [Humphries, Theorem 2.3](https://arxiv.org/pdf/1609.06740#page=6), with the even entire function
\[
          h(t)=e^{-t^2/T^2}\prod_{j=0}^7(t^2+(j+1/2)^2).
\]
It is bounded below by an absolute positive constant on the required real and imaginary spectra ($|\Im t_\pi|\le 7/64$) and nonnegative on the rest. On the spectral square discard the nonnegative continuous part. The diagonal constant is $O(T^{18})$; by divisor multiplicity the diagonal costs $O(X^{o(1)} T^{18}C_W^2 M\|b\|_2^2)$. The remaining kernel involves
\[
  G(x)=2i\int_{\mathbb R}J_{2it}(x)\frac{t h(t)}{\cosh\pi t}\,dt .
\]
We give enough detail on its oscillation because a bound by absolute values alone on large geometric arguments would lose a power.

Write $P(v)=\int_{\mathbb R} t h(t)\tanh(\pi t)\cos(2tv)\,dt$. Then
\[
       G(x)=\frac4\pi\int_0^\infty\cos(x\cosh v)\,P(v)\,dv.         \tag{2}
\]
Indeed pair the positive and negative t in G and use $J_\nu-J_{-\nu}=-2\sin(\pi\nu/2)(K_\nu(ix)+K_\nu(-ix))/\pi$, with both J arguments x, followed by the integral representation of K at $\nu=2it$ ([DLMF 10.27.8](https://dlmf.nist.gov/10.27#E8), [10.32.9](https://dlmf.nist.gov/10.32#E9)). One may first add a common positive real part to the two K arguments. As it decreases to zero, the integrals on the v side after the t integration converge absolutely. Before integration in t, convergence for each fixed x is justified uniformly in the regularization by bounding the portion up to $\cosh v\asymp 1+(1+|t|)/x$ trivially and integrating once by parts beyond a sufficiently large such cutoff in the phase $\pm x\cosh v\pm2tv$; the damping is monotone. The resulting logarithmic growth is harmless.

The shift by $8i$ in the exponential version of P is allowed since all intervening poles are cancelled. Thus $|P^{(j)}(v)|\ll_j T^{18+j} e^{-16v}$ for $v\ge0$. Also $\int_0^\infty P(v)\,dv=0$ by Fourier inversion at zero. For $0<x\le1$ this gives $|(x\partial_x)^jG(x)|\ll T^{18}x^2$ for $0\le j\le 6$ by subtracting the constant in the cosine. For $x\ge1$ write
\[
     G(x)=x^{-1/2}\sum_{\pm} e^{\pm i x}V_\pm(x),
       \qquad |(x\partial_x)^j V_\pm(x)|\ll_j T^{30}\quad(0\le j\le6).
                                                                    \tag{3}
\]
To see this put $w=2\sinh(v/2)$ in (2), so $\cosh v=1+w^2/2$. The new amplitude and its derivatives of orders $k\le8$ are $O_k(T^{18+k}(1+w)^{-33-k})$. After differentiating outside $e^{\pm ix}$ one needs the integral with extra powers $(xw^2)^a$, $0\le a\le j$. The region $w\ll x^{-1/2}$ has the required $x^{-1/2}$ length. On dyads $w\asymp W_0\gg x^{-1/2}$, integration by parts $a+1$ times gives $O(T^{30}W_0/(xW_0^2))$, summable with the same saving. These bounds also apply on fixed enlarged transition intervals after changing constants.

## 2. The product congruence

Fix $d,d'\asymp D$. For $c\equiv0\bmod z$ let $x=4\pi M\sqrt{dd'}/c$ and define the two-variable transform
\[
 I_x(\alpha,\beta)=
        \iint W(y)\overline{W(y')}\,G(x\sqrt{yy'})
                     e(-\alpha y-\beta y')\,dy\,dy'.
\]
Uniformly,
\[
 |I_x(\alpha,\beta)|\ll T^{30}C_W^2\,
     \min(x^2,x^{-1})
     \left(1+\frac{|\alpha|+|\beta|}{1+x}\right)^{-4}.              \tag{4}
\]
For $x\le1$ use the small-argument derivative bounds and ordinary integrations by parts. For $x\ge1$, in the range $|\alpha|+|\beta|\ll x$, insert (3) and apply the second-derivative test in y at each fixed $y'$: the phase $\pm x\sqrt{yy'}-2\pi(\alpha y+\beta y')$ has second derivative of size $\asymp x$. The saving $x^{-1/2}$ is additional to that of (3). Outside a sufficiently large such range the first derivative in the larger-frequency variable has magnitude $\gg|\alpha|+|\beta|$ and five integrations by parts give (4), since higher phase derivatives cost $O(x)$. The support is away from either axis.

Expand the Kloosterman sum in the geometric term of Theorem 2.3 and perform Poisson summation in m and its second copy. Apart from the factor $M^2/c$ the result is the sum of $I_x(Mu/c,Mv/c)$ over units $a\bmod c$ and
\[
             u\equiv da\pmod c,\qquad v\equiv d'\bar a\pmod c .
\]
Both residues are nonzero modulo z since $(dd',z)=1$. Thus $uv\ne0$, and
\[
                              uv\equiv dd'\pmod c .
\]
For $|u|,|v|\le R c(1+x)/M$ with $R\ge1$ there are
\[
          \ll X^{o(1)} c^{o(1)} R^{o(1)}
                   \left(1+\frac{R^2 c(1+x)^2}{M^2}\right)
\]
ordered pairs. Count the nonzero products in their single progression and then their divisors, allowing both signs. Each pair comes from at most $(d,c)$ classes a already by the first congruence. Summing dyads in R with (4), the absolute cost per c, after both m sums, is at most
\[
 X^{o(1)}c^{o(1)} T^{30}C_W^2(d,c)
   \left(M^2/c+(1+x)^2\right)\min(x^2,x^{-1})
 \ll X^{\lambda+o(1)}c^{o(1)} T^{30}C_W^2(d,c)\min(x^2,x).
\]
Write $c=z l$, $P=MD/z$, so $x\asymp P/l$, $(d,c)=(d,l)$. Each dyad $l\asymp U$ satisfies $\sum (d,l)\ll U\tau(d)$ by the divisor bound, even when d exceeds the dyad. Hence
\[
      \sum_{l\ge1} (zl)^{o(1)}(d,l)\min((P/l)^2,P/l)
                            \ll X^{o(1)} P .
\]
For $P<1$ this follows already from the square term; otherwise use the first power up to P and the square thereafter. All the infinitesimal powers in the unbounded tails may be taken arbitrarily small, say below $1/10$. Multiplying by $|b_d b_{d'}|$ and summing proves (1). The argument is at a fixed level, without independence assumptions on the varying sparse supports.

## 3. The dispersion assertion and the actual difference

We give a split version and allow a composite rough slot. Use precisely the hypotheses, variables and conclusion of the split estimate in [CS §1](composite-short-slots.md): dyadic short and long sequences at U and V with $UV\asymp X$, short sequence rough through $z_0=X^{1/(\log\log X)^3}$ and Siegel–Walfisz in [Lichtman's (2.2)](https://arxiv.org/pdf/2309.08522#page=9), one-bounded separated modulus weights at $Q,R,S$, the last two supported on $z_0$-rough integers. The factors of scales R or Q can be units. Write $s=\log_X S,\ U_0=UR,\ v=\log_X U_0$. Specifically, for all fixed J,
\[
 \sup_{0<|a|< X^{1+\epsilon}}
 \left|\sum_{\substack{q\sim Q,r\sim R,t\sim S\\(qrt,a)=1}}
  \gamma_q\mu'_r\lambda_t
     \sum_{i\sim U,j\sim V}\alpha_i\beta_j
       \left(1_{ij\equiv a\bmod qrt}
                         -\frac{1_{(ij,qrt)=1}}{\varphi(qrt)}\right)\right|
             \ll_J X(\log X)^{-J}                                  \tag{5}
\]
for fixed $0<\kappa<10^{-4}$, $0<\epsilon<\kappa/10^6$ and
\[
 \begin{gathered}
      |\log_X(QRS)-.5|\le\epsilon,\quad s\ge.25,\quad
             v+s\ge.5+\kappa,\qquad 2v+s\le1-\kappa,\\
        v+4s\le1.5-\kappa,\qquad 6v+8s\le4-\kappa.                 \tag{6}
 \end{gathered}
\]
As usual the constants may depend on all fixed parameters. In particular an actual residue $a=N$ is allowed if $X$ is between $N/(\log N)^{12}$ and $10N$. The internal residue range of [Lichtman, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=11) is retained; this is not just a fixed-shift version.

Use [H4+ §2](hecke-exceptional-interpolation.md) and CS §4 through the nonzero trace. Here are the scale and multiplicity details. The combined $rt$ slot has divisor-bounded weight and is still rough; subdivision into a bounded number of intervals permits a single product dyad. Put $A=|a|$, allowing the full internal supremum. The first cutoff in that proposition is below 1 since $v\le .375$; also $U/Q\gg X^{\kappa-\epsilon}$. The difference and frequency lengths satisfy
\[
    F\asymp U/Q,\quad H\asymp QR^2S^2(\log X)^5/V,\quad
    F,H\le X^{v+s-.5+2\epsilon},\qquad
    FH/S\ll X^{-\kappa+4\epsilon},\quad 2F,2H<S .
\]
In the square after the first Cauchy inequality, drop the difference congruence only as in H4+ §2. The outer variables merge to lengths $C=U_0 S$ and $U_0$ with divisor multiplicity; this gives H4 (3) with $U_0$ in place of U, replacing its prime summation variable by the present residual slot. The factor outside the square root is at most $X^{2\epsilon+o(1)} U/(QR S^{3/2})$ as there, and the reference for the square is $U_0^2 S^3$. Neither the residual slot nor its product with r requires uniqueness. For the two copies $p,p'\sim S$ of the slot, let
\[
 z=pp',\quad \Delta=hp'-h'p,\quad n=|f\Delta|,\qquad
            f\le F,\quad 1\le h,h'\le H'\le H,\qquad (A,z)=1 .
\]
Here $f,h,h'$ are positive; signs have been separated. Factorization of $hp'=h'p$ gives at most $X^{o(1)}HS$ quadruples when $\Delta=0$, so its relative cost is $X^{o(1)}FH/S$. Completion of the other variable of length $U_0$ has zero-frequency relative cost $X^{o(1)}F H^2/(U_0 S)$ by the Ramanujan bound. Indeed the zero-mode factor is $U_0/c\asymp1/S$. For each fixed $p,p',f,h,h'$ with $\Delta\ne0$, the sum of $(Af\Delta,c)$ over $c\asymp C=U_0S$ is at most $O(C\tau(|Af\Delta|))$. Thus the zero term costs $X^{o(1)}U_0 S^2 F H^2$ before division by $U_0^2 S^3$. Its exponent $2(v+s)-1.5+O(\epsilon)$ is negative with room: (6) gives $s<1/3$ and $2v+s\le1-\kappa$.

For the remaining terms take dyads
\[
  |m|\asymp M\ll X^\epsilon S,\quad n\asymp D'\ll FHS,\quad
  \rho_M=M/S,\qquad \rho_D=D'/(FHS).
\]
Use a **smooth** dyadic partition of the entire nonzero m axis in the Poisson formula of H4 §2; discard whole distant dyads by rapid decay, not a sharp endpoint on the last dyad. At fixed pair $p,p'$ the coefficients $b_n$ are the counts with the stated constraints on $f,h,h'$ at this dyad and sign, allowing unit phases. In particular
\[
                   |\operatorname{supp}(b)|\le F H^2.              \tag{7}
\]
This uses the support count at the individual ordered pair, before any extension or summation over levels.

Let $e=(n,z^\infty)$ and $b^{(e)}$ denote the corresponding restriction. We use
\[
       \sum_{p,p'}\sum_e\sqrt e\,\|b^{(e)}\|_2
          \ll X^{o(1)} S^2 H\sqrt{F\rho_D}.                         \tag{8}
\]
Indeed fix $g=(p,p')$ and, within a dyad $f\asymp P\le O(F)$, put $w=hp'/g,\ y=\Delta/g\ne0$. As in [OSM (3)](one-smooth-merged.md), every prime of z dividing y divides $gw$, and thus
\[
 e\le(f,z^\infty)\,g(|y|,(gw)^\infty).
\]
For each fixed representation of $w,w-y$ one has $\sum_{f\asymp P}(f,z^\infty)\ll X^{o(1)}P$. Similarly $\sum_{0<|y|\ll D'/(Pg)}(|y|,(gw)^\infty)\ll X^{o(1)}D'/(Pg)$; both follow by summing the divisors supported on the primes of the given integer, of which polynomially many in size give $X^{o(1)}$ choices as in [OST §3](one-smooth-trilinear.md). There are $O(HS/g)$ choices of w, each pair of products $w,w-y$ having $X^{o(1)}$ factorizations. At any fixed pair $p,p'$ and n the multiplicity is $O(X^{o(1)}(1+Hg/S))$, by first selecting $f\mid n$ and then solving the reduced difference. Hence the sum of $e\|b^{(e)}\|_2^2$ over this gcd group is
\[
               \ll X^{o(1)}(1+Hg/S) HS D'/g .
\]
There are $O(S^2/g^2)$ pairs, and $X^{o(1)}$ possible e per pair. Apply Cauchy within the group first and sum $g^{-3/2}(1+Hg/S)^{1/2}$ at cost $X^{o(1)}$ to obtain (8). This includes the nonzero differences of equal slots.

## 4. Applying (1) after merging

We give details of this step to specify which coefficients are smooth and where the level and gcd requirements enter. In the notation of H4 §2 the nonzero Poisson term at outer modulus c has kernel
\[
   \frac{U_0}c\,\widehat\psi_2(mU_0/c)
                  S_K(m\bar z,\pm A n;c),\qquad(c,z)=1 .
\]
Here $S_K$ is an ordinary Kloosterman sum. Use precisely the infinity-to-0 Kuznetsov formula and rescaling in H4 §4; the external trace factor is $C\sqrt z/S\asymp U_0 S$. At fixed pair, the test is at argument $\asymp 1/Z_0$ where
\[
       Z_0=\frac{C\sqrt z}{4\pi\sqrt{A M D'}},\qquad
       Z_0^2\ll X^{o(1)}\frac{X}{A\rho_M\rho_D},\qquad
       Z_0^{-1}\ll X^{2\epsilon}.
\]
As in H4+ §3, use smooth separation in $\log(|m|/M)$ and $\log(n/D')$ with the Bessel argument times $Z_0$ held fixed. Indeed $c/C$ in the scaled test is the square root of the product of these two ratios divided by that scaled argument. All scaled derivatives are bounded because the transform of $\psi_2$ is rapidly decreasing at infinity. Keep an additional smooth cutoff equal to one on the m support. At each Fourier parameter the m sequence is thus $W(m/M)$ with W a smooth cutoff times a Mellin rotation, with signs separated. The n sequence has entries $b_n$ times a unit phase. Any fixed polynomial dependence on the Fourier parameters in (1) is absorbed in the rapidly decaying Fourier coefficients, also after differentiating the scaled test any fixed number of times. No unit test on m or arbitrary selection of m's is allowed here.

On the Maass spectrum take a simultaneous basis for the unramified Hecke operators, including old forms. With signs suppressed, write $n=e n_0$. The merging identity of [OSM (5)](one-smooth-merged.md) is
\[
 c_{\pi,\infty}(m)\overline{c_{\pi,0}(A n)}
       =\sum_{d\mid(A,n_0)}\mu(d)
           \sum_{j\mid(m,n_0/d)}
                c_{\pi,\infty}\!\left(\frac{m n_0}{d j^2}\right)
                          \overline{c_{\pi,0}(A e/d)}.               \tag{9}
\]
It uses $(A,z)=(n_0,z)=1$ and Fricke commutation with unramified Hecke operators. Keep the signs of the original legs; the absolute spectral squares with negative indices have the same estimates by reflection. There is no restriction $(m,z)=1$.

Fix $e,d,j$ in (9). The merged sequence has indices $m'w$ with $m=j m'$, $n=e d j w$. Its coefficients are $W(m'/(M/j))$ times the rotated $b^{(e)}_{edjw}$. Here $w\asymp D'/(edj)$ is coprime to z, since $(n_0,z)=1$. Apply (1) at scales $M/j,\ D'/(edj)$ with $\lambda=3\epsilon$, valid since $M\ll X^\epsilon S$. If either dyad has no positive integer it contributes nothing. By (7), the first-leg norm through height T, up to the absorbed Fourier cost, is at most
\[
     X^{2\epsilon+o(1)}T^{16}\sqrt{M/j}\,
            \|b^{(e)}_{edj\cdot}\|_2
                  \left(1+\frac{F^2 H^3}{S}\right)^{1/2}.          \tag{10}
\]
Indeed $D'/(edj)\ll FHS$, the support has size at most $F H^2$ and $z\asymp S^2$. The sum over j costs at most $X^{o(1)}$ times the same expression with $\sqrt M\|b^{(e)}\|_2$, by Cauchy with $\sum_{j\le O(M)}1/j$ and the divisor count at each n. The d sum is over divisors of A.

At the second singleton coefficient $Ae/d$ use [ADL (2)–(3)](all-difference-lift.md) at the Fricke cusp, with $a_0=A/d,\ Y_0=\max(1,X/A)$ there. The level is odd, $e\mid z^\infty$ and $e\le D'\cdot O(1)<z$ by $FH/S\ll X^{-\kappa+4\epsilon}$. Fricke is applied on the entire square. The norm through height T is thus
\[
         \ll X^{\epsilon+o(1)} T\sqrt e ,
\]
including the factor $Y_0^{|\Im t_\pi|}$ on the exceptional spectrum, since $\sqrt{a_0Y_0}/z\ll X^\epsilon$ for $s\ge.25$. Use Cauchy in the spectrum for (9). The exceptional Bessel transform is bounded by
\[
     X^{o(1)}(1+(\rho_M\rho_D)^{-7/64})Y_0^{|\Im t_\pi|}
\]
using $|\Im t_\pi|\le7/64$ as in ADL. Low real heights up to $T=X^{4\epsilon}$ cost at most $X^{o(1)}$ for the transform and $X^{68\epsilon}$ for the height powers in the two norms. For larger dyadic heights one may use arbitrarily many integrations by parts in the first trace. Specifically the ordinary J or K kernel is an eigenfunction of $(x\partial_x)^2\pm x^2$ at eigenvalue $-4t_\pi^2$; transfer this self-adjoint operator against $dx/x$ to the compactly supported scaled test. Each repetition gives $O((1+Z_0^{-2})/T^2)$ in its scaled seminorm bounds, so ten repetitions suffice to sum even the $T^{17}$ cost using the ordinary transform estimate of H4 §4. The lower-height bound therefore suffices for the combined real ranges. For the holomorphic and Eisenstein spectra use the two original, unmerged legs as in H4 §4. The unramified multiplier costs $X^{o(1)}$ there, $M,D'\ll z$ separately, and the ordinary large sieve and transform decay give a smaller height cost. The odd level permits the convention at index 1 via indices 2 and 4, as in H4+.

Restoring all factors, using (8), $\sqrt M\le\sqrt S\sqrt{\rho_M}$ and absorbing $\sqrt{\rho_M\rho_D}(1+(\rho_M\rho_D)^{-7/64})$, the nonzero off-diagonal part of the square is at most
\[
  X^{90\epsilon+o(1)} U_0 S^{7/2} H\sqrt F
                 \left(1+F^2 H^3/S\right)^{1/2}.
\]
Relative to $U_0^2 S^3$, the exponent is bounded by
\[
   \frac12\max\{v+4s-1.5,\ 6v+8s-4\}+110\epsilon+o(1).
\]
This gives a fixed power saving by (6), including the exterior losses of §3. It proves (5).

## 5. Scope

For instance the pairs $(v,s)=(.27,.289)$ and $(.28,.289)$ have $6v+8s=3.932$ and $3.992$ respectively, with the other inequalities strict. These are exponents for **separated slots** in a progression sum; a conductor application must still verify the legitimate selection, residue, distribution and decomposition of the coefficients. The test does not cover $(.27,.30)$, where $6v+8s=4.02$, nor every $v=s$ beyond $2/7$. It is not an estimate of the sign of a full prime correlation.

# A genuine negative cross term on four-prime labels

This is a statement about **one branch** of the original fixed-cutoff measurement. It uses the true integers on both sides, not a replacement prime model. We give the coefficient-only Gram identity separately in §6. The rigorous gain is relative to a stated triangle-inequality budget; it is not a sign for the total quadratic form, or a Goldbach lower bound.

## 1. Objects and comparison

Use the conventions of [HC](single-primitive-band.md) and [SG](primitive-single-giant.md). Let \(N\) be even, \(L=\log N\), \(l=\log L\), \(J=[N/L^8,N-N/L^8]\) on the integers, \(J_\pm\) the strict upper and lower halves respectively, \(m=N-r\), and \(\nu=\log_N\). Put
\[
 H=\mathfrak S(N)N/(2L^2),\qquad
 \sigma=\eta^{.9995},\quad \delta=\eta^{.999},\quad\rho=\eta^{.9988},
 \quad Y=N^\sigma,\quad Z=N^\rho,\quad
 B=\sqrt N/L^A,\quad D=B/N^\delta
\]
with the full binary singular series and fixed \(A\ge10^6\). Put \(\alpha=\sigma/\rho,\ R=\log^2(1/\eta),\ F_0=N^{\rho R},\ K=2\lceil R\rceil,\ \xi=(2K+4)\sigma\). All limits take N to infinity first at sufficiently small fixed \(\eta>0\), then \(\eta\downarrow0\). An error is rapid if its absolute limsup in N is \(O_j(\eta^j)\) for every fixed j. Let \(E=e^\gamma\) for Euler's constant, and let \(\mathcal D(t)\) be Dickman's function, 1 on \([0,1]\) and 0 for negative t.

Let \(P_\pm\) be genuine prime indicators on \(J_\pm\) and \(F=F_{\rm last}1_{J_-}\) the genuine restricted triple from HC. Explicitly \(r=p_1p_2p_3\), ordered distinct primes, with
\[
 \nu p_1>.012,\qquad \nu p_3<.5-100\tau_*,
 \qquad .5-\nu p_3+(49/32)\nu p_1>25/64-100\tau_*,
 \qquad\tau_*=\eta^{.9986}.
\]
We normalize the signs by using
\[
                 G\in\{P_+,P_-,F,P_--2F,P_++P_--2F\}.             \tag{1}
\]
Simultaneous negation of a column does not affect the cross term or absolute budgets. Thus the two signed differences in (1) include the negatives of HC's \(G_-,G_\Sigma\). We use SG §§1,3 for the actual densities in units \(N/(2L)\): \(c_{P_\pm,\eta}=1\) and \(c_{F,\eta}\to c_F\in(.24781,.24782)\). In particular we may and do take \( .24<c_{F,\eta}<.25\). Every prime of r exceeds \(N^{.19}\) on these supports, as in HC.

Write \(R_Y(m)=\mu^2(m)1_{P^-m>Y}\) and \(s(m)=\prod_{p\le Z,p\mid m}p\). Labels s are squarefree, \(s\le N,\ (s,N)=1\), with all primes in \((Y,Z]\). The unit is included when explicitly stated. Put
\[
  A_s(t)=\sum_{x\mid s}\mu(x)\mathcal D(t-\log_Z x),\qquad
  t_b=\log_Z(D/b),\qquad
  \mathcal B_1=\{b\text{ prime}:(b,N)=1,\ 0\le t_b<R\}.
\]
Define the actual normalized quantities
\[
 \begin{split}
 V_s(G)&=H^{-1}\sum_{r\in J}G(r)R_Y(m)1_{s(m)=s},\\
 X_{s,b}(G)&=H^{-1}\sum_{r\in J}G(r)R_Y(m)1_{s(m)=s}1_{b\mid m},\\
 W_s(G;I)&=\sum_{\substack{b\in\mathcal B_1\\t_b\in I}}
                       A_s(t_b)X_{s,b}(G).
 \end{split}                                                        \tag{2}
\]
The last notation is local to this note. Put \(\mathcal T_s^{(1)}\) equal to **HC (3) with its actual cutoffs and b prime**, restated in §2. The comparison here is
\[
 \mathscr U(G)=\sum_{s>1}\sum_{b\in\mathcal B_1}|A_s(t_b)X_{s,b}(G)|,
 \qquad
 \mathscr V(G)=\sum_{s>1}|\mathcal T_s^{(1)}(G)|.
\]
We prove
\[
             \boxed{\ \liminf_{\eta\downarrow0}\liminf_{N\to\infty}
                      (\mathscr U(G)-\mathscr V(G))\ge5\cdot10^{-14}.\ } \tag{3}
\]
Thus the comparison on the original sum scale is a saving of at least \(5\cdot10^{-14}H\) in the indicated limiting sense. The baseline \(\mathscr U\) takes absolute values at every label and every large prime **after** the arithmetic count in (2). It need not be \(O(1)\) as \(\eta\downarrow0\).

The cross term producing (3) is on the following exact domain:
\[
 \begin{split}
 {\cal S}_4&=\left\{s=\prod_{i=1}^4 p_i\text{ an admissible label}:
                     .02<u_i=\log_Z p_i\le.026\right\},\\
 I&=[3.036,3.044],\qquad J'=[3.12,3.4].
 \end{split}
\]
Here and below the four prime factors are distinct. For each G in (1) the **real, uncentered** block satisfies
\[
 \boxed{\displaystyle \limsup_{\eta\downarrow0}\limsup_{N\to\infty}
       \sum_{s\in{\cal S}_4}s\,W_s(G;I)W_s(G;J')\le-10^{-23}.}          \tag{4}
\]
The unnormalized quadratic scale is \(H^2\). This is not a claim that the two separately centered packets have that sign. The small centering estimate used in (3) applies to the **full** b sum, not to either packet in isolation.

## 2. Inversion with the original conductor cutoff, in label norm

In HC's notation
\[
 \partial_k(r)=\prod_{p\mid k}(1_{p\mid m}-1_{p\nmid r}/(p-1)),\qquad
 \Theta_G(k)=H^{-1}\sum_{r\in J}G(r)R_Y(m)\partial_k(r).
\]
The branch in (3) is
\[
 \mathcal T_s^{(1)}(G)=
   \alpha\sum_{\substack{b\in\mathcal B_1,\ a\le F_0\\
                       ab>B/N^\xi}}
     \mu(ab)\,\frac{\mu((s,a))}{s/(s,a)}\, A_s(t_b)\Theta_G(ab),        \tag{5}
\]
where a is squarefree, prime to N, supported on \((Y,Z]\). Indeed these are exactly the prime-b terms of HC (1),(3): necessarily \(t_b<R\) since \(\xi<\delta\), and \(b>Z\) throughout \(\mathcal B_1\). We prove
\[
 \boxed{\displaystyle
   \sum_{s>1}\left|\mathcal T_s^{(1)}(G)+W_s(G;[0,R))
            -V_s(G)\sum_{b\in\mathcal B_1}\frac{A_s(t_b)}{\varphi(b)}\right|
                 \ \text{is rapid}.}                                  \tag{6}
\]
All label estimates here can include \(s=1\) for the expression in (5).

First restore \(ab\le B/N^\xi\) while keeping the given b interval and \(a\le F_0\). At fixed k the split is unique and \(k>1\), and
\[
        \sum_s \tau(s)(s,a)/s
           \le 3^{\omega(a)}\prod_{Y<p\le Z}(1+2/p)
           \ll 3^{\omega(a)}\alpha^{-2}.
\]
HC (8) and Cauchy with HC (15) for \(C=9\) pay this total rapidly since \(|A_s|\le\tau(s)\). Only genuine low conductors have been estimated this way.

Extend to all a of the stated prime support. For \(a>F_0\) insert \(\exp(\nu a/\rho-R)\). At fixed r, \(\sum_{b\in\mathcal B_1}|\partial_b(r)|\ll1\) since \(b>N^{.49}\). The absolute summed tail at that row, apart from \(\alpha^{-O(1)}\), is bounded by
\[
       e^{-R}\prod_{\substack{Y<p\le Z\\p\nmid N}}(1+3e|\partial_p(r)|)
          \ll e^{-R}\alpha^{-O(1)}10^{\omega(m)} .
\]
In fact for any fixed \(C\ge1\),
\[
      H^{-1}\sum_{r\in J}|G(r)| R_Y(m) C^{\omega(m)}
                                      \ll_C \sigma^{-O_C(1)}            \tag{7}
\]
in upper limit. To see this use the smallest \(\lfloor\omega(m)/10\rfloor\) prime factors to bound \(C^{\omega(m)}\) by \(C^{10}\sum_{d\mid m,d\le N^{.1}} C^{10\omega(d)}\); HC §2 bounds the normalized count on \(d\mid m\) by \(O(1/(\sigma d))\) for Y-rough d coprime to N. Common prime exceptions require a common prime above \(N^{.19}\), negligible at fixed \(\eta\). The Euler product over \(Y<p\le N\) proves (7). This treats the entire extended tail without a large-conductor assertion.

Now \(\mu(ab)=-\mu(a)\), \(\partial_{ab}=\partial_a\partial_b\). For an individual r the completed positive-sign local coefficient before that minus sign is
\[
   B_r(s)=\alpha
      \prod_{\substack{Y<p\le Z,\ p\nmid N\\p\nmid s}}(1-\partial_p(r))
                 \prod_{p\mid s}(\partial_p(r)+1/p).
\]
Every prime of r is above Z. On a true row \(R_Y(m)=1\), label \(s_*=s(m)\) is admissible. Divide the two local entries (absent, present) by \(p/(p-1)\). They are exactly
\[
 \begin{array}{c|cc}
             &0&1\\ \hline
 p\nmid m    &1&-1/p^2\\
 p\mid m     &1/p&1-1/p-1/p^2 .
 \end{array}
\]
Consequently the local vector differs in \(\ell^1\) from the correct unit vector by \(p^{-2}\) or \(2/p+p^{-2}\), respectively. The sum of these errors is \(O(L/Y)\). Telescoping the tensor product bounds its total variation error by \(\exp(O(L/Y))-1\) before restoring the common factor. Mertens gives
\(\alpha\prod_{Y<p\le Z,p\nmid N}p/(p-1)=1+o_\eta(1)\), uniformly. First use all squarefree products and then restrict to \(s\le N\); this cannot increase the error. Therefore
\[
                    \sum_s |B_r(s)-1_{s=s_*}|=o_\eta(1).
\]
Multiplication by \(\tau(s)\le 2^{1/\sigma}\) on the restricted labels is harmless **at fixed \(\eta\)**. Use (7), the absolute b sum above and \(b\nmid r\) on these columns (for F, \(\delta+\rho R=o(\tau_*)\)). This proves (6), including its sign and the combined label error.

## 3. The principal cost is small only after assembling all b

We have
\[
       \sum_{s>1}|V_s(G)|
             \left|\sum_{b\in\mathcal B_1} A_s(t_b)/\varphi(b)\right|
                    \ll_{\rm ls} \eta^{.996},                         \tag{8}
\]
where the notation refers to the N-limsup. This separate bound is a power, **not** claimed rapid. For \(s>\sqrt{F_0}\) insert \(e^{-R/2}\exp(\nu s/\rho)\) at fixed m. The resulting factor including \(\tau(s)\) is bounded by \(e^{-R/2}(2e)^{\omega(m)}\); (7) pays this tail rapidly.

For \(1<s\le\sqrt{F_0}\), \(|V_s(G)|\ll1/(\sigma s)\) by the same two-root upper count used for (7). The reciprocal prime theorem, uniformly under translations by the finitely many \(\log_Z x,\ x\mid s\) at fixed \(\eta\), replaces the inner sum in (8) by
\[
            \rho\int_0^R\frac{A_s(t)}{.5-\delta-\rho t}\,dt
                          +o_\eta(1)\tau(s).
\]
Indeed the interval lies above \(N^{.49}\) and each translated \(\mathcal D\) has bounded variation, including its unit jump. The omission of primes of N and the replacement \(1/\varphi(b)\to1/b\) are negligible. For \(s>1\) the integral of \(A_s\) over the full positive axis is zero, since \(\sum_{x\mid s}\mu(x)=0\). All shifts are at most \(R/2\). By \(\mathcal D(t)\le1/\lfloor t\rfloor!\), the tail past R costs \(O(\tau(s)\exp(-cR\log R))\) for an absolute \(c>0\). Replace the denominator's reciprocal by its value at zero with error \(O(\rho R)\); also \(\|A_s\|_1\le E\tau(s)\). Hence the total nonrapid contribution is
\[
           \ll \rho^2 R\,\sigma^{-1}
                   \sum_s\tau(s)/s
           \ll R\rho^4/\sigma^3
           = R\eta^{.9967}\ll\eta^{.996}.
\]
We used \(\prod_{Y<p\le Z}(1+2/p)\ll\alpha^{-2}\). Thus (6) gives
\[
       \mathscr V(G)=\sum_{s>1}|W_s(G;[0,R))|+O_{\rm ls}(\eta^{.996}).
                                                                      \tag{9}
\]
There is no corresponding deletion of the center from a single short b interval.

## 4. A numerical sign reversal of the fourth difference

Let \(a=.02\) in this section only, so \(a<u_i\le1.3a\). Then
\[
 A_s(t)=\Delta_{u_1}\Delta_{u_2}\Delta_{u_3}\Delta_{u_4}\mathcal D(t),
 \qquad \Delta_u f(t)=f(t)-f(t-u).
\]
The following inequalities hold uniformly on the indicated windows for every \(s\in{\cal S}_4\):
\[
             A_s(t)\le-.014a^3\quad(t\in I),\qquad
             A_s(t)\ge .06a^4\quad(t\in J').                        \tag{10}
\]
On \([2.932,3.4]\), \(\mathcal D''\) is continuous and \(\mathcal D'''\) has just one jump, of size \(-1/6\) at 3. In fact the jump of \(\mathcal D''\) at 2 is \(+.5\), so both statements follow from \(t\mathcal D'(t)=-\mathcal D(t-1)\). Off 3 in this range,
\[
 \mathcal D^{(4)}(t)=-\mathcal D'''(t-1)/t
      +3\mathcal D''(t-1)/t^2-6\mathcal D'(t-1)/t^3
                                  +6\mathcal D(t-1)/t^4.
\]
For \(1.932\le y\le2.4,\ y\ne2\), the four quantities
\((\mathcal D,-\mathcal D',\mathcal D'',-\mathcal D''')(y)\) are nonnegative and bounded respectively by \(1,.52,.75,1.25\), using \(1-\log y\) on the first part and the delay equation on the second. Thus \(0\le\mathcal D^{(4)}<1\) away from 3. For \(3<t\le3.4\) its first term alone is at least \(1/(3.4\cdot2.4\cdot1.4^2)>.06\). Since \(3.12-4(.026)>3\), ordinary fourfold integration proves the positive bound.

For I integrate three differences, leaving
\[
  \int_{\prod_{i=1}^3[0,u_i]}
       \left\{\mathcal D'''(t-h_1-h_2-h_3)-
              \mathcal D'''(t-h_1-h_2-h_3-u_4)\right\}\,d\mathbf h .
\]
The regular contribution is at most \((1.3a)^4\); the jump contributes \(-1/6\) times the volume crossing 3. For **every** \(t\in I\) the crossing includes \(0<h_i<a,\ 1.2a<\sum h_i<1.8a\), of volume
\[
         a^3\left(1-\frac{1.2^3-3(.2)^3}{3}\right)=.432a^3 .
\]
The formula follows from the two equal lower and upper simplex caps of the unit cube. Endpoints have zero volume. Since \(1.3^4a-.432/6=-.014878\), the first bound in (10) follows.

## 5. Weighted lower and upper sieves on the very same labels

For a nonnegative base column \(G_0=P_+,P_-\) or F and a packet \(T=I,J'\), put
\[
 Z_{s,T}(G_0)=\sum_{b:\ t_b\in T}|A_s(t_b)|X_{s,b}(G_0),\qquad
 M_{s,T}=\frac{1}{E\rho s}\sum_{b:\ t_b\in T}
                                      \frac{|A_s(t_b)|}{\varphi(b)}   \tag{11}
\]
with \(b\in\mathcal B_1\). Extend \(Z_{s,T}\) linearly to the signed columns. For the base columns at fixed \(\eta\), the classical linear sieve at level parameter \(s_0=2.9\) gives
\[
 \begin{split}
 Z_{s,T}(G_0)&\ge c_{G_0,\eta} f(s_0)M_{s,T}-e_{s,T,G_0},\\
 Z_{s,T}(G_0)&\le c_{G_0,\eta} F_{\rm siev}(s_0)M_{s,T}+e_{s,T,G_0},
       \qquad e_{s,T,G_0}\ge0,\quad
               \sum_{s\in{\cal S}_4}e_{s,T,G_0}=o_\eta(1),          \tag{12}\\
 f(s_0)&=2E\log(s_0-1)/s_0,\qquad F_{\rm siev}(s_0)=2E/s_0 .
 \end{split}
\]
Crucially, these are estimates **with the actual varying weights in (11)**.

Here is the application in detail. Fix \(s,b\) in the given supports and write \(m=sbv\). At small \(\eta\), \(\alpha<.02\), so all four label primes exceed Y. Impose that v has no prime divisor through Z. Primes of N through Z cannot divide v on the counted rows; for the sieve omit also primes of s, whose repeated factors will be paid below. For fixed s,b the sieve moduli d are squarefree, coprime to \(sN\), composed of primes through Z and at most \(Z^{2.9}\) in product. Each condition is \(r\equiv N\bmod sbd\) with
\[
        sbd\le D Z^{.104+2.9-3.036}=D Z^{-.032}<B .
\]
All residues are reduced; \(r\) is a unit modulo every \(sbd\) by the actual prime ranges in §§1–2. Thus the model size before sieving is \((\sum_rG_0(r))/\varphi(sb)\); the rates are \(1/(p-1)\) for \(p\le Z,\ p\nmid sN\), zero otherwise. They satisfy the uniform dimension-one upper condition, with 2 omitted. The product of survival factors is \((1+o_\eta(1))\mathfrak S(N)/(E\rho L)\) by Mertens; omitting the four primes through s is a relative \(1+o_\eta(1)\). Also \(s/\varphi(s)=1+o_\eta(1)\). This yields the stated normalization after division by H.

Use the ordinary bounded linear sieve weights on this sequence as in SG §4 (Friedlander–Iwaniec, *Opera de Cribro*, Ch. 11). Multiply the two valid bounds at each \(s,b\) by the nonnegative number \(|A_s(t_b)|\le16\) **before** summing b. The total error over s is \(o_\eta(1)\): HC §3 bounds the sum of absolute progression discrepancies through B for each of the actual three columns. In a modulus \(q=sbd\) the prime \(b>N^{.49}\) is unique, and the choices of four label primes are \(O_\eta(1)\), since all exceed \(N^{.02\rho}\). Thus no maximum over labels and no per-label invocation with an unsummable error are needed. The uniform main errors are also summable since \(\sum_s M_{s,T}\ll1\) on \({\cal S}_4\). Square repetitions omitted above require \(p^2\mid m,\ p>Y\), hence at most \(O(N/Y)\) rows and bounded multiplicity at fixed \(\eta\); they are negligible in total. This proves (12).

Write \(D_0=2E/2.9\). By (12) applied with the **same** \(M_{s,T}\), each \(Z_{s,T}(G)\) in (1) is at least its indicated coefficient times \(M_{s,T}\), minus a nonnegative error summable to \(o_\eta(1)\):
\[
   D_0\times
      \begin{cases}
          \log1.9 & (P_\pm),\\
          c_{F,\eta}\log1.9 & (F),\\
          \log1.9-2c_{F,\eta} & (P_--2F),\\
          2\log1.9-2c_{F,\eta} &(P_++P_--2F).
      \end{cases}
\]
The smallest of these is greater than \(.19E/2\) since \(.24<c_{F,\eta}<.25\). In particular a possible triple excess has been charged with the **upper** sieve, not the lower one. The prime reciprocal theorem on the fixed packet, or just (10) and (SG 5), gives
\[
       M_{s,T}\ \ge\ \frac{2|T|\,d_T}{Es}(1+o_\eta(1)),
      \qquad d_I=.014a^3,\quad d_{J'}=.06a^4 ,
\]
uniformly in s. It follows that, for all sufficiently large N, outside a common exceptional subset of \({\cal S}_4\) with \(\sum 1/s=o_\eta(1)\),
\[
         -W_s(G;I)\ \ge \frac{1.5\cdot10^{-10}}s,\qquad
          W_s(G;J')\ge \frac{4\cdot10^{-10}}s .                     \tag{13}
\]
Indeed \(.18|I|d_I=1.6128\cdot10^{-10}\) and
\(.18|J'|d_{J'}=4.8384\cdot10^{-10}\). Use (10), and charge errors exceeding the remaining fixed margin divided by s; union over the two windows and the finite list of columns. This is why mere unweighted bin counts would not be adequate.

To bound the exceptional contribution in (4) we record the pointwise estimate \(|W_s(G;T)|\ll1/s\) on **all** these s. At fixed s,b upper-sieve \(v\le N/(sb)\) through Z and \(r=N-sbv\) through \(N^{.001}\); these are necessary conditions. The length is at least \(N^{.48}\) at small \(\eta\). The two roots at common primes coincide at primes of N, and primes of sb cost \(1+o_\eta(1)\) when omitted. The product of survival probabilities is \(O(\mathfrak S(N)/(\rho L^2))\). As in HC §2, even orders \(8+2i\) on the exponent-halved bands through \(N^{.001}\) give a bounded factor and rounding \(O(N^{.022+o(1)})\), absorbed uniformly in the length. This proves \(|X_{s,b}(G)|\ll1/(\rho s b)\) and hence the claimed packet bound.

Finally \(\sum_{s\in{\cal S}_4}1/s\to(\log1.3)^4/24>.000197\), since repeated primes and primes of N cost \(o_\eta(1)\). Use .00019 after subtracting the exceptions. The products in (13), weighted by s, sum to at most \(-.00019(1.5\cdot10^{-10})(4\cdot10^{-10})\); the exceptional terms cost \(o_\eta(1)\). This proves (4). At each good s the full per-b absolute sum minus the absolute value of the total uncentered sum saves at least twice the smaller of the two magnitudes in (13), by the triangle inequality on all remaining b. At other s that deficit is nonnegative. Thus the limiting saving is at least \(.00019\cdot3\cdot10^{-10}\) before (9), which proves (3).

This last argument protects only the **triangle-inequality saving relative to \(\mathscr U\)**. Other blocks can change the sign of the whole sum or of the off-diagonal part of its square. In particular the positivity cost in other regions and contributions from nonprime b remain uncontrolled by (3)–(4).

## 6. A separate coefficient-only Gram calculation

This is an identity for the **coefficients** under the particular reciprocal weights \(1/s\). It is not used to infer (3) or (4). Put
\[
   K_N(t,t')=\sum_s \frac{A_s(t)A_s(t')}{s},
\]
including \(s=1\), on the positive quadrant. First allow all squarefree products of the stated prime support with \((s,N)=1\). Removing the cap \(s\le N\) costs, in \(L^1\), at most
\[
    E^2e^{-1/\rho}\prod_{Y<p\le Z}(1+4e/p),
\]
by \(\|A_s\|_1\le E2^{\omega(s)}\) and Rankin's trick. This is rapid.

For fixed \(\eta\), the uncapped kernel converges in \(L^1\) as N tends to infinity. Indeed expand by rank k. For fixed k the tensor of two copies of the k-fold difference depends continuously in \(L^1\) on the k shifts, by translation continuity. Approximate the compact parameter set by small boxes. The reciprocal prime theorem gives the product measure with density \(\prod du_i/u_i\) on \([\alpha,1]^k\) divided by \(k!\); coincidences and primes of N contribute \(o_\eta(1)\). The rank tails are dominated by the corresponding exponential series with kth term \(E^2 4^k(\log(1/\alpha)+1)^k/k!\).

Let \(\widehat{\mathcal D}(x)=\int_0^\infty e^{-xt}\mathcal D(t)\,dt\), \(x\ge0\). The double Laplace transform of this limiting kernel is
\[
 \begin{split}
   &\widehat{\mathcal D}(x)\widehat{\mathcal D}(y)
      \exp\left(\int_\alpha^1(1-e^{-xu})(1-e^{-yu})\,\frac{du}u\right)\\
   &\qquad=\widehat{\mathcal D}(\alpha x)\widehat{\mathcal D}(\alpha y)
      \exp\left(\int_\alpha^1(e^{-(x+y)u}-1)\,\frac{du}u\right).
 \end{split}
\]
The first line follows from the rank expansion. For the second use
\(\widehat{\mathcal D}(x)=E\exp(\int_0^1(e^{-xu}-1)\,du/u)\), as in SG. Thus by uniqueness of Laplace transforms the limit is
\[
 K_\alpha(t,t')=\alpha^{-2}
   \int \mathcal D((t-z)/\alpha)\mathcal D((t'-z)/\alpha)\,d\nu_\alpha(z),
\]
where \(\nu_\alpha\) is the compound Poisson probability law of intensity
\(1_{[\alpha,1]}(u)\,du/u\). In particular this limiting kernel is nonnegative before unit subtraction. For disjoint bounded packets separated by fixed distance \(d>0\), its integrated mass is at most \(2E\int_{d/\alpha}^\infty\mathcal D(u)\,du\), which tends to zero. Removing \(s=1\) subtracts the fixed density \(\mathcal D(t)\mathcal D(t')\), giving strictly negative limiting integrals on such packets of positive measure in the iterated limit.

This comparison does **not** replace \(sX_{s,b}(G)X_{s,b'}(G)\) by a multiple of \(1/s\). For the real statistic it is the weighted sieve in §5, on explicit labels and packets, that forces the cross sign; no independence of two prime slots or of the rows is assumed.

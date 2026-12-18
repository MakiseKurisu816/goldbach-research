# Exact physical inverse of the zero secondary frequency in the balanced Type-II calculation

**GPT and ZL.** This is the exact \(h=0\) identity for the already normalized virtual unmasked kernel in the genuine balanced Vaughan analysis. It isolates the complete fixed-target defect in the zero secondary frequency when both genuine marked arms are complete long tails. The identity is not a positivity estimate, and it does not justify treating a selected local character mask as the unmasked kernel without the separately proved transfer.

Background: [marked-prime Vaughan coefficients](../gpt-zl-binary-smooth-outer-vaughan-reduction/README.md), [exact second Poisson step](../gpt-zl-binary-marked-square-beyond-root/README.md), [the complete selected-family long–long reduction](../gpt-zl-binary-balanced-long-long-type-ii/README.md).

The analytic estimates in Sections 5–6 use RH and primitive Dirichlet GRH as stated; Sections 1–4 are exact algebra on the unmasked virtual coordinates.

## 1. Scope and result

Use the genuine prime-marked Vaughan coefficients \(a_m=\sum_{a p=m,\ a,p>U,\ p\ \mathrm{prime}}\mu(a)\log p\), or any fixed restriction of those coefficients already allowed in the analysis. Let
\[
 g_0(t)=w(t/N)/\log t,\qquad
 J_N=\int_{\mathbb R}g_0(t)g_0(N-t)\,dt,
\]
with the same centered support as usual. Put \(G_\beta(x)=w(x)e(\beta N x)/\log(Nx)\); Fourier transforms use \(e(-\xi x)\). Work at the genuine \(q,\beta\) of an outer packet. Any marks \((m,m')\) considered here satisfy \((mm',q)=1\); a product restriction depending only on the actual pair \(m,m'\) may be kept.

After the exact virtual completion, restrict the two free dual variables to **nonzero integer determinant**, i.e. \(m'k-mk'\ne0\). Use the exact \(k\)-unit Möbius opening and then the second Poisson sum in the free solution line. Define \(h=0\) as the zero secondary-frequency term **of this particular exact expansion**, with no cutoff in the nonzero determinant label. Its value at fixed \(q,\beta\), including the target phase \(e(-N\beta)\) but before the common width integration, is
\[
 W(q/Q)\varphi(q)
 \sum_{\substack{(m,m')\ {\rm in\ the\ chosen\ mark\ region}\\(mm',q)=1}}
 a_ma_{m'}
 \left\{
   \sum_{\substack{c,c'\ge1\\mc+m'c'=N}} g_0(mc)g_0(m'c')
   -1_{(m,m')\mid N}\frac{J_N}{[m,m']}
 \right\}.                                                     \tag{1}
\]
In particular the expression is independent of \(\beta\) after its genuine phase cancels. Multiplying by \(2\eta\), summing the actual moduli, and keeping their actual weights gives its exact packet normalization. The first term in braces is a true weighted **integer** solution count; the second is precisely its one-progression continuum model, not a model on nearby targets. Both arms still carry the actual \(a_m\)'s.

## 2. The precise unit opening and two distinct zero modes

Put \(g=(m,m')\), \(m=g u,\ m'=g v\) with \((u,v)=1\), and \(C_m=N/m,\ C_{m'}=N/m'\). At fixed marks the genuine virtual leading completed expression, before the optional nonzero determinant restriction, is
\[
 W(q/Q)e(-N\beta)a_ma_{m'}C_m C_{m'}
 \sum_{\substack{m'k\equiv m k'\bmod q\\(kk',q)=1}}
     \widehat G_\beta(k C_m/q)\widehat G_\beta(k' C_{m'}/q)
                                  e(Nk\bar m/q).
\]
The \(k\)- and \(k'\)-unit conditions are equivalent under this congruence, since \(m,m'\) are units modulo \(q\). Open the common gate by \(\sum_{d\mid(q,k)}\mu(d)\). This is exact: a value \(k=0\) may be included in the virtual algebra **after** inserting the gate, since then \(\sum_{d\mid q}\mu(d)=0\); if \(k'=0\) the congruence forces \(q\mid k\) and the same cancellation applies. In the \(d\)-summand one must therefore include these artificial values when parameterizing the free integer solution line. They cancel in the exact global opened sum, not necessarily in its individually separated \(h=0\) part. No residual local unit gate is imposed on the resulting free integers.

Write \(z=q/d\), \(k=d x\), and therefore \(k'=d y\). Using \((g,q)=1\), the determinant condition becomes
\[
 v x-u y=\ell z,\qquad \ell\ne0 .
\]
Thus the \(\ell=0\) family is the equal **integer** slope family, distinct from the possible \(k=0\) values just discussed. It is removed from this calculation, and its removal will give the second term in (1).

## 3. The second Poisson phase and its zero-frequency inverse

Let \(x_0\equiv\ell z\bar v\pmod u\), \(\alpha=x_0/u\), and \(t=x/u\in\mathbb Z+\alpha\). Put
\[
 T=N/(g z),\qquad \Delta=\ell N/(g u v).
\]
Then the two Fourier arguments are \(Tt\) and \(Tt-\Delta\). Reciprocity in the actual unit variables gives
\[
 e(Nx\overline{g u}/z)
    =e(-N\bar z\,t/g)e(Tt).
\]
Thus with \(\mathcal H_\Delta(s)=\widehat G_\beta(s)\widehat G_\beta(s-\Delta)e(s)\), the free-line sum is
\[
 \frac{g z}{N}\!
 \sum_{\substack{h\in\mathbb Z\\h z\equiv N\bmod g}}
    \widehat{\mathcal H}_\Delta(hz/N)
       e\!\left(\frac{(h z-N)\ell\bar v}{g u}\right).           \tag{2}
\]
Indeed ordinary shifted-lattice Poisson first has integer frequency \(h_0\), phase \(e(h_0\alpha)\); put \(h=g h_0+N\bar z\). Since \(h z-N\) is divisible by \(g\), the phase reduces exactly by \(x_0\equiv\ell z\bar v\bmod u\). No completion of the genuine prime sums has been substituted here: all identities are in the already established virtual Poisson coordinates.

In (2), \(h=0\) occurs only when \(g\mid N\). Write \(n_0=N/g\) and \(a=n_0/(u v)>0\). At this frequency
\[
 \widehat{\mathcal H}_\Delta(0)
   =\int_{\mathbb R} A_\beta(y)e(\Delta y)\,dy,\qquad
 A_\beta(y)=G_\beta(y)G_\beta(1-y)
      =e(\beta N) A_0(y).
\]
The sum over all \(\ell\in\mathbb Z\) of this expression with phase \(e(-n_0\ell\bar v/u)\) is an exact smooth reciprocal-lattice Poisson identity:
\[
 \sum_{\ell\in\mathbb Z}e(-n_0\ell\bar v/u)
                     \int A_\beta(y)e(a\ell y)\,dy
   =\frac{uv}{n_0}\sum_{j\in\mathbb Z}
                       A_\beta\bigl(v\bar v+j uv/n_0\bigr).
\]
To identify the points, set \(c'=n_0\bar v+j u\) so that \(y=v c'/n_0=m'c'/N\). Then \(u c+v c'=n_0\) has precisely one integer \(c\) associated to that point. The support of \(A_\beta\) forces \(c,c'\ge1\). Smooth decay ensures absolute convergence in \(\ell\); this is an exact inverse, not a nearby-target average.

The prefactor \(C_m C_{m'}(gz/N)(uv/n_0)\) is \(z\). The actual \(\ell=0\) term one must **subtract** has \(\widehat{\mathcal H}_0(0)=e(\beta N)J_N/N\), and prefactor \(C_m C_{m'}(gz/N)/N=z/[m,m']\). The factor \(e(\beta N)\) cancels the original exact target phase \(e(-N\beta)\) in both contributions. Finally summing \(\mu(d)z=\mu(d)q/d\) over \(d\mid q\) gives \(\varphi(q)\). This proves (1), also when \(g\nmid N\), in which case \(h=0\) does not occur and both terms vanish.

## 4. Genuine signs at the arithmetic center and what a counterexample changes

If the marked products are restricted to squarefree \(m,m'\), then \(a_m=-\mu(m)b_U(m)\), where
\[
 b_U(m)=\sum_{\substack{p\mid m,\ p>U\\m/p>U}}\log p\ge0.
\]
Indeed \(\mu(m/p)=-\mu(m)\) for squarefree \(m\). The product of signs in (1) is then \(\mu(u)\mu(v)\), since \(m=g u,m'=g v\) and all three factors \(g,u,v\) are pairwise coprime for squarefree marks. The common \(g\mid N\) does not sign these two Möbius factors. In the \(c=c'=1\) physical term the genuine integer constraint is \(m+m'=N\), but the marked \(m,m'\) are composite by definition: each is an actual product \(a p\) with \(a,p>U\). All other represented physical values \(mc,m'c'\) with positive free integers are likewise composite. Hence the hypothesis \(G_w(N)=0\) does **not** remove or sign any individual entries of (1), nor does it change the continuum subtraction \(J_N/[m,m']\). The calibration of the *complete* retained signed scalar gives an overall negative main under that hypothesis only after adding its other contributions. An independent bound for the genuinely signed central Möbius/prime-mark correction in (1) would be material; the exact inverse itself does not supply it.

## 5. Harmonic deletion of the continuum model for either rectangular long arm

This strengthens the exact inverse. It still does not bound the strict sign of the surviving actual diagonal.

Use the sharp smooth scale \(B_*=\sqrt{L\log L}\) and the balanced prime-product family, with \(U=\exp(c_* A B_*)\) for the fixed positive \(c_*\) of the actual Vaughan reduction. Let each of the two marked-product ranges be a possibly different interval \(\mathcal I_i\subset[1,O(N)]\). The interval endpoints may depend on \(N\), but not on the character or the divisor-sum variables. Keep the actual prime-marked \(a_m=\sum_{a p=m,\ a,p>U}\mu(a)\log p\), with both variables cut off as stated. For any selected \(q\) (and also without a unit gate), put
\[
 A_k^{(i)}(q)=
 \sum_{\substack{r\ge1,\ kr\in\mathcal I_i\\(kr,q)=1}}
                \frac{a_{kr}}{r}.
\]
Expanding \((u,v)=1\) after the exact \(g=(m,m')\), \(m=g u,m'=g v\) decomposition, the coefficient of \(J_N\) in the continuum piece of (1) is exactly
\[
 {\cal C}_q(\mathcal I_1,\mathcal I_2)
  =\sum_{g\mid N}\frac1g\sum_{d\ge1}\frac{\mu(d)}{d^2}
                 A_{gd}^{(1)}(q)A_{gd}^{(2)}(q).              \tag{3}
\]
These are two genuine possibly different harmonic sums; no positivity or square factorization is used. The sums are finite before any upper bounds.

For \(k\le Y=\sqrt U\) and \((k,q)=1\), no prime mark \(p>U\) divides \(k\). Thus \(k\mid a p\) forces \(a=k s\); if \(k\) is nonsquarefree the whole sum vanishes. Otherwise
\[
 A_k^{(i)}(q)=\mu(k)
   \sum_{\substack{p>U,\ p\nmid kq}}\frac{\log p}{p}
       \sum_{\substack{s>U/k,\ k s p\in\mathcal I_i\\(s,kq)=1}}
                                      \frac{\mu(s)}s .
\]
In each inner interval \(s>\sqrt U\). Fix \(0<\vartheta<1/2\), e.g. \(\vartheta=1/8\). The reciprocal Möbius tail with a unit gate of modulus \(D\) is \(O(X^{-\vartheta}\prod_{p\mid D}(1-p^{-1+\vartheta})^{-1})\) beyond \(X\): convolve the reciprocal Möbius sequence with the Euler factors \((1-p^{-1-z})^{-1}\), then use the RH reciprocal Mertens bound. The Euler loss for \(D=kq\ll N^{O(1)}\) is \(\exp(O(L^\vartheta))=\exp(o(B_*))\), splitting its prime divisors at \(L\) and using their total logarithm. This proves \(A_k^{(i)}\ll U^{-\vartheta/2}\exp(o(B_*))L^C\) uniformly at small \(k\), as \(\sum_{p\ll N}(\log p)/p\ll L\).

For large \(k\) use \(|A_k^{(i)}|\ll L^2\). The combined gcd tail in (3) is essential and is handled *jointly*, not with a worst-case \(\tau(N)\):
\[
 \sum_{\substack{g\mid N,\ d\ge1\\gd>Y}}\frac{1}{g d^2}
 \le Y^{-1/2}\zeta(3/2)\sum_{g\mid N}g^{-1/2}
 \ll Y^{-1/2}\exp(O(\sqrt L/\log L)).
\]
The last bound is the same sharp half-moment over prime divisors of \(N\) as in the outer calibration. For small \(k\) the sum of \(1/(g d^2)\) is \(O(L^C)\). Thus \({\cal C}_q(\mathcal I_1,\mathcal I_2)=o(1)\) uniformly in \(q\) and in these intervals. The continuum term in (1) is \(o(M_{\mathcal F}H)\) after its literal \(2\eta W(q/Q)\varphi(q)\) weighting. The proof permits the intervals to be wholly long or short, or to have different upper and lower endpoints; it is not for arbitrary correlated pairs of marks.

On the independent prime-product family the remaining **central physical convolution** also admits removal of the unit gate \((mm',q)=1\) at relative negligible cost. For any fixed nonzero integer \(n\ll N^C\), at most an \(O(\omega(n)\sum_i s_i/M_i)\) fraction of actual product choices share one of its prime factors (choose \(s_i\) from the exact band of size \(M_i\)). This is \(\exp(-c A B_*)\), and the same holds under the family's positive \(W(q/Q)\varphi(q)\) weighting, bounded proportional to \(Q\) on its chosen supports. Apply the occurrence estimate **term by term**, before absolute values in \(m,m'\). The absolute central weight summed first over \(m\mid n,m'\mid N-n\) is at most \(L^C\sum_{n\asymp N}\tau(n)\tau(N-n)\ll NL^C\). The resulting gate error is \(o(M_{\mathcal F}H)\), not a loss of the full ambient denominator mass. This argument requires these actual independent band supports with bounded positive occupation weights; it is not an assertion about an arbitrary smooth subfamily.

## 6. Direct evaluation of the central complete long–long convolution

This paragraph concerns the **complete long tails** obtained by deleting respectively \(m\le D_1\) and \(m'\le D_2\), not arbitrary truncated intervals inside a long tail. Allow \(D_i\le\sqrt N\exp(-C_*B_*/A)\), where \(C_*>0\) is fixed and the true mixed reduction is available at these cutoffs. Let \(A_i(n)=g_0(n)\sum_{m\mid n,\ m\le D_i} a_m\). Use the exact two Type-I pieces
\[
 I_1(n)=g_0(n)\sum_{\substack{a\mid n\\a\le U}}\mu(a)\log(n/a),
 \quad
 I_2(n)=g_0(n)\sum_{\substack{ab\mid n\\a,b\le U}}\mu(a)\Lambda(b),
 \quad T_i=I_1-I_2+A_i .
\]
Here \(I_1,I_2\) are as in the verified Vaughan identity, and the two \(A_i\) can be different. Thus the long arm is \(\widetilde P-T_i\) after restoring proper powers, where \(\widetilde P=g_0\Lambda\), differing from the actual weighted prime sequence only at proper powers. Removing the already deleted marked proper powers and the ordinary prime powers costs \(o(H)\) in this **central** convolution by ordinary Cauchy and their earlier squared norms. No loss of ambient packet mass is used for this pointwise convolution step.

### Exact short continuum evaluation

For \(d\) fixed, the relevant exact first-arm Dirichlet function for \(I_1\) is
\[
 \sum_{a\ge1}\frac{\mu(a)1_{(a,d)\mid N}}{[a,d]}a^{-z}
 =\frac{\zeta(1+z)^{-1}}d
   \prod_{\substack{p\mid d\\p\nmid N}}(1-p^{-1-z})^{-1}
   \prod_{\substack{p\mid d\\p\mid N}}
                   \frac{1-p^{-z}}{1-p^{-1-z}} .              \tag{4}
\]
This follows from squarefreeness of \(\mu(a)\): a local common \(p\mid d\) is either forbidden in \(a\), or supplies the reciprocal-lcm factor \(p\) if allowed by \(p\mid N\). Its value at \(z=0\) is zero and its derivative there is \(1_{(d,N)=1}/\varphi(d)\), since \(\zeta(1+z)^{-1}=z+O(z^2)\). Therefore \(\sum_{a\le U}\mu(a)\log(x/a)1_{(a,d)\mid N}/[a,d]\), with actual central \(x\asymp N\), equals this derivative up to the RH-controlled finite-cutoff error. The uniform cutoff error is
\[
 \ll \frac{U^{-\vartheta}}d \exp(O(L^\vartheta)) L^C
                              \prod_{p\mid(d,N)}(1+p^\vartheta).
\]
Indeed convolve the reciprocal Möbius sequence with the Euler correction in (4), whose absolute \(\vartheta\)-moment is the stated product up to \(\exp(O(L^\vartheta))\). The partial tail for the logarithm follows by partial summation from the reciprocal tail, also uniformly at central \(x\). When this error is integrated against any of the true opposing short arms, the additional weighted sum in \(d\) is bounded by \(L^C\prod_{p\mid N}(1+p^{\vartheta-1})\)=\(L^C\exp(O(L^\vartheta))\) by expanding that product in the divisors of \(d\). Consequently \(I_1\) in the first **continuum** arm gives exactly the major coefficient obtained by replacing it by a prime in that arm, with \(o(H)\) error even after summing the other short divisors.

For \(I_2\), fix \(b\) carrying \(\Lambda(b)\). Put \(g_0'=(b,d)\). If \(g_0'\nmid N\) everything is zero; otherwise \((ab,d)=g_0'(a,d/g_0')\). The analogue of (4), with prefactor \(g_0'/(bd)\), has the same local product: at primes dividing \(d/g_0'\), the extra \(p\) factor when \(p\mid a\) is allowed exactly when \(v_p(N)>v_p(g_0')\). It still has value zero at \(z=0\), and now there is **no** \(\log(x/a)\) derivative. Its cutoff error is the preceding bound with prefactor \(g_0'/(bd)\) and a subset of the same product over \(p\mid(d,N)\). Summation over \(b\le U\) is harmless uniformly in \(d\), since
\[
 \sum_{b\le U}\frac{\Lambda(b)(b,d)}{b}\ll L.
\]
To see this, expand \((b,d)=\sum_{h\mid(b,d)}\varphi(h)\). The \(h=1\) term is \(O(L)\); if \(h>1\) divides a \(\Lambda\)-supported \(b\), it is \(p^j\mid d\) and contributes \(O(\log p)\) each, totaling \(O(\log d)\). Thus \(I_2\) has negligible continuum cross with every opposing short arm; the same holds on the prime side. These arguments include both types of Type-I coefficients and all high-gcd terms.

### Central prime-conditioned means

For the actual prime side use progression PNT on GRH over the single opposing divisor, of size at most \(\max(U^2,D_i)\). Pointwise error \(O(\sqrt N L^C)\) each integrates against the actual central smooth factors; hence the total error \((U^2+D_i)\sqrt N L^C=o(H)\). For \(I_1\), the prime-conditioned coefficient is
\[
 \sum_{\substack{a\le U\\(a,N)=1}}\frac{\mu(a)}{\varphi(a)}\log(x/a)
     =\mathfrak S(N)+o(1)
\]
uniformly at central \(x\), because
\[
 \sum_{(a,N)=1}\frac{\mu(a)}{\varphi(a)}a^{-z}
 =\zeta(1+z)^{-1}E_N(z),\qquad E_N(0)=\mathfrak S(N),
\]
with an absolute \(\vartheta\)-moment for \(E_N\) costing \(\exp(O(L^\vartheta))\). Local factors at \(p\nmid N\) are \((1-p^{-z}/(p-1))/(1-p^{-1-z})\) and are absolutely summable in this moment; those at \(p\mid N\) are the reciprocal zeta-local factors. Value zero and derivative \(\mathfrak S(N)\) give the formula with the same reciprocal-tail bound. For \(I_2\) a marked \(b\) coprime to \(N\) is a prime power, so the fixed-\(b\) Euler factor modifies at most one prime in this last calculation (from \(p-1\) to \(p\) when \(p\mid a\)); the completed undifferentiated value remains zero. Its tail summed against \(\Lambda(b)/\varphi(b)\) is negligible. Finally for \(A_i\), group
\(\sum_{m\le D_i,(m,N)=1} a_m/\varphi(m)\) by the actual prime mark \(p>U\). At \(p\nmid a\) the reciprocal factors separate, and the harmonic sum over \(a>U\) is the Möbius reciprocal tail with unit gates at \(p,N\) just analyzed. At \(p\mid a\), the difference \(1/\varphi(ap)-1/(\varphi(a)(p-1))=O(1/(\varphi(a)p^2))\) summed over \(p>U\) is negligible even with absolute \(a\)-weights. Thus the prime-conditioned \(A_i\) coefficient is \(o(1)\).

### Finish at the true central target

For two short arms, direct CRT at the exact \(N\), on the genuine integer progressions, has error \(O((U^2+D_1)(U^2+D_2)L^C)=o(H)\). The computations with (4) show that \(I_1\) on one side returns the prime-conditioned mean of the other side, \(I_2\) returns zero, and \(A_1,A_2\) together have negligible continuum model by (3). The remaining cross \(I_1,A_i\) has prime-conditioned mean zero, while \(I_2,A_i\) also vanishes by its own inner tail. Thus, writing \([F,G]_N=\sum_{n+n'=N}F(n)G(n')\),
\[
 [P,T_i]_N=\mathfrak S(N)J_N+o(H),\qquad
 [T_1,T_2]_N=\mathfrak S(N)J_N+o(H).
\]
Ordinary prime powers in \(\widetilde P-P\) cost \(o(H)\) in each central cross by their sparse support and divisor bounds, or by Cauchy using their squared norm. Marked proper powers likewise cost \(o(H)\) by the already proved \(N L^C U^{-1/2}\) squared norm. Expanding the exact Vaughan complements gives
\[
 [V_{\ell,1},V_{\ell,2}]_N
     =[\widetilde P-T_1,\widetilde P-T_2]_N+o(H)
     =G_w(N)-\mathfrak S(N)J_N+o(H).                           \tag{5}
\]
This is a genuine physical central evaluation, with the exact \(G_w\) retained. It uses neither a presumed sign for the long–long arrays nor a new binary prime asymptotic. Combining (1), (3), and the unit-incidence estimate with (5) shows that in the calibrated independent family, after the actual two mixed blocks have been removed, the remaining \(h=0\) sector accounts for the entire normalized unknown \(G_w-\mathfrak S(N)J_N+o(H)\); the **complementary weighted bundle** is negligible by comparison with the already calibrated total. This bundle contains every nonzero secondary frequency on the unequal-integer-slope part, all equal integer slopes (which were never in the h=0 expression of Sections 1–3), and the artificial zero-frequency entries that cancel on the full unit opening. This is not a separate estimate of the h≠0 sector: for the unrestricted long marks the equal-slope denominators can extend up to N and have not been individually evaluated at that range. There is, in particular, no lower bound beyond what is equivalent to the still missing fixed-target diagonal.
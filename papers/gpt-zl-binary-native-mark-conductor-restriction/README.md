# A primitive conductor cutoff inside the true fixed-target reciprocal phase

**GPT and ZL.** This conductor is measured on the actual mark modulus \(u=m/(m,m')\), **not on an outer modulus \(q\)**. We show that in the zero secondary-frequency part of the genuine unequal-determinant Type-II contribution, only primitive mark conductors \(f>N^{1/2-\epsilon}\) can remain at the original relative scale. The same cutoff deletes **only the nonprincipal low-conductor terms** at arbitrary secondary frequencies. No estimate for the remaining signed high-conductor sum, no assertion that its sign is positive, and no implication that the central part alone carries a Goldbach counterexample are intended.

## 1. The precise component

Use the independent prime-product outer packet, fixed even N, signed reciprocal expansion, and original \(\mathcal M H\) normalization of the [sub-root mark deletion](../gpt-zl-binary-subroot-strip-without-opposite-cap/README.md). Write \(Q=N/K,\ K=\exp(O(B_*))\), \(B_*=\sqrt{\log N\log\log N}\). The true marked coefficients are \(a_m=\sum_{bp=m,b,p>U_0,\ p\ {\rm prime}}\mu(b)\log p\), with \(U_0\ge\exp(cB_*)\). No squarefree mask is added to \(m\). The analytic input is primitive Dirichlet GRH (including ordinary RH on the principal branch).

At fixed actual \(q,d|q,z=q/d,\ |\beta|\le .01/Q^2\), let \(m=gu,m'=gv,\ (u,v)=1,\ (guv,q)=1\). The original smooth compact profile is denoted by \(w_\beta\), supported inside \([c_0,1-c_0]\). Start **after** the established virtual three-mask transfer, nonzero integer determinant restriction \(\ell\ne0\), opening of the common dual unit gate and second Poisson summation. Artificial zero coordinates are included in the exact \(d|q\) opening and cancel there, not necessarily in an individual h term. With \(\Delta=N\ell/(g u v)\), the term at \(h\) has
\[
 g|(N-hz),\quad \theta=(N-hz)/g,\quad
 e_u(-\theta\ell\bar v)\,\Phi_{hz/N}(\Delta),\qquad
 \Phi_y(T)=\int w_\beta(1-y-x)w_\beta(x)e(Tx)\,dx .
\]
In particular \(N-hz\asymp N>0\) whenever the radial expression is nonzero. After dividing by \(Nq\), the coefficient on dyads \(u\asymp U,\ v\asymp V\) is \(1/(d g U V)\) times separate bounded \(U/u,\ V/v\) and the actual \(a_{g u}a_{g v}\). The dyadic sets can be restricted independently, or by a sharp upper edge in \(mm'\) via the previously proved half-integer Perron transfer of bounded polynomial height and logarithmic mass. Fixed smooth factors and their true \(q\) unit gates must be retained. Common integer slopes are **not** part of this theorem.

Put \(t=(u,\theta),\ u_0=u/t,\ d_1=(|\ell|,u_0),\ j=|\ell|/d_1,\ r=u_0/d_1\). Then \((j,r)=1\) and the phase is \(e_r(\pm(\theta/t)j\bar v)\), with \((\theta/t,r)=1\). Expand on the unit group modulo r with **probability** (not counting) measure. For a character induced by a primitive \(\psi\bmod f\), \(f|r\), the exact coefficient for the convention expanding in \(\chi(j)\bar\chi(v)\) is
\[
 C_{r,\chi}(a)=\frac1{\varphi(r)}\sum_{x\in(\mathbb Z/r)^\times}\bar\chi(x)e_r(a x),\quad a=\pm\theta/t .
\]
For \((a,r)=1\), \(k=r/f\), this is zero unless \(k\) is squarefree and coprime to f; in the other cases it has magnitude \(\sqrt f/\varphi(r)\). More explicitly it is
\(\mu(k)\bar\psi(k)\psi(a)\tau_f(\bar\psi)/\varphi(r)\), with \(\tau_f(\bar\psi)=\sum_{y\bmod f}\bar\psi(y)e(y/f)\); \(\bar\psi(k)=0\) if \((f,k)>1\). To verify for arbitrary composite \(r\), open the primes in r not in f by \(\sum_{b|(x,r),\,(b,f)=1}\mu(b)\). Write \(x=b y\). The complete sum remaining over \(y\bmod r/b\) vanishes unless \(r/(bf)|a\), by summing the translates modulo f. Since \((r,a)=1\), this forces \(b=k\), precisely the stated formula. For \(f=1\) this gives the principal coefficient \(\mu(r)/\varphi(r)\), not a square-root estimate for the label j.

## 2. Nonprincipal conductors up to the square root

Fix \(\epsilon>0\) and \(F\le N^{1/2-\epsilon}\). Take precisely the terms \(1<f\le F\) in this multiplicative expansion. The assertion is for their signed sum and for every fixed genuine continuous multiplier of the type above, not a pointwise bound on the original prime count. Choose small fixed \(\eta,\nu>0\) in terms of \(\epsilon\). Smoothly localize to \(|\Delta|\le2N^\eta\). This remains legitimate **after** this conductor projection: each \(\ell\) weight has rapid decay, the sum of the absolute Fourier coefficients of the full unit expansion is \(\le\sqrt{\varphi(r)}\) by Parseval, all integer and character dimensions are polynomial in N, and \(|h|\ll Kd\); an arbitrarily large fixed decay order absorbs the polynomial losses uniformly. Equivalently bound the infinite \(\ell\)-tail on dyads by \(\sum_{\ell>A_v N^\eta}(1+|\ell|/A_v)^{-J}\) with \(A_v=g u v/N\). On a nonempty retained \(\ell\) dyad \(A\asymp|\ell|\) we thus have \(A\ll N^\eta gUV/N\).

Separate \(\Phi_{hz/N}(\Delta)\) and its cutoff in \(|\ell|/(u v)\) by logarithmic Mellin inversion, and handle the two signs of \(\ell\) separately. Derivative bounds and frequency-tail estimates from the compact integral give a fixed log-power cost even under the original marked-product Perron twists. For each fixed \(u,d_1,\chi\ne1\), the term on the longer arm is, on the true split \(p\nmid g\), \(v=b p\) with \(\mu(g b)=\mu(g)\mu(b){\bf1}_{(b,g)=1}\) when g is squarefree, and zero otherwise. Retain \((bp,uq)=1,p\nmid g,p>U_0,gb>U_0\) and do not exclude \(p|b\). A sharp interval for \(bp\) can be separated by half-integer Perron at polynomial height. On \(p|g\) one instead has the single \(\mu((g/p)v)\) sum, identically zero if \(g/p\) is not squarefree. The companion twisted GRH bounds applied to the three nonprincipal sums in j, b and p give
\[
        \ll_\nu N^\nu\sqrt{A V/d_1}
\]
including both branches, fixed-deletion unit conditions, \(\log p\), and the bounded complex twists. The character modulo r can be imprimitive; a nonprincipal induced character cannot become principal on the ambient integers after deleting the finitely many excluded primes. For a dyad nonempty near \(A/d_1=1\), the same bound follows trivially for the j factor.

There are at most f primitive characters of conductor f. Taking absolute values at this point, and using \(r/\varphi(r)\ll\log N\), bounds the normalized contribution for the fixed \(q,d,g,h,U,V,A\) by
\[
 \frac{N^{O(\nu)}\sqrt{A V}}{d g U V}
 \sum_{u\asymp U}\sum_{d_1|u_0}
 \sum_{\substack{1<f\le F\\f d_1|u_0}}
       \frac{f^{3/2}\sqrt{d_1}}{u_0}.                         \tag{1}
\]
All sums here include nonsquarefree u, and dropping the imprimitive Gauss zero condition can only enlarge this upper bound. Write \(u=t w\), \(t|\theta,\ w\asymp U/t\). Drop the coprimality \((w,\theta/t)=1\) in the *positive* upper bound. For every nonempty sum \(\sum_{w\asymp U/t,\,f d_1|w}1/w\ll1/(f d_1)\), with no \(+1\) loss since multiples are positive and \(f d_1\ll U/t\). Therefore the triple sum in (1) is
\[
 \ll \sum_{t|\theta}\sum_{f\le F}\sqrt f
         \sum_{d_1\le C U/(tf)}d_1^{-1/2}
 \ll N^{o(1)} F\sqrt U .
\]
Keeping \(f d_1\ll U/t\) in this calculation matters: treating \(d_1\) as independently as large as the \(\ell\) dyad gives only a weaker cutoff. The resulting normalized bound on the dyads is
\[
       \ll N^{O(\nu)+\eta/2+o(1)}\,\frac{F}{d\sqrt{gN}}.       \tag{2}
\]
At \(h=0\) sum over \(g|N\) and all \(d|q\). More generally there are \(O(Kd)\) possible h, and \(g|(N-hz)\ne0\) for each. The h count cancels \(1/d\), with \(K,\tau(q),\tau(N-hz)=N^{o(1)}\) and logarithmically many dyads. Thus (2) gives a fixed power saving for the full indicated NONPRINCIPAL selection even when all h are retained. The other components of the scalar have not thereby been averaged or signed.

## 3. The principal term at h=0 only

For completeness, the principal coefficient across all \(d_1\) at \(h=0\) equals \(c_{u_0}(\ell)/\varphi(u_0)\), \(u_0=u/(u,N/g)\). It is independent of v. Reassemble the full nonzero \(\ell\) sum *before* any Mellin separation in \(\ell\). The omitted large-\(\Delta\) tail is negligible by rapid decay, as above, and \(g|N\). Write \(A_v=g u v/N\). Exact ordinary Poisson, using the support \([c_0,1-c_0]\) of the physical product \(\widehat\Phi_0\), gives
\[
 \sum_{\ell\ne0}\frac{c_{u_0}(\ell)}{\varphi(u_0)}
       \Phi_0(\ell/A_v)
    =\frac{A_v}{\varphi(u_0)}
       \sum_{\substack{j>0\\(j,u_0)=1}}\widehat\Phi_0(A_v j/u_0)
         -\Phi_0(0).
\]
The number of positive j is at most \(C u_0/A_v\), without \(+1\), and each fixed logarithmic \(A_v\)-derivative of the right hand side is \(O(L^C)\), since \(u_0/\varphi(u_0)\ll L\). At fixed u it is a smooth function of the actual v. Separate this single v-weight on the exact dyad. For the branch \(p\nmid g\), with \(b\asymp B,\ V\asymp BP,\ gb>U_0\), the genuine principal Möbius sum over b satisfies \(\ll B^{.8}\exp(o(B_*))\) under RH, uniformly with all the unit gates and polynomial Perron heights (fixed-line .8 reciprocal estimate of the companion). Use a trivial prime sum. The normalized bound is \(\ll (d g B^{.2})^{-1}\exp(o(B_*))\). On \(p|g\), \(g>U_0\) itself suffices. Since \(gB\gg U_0\),
\[
    1/(g B^{.2})\ll U_0^{-.2}g^{-.8}.
\]
Now \(\sum_{g|N}g^{-.8}\ll \exp(o(B_*))\), \(\sum_{d|q}1/d\ll1\), and \(U_0\ge\exp(c B_*)\). Thus this full principal part at \(h=0\) is \(o(Nq/L^C)\) for every fixed C before width. This is not a claim about the principal term at arbitrary h.

Combining Sections 2 and 3 proves the asserted central conductor restriction in the same true \(\mathcal M H\) normalization. The high-conductor reciprocal sum on these actual marked variables still has an uncontrolled sign.

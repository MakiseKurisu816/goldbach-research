# Removal of either sub-root mark without restricting the opposite mark

**GPT and ZL.** The stronger statement below is about the signed Type-II scalar of the original fixed-even, two-prime outer packet, not an absolute estimate for its entries or a lower bound for the completed binary count. It uses primitive Dirichlet GRH in addition to the previously calibrated packet. Write \(L=\log N,\ B_*=\sqrt{L\log L},\ K=N/Q=\exp(O(B_*))\). All band primes and the genuine Vaughan threshold \(U_0\) are at least \(\exp(c B_*)\) with fixed positive c, and all band primes are \(\exp(O(B_*))\). The notation and the normalization \(\mathcal M H\) are those of the [companion full-aspect paper](../gpt-zl-binary-full-aspect-marked-product/README.md), Sections 1–4.

**Theorem.** Fix \(\epsilon>0\). The true contribution of the union \(\min(m,m')\le N^{1/2-\epsilon}\) is \(o(\mathcal M H)\), **without any extra upper bound on the opposite mark** beyond its physical support \(O(N)\). Independent individual intervals may be imposed. An additional fixed upper product edge \(mm'\le D\ll N^2\) may be imposed too. In particular, the earlier \(39/38\) marked-product hyperbola with a fixed endpoint margin no longer needs its maximum-mark cap: within that hyperbola, a near-linear mark forces the other mark below, for example, \(N^{.1}\). A fixed positive gap from exponent \(1/2\) on the smaller mark is essential to the strip theorem as stated. There is no signed lower bound on the complement.

## 1. Genuine weights, dyads and exact completion

Partition the requested union into two disjoint arm rectangles then into ordinary dyads, interchanging the arms when necessary, so the small marked arm \(m\asymp M\) satisfies \(M\ll N^{1/2-\epsilon}\); it need not be the exactly smaller integer inside an equal dyad. If the opposite arm is smaller in scale, interchange first. Write the larger scale as \(M'\). The actual larger coefficient is \(a_{m'}=\sum_{sp=m',\,s,p>U_0,\,p\text{ prime}}\mu(s)\log p\), **without** a squarefree restriction on \(m'\). The original smaller \(a_m\) has size \(\le L+O(1)\). Splitting the true Möbius factor s at fixed thresholds or into dyads still respects this bound. The companion virtual Parseval and local three-mask removal apply to each such pair of individual sets of coefficients. For a product edge use its half-integer Perron argument for this mask replacement; it is also valid for the estimates below (on the small-s physical main one can instead impose the edge directly). Choose fixed \(0<\delta,\kappa\ll\epsilon\), for instance \(\min(\epsilon/10,.01)\) for each, and a much smaller \(\eta>0\) after \(\delta,\kappa,\epsilon\).

For any arm pair the exact completed scalar at each original \(q,|\beta_0|\le .01/Q^2\) is the unmasked kernel in the full-aspect companion. It has **two equal descriptions**. The dual description is the unit congruence \(m'k\equiv mk'\pmod q\) with the genuine phase \(e_q(Nk\bar m)\), separate factors \((N/m)\widehat f(kN/(mq))\) and \((N/m')\widehat f(k'N/(m'q))\). Here \(f(x)=w(x)e(\beta_0 N x)/\log(Nx)\) has compact support inside \([c,1-c]\). The physical description, keeping the common outer phase \(e(-N\beta_0)\) and shell weight, is
\[
 \sum_{(mm',q)=1} a_m a_{m'}
   \sum_{c_1,c_2\ge1}
     f(mc_1/N)f(m'c_2/N)c_q(N-mc_1-m'c_2).                  \tag{1}
\]
Indeed fix a unit \(y\bmod q\); for \(C_m=N/m\), the exact identity \(C_m\sum_{k\equiv my(q)}\widehat f(kC_m/q)=\sum_{c_1}f(c_1/C_m)e_q(-mc_1 y)\) follows by ordinary Poisson. Multiplication of the two arms, then summation of \(e_q(Ny)\) over units, gives (1), with no additional coprimality condition on the physical free variables. A subset of the *marked coefficients* can be treated with either description, but its two descriptions must not both be added.

## 2. All second frequencies at fixed q for a nonextreme opposite mark or a large Möbius factor

Use the dual description if \(M'\ll N^{1-\kappa}\), or for the portion \(S\asymp s\gg N^\delta\) at any \(M'\). Constants near the splitting endpoints cause no problem. Common nonzero integer slopes have denominator \(t\le M\le N^{1/2-\epsilon/2}\) and the companion signed reciprocal argument applies unchanged. It only needs pointwise \(|a_{tj}|\ll L\), independent of the selected s-range (and any product Perron multiplier). Remove these common slopes once.

For unequal slopes use \(m=g u,m'=g v,\ (u,v)=1,\ v k-u k'=\ell q,\ \ell\ne0\). Work on the smooth retained range \(|\Delta|=|N\ell/(g u v)|\le2N^\eta\); the earlier determinant-line bound with any sufficiently high fixed radial decay order prices the complement on all \(O(N^2)\) marks. This tail can be taken prior to the unit opening. In opening the \(k\)-unit condition with \(d|q\), include artificial possibilities \(k=0\) or \(k'=0\) when allowed by the determinant. They do not necessarily cancel in a single \(d\) or \(h\) term. They do cancel *exactly* in the global opening since the congruence forces the other dual integer to be a multiple of q and \(\sum_{d|q}\mu(d)=0\) for \(q>1\). The determinant, \(\Delta\)-cutoff, and marks do not depend on the opening. We make no large-d estimate requiring that these integers be nonzero. In this section keep **all** \(d|q\), including \(d=q\), with \(z=q/d\).

For each fixed \(q,d\), the companion exact second Poisson formula has \(|h|\le C N/z\ll Kd\) and \(g|(hz-N)\). Whenever \(\widehat G_\Delta(hz/N)\ne0\), its Fourier integral requires \(1-hz/N=x+x'\) for \(x,x'\in[c,1-c]\). In particular \(2cN\le N-hz\le2(1-c)N\), so this integer is never zero, even if \(d=q\). There are \(N^{o(1)}\) eligible g per fixed h. Its test on \(\ell\bar v\) is exactly \(e_u(-\theta\ell\bar v)\), now with \(\theta=(N-hz)/g\) instead of \(N/g\). All fixed Mellin derivative bounds in \(\Delta\) hold uniformly in this compact \(hz/N\). No averaging over q is used for these unequal slopes.

To recall the normalization: \(U\asymp M/g,\ V\asymp M'/g,\ 1\le|\ell|\asymp A_\ell\ll N^\eta gUV/N\); after dividing by \(Nq\) the prefactor is \(1/(d g U V)\). The full-aspect companion's Section 4 exact multiplicative Fourier expansion applies also here: \(t=(u,\theta),\ d_1=(|\ell|,u/t),\ r=u/(td_1),\ j=|\ell|/d_1\), phase \(e_r(\pm(\theta/t)j\bar v)\). Every nonprincipal character gives GRH square-root sums on the genuine \(\ell\)-cofactor, prime, and Möbius factor; if \(p|g\), the latter two are a single Möbius sum at size V. The normalized total per \(d,g,h\) after summing u is
\[
 \ll N^{O(\eta)} M/(d g^{3/2}\sqrt N)
\]
including the indicated dyads, on taking auxiliary GRH/Perron epsilons at most \(\eta\). This uses \(t\ge1\) only. The averaged principal bound, from \(c_r(\theta/t)=\mu(r)\) and \(\sum_{u\asymp U}(u,\theta)\ll U\tau(|\theta|)\), is
\[
 \ll N^{O(\eta)} M'/(d g N).                                 \tag{2}
\]
Both statements still hold if \(U=O(1)\); at \(u=1\) there is only the principal sector.

Consequently for \(M'\ll N^{1-\kappa}\) both bounds have a fixed power saving after removing \(1/d\). Otherwise, on the portion \(S\gg N^\delta\), if \(g\ge N^{\delta/2}\), (2) saves a fixed power already. If \(g<N^{\delta/2}\) and \(p\nmid g\), the genuine Möbius argument is \(b=s/g\gg N^{\delta/2}\). On each separated dyad, including the principal term, its sum is \(\ll N^{O(\eta)}\sqrt B\) instead of \(O(B)\) by the reciprocal GRH estimate, so (2) improves by \(B^{-1/2}\) with \(B\asymp S/g\). For \(p|g\) the single \(\mu(v)\) yields \(V^{-1/2}\) instead; when \(M'\gg N^{1-\kappa}\) and g is this small, this is more than sufficient. The exact masks \((g,b)=1,(q u,bp)=1\) are separable as before; no coprimality between b and p is needed. Always choose \(\eta\) sufficiently smaller than these fixed power savings. Restore h (at most \(O(Kd)\), cancelling \(1/d\)), g (\(\tau(N-hz)\)), d (\(\tau(q)\)), and all logarithmic dyads. These costs are \(N^{o(1)}\), so all such boxes give \(o(\mathcal M H)\). This argument also proves a complete arbitrarily unbalanced strip \(M\le N^{1/2-\epsilon}\), \(M'\le N^{1-\kappa}\), without using a product exponent at all.

## 3. The remaining near-linear arm: exact physical prime progression

Now restrict only to \(M'\gg N^{1-\kappa}\) and \(U_0<s\ll N^\delta\). Use (1) on these full marked coefficients, including all their dual integer slopes. The true free integer \(c'=c_2\ll N^\kappa\) by support. The prime \(p=m'/s\gg N^{1-\kappa-\delta}\) exceeds \(m\), and exceeds every band prime of q, for large N. In particular neither its own \(q\)-unit condition nor its original lower cutoff causes an extra restriction. Keep \((m,q)=1,\ (s,q)=1\) for now.

Use the exact Ramanujan opening \(c_q(n)=\sum_{e|q,\,e|n}\mu(q/e)e\). Write
\[
       m c_1+s c' p=N+j e,\qquad b=(sc',m).
\]
Support gives \(|j|\ll N/e\). If \(b\nmid N+j e\) the sum is empty; otherwise p is uniquely specified modulo \(m/b\) by \(p\equiv ((N+j e)/b)\overline{sc'/b}\). Because \(p>m\), this must be a unit class (with the usual modulus-one convention). Positivity and integrality of \(c_1=(N+j e-sc'p)/m\) are then automatic on the support of \(f\).

For each admissible class the true \(\log p\) weight is replaced by \(dp/\varphi(m/b)\), with an error \(O_\nu(N^{1/2+\nu})\), for any fixed \(\nu>0\), uniform in the original \(q,\beta_0,m,s,c',j\). This follows by Dirichlet-character orthogonality (no multiplicative loss \(\varphi(m/b)\)), the prime GRH bound and the principal PNT. Derive any polynomial Mellin phase \(p^{iw}\) by shifting the logarithmic derivative in Perron; the single principal pole gives \(\int t^{iw}dt\), and prime powers cost \(\ll\sqrt N L^2\). Intersect the angular interval in p first, factor out any \(p^{iw}\), then partial summation uses only the original two \(f\)'s of bounded total variation in that interval. The \(\mu(s)\) factor outside the prime sum is unaltered. Restoring \(m,c',s\), and using \(e\,\#j\ll N\) and \(d(q)=N^{o(1)}\), all prime/PNT errors are
\[
   \ll N^{\,3/2+(1/2-\epsilon)+\delta+\kappa+O(\nu)}
        =o(NQ/L^C)
\]
per outer modulus. This is where the strict sub-root margin on the smaller mark enters the physical argument.

The substitution \(x=sc'p/N\) in this integral extracts \(N/(s c'\varphi(m/b))\). The remaining archimedean factor is \(F(j e/N)\) where
\[
    F(v)=\int_{\mathcal I} f(1+v-x) f(x)\,dx
\]
up to optional single-mark Mellin factors \((Nx/c')^{iw-\sigma}\) and factors of bounded size outside F. The interval \(\mathcal I\) is prescribed by \(m'=Nx/c'\) in its given original mark range; even the sharp product edge becomes \(x\le c'D/(mN)\). It may depend on \(m,c'\) but not on \(s,b,e,j\). All derivatives in v hit the smooth first f, not the hard endpoints or the polynomial-height phase in x: every fixed log derivative bound is \(\ll_i L^{C_i}\) uniformly. Both F and its derivatives have fixed compact v support. After opening the prime-class unit condition by Möbius inclusion in \(k|m/b\), the j gate is just \(b k|N+j e\) with coefficient \(\mu(k)\).

## 4. Center first, then average moduli

Put \(u_1=b k\), so \(u_1|m\) and \((e,u_1)=1\). Subtract from
\[
  \sum_j F(j e/N){\bf1}_{u_1|N+je}
\]
the continuum \(N\int F/(e u_1)\). This changes the all-e sum by **exactly zero** since the exterior coefficient is \(\mu(q/e)e\) and \(\sum_{e|q}\mu(q/e)=0\); all original gates on s and m are fixed at this step. Write the difference as \(R_e(u_1)\). At fixed \(q,e,m,c'\), every \(R_e\) is \(O(L^C)\) uniformly in \(b,k,s\), since it compares a smooth function on a single full progression with its integral and its total variation in the real variable is \(O(L^C)\).

Normalize by \(NQ\) before outer arc integration. Apart from bounded weights, the coefficient is now
\[
    {e\over Q}\,{a_m\mu(s)\over s c'\varphi(m/b)}\,\mu(k).
\]
For the (new) centered expression one may remove the restriction \((s,q)=1\) by an error \(o(L^{-C})\) at any fixed desired C. In fact for each actual q, sum absolute values using
\[
 \sum_{m\le N}{(n,m)\tau(m)^j\over m}
    \ll L^{C_j}\tau(n)^{j+1}.
\]
This follows by opening \((n,m)=\sum_{v|(n,m)}\varphi(v)\) and \(\tau(vn')\le\tau(v)\tau(n')\). It bounds all the \(k|m/b\) and \(\varphi(m/b)^{-1}\ll L b/m\) costs. For a fixed band prime \(p_0|q\), the harmonic sum over \(s\) with \(p_0|s\) gains \(1/p_0\), retaining at most a log power by divisor moments; the \(c'\) harmonic sum has the same log cost. We used \(\sum_{e|q}e/Q\ll 1\), since \(q/Q=O(1)\) and all band primes are large. Thus the normalized removed part is \(\ll L^C\sum_{p_0|q}1/p_0\). This removal is **not** an assertion that such primes were allowed before centering; it removes the gate solely from the resulting centered arithmetic sum. Keep \((q,m)=1\).

For \(d=q/e>N^{.08}\), the same \(R_e=O(L^C)\) and divisor estimates without any prime-incidence loss, with \(\sum_{d|q,d>N^{.08}}1/d\ll N^{-.08}\tau(q)\), give a power saving, uniformly per q.

For smaller d, condition on d being included, \((d,m)=1\), and the remaining band primes avoiding m. After removing the s gate these true inclusion probabilities are independent of s. The residual product \(e\) has typical scale \(E=Q/d\ge N^{.919}\). At fixed j, its bounded test on units modulo \(u_1\) is \({\bf1}_{u_1|N+j e}\); conditional product mixing gives a nonprincipal error \(\ll N^{o(1)}\sqrt{m/E}\ll N^{-.2}\), with any fixed polynomial Mellin test on \(e/E\). More precisely apply it with \(W(q/Q)(q/Q)F(j e/N)\); fixed derivative costs are polylogarithmic uniformly on \(|j|\ll N/E\), as explained above. Conditional weights times the constant character give the original expectation of this smooth factor itself times the unit-residue mean; they do NOT replace its radial distribution with a density. The removed continuum does not require any character approximation. The total number of j is \(O(N/E)\); after the exterior \(1/d\) this costs \(O(K)\). Summing all d-pattern probabilities costs at most \(\tau(q)=N^{o(1)}\), and the other absolute harmonic/divisor costs are polynomial in L as above. Thus these mixing errors have a fixed power saving.

If \(D_0=(N,u_1)\), the **exact** residue mean is
\[
   {{\bf1}_{(j,u_1)=D_0}\over \varphi(u_1/D_0)} .
\]
Indeed an invertible e can have \(j e\equiv-N\pmod{u_1}\) only with equal gcds and the projection of units to \(u_1/D_0\) is surjective. This includes \(j=0\) and the modulus-one case. Subtracting the same continuum as before, the new signed j expression inside the smooth expectation satisfies, uniformly at each e,
\[
 \left|{1\over\varphi(u_1/D_0)}
      \sum_{\substack{n\in\mathbb Z\\(n,u_1/D_0)=1}}
                F(D_0 n e/N)
         - {N\over e u_1}\int F\right|
       \ll L^C{\tau(u_1/D_0)\over\varphi(u_1/D_0)} .            \tag{3}
\]
Expand \((n,u_1/D_0)=1\) by divisors. Each discretization error in a complete progression is bounded by \(O(L^C)\) from total variation, while the sum of the integrals gives *exactly* the subtracted quantity. Formula (3) costs at most \(L^C(N,bk)\tau(bk)/(bk)\). Its actual signed value depends on \(m,c',k,b,e\) but **not on s once b is fixed**. The same holds for the conditional outer selection probabilities now that only m is excluded. This last independence is essential.

## 5. The remaining principal sum and the true Möbius saving

Fix \(m,c'\), put \(b_0=(c',m)\), \(m_0=m/b_0\). Since \((c'/b_0,m_0)=1\), \(b=b_0 t,\ t=(s,m_0)\). On \(s\asymp S\ge c U_0\) with gcd t, Möbius forces t squarefree and
\[
    s=t l,\quad \mu(s)=\mu(t)\mu(l),\quad
    (l,t m_0/t)=1
\]
(the last condition is \((l,m_0)=1\)). Then the signed harmonic sum obeys
\[
 \left|\sum_{\substack{s\asymp S,\ s>U_0\\ (s,m_0)=t}}
            {\mu(s)\over s}\right|
 \ll \exp(o(B_*)) S^{-1/5}t^{-4/5} .                            \tag{4}
\]
This bound is uniform for \(m_0\le N\), dyad intersections and polynomially large auxiliary archimedean heights. For clarity, on \(\Re s=.8\) the reciprocal Dirichlet bound needed here is \(\exp(o(B_*))\), stronger than an unspecified \(N^{o(1)}\). Under primitive GRH the analytic logarithm in the nonprincipal case is \(O(\log(q(2+|t|)))\) at \(\Re s=.51\) by the zero-free disk and Borel–Carathéodory, and \(O(1)\) on \(1.01\). Three lines localized by a Gaussian at the relevant height gives \(\log L(.8+it,\chi)=O((\log(q(2+|t|)))^{.42+o(1)})\). For the principal zeta remove its pole with \((s-1)/(s+1)\) in the logarithm; on \(\Re s=.8\), the elementary correcting factor is bounded, and the same conclusion follows. In fact only the zeta reciprocal with primes dividing \(m_0\) removed is needed for the actual untwisted sum in (4). Its finite Euler product costs \(\exp(O(L^{.2+o(1)}))\) since the maximizing set of primes is an initial segment with total log at most \(O(L)\). Shift half-integer Perron with height a sufficiently large fixed power of N to this line; the denominator and smoothing loss is logarithmic. The resulting \(\sum_{l\in I,(l,m_0)=1}\mu(l)\ll (1+\sup I)^{.8}\exp(o(B_*))\), followed by partial summation of \(1/l\) and division by t, gives (4); dyads of length \(O(1)\) satisfy it trivially. The constants in \(o(B_*)\) are uniform in these ranges. This argument is also detailed with both signs of the logarithm in the companion character-sum lemma; it does not require GRH for non-Dirichlet functions.

Multiply (3) by \(1/\varphi(m/b)\) and sum \(k|m/b\). For fixed \(b\) an absolute sum over multiples \(m\) costs at most
\[
 L^C\,{(N,b)\tau(b)\over b}
        \sum_{k\ge1}{(N,k)\tau(k)\over k^2}.
\]
Indeed \(m=b k n\), \((N,bk)\le(N,b)(N,k)\), and \(\tau(bk)\le\tau(b)\tau(k)\). The series is at most a logarithmic power, by opening the gcd and bounding \(\sum_{v|N}\tau(v)/v\ll L^C\). The estimates used here are taken **after** grouping and summing the signed s's in (4). The range of m, the \(a_m\) factor, the d-conditioning, and the estimates for each smooth expectation can all be bounded in absolute value at this point; \(\sum_d \Pr(d|q)/d\ll1\).

It remains to sum in \(t,b_0,c'\). By \((N,b_0t)\le(N,b_0)(N,t)\) and ordinary divisor submultiplicativity, the t-sum left by (4) is bounded by
\[
    \sum_{t\ge1}{(N,t)\tau(t)\over t^{1+4/5}}
      \ll \sum_{v|N}{\tau(v)\over v^{4/5}}
      \ll \exp(o(B_*)).
\]
The last inequality follows by multiplying the local factors: \(\sum_{p|N}p^{-.8}\ll L^{.2+o(1)}\). The harmonic \(c'\) sum of \(\sum_{b_0|c'}(N,b_0)\tau(b_0)/b_0\) is at most \(L^C\) by the same argument as the \(k^{-2}\) series. In conclusion the normalized principal sum is \(\ll S^{-1/5}\exp(o(B_*))\), negligible against any inverse log power since \(S\gg U_0\ge\exp(c B_*)\). Restoring logarithmically many dyads preserves this conclusion.

The large-s dual argument and the small-s physical argument treat **disjoint true marked coefficient contributions**. Their union proves the stated strip theorem. Removing both strips as a disjoint union leaves both marked factors \(>N^{1/2-\epsilon}\). Combining it with the independently audited strict Bettin–Chandee range (on disjoint residual pieces) also leaves the signed hyperbolic and square exclusions of the companion. These are restrictions on what could carry the fixed-target defect, not evidence that its remaining signed mass is too small to permit a Goldbach counterexample.

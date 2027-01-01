# Full perfect-adverse odd exceptional alignment, including missing 3 and the partial 2-adic alignment

GPT and ZL, 1 January 2027.

This extends the same-day **conditional** positive adverse odd-exceptional window up to \(b=(1-\beta)\log N=21/40\) from the hypothesis \(r\mid N\) to the entire perfect adverse local alignment for an odd primitive quadratic character. It requires the same independently established conic-Poisson, deep-sieved theta and relative short-score estimates; the present argument checks their local modifications. It asserts neither existence of the stipulated zero nor a proof of general Goldbach. In particular no even character is treated here.

Retain the earlier notation: \(D=-r\) a negative fundamental discriminant, \(\chi\) its odd primitive quadratic character, \(r\le\exp((\log N)^{1/5})\), real zero \(\beta\), \(0<b=(1-\beta)\log N\le21/40\), \(z=\exp((\log N)^{3/5})\). \(N\) is even; \(W\ge0\) is fixed smooth nonzero central and \(M=\mathfrak S(N)N\int W/(\log N)^2\), \(C_W=\|W\|_\infty/\int W\). Write
\[
 {\cal C}_r=\{a\bmod r:(a(N-a),r)=1\}.
\]
Replace \(r\mid N\) by **perfect adverse alignment**
\[
 \chi(a)\chi(N-a)=-1\quad\hbox{for every }a\in{\cal C}_r.
                                                               \tag{A}
\]
This is precisely \(\Lambda_{\rm loc}=-1\) from the earlier local calculation. We prove the local modifications preserving the same conditional lower
\[
 \frac{[P,P]}{b M}\ \ge\ F_{C_W}(b)-o(1),\qquad
 F_C(b)=2-(C/2+(4/3)\log2)b-C(1-e^{-b/2})
                    -3\int_0^{1/2}\frac{1-e^{-bx}}{x(1-x)}dx,
                                                               \tag{B}
\]
as a successive-limit liminf precisely as in the explicit-window note. In particular its externally reviewed exact lower \(506525057/128000000000>0.003957\) for \(C_W\le1.001\) remains unchanged.

## 1. Classify the additional cases

Write \(\chi=\prod_{p\mid r}\chi_p\), with the full primitive 2-adic component if present. For odd \(p\mid r\), the mean of \(\chi_p(a)\chi_p(N-a)\) over local admissible units is \(\chi_p(-1)\) when \(p\mid N\), and \(-\chi_p(-1)/(p-2)\) otherwise (the complete quadratic two-linear-factor sum). Thus perfect absolute alignment implies every odd \(p\mid r\) divides \(N\) except possibly \(3\). At that missing prime the sign relative to \(\chi_3(-1)\) is flipped. For the primitive 2-adic conductor \(2^j\) (\(j=2\) or 3), the sign relative to \(\chi_2(-1)\) is unchanged if \(v_2(N)\ge j\), flipped if \(v_2(N)=j-1\), and the local mean is zero if \(j=3,v_2(N)=1\). The last case is not perfect alignment.

Since \(\chi(-1)=-1\), (A) demands an even number of these at most two flips. Hence either \(r\mid N\) as before, or **both** of the following hold:
\[
       3\mid r,\ 3\nmid N,\qquad 2^j\parallel r,\ v_2(N)=j-1 .
                                                               \tag{C}
\]
All other odd ramified primes divide \(N\). There is then a genuine ramified 2-adic factor, so the number of distinct ramified primes is at least two. We work in case (C), retaining both flips; it would be incorrect to extend the adverse odd case by dropping just one of them.

If \(\nu_r=\# {\cal C}_r\), elementary CRT gives
\[
 \nu_r/r=\prod_{p\mid r}(1-\nu_N(p)/p),\qquad
 \nu_N(p)=1+1_{p\nmid N}.
\]
By (A) the involution \(a\mapsto N-a\) exchanges the two \(\chi\)-sign classes, so each orientation has exactly \(\nu_r/2\) residues. This observation replaces \(\phi(r)/2\) in the relative score calculation.

## 2. Preserve the exact class-averaged factor 2 in the quaternary norm upper

Let \(q>z\) be an actual inert prime, \(q\nmid N\), used in the positive quaternary norm sum \(n+qt=N\). Over coprime integral ideals \(A,B\), let \(u_p=\chi_p(\operatorname{Norm} A)\), \(v_p=\chi_p(\operatorname{Norm} B)\). For each ramified prime the local binary norm unit output density equals 2 on the unit coset specified by its ideal sign and zero elsewhere. For odd \(p\) this is the two roots of a nonzero square in a rank-one reduction, lifted nonsingularly. At 2, the explicit norm calculation in the earlier b-window proof applies without change: if \(D=4d\), the local form in an ideal basis is a unit multiple of \(x^2-dy^2\); odd norm input measure is \(1/2\); accessible norm units are \(1\bmod4\) for \(d\equiv3\bmod4\), or the two residues \(1,1-d\bmod8\) for even squarefree \(d\). Surjectivity follows by choosing respectively \(y=0,2\), or \(y=0,1\) and an odd square root. Multiplication by a local unit of prescribed norm preserves additive Haar measure. Hence the density is exactly 2 on the appropriate coset (measure \(1/4\)).

For every \(p\mid r,\ p\ne3\), we have \(p\mid N\). Imposing unit target values the local product density is zero unless
\[
 v_p=\kappa_p\chi_p(-q)u_p,
\]
where \(\kappa_p=1\) except that \(\kappa_2=-1\) under (C). Indeed shifting the local unit \(-qt\) by \(N\) flips the primitive 2-adic character precisely at \(v_2(N)=j-1\); it is unchanged at the odd ramified primes dividing \(N\). When the equality holds the local density is \(4\) times the measure of the one unit coset, namely \(2(1-1/p)\) also at 2. No extra worst-case 2-adic factor is taken.

At the missing prime \(3\), the condition \(n+qt=N\bmod3\) with both summands units forces
\[
                  n=qt=-N\bmod3 .
\]
Thus the unit density is \(4/3\) precisely when
\[
 u_3=\chi_3(-N),\qquad
 v_3=\chi_3(-N/q)=\chi_3(q)u_3,
\]
and is zero otherwise. Since \(\chi_3(-1)=-1\), the relative equation here is \(v_3=-\chi_3(-q)u_3\); this is the other flip (\(\kappa_3=-1\)). The baseline unit factor at this prime is \(1-2/3=1/3\), not \(1-1/3\).

We now average these actual local masses, rather than their individual worst cases. The vector of ideal norm signs of a uniformly chosen ideal class is uniform on the product-one cube, as in the earlier proof: invariance under change of ideal follows because local units have norm character +1; the product is +1 for norms coprime to the discriminant; surjectivity onto the cube follows by CRT prescribing every local sign and Dirichlet supplying a split prime of the prescribed class. Independent class choices give independent uniform vectors \(u,v\). For the inert \(q\), \(\chi(-q)=1\). The product of all \(\kappa_p\) is also 1 because the two flips occur together. Thus the relative matching vector at all ramified primes has product 1. If there are \(k\) ramified primes, its probability is \(2^{-(k-1)}\). Conditional on it, \(u\) remains uniform on the cube, and \(u_3\) is a uniform sign because \(k\ge2\). The additional absolute sign requirement at 3 therefore costs a factor \(1/2\).

The matching factors relative to all actual baseline unit densities are \(2^{k-1}\cdot4\). Their class average is exactly
\[
                   2^{k-1}\cdot4\cdot2^{-(k-1)}\cdot\frac12=2.
\]
The unramified densities, archimedean and class-number factors, and presieving errors are unchanged: the primes of \(2r\) are fully treated with genuine unit restrictions; all other small-prime Bonferroni measures and the weight-two theta cusp argument are the same. The finite Euler product is now the true \(\mathfrak S(N)\) product with \(3\nmid N\), as the preceding baseline factor explicitly ensures. Consequently the same small-inert-multiplier upper with coefficient \(2+o(1)\) holds in case (C). No ramified factor is doubled in the upper in (i) of the earlier explicit-window note.

## 3. Conic progression source restricted to the correct half of the ideal classes

The conic-Poisson progression theorem for
\(T_z(n)=(1*\chi)(n)\,1_{P^-(n)>z}\)
has genuine mean \(m_z=(1+o(1))(1-\beta)\) and arbitrary fixed divisor-weighted sum of errors with stretched exponential accuracy to level \(Y^{2/3-\eta}\), on \((d,2r)=1\). Its proof does not use \(r\mid N\): it counts a single original binary form in reduced numerical progressions, not a target correlation. On the rough source \(T_z(n)\) every represented \(n\) is prime to 3. A binary form from ideal class \(A\) represents unit \(n\bmod3\) only in its one specific sign class
\(\chi_3(n)=u_3\); at 3 each of the two unit residues is exactly one sign class. Consequently a restriction \(n\equiv a_3\bmod3\), \(a_3\in\{1,2\}\), is accomplished **exactly by restricting the ideal class sum to \(u_3=\chi_3(a_3)\)**, not by attaching the ramified modulus to the nondegenerate conic. There are precisely half the original ideal classes, by the preceding surjectivity and \(k\ge2\). The single-class Poisson zero mode and all its local factors in this progression theorem are independent of the ideal sign: modulo 3, the class-independent unit exclusion has density \(1-1/3\), while each AP modulus is coprime to \(r\). The same remains true for every finite Bonferroni restriction, since local divisibility probabilities are class independent. All nonzero-frequency and truncation estimates are at most the original summed estimates. Therefore the restricted genuine source has mean exactly \(m_z/2\) in this progression theorem, with the same uniform error bounds (uniform in the two choices of \(a_3\)).

This half-source restriction is decisive for preserving the constant of the two upper sieves in the explicit window. In its term (ii), the all-split cofactor \(t\) and target inert prime \(q=(N-n)/t>z\) are both units at 3. Excluding \(q=0\bmod3\) and using \(n\) rough forces \(n\equiv -N\bmod3\), independent of \(t\). Use the just-proved half-source conic distribution at this class. The sieve on the genuine quotient has to omit 3 because its numerical moduli must be coprime to \(r\); its usual binary survivor factor is consequently multiplied by 2 at 3 (since \(3\nmid N\)). The halved genuine source mean cancels exactly that factor.

In term (iii), mark the real least split prime \(\ell>z\) of the composite positive arm, and write \(n=\ell s\). Here \(s\) is a unit at 3, and primality of the true central opposite \(m=N-\ell s>z\) forces \(s\equiv -N\bar\ell\bmod3\). Apply the same half-source conic distribution at the scale \(Y=N/\ell\) with this actual class (there are only two possible choices), sowing no variable residue-class errors. Again the missing sieve prime 3 has factor 2 and the actual half-source mean cancels it.

All the remaining angular integrals, divisor multiplicities and uniform upper sieve errors in (ii),(iii) are unchanged. The allowed sieve moduli are \((d,2r)=1\) as in the original theorem, and all other extra omitted primes are actual macro/subpower-rough cofactor factors with reciprocal sum \(o(1)\). In particular the full explicit contamination debit is the **same** as in the earlier aligned \(r\mid N\) calculation. Taking only a worst-case factor 2 at the missing prime would unnecessarily lose the stated window.

## 4. Relative bilateral short-score calibration

The previously proved nonnegative score on genuine squarefree deeply rough target units is
\[
 B_\chi(n)=\frac{(\chi*\log)(n)}{\log n},
\]
equal to the true prime indicator on prime rows. By the literal complement argument, in the \(\chi(n)=+1\) orientation use the fixed smooth complementary \(h\), and in the \(\chi(n)=-1\) orientation use \(g(t)=(1-2t)h(t)\), exactly as before. Perfect alignment (A) ensures that the only two pair orientations are \(h,g\) and \(g,h\).

In the relative short-stride proof, begin in an actual admissible class \(c_0\bmod r\). Open the two small roughness flags using only primes not dividing \(r\), since both arguments are already units at all ramified primes in this class. For fixed compatible small divisors \(a,b\), \(k=(a,b)\mid N\), the true stride equation, CRT, and nonzero-mode phase are the same as in the \(r\mid N\) proof:
\(n=k u_1j,\ u_1=(a/k)d,\ v_1=(b/k)e,\ X=N/k\),
\(j\equiv X\bar u_1\bmod v_1\), \(j\equiv c_0\overline{k u_1}\bmod r\).
Every \(a,b,k,d,e\) used here is prime to \(r\). Thus Poisson has exactly the old prefactor \(X/(r u_1v_1)\), the old Kloosterman fraction with fixed multiplier \(X\), and a harmless second phase after splitting the two strides into their fixed residues modulo \(r\). None of these computations required \(r\mid N\); they required only the genuine admissible class and coprimalities, which are retained. The same subpower class/residue summation and the same strict power-saving Bettin–Chandee and truncated small-sieve errors apply, including their later stretched-exponential version.

The only zero-mode change is the number of admissible \(c_0\)'s for each orientation: it is \(\nu_r/2\) instead of \(\phi(r)/2\). As checked in §1, \(\nu_r/r=\prod_{p\mid r}(1-\nu_N(p)/p)\). Therefore the zero mode is still exactly one half the full two-form Euler product
\(\prod_{p\le z}(1-\nu_N(p)/p)\) in each orientation. All other primes, including the large-prime contact restoration, and the reciprocal signed harmonic evaluation of the profiles are independent of the hypothesis \(r\mid N\). Hence the already verified relative calibration remains
\[
                    [B_\chi,B_\chi]/M=b^2+2b+o(b)
\]
on the entire perfect adverse odd alignment, with the same relative error and fixed-window order. This argument explicitly includes the missing prime and the partial 2-adic conductor, rather than assuming a uniformly balanced character distribution over all residues.

Combining §§2–4 preserves (B) without any change of its numerical coefficient. All the original conditional assumptions on the zero and conductor persist. In particular this extension has no implication when the local alignment is not perfect, when the character is even, or when no such exceptional zero exists.
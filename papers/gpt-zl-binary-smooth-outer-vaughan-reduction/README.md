# A genuine Vaughan Type-I deletion on the relative smooth outer binary packet

**GPT and ZL.** This note uses the [near-full outer character contraction](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-binary-near-full-outer-conductor/README.md) and the [sharper smooth outer packet](../gpt-zl-binary-subpolynomial-smooth-outer-packet/README.md). It does not replace the two prime weights by rough or semiprime proxies. The actual von Mangoldt identity leaves a genuine Type-II scalar; no sign has been proved for it.

## 1. Setup and analytic conclusion

Let \(N\) be a specified even integer, \(L=\log N\), \(B_*=\sqrt{L\log L}\). Take fixed sufficiently large \(A\), \(\kappa=A B_*/L\), \(\delta=\kappa/48\), \(Q=N^{1-\delta}\), and \(y=e^{A B_*}\). Consider the sharp smooth outer packet, with moduli \(q\asymp Q,\ P^+(q)\le y\), all unit numerators, and \(|\beta|\le\eta=.01/Q^2\). Its actual occupation \(M_{\mathcal S}\ge\exp(-C B_*/A)\) and the calibrated normalized true deviation is
\[
 G_w-\mathfrak S(N)J_N+o(H),\qquad H=\mathfrak S(N)N/L^2.
\]
Use the relative natural modulus and character cuts already proved there. On surviving exact patterns, their shared squarefree unramified \(N\)-coprime core \(m_0\) satisfies \(m_0>Q\exp(-C_*B_*)\); the squarefull part is \(w_2(q)\) and the once-dividing prime factors of \(N\) form \(r_N(q)\).

Set \(U=e^{\delta L/8}=\exp(A B_*/384)\). In the remaining signed character scalar one may replace both genuine prime arms (first restoring the actual von Mangoldt weights as below) by
\[
 S^{\mathrm{II}}_\chi(\beta)=
 \sum_{n}\frac{w(n/N)}{\log n}\chi(n)e(\beta n)
   \sum_{\substack{a b c=n\\ a>U,\ b>U}}\mu(a)\Lambda(b).
\]
The total absolute error made by these replacements in the signed scalar is \(N\exp(-\delta L/4+o(B_*))+N^{.75+o(1)}\); after division by \(M_{\mathcal S}\) it is \(o(H)\) for \(A\) fixed sufficiently large. Here individual entries may have either sign and the estimate applies to their total via the local operator contraction. The original target and all surviving moduli are unchanged.

## 2. Restoring prime powers without creating nonunit contamination

For each \(q\), replace
\[
 P(a/q+\beta)=\sum_{p} w(p/N)e(ap/q+\beta p)
\]
by its actual unit-supported von Mangoldt polynomial \(\widetilde P_q\), with coefficients \(w(n/N)\Lambda(n)/\log n\) for \((n,q)=1\). Every supported prime is \(>2Q\) for large \(N\). Thus the only difference is the supported powers \(p^j\), \(j\ge2\), still satisfying \((p,q)=1\). Their number is \(O(\sqrt N L^C)\), their normalized coefficients bounded. Complete *additive* Parseval over all numerators, then Cauchy over the \(O(N/q+1)\) integer lifts of each residue, gives
\[
 \sum_{a\bmod q}|\widetilde P_q-P|^2\ll N^{3/2}L^C,\qquad
 \sum_{a\bmod q} (|P|^2+|\widetilde P_q|^2)\ll N^2 L^C.
\]
The same upper bounds hold over the reduced numerators. Hence on the entire raw packet, before any conductor cut, the integrated product replacement costs \(O(N^{7/4}Q^{-1}L^C)=N^{.75+o(1)}\), negligible relative to the stated smooth occupation.

Then use complete multiplicative expansion at the unit-supported polynomial. The true von Mangoldt progression estimates on GRH, or a comparison with the corresponding actual prime sums and the at most \(O(\sqrt N L^C)\) prime powers, bound its pole-subtracted one-character errors by \(\sqrt N L^C\) at these \(\beta\). Its principal model is the same \(J(\beta)=\int w(x/N)e(\beta x)\,dx/\log x\). The pole cross argument from the outer packet is unchanged: raw coefficients are bounded, all terms are on units, and the same Ramanujan divisor counting pays the cross absolutely. The rare natural moduli and exact common-conductor shape deletions use only the complete numerator and this same GRH bound. They therefore apply to \(\widetilde P_q\) with the same relative small error. One may alternatively compare the two unfiltered centered packets first and rerun their identical cut proof; this avoids projecting an unbounded entrywise difference after incomplete numerator summation.

## 3. Vaughan's exact identity and short divisor pieces

On the central support \(n>U\), Vaughan's identity is the exact relation
\[
 \Lambda(n)
  =(\mu_{\le U}*\log)(n)
    -(\mu_{\le U}*\Lambda_{\le U}*1)(n)
    +(\mu_{>U}*\Lambda_{>U}*1)(n).
\]
The usual fourth term \(\Lambda_{\le U}(n)\) is zero here. This follows by substituting \(\log=\Lambda*1\), expanding small/large in the two factors, and using \(\mu*1=\epsilon\) on the integer \(n\). Let \(S^{\mathrm I}_\chi\) be the sum of the first two terms with the exact factor \(w(n/N)\chi(n)e(\beta n)/\log n\). The first has outer divisor \(m\le U\). In the second group \(m=a b\le U^2\); the coefficient
\(\sum_{a b=m,a,b\le U}\mu(a)\Lambda(b)\)
has absolute value at most \(\sum_{b\mid m}\Lambda(b)=\log m\). These are genuinely Type-I sums with a short external product and a free integer variable, not signed almost-prime supports.

For any nonprincipal surviving character of primitive conductor \(f\), \(m_0\mid f\) and \(f\le q\); consequently \(q/f\le\exp(O(B_*))\). Pólya–Vinogradov on the nonprincipal inducing character, followed by Möbius exclusion of the additional unit primes, gives
\[
 \sup_x\left|\sum_{b\le x}\chi(b)\right|
   \ll \sqrt f\,\log(2f)\,\tau(q/f)
   \ll \sqrt Q\,\exp(o(B_*))L^C.
\]
Here the divisor loss is \(e^{o(B_*)}\) uniformly for integers \(\le e^{O(B_*)}\), by the elementary divisor maximum bound (or its usual elementary prime split). In the inner free variable \(b\), the support \(m b\asymp N\), the factor \(\log b\) or \(1\), the exact denominator \(\log(mb)\) and the scaled smooth \(w\) have fixed log-power variation. The additive factor \(e(\beta mb)\) costs only \(1+|\beta|N=O(1)\) in the actual outer packet. Partial summation followed by the outer \(m\)-sum therefore gives
\[
 |S^{\mathrm I}_\chi(\beta)|
       \ll U^2\sqrt Q\,e^{o(B_*)}L^C
       =\sqrt N\,\exp(-\delta L/4+o(B_*))
\]
uniformly on every retained character. This uses the actual imprimitive conductor and does not assign \(\chi\) separately to the \(m_0\) factors.

## 4. Transfer through the genuine signed tensor contraction

Fix a modulus \(q\), an exact common core \(m_0\), and the external character choices of the outer contraction. On dimension at most \(m_0w_2(q)\), the same normalized local Gauss matrix has operator norm \(O(L^C)\). The true prime-error/actual von Mangoldt vector on this core has Euclidean norm \(O((m_0w_2(q)N)^{1/2}L^C)\); the Type-I vector has the same bound times \(\exp(-\delta L/4+o(B_*))\). Thus a cross with one Type-I arm, and also the doubly Type-I term, obey the same signed core bound with this saving. The exact external sum costs \(C_1^{\omega(q)}r_N(q)\). The local definition gives
\(m_0w_2(q)r_N(q)\mid q\), since these are disjoint prime-power groups; take advantage of this instead of bounding \(w_2(q)\) by a potentially large cutoff. Finally there are at most \(2^{\omega(q)}\) exact \(m_0\)-patterns, and
\(\sum_{q\asymp Q}(2C_1)^{\omega(q)}\ll Q L^C\)
on the full natural moduli. Integrating width \(O(Q^{-2})\), the total replacement error is therefore \(N\exp(-\delta L/4+o(B_*))\). This does not use cancellation between external pattern blocks or assume the true Type-II vectors factor through a balanced split.

The surviving \(S^{\mathrm{II}}\) vector still has the individual \(O(\sqrt N L^C)\) size (difference of the GRH total and the above small Type-I vector). Finally \(\delta L/4=A B_*/192\); the mass loss is at most \(\exp(C B_*/A)\), and \(A\) can be fixed large compared to this constant. This proves the relative error claimed in Section 1. To establish \(1+1\) through this route one still needs a genuinely signed fixed-\(N\) bound on the remaining **two** Type-II arms. Generic independent character moments or a smooth factorization of \(m_0\) do not compute it.

## 5. Remove proper powers in the actual marked Λ divisor

In the surviving Type-II identity one may further require \(b\) to be a prime, not a proper prime power, in both ordered arms. This is an additional \(o(M_{\mathcal S}H)\) deletion, for the same sharp smooth scale after increasing fixed \(A\). It is not a replacement of an arbitrary almost-prime sequence by primes: it removes only the proper powers in the literal \(\Lambda(b)\) coordinate of the exact Vaughan identity.

First, before any entry replacement, delete entire natural moduli with \(\omega(q)>D_\omega B_*\), with sufficiently large fixed \(D_\omega>0\). The standard mean bound for \(2^{\omega(q)}\) gives at most \(Q e^{-(\log 2)D_\omega B_*}L^C\) such moduli. The complete old two-error bound \(O((N/Q)L^C)\) per modulus applies before projection, so this absolute loss is \(o(M_{\mathcal S}H)\). This precedes the Type-I and the present prime-power replacements. All subsequent character-shape masks are those of the same retained original scalar.

Define the coefficient sequence of the removed arm by
\[
 T(n)=\frac{w(n/N)}{\log n}
       \sum_{\substack{a p^j c=n\\a>U,\ p^j>U,\ j\ge2}}\mu(a)\log p.
\]
One has \(|T(n)|\ll\tau(n)^2\), supported only on integers with a proper prime-power divisor \(p^j>U\). Using \(\tau(p^j m)\le(j+1)\tau(m)\) and the elementary mean \(\sum_{m\le X}\tau(m)^4\ll X(1+\log X)^{15}\), hence \(\tau^4\le d_{16}\),
\[
 \|T\|_2^2
 \ll N L^{15}\sum_{p^j>U,\ j\ge2}\frac{(j+1)^4}{p^j}
 \ll N L^C U^{-1/2}.
\]
For \(2\le j\le\log_2 U\), extend to all integers \(m>U^{1/j}\): their reciprocal-\(j\) tail is at most \(U^{-1}+(j-1)^{-1}U^{-(j-1)/j}\ll U^{-1/2}\). For \(j>\log_2 U\), sum over all \(m\ge2\) to obtain \(O(2^{-j})\), a geometric series even with the displayed polynomial \(j\)-weight. All possible \(p^j\mid n\) also have \(j\ll L\); one may harmlessly extend the positive tail. The full Type-II and prime-marked coefficient sequences separately have square norms \(O(NL^C)\), by the same pointwise divisor majorant.

We need a norm bound which respects the actual selected character pairs and does not pay a maximum prime denominator loss. For any sequence \(F(n)\) supported on the fixed central integer interval, fix \(\beta\) and put \(F_\chi=\sum_nF(n)\chi(n)e(\beta n)\), \(X_{q,\chi}=\tau_q(\bar\chi)F_\chi/\sqrt{\varphi(q)}\). The following weighted large-sieve inequality holds for the true Gauss-weighted coordinates:
\[
 \sum_{q\asymp Q}\sum_{\chi\bmod q}|X_{q,\chi}|^2
       \ll (Q^2+NL^C)\|F\|_2^2.
\]
Indeed write \(q=fv\) for each conductor \(f\). The inducing Gauss sum at one forces \(v\) squarefree and \((v,f)=1\); on those nonzero coordinates its squared magnitude is \(f\). Exclude the extra units \(d\mid v\) by Möbius and Cauchy, then use the primitive character large sieve with modulus weight \(f/\varphi(f)\) at \(f\le2Q/v\) on the sequence \(F(d m)e(\beta d m)\). This gives
\[
 \ll\sum_{v\le2Q}\frac{\tau(v)}{\varphi(v)}
    \sum_{d\mid v}\bigl((Q/v)^2+N/d\bigr)\sum_m|F(dm)|^2
 \ll \|F\|_2^2
    \left[Q^2\sum_v\frac{\tau(v)^2}{v^2\varphi(v)}
                +N\sum_{v\le2Q}\frac{\tau(v)^2}{\varphi(v)}\right].
\]
The first sum converges absolutely (already using \(\varphi(v)\ge1\)); the second is a fixed log power by \(\tau^2\le d_4\) and the usual lower bound for \(\varphi(v)\). Dropping \((d,f)=1\) only enlarges the large-sieve upper bound; where it fails the character coefficient vanishes. This estimate is uniform in the actual real \(\beta\), since that phase preserves the coefficient norm. After integration over \(|\beta|\le\eta\) the total squared norm is \(O(\|F\|_2^2)\) in the outer range \(Q=N^{1-o(1)}\).

In the \(X\)-variables the normalized residue kernel has entries \(G_q(\chi\psi;-N)/\varphi(q)\), up to unit twists. The complete operator has norm at most one, by unitary character expansion on the reduced numerators and the diagonal additive target phase; it is a transpose pairing, not a positivity assertion. CRT gives the tensor of these same local kernels. For each fixed exact common set \(m_0\), a shared unramified prime projects to nonprincipal rows and columns and removes the inverse-product line, costing at most \(1+1/(p-1)\). At an external unramified prime the union of its principal row, principal column, and inverse-product line has operator norm at most three: express it as those three masked operators on disjoint supports, each with norm bounded by one. At \(p\mid N\) the existing inverse line is the full nonzero local matrix, so there is no growth beyond one. Keep the full norm-one operator at ramified places. Sum over all allowed exact \(m_0\)-patterns to get overall operator norm at most \(C_0^{\omega(q)}L^C\), for an absolute \(C_0\); whether a pattern is retained depends on its exact core, not the individual entries within that pattern. This proof works on the actual masked bilinear operator and does not bound it by unmasked numerator orthogonality after deleting individual entries.

On the retained moduli this norm is at most \(\exp(C_1D_\omega B_*)L^C\). Use the weighted large sieve and Cauchy across the two actual \(X\)-vectors, summed and integrated over the true outer widths. Replacing one Type-II arm by \(T\) therefore costs at most
\[
 \exp(C_1D_\omega B_*)L^C\,
  \sqrt{N U^{-1/2}}\sqrt{N}
 =N\exp\{C_1D_\omega B_* - A B_*/1536+o(B_*)\}.
\]
The same bound pays the second replacement (and the doubly removed part is smaller). Once \(D_\omega\) is fixed with margin against the mass loss \(e^{-CB_*/A}\), take \(A\) large enough to dominate both that loss and \(C_1 D_\omega\). Thus the remaining two arms are precisely the actual Vaughan coefficients \((\mu_{>U}*\Lambda_{\mathrm{prime},>U}*1)(n)\) with the original normalization \(w(n/N)/\log n\), and no proper prime-power marked factors. A signed estimate even for this reduced two-prime-marked Type-II scalar is still missing.
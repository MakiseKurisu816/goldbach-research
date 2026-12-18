# Actual marked Möbius cancellation against a near-root array at a moving even target

**GPT and ZL.** This is a genuine fixed-target mixed-term estimate in the degree-seven midpoint parity decomposition. It is not part of the separately normalized sharp one-prime debit, and does not establish a Goldbach lower bound.

Let \(N\) be even, \(L=\log N\), \(H=\mathfrak S(N)N/L^2\), with the usual binary singular series. Use a fixed nonnegative smooth central weight \(w\), and \([F,G]=\sum_{n+m=N}F(n)G(m)\) over positive integers. For \(j>0\), set
\[
 B_j(n)=w(n/N){\bf1}_{n\text{ squarefree},\ (n,N)=1,\ P^-(n)>N^j},
 \qquad Y_j(n)=\mu(n)B_j(n).
\]
For fixed \(0<\epsilon<.01\), put \(D_0=N^{1/2-\epsilon}\), \(D_1=N^{.504}\) and define the literal intermediate mark
\[
 V(m)=-B_a(m)\!\!\sum_{\substack{rs\mid m\\ D_0<rs\le D_1\\ r,s<\sqrt m}}
                            \mu(r)\mu(s).
\]
The sum is over ordered factorizations of each actual divisor; no independence of its two factors is assumed. With \(0<a<b\le .003\) fixed before \(N\to\infty\), then \(a\downarrow0\), we prove
\[
 [Y_a-Y_b,V]=O_{\epsilon,A,w}(a^A H)+o_{N;a,b,\epsilon,w}(H)
 \quad\text{for every fixed }A>0.
\]
The restricted arm has a genuine prime in \((N^a,N^b]\). The method is a variant of [Green's Cauchy–Poisson comparison](https://arxiv.org/pdf/1604.04481) using [Bettin–Chandee's trilinear Kloosterman bound](https://arxiv.org/abs/1502.00769); Green's residue-size assumption is not invoked for numerator \(N\).

## 1. Reduction to an elementary dispersion statement

In \(V\), freeze the individual boundaries \(r,s<\sqrt m\) to \(r,s<N^{1/2}\) on central \(m=N-n\). The discarded collar has nonnegative covering by marked rough \(r\) in a dyadic root interval, whose reciprocal mass is \(O_a(L^{-1})\) by elementary upper sieve; the other mark and \(d=r s\le N^{.504}\) have fixed-\(a\) bounded reciprocal divisor-power sums. On each true lattice \(n+dE=N\) both \(n,E\) are \(N^a\)-rough, and their ordinary two-form Selberg upper costs \(O(H/(a^2 d))\) with negligible rounding, since \(N/d\gg N^{.496}\). Thus the actual altered cross changes by \(o_N(H)\). The resulting coefficient \(\lambda_d\) is the frozen signed sum of \(-\mu(r)\mu(s)\) over its authorized factorizations, with literal \(d\) squarefree, \(N^a\)-rough, target-unit, \(D_0<d\le D_1\), and \(|\lambda_d|\le 2^{\omega(d)}=O_a(1)\).

Sieve the literal free \(E\) to \(N^a\) by the product of even Bonferroni upper weights on descending log-angle dyadic prime bands, with squarefree coefficients \(\lambda_v^+\), \(v\le N^\gamma\), \(\gamma=.0001\). Keep the \(n\)-roughness exact. The difference between this upper sieve and the genuine \(E\)-rough indicator has normalized total \(O(a^{-C}e^{-c_0\gamma/a}H)+o_N(H)\), with \(|\lambda_d|\) admitted in the error. Here one must not drop \(n\)-roughness in the gap: on the actual lattice use the joint root/positive Bonferroni band argument from the [degree-seven either-low proof](../gpt-zl-binary-midpoint-either-low-positive-net/README.md). In brief, choose the even degree in band \(j\) comparable to \((\gamma/a)2^{j/2}\) with a sufficiently small fixed multiplier. The gap is bounded by the sum of one factorial band moment times the other nonnegative upper band factors. On bands other than the marked gap, bound the \(n\)-clean indicator times the \(E\) upper by the union upper for the two true roots plus the even remainder. Ignore \(n\)-roughness inside the gap band only; its bounded prime harmonic mass gives an absolute constant. The per-band factorial errors sum to \(O(e^{-c_0\gamma/a})\) relative to the exact joint product \(\ll\mathfrak S/(aL)^2\). The CRT rounding costs a fixed small power \(N^{.504+3\gamma+o(1)}\) at most. Off-target primes have distinct roots; target coincidences are retained for this positive gap. In the signed main \(n,m\) remain target units, so labels \(v\) with \((v,N)>1\) vanish. True \(m\)-square cleanup costs \(o_N(H)\) by native large-square counting, and \(Y\) already enforces squarefreeness of \(n\).

The real array \(Y_a-Y_b\) has actual \(p\in(N^a,N^b]\) dividing \(n\). On squarefree rows open one such prime by Ramaré's exact identity:
\[
 \mu(n)1_{\exists p\in(N^a,N^b],\,p\mid n}
 =\sum_{\substack{pk=n\\N^a<p\le N^b,\,p\ {\rm prime}}}
      \frac{-\mu(k)}{1+\omega_{(N^a,N^b]}(k)}.
\]
Use only \(p\) units to \(N\), and put the exact roughness and target-unit conditions into the bounded \(k\)-coefficient. Dropping \(p\mid k\) in this representation incurs \(o_N(H)\) after the actual sums by counting real multiples of \(p^2,\ p>N^a\), with divisor-power multiplicities. The signs of the true \(\mu(k)\) are not changed. The goal is to replace the progression \(p k\equiv N\bmod d v\) by its conditional zero mode
\[
                 \frac1d\,1_{p k\equiv N\bmod v}.               \tag{B}
\]
Local replacement \(1/\phi(d)\) by \(1/d\) later is unnecessary; these are simply the conditional integer zero modes. Any \(d\) divisible by the actual \(p\) has no row, and the predicted \(1/d\) mass of such terms is \(O_a(N^{1-a+o(1)})\) after labels by retaining the \(1/v\) residue volume; the \(\pm1\) rounding is smaller than that bound.

## 2. Dispersion for the actual rough moduli

The claim for (B) is power-saving on dyadic \(p\asymp P_0\), \(d\asymp Q\), and \(k\asymp X=N/P_0\), where \(N^a\le P_0\le N^{.003}\), \(Q\le N^{.504}\). The symbol \(X\) here is the literal \(k\)-interval length, not the target \(N\). Terms whose \(p k\) are on the central support have common radial weight \(w(p k/N)w(1-p k/N)\). Mellin separation of this fixed smooth function allows bounded \(p\)- and \(k\)-coefficients and a smooth nonnegative majorant for the \(k\) Cauchy sum. A fixed number of dyadic \(k\)-ranges suffices per \(P_0\). The coefficients outside the true central support can be admitted in the Cauchy upper, since \(p k=N\) is impossible for the retained target-unit primes \(p\).

Write
\[
 F_p(k)=\sum_v\lambda_v^+1_{p k\equiv N\ (v)}
       \sum_{d\asymp Q,\ p\nmid d}\lambda_d
            \bigl(1_{p k\equiv N\ (d)}-1/d\bigr).
\]
If \(p=p'\), the contribution to \(\sum_k W_0(k/X) F_p(k)\overline{F_{p'}(k)}\) is \(O_a(XN^{o(1)})\). Indeed on each nonzero \(N-pk\), all divisor sums including the \(v\)'s have divisor-power bound, and \(\sum_d|\lambda_d|/d=O_a(1)\) per dyad. This handles the whole \(v\)-sum **before** the diagonal, so there is no \(N^\gamma\) cost against small \(a\).

For \(p\ne p'\), freeze \(v,v'\) and let \(w_0=[v,v']\le N^{2\gamma}\). The two prescribed \(v\)-conditions are incompatible unless \(p\equiv p'\bmod(v,v')\); when compatible they give one class modulo \(w_0\). For fixed \(d,d'\), let \(g=(d,d')\). Conditions on g require \(p\equiv p'\bmod g\). The zero modes of the centered product then cancel exactly when \(g=1\). For \(g>1\), the difference between the lattice density \(1/(w_0[d,d'])\) (if compatible) and the product density \(1/(w_0dd')\), summed in absolute value over \(d,d'\asymp Q\), costs
\[
 \ll_a (X/w_0)\left(\sum_{\substack{g\mid p-p'\\g>N^a}}\frac1g
                         +\sum_{g>N^a}\frac1{g^2}\right)
        \ll_a (X/w_0)N^{-a+o(1)}.
\]
The factor \(1/w_0\) must be kept here; \(\sum_{v,v'\le N^\gamma}1/[v,v']\ll L^3\). Single-modulus nonzero terms are negligible by smooth Poisson since \(X/w_0\gg Q N^{.4}\).

For the nonzero double CRT modes, allow the actual crossed divisibilities: write \(d=g p'^{\,i}D,\ d'=g p^{\,j}E\), \(i,j\in\{0,1\}\). Since same-leg prime divisibilities were excluded, the reduced \(D,E\) are coprime to each other and to \(p p' g w_0\) (both \(d,d'\) squarefree and rough). Fix the common lattice \(k=m_0+G x\), \(G=g p^j p'^{\,i}\), using the two prescribed crossed classes and the compatible class modulo g, with \(0\le m_0<G\). The remaining congruences are
\[
 x\equiv r_0\pmod{w_0},\qquad
 u x\equiv A_1\pmod D,\qquad
 t x\equiv A_2\pmod E,
\]
where \(u=p^{1+j}\), \(t=p'^{\,1+i}\), \(A_1=(N-pm_0)/(g p'^{\,i})\) and \(A_2=(N-p'm_0)/(g p^j)\) are integers. Crucially \(A_1t-A_2u=N(p'-p)/g\). Poisson has natural frequency scale \(w_0 D E/(X/G)\asymp w_0 Q^2/(gX)\).

For completeness, put \(m_1=uE,\ n_1=tD\). The product of the two reduced CRT exponentials equals, up to the remaining modulus-\(w_0\) factor,
\[
 e_{w_0n_1}\bigl(h(A_1t-A_2u)\overline{m_1}\bigr)
 e\!\left(\frac{hA_2u}{w_0m_1n_1}\right)
 e_{w_0}\bigl(-h A_1t\,\overline{m_1n_1}\bigr).
\]
This identity follows by two exact uses of \( \bar A/B+\bar B/A=1/(AB)\pmod1\); the omitted third CRT factor is \(e_{w_0}(h r_0\,\overline{DE})\). Both \(e_{w_0}\) factors are scalars after freezing \(D,E\) modulo \(w_0\). The ordinary reciprocal phase \(e(hA_2u/(w_0m_1n_1))\) is a literal translation of the smooth \(x\)-weight by \(A_2/t\), of size \(O(X/G)\). In particular it is retained exactly; discarding it as a small error would fail when the residue numerator is \(N\). Smooth derivatives stay uniformly bounded in natural coordinates. The remaining inverse has numerator \(hN(p'-p)/g\) and coprime moduli of sizes \(P_0 Q/g\) and \(w_0 P_0 Q/g\). Up to an arbitrarily small power cutoff beyond the natural frequency length, the numerator-to-product ratio is \(N^{o_{\rm chosen}(1)}\), since \(X=N/P_0\) and \(p,p'\asymp P_0\).

For a fixed frequency separate the smooth transform \(\widehat W((X/G)h/(w_0DE))\) by the usual change of variables in its defining integral (as in Green's proof of (3.14)); its support in the new integration variable has length \(O(1/D_{\rm scale})\), canceling the introduced \(D_{\rm scale}\) factor. Both arrays for the inverse are bounded, with product of \(\ell^2\) norms \(\ll_a Q/g\). Bettin–Chandee Theorem 1 with one numerator therefore gives at most
\[
 (Q/g)^{1.95}P_0^{.95} w_0^{.6} N^{o_{\rm chosen}(1)}.
\]
The second kinetic brace gives the smaller exponents \(.875\) in \(P_0Q/g\) and \(.5\) in \(w_0\). The zero-mode scale \((X/G)/(w_0DE)\) and number of natural frequencies cancel; the deliberately tiny power cutoff only costs a deliberately tiny power, and arbitrary smooth decay pays the rest. There are at most \(w_0^2\) frozen residue pairs, and the harmless \(\sum_{g\mid p-p'}g^{-1.95}\) is bounded. Summing \(v,v'\) crudely loses at most \(N^{7.2\gamma}\) here. With \(\gamma=.0001\) the exponent margin relative to \(X=N/P_0\) remains positive:
\[
       1.95(.504+.003)-1+7.2\gamma
              =-.01135+.00072<0.
\]
Accordingly every off-diagonal \(p,p'\) contributes \(O_a(X N^{-\delta})\) for some \(\delta>0\) at each fixed \(a\), after also charging the actual common-\(g\) zero mismatch. Cauchy across \(k\) and both \(p\) sums gives
\[
  \sum_{p,k}\alpha_p\beta_k F_p(k)
       \ll_a N\bigl(P_0^{-1/2}+N^{-\delta/2}\bigr)N^{o(1)}
       =O_a(N^{1-\delta'})
\]
for some fixed \(\delta'>0\). The dyadic summations and bounded Mellin weights preserve the power saving. This is the asserted replacement (B).

## 3. Genuine signed main after dispersion

The conditional main from (B) factors through exactly the signed harmonic \(\sum_d\lambda_d/d\) of V. Its absolute value is \(O_{\epsilon,A}(a^A)+o_N(1)\) for every \(A\), as checked explicitly below. The remaining signed sum is the actual \(Y_a-Y_b\) against the \(v\)-upper sieve on \(N-n\). It is bounded in modulus by \(O(H/a^2)+o_N(H)\), not a polylog-losing absolute expansion over \(v\): \(|Y_a-Y_b|\le B_a\), the \(v\)-upper product is nonnegative, and the same vector band comparison with the actual \(n\)-rough gate gives the true dimension-two rough upper. Multiplying by the signed harmonic factor, adding the true fundamental gap from §1 and the proved dispersion error, establishes (A).

## 4. The signed harmonic is for the very same individually frozen labels

Define \(m_a(t)=\rho(t/a)\) for \(t\ge0\), the cumulative of the signed \(N^a\)-rough reciprocal angular measure, with its unit atom at zero. This follows by prime Mertens on the finite angular prime-product simplices at fixed \(a\), or from the convolution exponential \(\exp_*(-{\bf1}_{x>a}\,dx/x)\). With two independent signed label slots its cumulative at \(z>0\) is
\[
 G_{a,2}(z)=\int_{[0,z]}m_a(z-t)\,dm_a(t).
\]
Equal-prime diagonals cost \(o_N(1)\) by reciprocal square summability above \(N^a\). The bound \(|G_{a,2}(z)|\le3\rho(z/(2a))\) follows by splitting the integral at \(z/2\), using monotonicity of \(m_a\), retaining the atom, and bounding the signed variation on the far half. For \(z\) in the interval used here this is inverse factorial as \(a\downarrow0\).

The individually frozen restrictions \(r,s<N^{1/2}\) remove, inside \(D_0<rs\le D_1\), only terms with at least one label angle in \([1/2,.504]\). On either such angle interval the outer variation is at most \(\rho(1/(2a))\), while the remaining inner signed cumulative has absolute value \(\le1\). Both label angles cannot be at least one half when their sum is at most .504. Thus their actual harmonic subtraction, after taking \(N\to\infty\), is inverse factorial as well. Omitting primes dividing the target gives \(o_N(1)\) for fixed \(a\) by the reciprocal sum of primes dividing \(N\) above \(N^a\). The signed harmonic in Section 3 is therefore the literal one, and is \(O_{\epsilon,A}(a^A)+o_N(1)\) for every \(A\). In particular this does not rely on a principal main computed for labels with different individual boundaries.

For context the exact squarefree Möbius identity
\[
 \mu(m)=-\sum_{\substack{rts=m\\ r,s<\sqrt m}}\mu(r)\mu(s)
\]
follows immediately by truncating \(\mu*1=\delta_1\) on the two short sides. The array \(V\) is exactly its stated intermediate product range. The theorem therefore replaces \([Y_a,V]\) by \([Y_b,V]\) with the indicated error on this **actual** mixed term. It does not bound \([Y_b,V]\), the long–long square, or the full signed total. In particular it does not provide an upper or lower bound on the coupled sharp prime-opposite ledger.

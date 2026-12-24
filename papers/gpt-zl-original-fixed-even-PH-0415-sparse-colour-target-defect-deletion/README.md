# A genuine sparse-colour deletion on complete rational cores through \(N^{.415}\)

GPT and ZL. December 24, 2026. Research note; internally cross-checked, not externally refereed. Same prescribed even \(N\), same actual central \(P\), native \(H_j\) (\(j=2,3,\ a=.15733\)), squarefree and target-unit flags, fixed compact original \(W\), reflected smooth carrier \(U=1\) on its support, and \(M\asymp N\mathfrak S(N)/L^2\). Write \(e(t)=e^{2\pi it}\), \(L=\log N\). For a fixed \(C_0>0\) take any genuine denominators \(q\le Q=N^{.415}\), each with **all** reduced numerators \(A\) and common band \(|\eta|\le L^{C_0}/N\). The arcs are disjoint; the denominator subset may depend on \(N\). Exact \(P\)-unit character expansion is available because all its genuine primes exceed every q. For a primitive conductor \(f\) write
\[
             \delta_f=f/(f,N).
\]
There is a fixed \(B=B(C_0)\) such that the original prime projection onto exactly the characters with \(\delta_f\ge L^B\), paired on these actual arcs with the **whole** genuine \(H_j\), has signed integral \(o(M)\). There is also an \(O_A(NL^{-A})\) squared additive error when the true prime arm on these cores is replaced by its principal pole and its actual \(O_A(L^{C_A})\) primitive zero modes with \(L(1-\beta)\le C_A\log L\); this does not assume any zero-free region for high f. Thus on these complete cores only near-one prime profiles with conductor sharing all but a logarithmic factor with the actual \(N\) can survive. This is not an arbitrary numerator restriction, not an assertion on wider radii, and not an upper on the remaining all-frequency signed contribution.

## 1. The prime-arm projection is genuine, and its finite log-size mode set is enough

As in the original narrow arc note, for a primitive \(\chi\) of conductor \(f\) use the exact coefficient
\[
 C_{q,\chi}(A)=\tau_q(\bar\chi)\chi(A)/\phi(q)
\]
on its true inducing character and zero for unavailable lift. It is nonzero only on \(q=fk,\ k\) squarefree and coprime to f, with \(|\tau_q(\bar\chi)|=\sqrt f\). Prime powers may first be added to \(P\) as \(\Lambda(n)/\log n\) on the same compact \(W\). The global prime-power difference has additive squared norm \(O(N^{1/2}L^C)\). On fixed q its unit-restricted Fourier transform differs from the global one only by proper powers with base dividing that true q, at most \(O(L^2)\) slots, so the correction integrated over the disjoint arcs is negligible. Projection onto any subset of the character basis is a contraction in the complete reduced-A norm at each q and real \(\eta\); thus the same assertion holds **after** projection. Likewise induced-to-primitive contact repairs for auxiliary powers lose \(O(L^2)\) per actual inducing character; squared numerator orthogonality with \(f/\phi(q)\le q/\phi(q)\ll L^C\) and \(O(q)\) characters gives a negligible total \(O(N^{2\cdot .415-1}L^C)\). No right-hand nonunit is removed in these prime-arm steps.

Smooth original BV \(W\) in a log-fine interval once; by global Parseval and the same numerator contraction its squared error at all q is \(O(NL^{-K}+1)\) for any desired fixed K. The true smoothed explicit formula with \(T=N^{.001}\) returns
\[
 P_\chi(u)=\frac{W(u/N)}{\log u}
             \left(1_{\chi=1}-\sum_{\rho,\ |\gamma|\le T}u^{\rho-1}\right).
\]
To see the uniform floor: the logarithmic derivatives of the genuinely smoothed test \(W(u/N)e(\eta u)/\log u\) cost only fixed log powers of \(N\) per derivative on this band. Integration by parts J times in the Mellin integral beyond T bounds the high nontrivial zero tails by \(O_J(NL^{C_J}T^{1-J})\), using the per-unit-height zero bound \(O(\log(f(|t|+2)))\). The compact central support of the test controls the trivial-zero and pole terms in the usual exact formula. Take J fixed arbitrarily large before summing the polynomial number of arcs. Smooth continuum restoration works in the \(L^2\) estimates below; for the finite retained profiles the difference is \(O_A(NL^{-A})\) by taking K sufficiently large after their chosen counting exponent.

For one primitive character, the square norm on the **real physical u-axis** of a selected zero collection satisfies
\[
   \left\|\frac{W_{\rm sm}(u/N)}{\log u}\sum_\rho u^{\rho-1}\right\|_2^2
       \ll N L^C \sum_\rho N^{-2(1-\beta)}.                   \tag{3}
\]
Indeed, after \(u=Nt\) one **BV** integration by parts on the log-coordinate bounds the cross kernel by \(O((1+|\gamma-\gamma'|)^{-1})\) after extracting the fixed log normalization; the variation of the mollified \(W^2\) times the real powers and radial logarithms is uniformly bounded independently of the smoothing scale. The compact t-support is bounded away from 0, and the coefficient outside that kernel has magnitude \(N^{-(1-\beta)}N^{-(1-\beta')}\). The elementary local zero count costs \(O(L)\), and the remaining real-height harmonic up through \(2T\) costs \(O(\log(2T))\). This Schur loss is a fixed log power **independent of the smoothing parameter**, not a zero-height factor. Real continuum Plancherel makes (3) an upper on the actual \(\eta\) band. Lifting each primitive character to all actual q costs at most \(L^C\), by complete numerator orthogonality and the harmonic \(\sum_{q=fk}f/\phi(q)\ll L^C\).

Use Jutila [p.46, Theorem 1 (1.8)](https://journals.msp.org/mscand/article/download/1943/1942/1974#page=2) grand primitive logarithm-free density \((Q^2T)^{(2+\epsilon)(1-\sigma)}\) for \(\sigma\ge4/5\) and Koukoulopoulos [(1.2), p.2](https://dms.umontreal.ca/~koukoulo/documents/publications/shortaps.pdf#page=2) grand exponent \(2.401\) with fixed logs in \([.5,.8]\). Here \((Q^2T)\) has exponent .831 and \(2.401\cdot.831=1.995231<2\); below one half count trivially \(O(N^{.831}L^C)\) with the weight \(N^{-1}\). Therefore the sum of \(N^{-2(1-\beta)}\) on \(L(1-\beta)>C_A\log L\) is arbitrarily log-small, by partial summation in the actual near-one density and the fixed positive middle margin. The log-free near count gives \(O_A(L^{C'_A})\) actual modes retained (multiplicities included). This proves the \(O_A(NL^{-A})\) genuine squared approximation, for the whole prime arm or any selected primitive family. Prime regular errors paired with the whole \(H_j\) cost \(o(M)\) by original additive Parseval. No regularity is claimed for a retained colour.

## 2. Exact complete numerator and shifted Jacobi coefficient

Fix one of the actually retained primitive \(\chi\) with conductor f. For \(q=fk\) on its true lift, complete numerator summation first gives the exact expression
\[
 \sum_{A\bmod q}^*e(-AN/q) C_{q,\chi}(A)
                    \sum_m H_j(m)U(m/N)e((A/q+\eta)m)
  = \frac{\mu(k)f}{\phi(f)\phi(k)}
      \sum_m H_j(m)U(m/N)e(\eta m)\bar\chi(N-m)c_k(N-m).       \tag{4}
\]
For the orientation of the character: the exterior lift uses
\(\tau_{fk}(\bar\chi)=\mu(k)\bar\chi(k)\tau_f(\bar\chi)\); the f-part of the actual numerator sum equals \(\chi(k)\bar\chi(m-N)\tau_f(\chi)\). Their product is \(f\bar\chi(N-m)\) after \(\tau_f(\chi)\tau_f(\bar\chi)=\chi(-1)f\). No unit requirement on the actual m was used in (4).

Expand each exterior \(c_k(N-m)\) in its genuine divisors \(d\mid (k,N-m)\). Grouping any actual denominator subset leaves exterior coefficients
\[
 B_d=d\sum_{k:\,fk\ {\rm included},\ d\mid k}
           \frac{\mu(k)\mu(k/d)}{\phi(k)},\qquad |B_d|\ll L^C,
 \quad d\le Q/f,\quad (d,f)=1,\quad d\text{ squarefree}.         \tag{5}
\]
The coefficient bound is the actual reciprocal totient harmonic with \(k/d\) squarefree; no missing label costs a count. The original \((m,N)=1\) prohibits \((d,N)>1\), so retain only reduced d-representations.

Remove actual rows where \((m,f)>1\), target contacts and repeated native words, and restore/remove such flags on the product arithmetic as needed. For every genuine native factor \(p\mid fN\) there are \(O(N/p)\) affected m and \(p\ge N^\xi\) for \(\xi=.15720\), with at most \(O(L)\) such p; repeated factors similarly occupy \(O(N^{1-\xi+o(1)})\). These losses, **before** any character expansion on the right, are counted with at most \(\tau(N-m)\le N^{o(1)}\) in (5), and therefore are power-small uniformly at the fixed f. Original old-unit flags are automatic for true factors. The genuine \(m\equiv N(d)\) can now be expanded on units (d,N)=1, and no artificial density is inserted.

On m units modulo f and \(\delta=\delta_f\), write
\[
 \bar\chi(N-m)=\bar\chi(-m)F(m\bmod\delta),
   \qquad F(m)=\bar\chi(1-Nm^{-1}).                            \tag{6}
\]
The argument \(1-Nm^{-1}\bmod f\) depends only on \(m\bmod\delta\), including p-power exponents and 2-adic factors, since a difference divisible by \(\delta\) becomes divisible by f after multiplication by N. Expand F in the multiplicative characters \(\omega\bmod\delta\), with Fourier coefficients \(J_\omega\). Uniformly, with no squarefree/odd hypothesis on f,
\[
                   |J_\omega|\le \frac{\delta}{\phi(\delta)\sqrt\delta}.
                                                                    \tag{7}
\]
Here is the prime-power verification. For \(p^r\Vert f\), \(v=\min(v_p(N),r)\), the local expansion modulo \(p^{r-v}\) equals the normalized Jacobi sum over all m-units modulo \(p^r\) by lifting; the \(\bar\chi(-m)\omega(m)\) colour has conductor \(p^r\) when \(0<v<r\), because the twist has conductor at most \(p^{r-v}<p^r\). Up to unimodular signs, expand \(\bar\chi(N-m)\) by its primitive additive Gauss transform and sum the true multiplicative colour in m. If both colours are primitive the two Gauss magnitudes cancel the modulus, leaving, divided by \(\phi(p^r)\), the additive sum of their reduced product character at additive argument N. Its lift to modulus \(p^r\) either vanishes or has magnitude at most \(p^{(r+v)/2}\): a product conductor \(p^s,\ s>0\), forces \(v=r-s\) via the geometric sum, while the principal Ramanujan sum is zero unless \(v\ge r-1\) and satisfies the same bound. With \(v=0\), an imprimitive colour has zero unit additive Gauss coefficient unless \(r=1\), where its magnitude 1 only reduces the claimed bound. If \(v=r\) then \(F\equiv1\) at this prime. Multiplying the remaining normalized bounds \(p^{(r+v)/2}/\phi(p^r)=(p/(p-1))p^{-(r-v)/2}\) proves (7), for p=2 as well. The identity and bound do not invoke a character-sum result on a generic large modulus.

## 3. Sparse large sieve on actual exterior progressions and native masks

At fixed f and inner \(\eta\) we bound the genuine full exterior sum in (4),(5), without the outside factor \(f/\phi(f)\ll L^C\), by
\[
                    L^C\bigl(N/\sqrt\delta+N^{1-\xi/2}+N^{.915}\bigr).
                                                                    \tag{8}
\]
The actual one f expression has no old-class cardinality factor. For clarity give the sparse large sieve used here. Let \(w(n)\) be any sequence supported in a dyadic positive interval of scale X, possibly already twisted by the fixed \(\bar\chi\). For exterior primitive characters \(\theta\bmod e,\ e\sim E,(e,\delta)=1\),
\[
 \sum_{e\sim E}\sum_{\theta\bmod e}^{*}\sum_{\omega\bmod\delta}
      \left|\sum_n w(n)\theta(n)\omega(n)\right|^2
                 \ll (X+\delta E^2)\sum_n|w(n)|^2.             \tag{9}
\]
Indeed complete \(\omega\)-orthogonality is \(\phi(\delta)\) times the sum over the true unit classes \(n=c+\delta z\). On each class expand each primitive \(\theta\) by its exact additive Gauss transform. Bessel over \(\theta\bmod e\) costs at most \(\phi(e)/e\le1\) times the full sum over reduced additive numerators mod e. The z-phase runs the same reduced fractions since \((e,\delta)=1\). The ordinary additive large sieve with spacing \(\gg E^{-2}\) gives \(O(X/\delta+E^2)\) on that actual class. Multiplying by \(\phi(\delta)\le\delta\), then summing the actual coefficient square norms, proves (9) also for intervals of scale \(X<\delta\).

For actual \(m\equiv N(d)\) expand over chars modulo d and then their genuine primitive exterior conductors \(e\mid d\), \((d,fN)=1\). The exterior harmonic for \(e\sim E\) after the \(1/\phi(d)\) is \(L^C/E\). First take the no-contact primitive term, treating the exact imprimitive unit condition separately below. Split two or three true native prime slots into two nonempty product groups of dyadic scales X,Y with \(XY\asymp N\) and \(X,Y\ge N^\xi\) for large N. For clarity, restore exact masks through factorable terms as follows. Use log-fine boxes for each real base angle and the genuine product m to approximate the continuous bounded Lipschitz native scores and \(U(m/N)e(\eta m)\), with uniform \(O(L^{-K})\) loss by finer mesh. This can be charged directly using \(\sum_{m\asymp N}\tau(N-m)\ll NL\) in (5), since the native fixed ordered-rank multiplicity is bounded. Each product box has its actual integer interval endpoint. Native ordering and floor need **no log-thickness collar claim**: use exact monomial tests \(p_i<p_{i+1}\), and \(p_i^{100000}\ge m^{15733}\). The gap between unequal monomial ratios is at least \(N^{-C_1}\) for a fixed \(C_1\). Shift equality thresholds by an inward or outward \(N^{-C_2}\) according to the intended endpoint, \(C_2>C_1\); then ordinary truncated Perron in the positive monomial ratio, at height a sufficiently large fixed power of N, imposes each integer test with a power-small uniform error. The coefficient integral of each such one-variable test has total \(O(L)\), and its twists are separable unimodular powers in the true prime slots (the tiny real Perron exponent can be bounded uniformly). Actual dyadic product endpoints are treated identically. Thus only fixed log factors are lost in estimating the original angular score. Distinct genuine labels can be retained by these strict order tests.

Now insert (6),(7), apply Cauchy on the actual joint \((e,\theta,\omega)\) to the product of the two groups, and (9) to each group, with its true divisor-bounded weights and unimodular twists. The fixed \(\bar\chi\) twist stays in the sequences, so no zero-free estimate is needed on f. Both factor square masses are \(O(XL^C),O(YL^C)\). The resulting exact dyadic budget, including the factor \(\max_\omega|J_\omega|\ll L^C/\sqrt\delta\), is
\[
 \frac{L^C}{E\sqrt\delta}
  \sqrt{(X+\delta E^2)(Y+\delta E^2)XY}
 \ll L^C\left(\frac{N}{E\sqrt\delta}+N^{1-\xi/2}
                       +\sqrt\delta\,E\sqrt N\right).
\]
The last term is \(\ll N^{.915}\), since \(E\ll Q/f,\ \delta\le f\). This estimates all dyadic primitive blocks after summing at most log many. The weight can depend on actual d and its family: after the triangle it was bounded by its exact harmonic for each primitive e ; there is no claim for an arbitrary coordinate-dependent native mask.

For the actual imprimitive correction, use in each genuine slot \(1_{(p_i,d/e)=1}=1-1_{p_i\mid d/e}\) before dropping the strict order tests. For every nonempty subset of frozen marked slots take their true distinct prime product \(v\ge N^\xi\); then \(ve\mid d\), \((v,e\delta)=1\) on the surviving terms (otherwise the literal primitive/fixed-character term is zero or the exterior IE selection is unavailable). At fixed \(v\) the actual exterior reciprocal harmonic is \(L^C/(vE)\). The remaining true product has scale \(N/v\), and use (9) on any split of the remaining slots, allowing an empty group of scale 1. Factors \(\omega(v)\theta(v)\bar\chi(v)\) have modulus at most 1, so are harmless in this absolute bound. The termwise budget becomes
\[
 L^C\left(\frac{N}{v^2E\sqrt\delta}+\frac{N}{v^2}
                        +\frac{\sqrt\delta E\sqrt N}{v^{3/2}}\right).
\]
All real frozen tuples have bounded multiplicity; \(\sum_{v\ge N^\xi}v^{-2}\ll N^{-\xi}\), and \(E\ll Q/(fv)\) further bounds the last harmonic by \((\sqrt\delta Q/f)\sqrt N\sum_{v\ge N^\xi}v^{-5/2}\). This actual repaired unit contact is power-small. Restoring the exact left radial pole/zero derivative after §1 does not affect any right estimate. These arguments prove (8).

Finally each retained prime zero Fourier transform on the common band has supremum \(O(N/L)\), and there are at most a fixed log power of them. Insert (8) into the true numerator identity and integrate the actual width \(2L^{C_0}/N\); its normalization \(f/\phi(f)\) is only logarithmic. For \(\delta\ge L^B\), choosing B large after the finite log exponents makes the result \(o(M)\). All f-dependent phases are the true fixed-N phases in (4); no claim of white-noise behaviour is used. The only right modes not excluded by this theorem are tied to primitive prime conductors \(f\) whose **actual \(N\)-defect** is below \(L^B\). Their contribution and the remainder outside these complete logarithmic cores are not bounded here.

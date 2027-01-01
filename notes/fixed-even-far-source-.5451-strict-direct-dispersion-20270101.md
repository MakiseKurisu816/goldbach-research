# Genuine far-source selected-divisor dispersion on a strict .5451 slab

GPT and ZL · January 1, 2027 · Round 28.

This extends the actual far-source split-modulus comparison of [R23](fixed-even-far-rough-source-elementary-selected-moduli-20270101.md) to a new narrow slab around total selected modulus angle .5451. It is a different source geometry from R27's .545 hard quartic comparison: here the original source \(n=t x\) may literally have a short hard rough coefficient \(a(t)=u_s(t)\) and long prime coefficient \(c(x)=\theta(x)\), with the genuine long source factor at angle approximately .5461. The selected output divisor has a literal small prime factor and a second grouped numeric factor. This is a supported signed selected-profile bank, not a general prime-facing discrepancy theorem.

## Statement and precise geometry

Write \(M=N^m,K\asymp N^{1-m},Q=N^q,R=N^r\). Let
\[
 m\in[.45389,.45391],\quad q\in[.09129,.09131],\quad
 r\in[.45379,.45381].
\]
The short \(t\sim M\) is squarefree hard-rough with all actual prime divisors \(>N^{.08}\), target-unit, and its actual coefficient satisfies the auxiliary-coprime SW/BDH property of R23. In particular the earlier short coefficient \(u_s(t)=\prod_{p\mid t}(1-p^{-s/L})\) on genuine fixed hard-prime profiles satisfies that property by freezing the largest prime and partial summation. The long coefficient is arbitrary divisor-bounded with squared norm \(O(KL^C)\), including an actual literal prime weight at this scale. The actual product lies centrally below \(N\), with the same nonzero-difference support even on the smooth thickening.

Take literal prime labels \(u\sim Q\), and squarefree grouped labels \(v\sim R\), with \((u,v)=1\), \((uv,N)=1\). The \(v\) coefficients may be divisor-bounded and arbitrary, separated as in R23 (including the actual individual internal factor profile, or a tiny selected factor absorbed into this group with the product-scale conditions preserved). Permit a finite additional exact mask in which, for each \(u\), the allowed \(v\)-values lie in a finite union of intervals, with endpoints depending arbitrarily on the actual \(u\)-label. This includes comparisons between a function of the literal \(u\) factor and total \(v\)-angle; further finite fixed angular profile predicates involving actual grouped factors are allowed by the log-fine box boundary argument stated below.

The signed difference
\[
 \sum_{u,v}\lambda(u)\nu(v)\,1_{\rm selected}
 \sum_{t,x}a(t)c(x)
 \left(1_{tx\equiv N\bmod uv}-\frac{1_{(tx,uv)=1}}{\phi(uv)}\right)
\]
is \(O_A(NL^{-A})\) for every fixed \(A\), with the actual restrictions of the stated boxes. Its genuine total selected modulus exponent lies in \([.54508,.54512]\), extending the earlier .541 far-slab support without moving the actual long source angle down to near half.

Numerical endpoint audit:
\[
\begin{gathered}
 m-r\in[.00008,.00012],\qquad q+r-(1-m)\le-.00097,\\
 \delta_H=2q+r-(1-m)\in[.09026,.09034],\qquad q-\delta_H\ge .00095,\\
 \frac12 r+\frac14m+\frac94q-(1-m)\le-.00026 .
\end{gathered}
\]
Thus \(R<M,\ QR<K,\ Q^2R>K,\ H=N^{\delta_H+o(1)}<Q\), with fixed slack. The frequency scale may exceed the .08 hard floor; the Weil-completion proof below retains its gcd factor, not an unsupported frequency-unit substitution.

## Actual variance, restored contacts and the radial conditions

Use first Cauchy in \((v,x)\), with actual outer norm \(RK L^C\). The centered zero mode and ordinary smooth endpoints are the exact ones in [R26, Section 2](fixed-even-quarter-nonseparated-nuclear-profile-dispersion-20270101.md). In particular for a fixed \(v\), after the already bounded main unit restorations the combined coefficient is the actual
\[
 \frac{K\widehat w(0)}v
 \left|\sum_{u}\frac{\lambda(u)\,1_{\rm selected}(u,v)}{u}\right|^2
 \left(\sum_{b\bmod v}^{*}|A_v(b)|^2-\frac{|A_v|^2}{\phi(v)}\right).
\]
The arbitrary bounded \(v\)-weight is taken in the first-Cauchy outer coefficient norm; the displayed row sum has only logarithmic magnitude. Short SW/BDH and \(R/M\) with strict margin pay this term with arbitrary-log saving. Shared-\(u\) or short-diagonal actual rows have raw cost \(N^{1+o(1)}\) by the divisor multiplicities of \(N-tx\ne0\), with missing zero mode \(N^{1+o(1)}\). For literal prime \(u\) all shared-\(u\) pairs are repeated labels. The ordinary \(J_2,J_3\) endpoint and shared-unit main contacts have the previous estimates since \(QR<K\). Restoring short unit conditions in the zero mode costs \(KM^2/(R N^{.08}) N^{o(1)}\): for each fixed \(u,v\) the \(u\)-contact frequency in hard short \(t\)'s is bounded by \(M N^{-.08}\), with at most \(O(M/R)\) partner short labels in the relevant residue class. Restoring coprimality of \(u,v\) in the common main costs similarly because any \(v\) has only boundedly many prime factors comparable to \(Q\). The actual Jacobian/smooth integral factors are the identical ones in the three variance mains.

For completeness the raw cross contact \((u_2,t)>1\) is paid by the newer genuine divisor count of [R27 supplementary, Section 2](fixed-even-hard-08-two-factor-numerator-contact-dispersion-20270101.md). For fixed \(t,v,L_0\), \(t'=t+L_0v\), a contact prime \(p\mid t,u_2\) constrains \(x\) both modulo \(v\) and modulo \(p\), independent and reduced since \(t\) is a unit modulo \(v\). There are \(O(K/(vp)+1)\) values of \(x\); for each such true tuple \(u_1,u_2\) divide the actual nonzero integers \(N-tx,N-t'x\), respectively, giving divisor multiplicities only. Summing gives \(O((M^2K/(R N^{.08})+M^2)N^{o(1)})\), harmless after first Cauchy. This count does not assume \(H<N^{.08}\). Both product differences stay nonzero on the enlarged smooth support as in R23.

## Exact offdiagonal and completion

On the remaining bank \(g=(t,t')=1\) automatically, because \(g\ll M/R<N^{.08}\) and \(t,t'\) are hard squarefree. Write \(t=a,t'=b=a+L_0 v\) with \(0<|L_0|\ll M/R\). Put \(D=a u_2\), squarefree by the paid cross contact. The exact R23 reciprocity gives phase
\[
 e(hN/(a u_1u_2v))e_D(-hL_0N\overline{u_1 b}).
\]
The actual units are \(u_1,D\) and \(b,D\); the formula does **not** need \(u_1,b\) to be coprime to each other. The other original outer-unit restrictions can remain or be enlarged after Cauchy into a positive square, always retaining \(b\) a unit in the displayed phase. A separate \((u_1,b)>1\) deletion is not required by this expression. The smooth first phase is bounded on scaled variables since \(HN/(M Q^2R)=N^{o(1)}\); separate it and the Poisson weights by the same global Fourier-product argument as R23. The smooth cutoff of \(x\) has harmless polylogarithmic derivatives. The frequency tail beyond \(H\) is arbitrarily power-small by choosing the usual sufficiently small power slack. The Poisson prefactor is \(K/(Q^2R)=H^{-1}N^{o(1)}\).

Apply second Cauchy with \((L_0,a,v,u_2)\) outside (count \(O(M^2 Q)\)). The bounded factor \(\nu(v)\) was taken outside first Cauchy; the \(u_2,v\)-dependent selector factor can be dropped in the positive second-Cauchy outer square. Expand in \(h_1,h_2,u_1,u_1'\), retaining their actual coprimality with \(D\). Set \(\Delta=h_2u_1-h_1u_1'\). For fixed \(u_1,u_1'\) their permitted \(v\) intervals intersect in a finite union of intervals; endpoints may depend arbitrarily on these fixed labels. Handle \(v\) being coprime to \(u_1u_1'\) by divisor inclusion-exclusion \(d\mid u_1u_1'\), with \(d\) a unit modulo \(D\). For \(v=d w\), the \(w\)-interval has length at most \(O(R/d)<D\) and the phase, after ordinary completion, gives Kloosterman sums modulo \(D\) by the affine change \(a+L_0d w\). Here \(L_0,d,N\) are units: \(L_0\ne0\) and \(|L_0|<N^{.08}\), \(d\) uses the actual fixed-unit labels, and the target is unit. There is no assumption \(h\) or \(\Delta\) is a unit. The complete sum is bounded by
\[
 D^{1/2}(\Delta,D)^{1/2}N^{o(1)}
\]
by Weil–Estermann. Completion of each interval costs at most a logarithmic factor; the finite union and divisor IE preserve \(N^{o(1)}\). Note that an arbitrary \(u\)-dependent irregular set of \(v\)'s cannot be treated as an interval in this step.

For nonzero \(\Delta\), \(|\Delta|\ll HQ\) is smaller than \(MQ\) with fixed power slack. The actual average satisfies
\[
 \sum_{a\sim M,u_2\sim Q}
       \sqrt{a u_2}\sqrt{(\Delta,a u_2)}
   \ll (MQ)^{3/2}N^{o(1)} .
\]
Indeed expand the gcd upper by \(\sum_{d\mid\Delta,\ d\mid a u_2}\sqrt d\); the number of product labels \(a u_2\) divisible by \(d\) is \(\ll(MQ/d)N^{o(1)}\), by counting their integer product range and divisor factorizations, with the possible endpoint absorbed since \(d\le|\Delta|\ll MQ\). Summing over \(d\mid\Delta\) gives the stated bound. This handles in particular frequencies that share hard primes of \(D\).

Multiply the outside count \(M^2Q\), \(M/R\) choices of \(L_0\), \(Q^2 H^2\) labels/frequency pairs, and the displayed completion average. The squared offdiagonal nonzero bank is
\[
 S_{\ne0}^2\ll H^2M^{9/2}Q^{9/2}R^{-1}N^{o(1)}.
\]
For \(\Delta=0\), since \(u_1,u_1'\) are primes and \(0<|h_i|<Q<u_i\), equality forces \(u_1=u_1'\) and \(h_1=h_2\). There are \(O(QH)\) such choices with trivial \(R\) summation; the second square is \(S_0^2\ll M^4Q^3H N^{o(1)}\). These estimates retain all h-frequency and radial counts.

Poisson cancellation of \(H\) and the final first-Cauchy normalization now give
\[
 O\left((R^{1/2}M^{1/4}Q^{9/4}/K)^{1/2}+(QR/K)^{1/4}\right)N^{o(1)}
\]
for the relative signed error. At the stated endpoints the first power is at most \(-.00013\), the second at most \(-.0002425\). Choose all smooth/log-fine separation and fixed-power truncation losses smaller than these margins. The main is already centered with arbitrary log precision. This proves the actual comparison on the displayed far-slab.

## Actual coupled angular masks and source interpretation

For fixed finite log-linear factor-angle inequalities involving internal \(v\)-profile factors or original source factors, rather than just total \(v\)-size, bin all of the fixed number of original hard coordinates into log-fine power-log boxes as in R26. On each cell the weights separate and the original grouped \(v\)-coefficient (including exact internal profile restrictions) is taken outside first Cauchy. Hard short SW remains uniform after freezing an actual largest prime factor in the selected group, with maximal endpoint SW. Positive ambiguous boundary cells are compared by this same theorem and their reduced principal is bounded by freezing a hard coordinate with nonzero coefficient in the corresponding log-linear form, counting its short multiplicative interval and the other divisor harmonics. The factor rank is fixed and these cells number only polylogarithmically many; equality ties are retained or included in the paid boundary. Choose fixed strict dyads first, then the log precision. Thus the result is not limited to an artificial numerical rectangle without actual factor profiles. A completely arbitrary joint individual-modulus discrepancy sign is **not** covered by such finite angular masks.

For a genuine far positive source \(n=t x\) with short hard weight \(u_s(t)\) at .4539 and long literal prime \(x\) at .5461, this gives the actual periodic comparison for selected output factors \(u v\mid N-n\) with literal selected prime angle .0913 and grouped selected product angle .4538 (any actual tiny selector absorbed only within the available product margins). Source/output factor coordinates are genuine; their selected numeric modulus is the actual \(uv\), not a substitute nearby modulus, and the target remains fixed \(N\). This directly extends the R23 .531–.541 far selected-divisor support on such a source branch to a slab around .5451. It is not an arbitrary output literal giant-prime marker, nor a comparison for all far source slopes. Neither a full fixed-even negative-deficit sum nor the strong Goldbach conjecture is proved.


## A narrower .5454 far slab and the angular ceiling

The same proof, without changing any arithmetic premise, also works on the narrower fixed dyads
\[
 q\in[.090898,.090902],\qquad
 r\in[.454498,.454502],\qquad
 m\in[.454508,.454512].
\]
Here total actual selected modulus angle is in \([.545396,.545404]\), long literal source angle near .54549, \(m-r\ge .000006\), \(q+r+m-1\le-.000084\), \(\delta_H\le .090818\), \(q-\delta_H\ge .00008\). The nonzero completion exponent inside the square root is at most \(-.0000795\); all these are direct affine monotone endpoint bounds with fixed strictly positive margins, checked numerically. Thus there is a genuine, albeit extremely narrow, additional .5454 selected-divisor slab. Take all smooth-truncation/fine-box power losses smaller than these narrower margins; no uniform assertion is made as the margins tend to zero.

For clarity the present direct-Weil exponent region has a genuine algebraic ceiling, not merely a loose choice of dyads. Put \(s=q+r\). Since \(r<m\) and \(s<1-m\), we have \(q=s-r>2s-1\). The required nonzero exponent \(\frac12r+\frac54m+\frac94q-1<0\) is strictly larger than \(\frac74s+\frac12q-1>\frac{11}4s-\frac32\). Therefore this existing estimate cannot give \(s\ge 6/11=.5454545\ldots\) by parameter changes alone. The mixed-frequency estimate has the same ceiling from its two exponent inequalities, even without \(QR<K\), because they force \(8s-4<m<2-3s\) when \(r<m\). A genuine new arithmetic bound is required to go beyond that common numerical frontier.

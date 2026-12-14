# Two complete small parts in the original unpurified residual

**Scope.** This uses a specified even N, not a mean over N. The actual signed residual here is the one in [the original two-extra-factor mark](../PROGRESS.md#exact-parameters-for-the-two-extra-factor-mark). The two-small region has the same location as in [JDP §1](joint-double-profile-erasure.md), but we do **not** identify its signed product with the clipped, strip-subtracted expression in JDP. The result below also tests that region against the **entire original** opposite column. An unevaluated reflection against the primes remains. No assumption on zeros, or on a near-full level, enters the estimates (2)–(4) below.

## 1. Definitions, finite identities and estimates

Let \(\ell=\log N,\ J=[N/\ell^8,N-N/\ell^8]\) on the integers,
\(B=\sqrt N/\ell^A\), with the same sufficiently large fixed \(A\ge10^6\) as in the original mark, and
\[
 \mathfrak S=\prod_{r\mid N}(1-1/r)^{-1}\prod_{r\nmid N}(1-1/(r-1)^2),
 \quad H=\mathfrak S N/(2\ell^2),\qquad
 \langle F,G\rangle=\sum_{m\in J}F(m)G(N-m).
\]
Prime products here and below run over primes. Write
\[
 M_B(m)=\mu^2(m)\sum_{d\mid m,\ d\le B}\mu(d),\quad
 V=M_B-P-S_B,\qquad C=V1_{\mathcal T_2(a_*)},\qquad R=V-C .
\]
Here P is the prime indicator, \(S_B\) indicates two distinct primes both above B, and C retains the **whole** original marker, including its bad rows. Its normalization \(c_2(a_*)=2\) is fixed before N. To recall the marker: \(W=\ell^{3A}\), \(m=h e,\ h=p_0 q,\ P^-e>W\),
\[
 \ell^{.6A}\le p_0\le\ell^{2A},\quad
 B/\ell^{.5A}\le q\le B/\ell^{.1A},\quad q=q_1q_2q_3r_1r_2,
\]
all displayed factors being prime; \(r_1<r_2,\ \nu r_i\in[a_*,.002]\) with \(\nu=\log_N\), and
\(.01\le t=\nu q_2\le.045,\ .102-t\le\nu q_3\le.099-.61t\).
Let \(\mathcal H\) be the list of h and \(K(m)=\sum_{\mathcal H}1_{h\mid m}1_{P^-(m/h)>W}\). Thus \(\mathcal T_2(a_*)=\{m:K(m)>0\}\) on the squarefree support, but \(C\) is **not** defined to be \(-K\).

Use the JDP parameters
\[
 \sigma=\eta^{.9995},\quad \rho=\eta^{.9988},\quad \chi=\eta^{.995},
 \quad Y=N^\sigma,\quad Z=N^\rho,\quad T=N^\chi.
\]
Take N to infinity first at sufficiently small fixed \(\eta>0\), then let \(\eta\downarrow0\). Write \(E\prec H\) if \(\limsup_N |E|/H\ll_j\eta^j\) for every fixed \(j>0\). In particular \(o_\eta(H)\) is allowed, but an arbitrary \(\eta\)-dependent constant cannot multiply a merely rapid estimate. We take \(\rho<a_*\) and \(10\chi<10^{-5}\), possible in this convention. Put
\[
 \mathcal A=\{m\in J:Y<P^-m\le Z\},\quad
 s(m)=\prod_{Y<p\le Z,\ p\mid m}p,\quad
 A_s(m)=R(m)1_{\mathcal A}(m)1_{s(m)=s},\qquad A_{\rm all}=\sum_{s>1}A_s .
\]
The subscript on \(A_s\) always denotes an **exact** product, not a divisor test. A profile sum uses squarefree \(s>1\) on these primes. For mixed terms let \(\mathcal L\) consist of all such \(s\le T\) and **one** overflow symbol \(*\), with \(A_*=\sum_{s>T}A_s\).

For large N at fixed \(\eta\), on \(\mathcal A\) the markers are absent because \(p_0<Y\), while primes and \(S_B\) are absent since \(Z<B<N/\ell^8\). Thus the following are finite identities:
\[
 A_{\rm all}=M_B(1_{P^->Y}-1_{P^->Z}),\qquad
 \langle R,R\rangle=\langle R-F,R-F\rangle+
                        2\langle F,R\rangle-\langle F,F\rangle.       \tag{1}
\]
The second holds for every F. We prove the estimates
\[
 \boxed{\displaystyle
 \sum_{s,t>1}|\langle A_s,A_t\rangle|\prec H,}                       \tag{2}
\]
\[
 \boxed{\displaystyle
 \sum_{\lambda\in\mathcal L}
  |\langle A_\lambda,R\rangle+\langle A_\lambda,P\rangle|\prec H.}    \tag{3}
\]
The first allows **every** pair of exact labels, including large ones. The second does not infer an arbitrary phase on each overflow row. All estimates work with either strict half in the first coordinate instead of J. For \(F=\sum_{\mathcal L}\theta_\lambda A_\lambda\), \(|\theta_\lambda|\le1\), (1)–(3) and the [previously recorded centered identity](../PROGRESS.md#the-marked-union-is-evaluated-and-the-residual-is-centered) \(g(N)=2H+\langle R,R\rangle+o(H)\) therefore yield, uniformly in the choices,
\[
 \boxed{\displaystyle
 g(N)=2H+\langle R-F,R-F\rangle-2\langle F,P\rangle+E,\qquad E\prec H.} \tag{4}
\]
Here F is on the whole J, or is set to zero on the unused half. The \(2H\) is **only** the original offset. The centered identity for the ordered prime-pair count is an **input** only when writing the result in terms of g; (1)–(3) and the estimates of prime payments here do not use that identity. The sign of \(-2\langle F,P\rangle\) is undetermined. For true row removal take \(\theta_\lambda\in\{0,1\}\); no new positive mass is claimed. Section 5 gives the prescribed discrepancy behind the last term.

## 2. Actual large-profile tails and the two-label integer estimate

Use \(V_0(X)=\prod_{p\le X}(1-1/p)\). A preliminary upper bound pays for the **actual** tails in (2). For an integer z write \(d_Y(z)=2^{\#\{p>Y:p\mid z\}}\). For fixed nonnegative k,
\[
 d_Y(z)^k\le2^{10k}\sum_{\substack{a\mid z,\ a\le N^{.1}\\P^-a>Y,\ \mu^2(a)=1}}
                                            2^{10k\omega(a)}.        \tag{5}
\]
Take the smallest tenth of the indicated distinct factors, rounded down. A profile \(s(m)>T\) supplies a squarefree \(r\mid m\) with \(T<r\le TZ,\ Y<P^-r,\ P^+r\le Z\) by first crossing. In either orientation the following sum is \(\prec H\):
\[
 \sum_{m+n=N,\ m\in J,\ P^-(mn)>Y,\ s(m)>T}
                       d_Y(m)^k d_Y(n)^k.                            \tag{6}
\]
Here and below for a fixed exponent \(\gamma\in\{\sigma,\rho\}\) take the even grouped sieve at \(N^\gamma\) on bands of exponents \((2^{-i-1}\gamma,2^{-i}\gamma]\), with orders
\(k_i=2\lfloor\chi/(100\gamma)\rfloor+2i\).
The upper is the product of the even orders. The lower subtracts from it, for each band, the difference to its next odd order times the other uppers. These are pointwise brackets by telescoping. Each auxiliary modulus has exponent at most \((2k_0+6)\gamma<\chi\). For at most two forbidden roots per prime with the collision at primes dividing N, the band rate sums are absolutely bounded and survivals bounded below (N is even). The relative model cost of the brackets is
\(O(\sum_i C^{k_i+1}/(k_i+1)!)=O(e^{-c\chi/\gamma})\), by multiplying the individual ratios, each at most \(1+C^{k_i+1}/(k_i+1)!\).

Indeed, remove common primes with N on the actual rough rows at negligible cost \(O_{\eta,k}(N\ell/Y)\). Use (5) with \(a\mid m,b\mid n\); then \([a,r]\) and b are coprime to each other and N. Sieve the two roots through Y jointly, one root at \(p\mid N\), with model survival \(O(\mathfrak S V_0(Y)^2)\). The floor errors summed over the three indices and sieve moduli are \(O(N^{.2+2\chi+\rho+o(1)})\), including the \(2^{\omega(c)}\) choices of roots at auxiliary c. Thus the normalized cost is
\[
 \ll \sigma^{-2}e^{-\chi/\rho}\sum_{a,b,r}
       \frac{2^{10k\omega(a)+10k\omega(b)}r^{1/(\rho\ell)}}{[a,r]b}
 \ll_k\eta^{-C_k}e^{-\chi/\rho}+o_\eta(1).
\]
The last inequality keeps squarefree indices with primes above Y, \(P^+r\le Z\), and enlarges the sum to an Euler product. Each local factor is \(1+O_k(1/p)\), even for \(p\mid(a,r)\), since \(p^{1/(\rho\ell)}\le e\) on r. This proves (6).

For \(s\le T\), on squarefree m one has the exact expansion
\[
 A_s(m)=
 \sum_{x\mid s}\mu(x)
 \sum_{\substack{d\le B/x,\ P^-d>Z\\sd\mid m}}
     \mu(d)1_{P^-(m/(sd))>Z}.                                      \tag{7}
\]
The test on the quotient excludes **all** additional small primes. The same formula without the outer squarefree test only adds rows with a squared prime above Z, negligible before introducing any auxiliary sieve. For both labels restrict \((stde,N)=1\), with e the second divisor. The discarded true rows have a prime of N above Y and cost \(o_\eta(H)\). Compatibility then requires \((sd,te)=1\). When sieving the two quotients we may omit the primes of \(st\): a test on the opposite endpoint is automatic, and a same-side failure would be a square above Y. Any such extra occurrences, even summed over every profile, are bounded by a fixed divisor power on \(O(N/Y)\) integers. All remaining primes through Z test the two original arguments, with one forbidden class at the common roots. Use the preceding joint brackets after splitting the two Möbius signs on each side.

Here are details of the rounding cost for this use and the one in §3. At fixed \(s,t,x\mid s,y\mid t\) and fixed auxiliary pair \(c_1,c_2,\ c_1c_2\le N^\chi\), assign coincident roots to the first side. The CRT moduli \(D=sdc_1,\ E=tec_2\) are coprime. The coefficients in D and E are separated with the coprimality left in the sum, with each map from the varying d or e injective. Uniformly on dyads of upper lengths M and L we have \(ML\le N^{1+3\chi+o(1)},\ M+L\le N^{.5+2\chi+o(1)}\). For \(ML\le N^{.999}\) sum floors trivially. Otherwise the Fejér argument with \(1\le f\le N^{.004}\) at either integer boundary b of the interval uses the phase \(b/(DE)-N\overline D/E\), including integer endpoint masses. The constant loss is \(O(ML N^{-.002})\); by [Bettin–Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769#page=2) with the third slot supported at 1, followed by partial summation of the first phase, the nonzero frequencies cost at most
\[
 (1+fN/(ML))^{5/2}
 \big((ML)^{.8501}(M+L)^{1/4}+(ML)^{.8751}(M+L)^{1/8}\big)
                 \ll N^{.9877+o(1)}
\]
each with harmonic frequency weights. There are at most \(N^{3\chi+o(1)}\) outside choices including all labels, their sub-divisors and the sieve pair. Thus even summing the **absolute** errors over the labels gives \(O(N^{.999+3\chi+o(1)})\). No phase depending simultaneously on both free moduli is used.

Here the integer endpoints may be treated by ordinary Fejér convolution: set \(F=\lfloor N^{.004}\rfloor\). Off distance \(F^{-1/2}\) from the integers, convolving the periodic sawtooth with the normalized order-F Fejér kernel costs \(O(F^{-1/2})\), by the kernel tail and the Lipschitz bound on the inner arc. On that exceptional arc, including the jump, its error is bounded by a constant times \(F^{-1/2}\) times the normalized Fejér kernel of order \(\lfloor\sqrt F/4\rfloor\). For the latter upper bound take absolute values of the separated coefficients before applying the exponential-sum estimate. This yields constant cost \(O(ML F^{-1/2})\) and all nonzero coefficients \(O(1/|f|)\).

Write
\[
 J_Z(b)=\sum_{d\le b,\ P^-d>Z}\mu(d)/d,\qquad
 L_s=\frac1s\sum_{x\mid s}\mu(x)J_Z(B/x).
\]
The Euler survival is \((1+o_\eta(1))\mathfrak S V_0(Z)^2\), uniformly: omitted primes of st cost \(O_\eta(1/Y)\), and the singular-series tail costs \(O(\ell/Z)\). The coprimalities between base moduli or with N can be restored in the main sum at \(o_\eta(H)\) by \(\sum_{p>Y}p^{-2}\) and \(\sum_{p\mid N,p>Y}1/p\), using harmonic upper bounds on the other factors. The entire absolute condition number after normalization is
\[
 \ll \rho^{-2}\left( \sum_{s\le T}\frac{\tau(s)}s
                      \sum_{d\le B,\ P^-d>Z}\frac1d\right)^2
 \ll \rho^{-4}(\rho/\sigma)^4 .
\]
The s sum is on the prescribed squarefree profiles only. This fixed polynomial multiplies the relative bracket error \(O(e^{-c\chi/\rho})\), hence the product remains rapid. The density main term for each pair is now
\(|J|\mathfrak S V_0(Z)^2 L_s L_t\)
(or with the length of the selected half). By [the signed reciprocal prefix, §4](least-slot-wide-transfer.md), or the fixed-parameter Dickman limit, for every fixed j,
\(\limsup_N\sup_{b\in[B/T,B]}|J_Z(b)|\ll_j\rho^j\), since \(\nu b>.49\). Thus \(\sum_{s\le T}|L_s|\ll_j(\rho/\sigma)^2\rho^j+o_\eta(1)\). This proves (2), using (6) for either large label. The rapid estimate here is for the **signed** product, not an assertion about the absolute values of individual integer rows.

## 3. Testing the **original** marker and the balanced semiprimes

We claim
\[
 \sum_{\lambda\in\mathcal L}|\langle A_\lambda,C\rangle|\prec H,\qquad
 \sum_{s>1}|\langle A_s,S_B\rangle|=o_\eta(H).                         \tag{8}
\]
**One-arm replacement, proved here.** Write \(l=\log\ell\). Each h has bounded multiplicity, in fact its prime labels are recovered by sizes and order. We have
\(\sum_{\mathcal H}1/h\ll_{a_*,A}l/\ell\): sum reciprocals of all displayed primes except \(q_1\) over their individual fixed ranges by Mertens, and use the ratio \(\ell^{.4A}\) of the two q endpoints on the remaining prime, of exponent above .37. In particular \(\ell V_0(W)\sum1/h=O(1)\). Each marked m has just one small prime \(p_0\), hence \(K=O_{a_*}(1)\) by the bounded number of primes of m above \(N^{a_*}\). Nonsquarefree witnesses contribute \(O_{a_*}(N/W)\) to the error sum below, since any repetition is above W.

On a squarefree witness \(m=p_0qe\) we have \(V=M_B\). Pairing divisors with and without \(p_0\) gives
\[
 V(m)=\sum_{s\mid q}\mu(s)
           \sum_{\substack{f\mid e\\B/(p_0s)<f\le B/s}}\mu(f).
\]
At \(s=q\) only \(f=1\) occurs, with outer sign \(-1\); at \(s=1\) nothing occurs, since \(e/B\ge \ell^{.1A-8}\) and any eligible f would have \(e/f\le N/(qB)\le\ell^{2.5A}<W\). If another witness \(q'\ne q\) occurs, take \(s=(q,q')\) and \(f=q'/s\). Then \(f\mid e\) and the interval condition holds, so \(1<s<q\). For each such proper s, decompose its interval into \(O_A(l)\) pieces \(I\subset(D,2D]\), with \(D,X/D\ge N^{a_*/3}\), \(X=N/h\). We require both a small support for the existence of a hit and a first moment for its signed sum.

For \(\omega(e)\le1.25l\), squarefree e, the total number of hits per piece over \(e\le X\) is
\[
 \le\ell^{1.25\log 2}\sum_{f\in I}2^{-\omega(f)}
             \sum_{j\le X/f}2^{-\omega(j)}
 \ll_{a_*}X\ell^{-1+1.25\log 2}.
\]
For higher ranks their entire support has size
\(O(X\ell^{.25-1.25\log(1.25)})\) by the \(1.25^{\omega(e)}\) moment. The bounds used here, \(\sum_{n\le x}w^{\omega(n)}\ll_w x(1+\log x)^{w-1}\) for \(w=1/2,1.25\), follow by inserting \(\log n\) above \(\sqrt x\), extracting prime powers and using Chebyshev's estimate together with \(\sum_{j\le x}w^{\omega(j)}/j\ll_w(1+\log x)^w\); the small n cost is absorbed by the divisor bound.

For the high-rank **weight** use Cauchy and the uniform interval bound
\[
    \sum_{e\le X}\left|\sum_{f\mid e,\ f\in I}\mu(f)\right|^2\ll Xl^2.
\]
Indeed write \(f=bc,f'=bd,(c,d)=1,e=bcdj\). With \(T=D/b\) the range \(T\le\exp(C l^2)\) costs \(O(Xl^2)\) absolutely by the harmonic b sum. Otherwise fix \(b,d,j\); the c sum on an interval in \((T,2T]\), restricted by \((c,bd)=1\), is \(O(T\ell^{-10})\). To see this use \(\mu(c)1_{(c,r)=1}=\sum_{v\mid c,v\mid r^\infty}\mu(c/v)\) with \(r=bd\), and
\(\sum_{v\mid r^\infty}v^{-1+1/l}\ll l^{O(1)}\) by splitting prime factors at \(\ell^2\) and using Mertens. Above \(v=\sqrt T\) save \(T^{-1/(2l)}\); below use the classical zero-free-region Möbius prime number theorem (with the same bound for the supremum of partial sums up to \(2T/v\)). Take C large. Since \(d\asymp T,\ j\ll Xb/D^2\), the sum of the lengths T costs \(O(X\ell)\). This proves the bound. Consequently a fixed negative power of \(\ell\) is saved on each piece, for both hit support and signed first moment. Summing over witnesses, with the extra-witness error covered by the hit support and \(K=O_{a_*}(1)\), gives
\[
                         \sum_{m\in J}|C(m)+K(m)|=o(N/\ell).
\]
This one-arm estimate alone does not give the required reflection estimate.

For \(E=|C+K|\), the small-modulus discrepancy in the residue N, with the coprime principal numerator, summed absolutely up to \(N^{.01}\) over moduli coprime to N, is \(O(N\ell^{-50})\). We justify the input. Choose one witness per integer in its support, e.g. with the least eligible \(x=q_1\), and write the integer as \(b x\). One has \(N^{.37}<x\le N^{.5}\) eventually, and b has positive exponent at least .49. For fixed b the p-slot is forced; the non-p slots drawn from b are among the boundedly many primes of b above \(N^{a_*}\). The variable prime x can occupy only the large slot or the quotient of a competing marker, in the latter case automatically satisfying the W-test. The number of witnesses and selection of x are therefore step conditions of bounded variation at fixed \(a_*\), apart from the exclusion \(x\mid b\) at at most \(\omega(b)\) places. On the squarefree support the signed value uses
\[
              M_B(bx)=\sum_{t\mid b}\mu(t)(1_{t\le B}-1_{tx\le B}).
\]
If b has a repeated factor, or at a point \(x\mid b\), the signed piece C is zero and K is still evaluated by its actual definition. Thus the supremum plus total variation for E in the prime slot costs \(O_{a_*}(\tau(b)^2)\); the absolute value causes no additional variation. The same reasoning restricts E to either half.

For clarity the ordinary distribution argument used here and in §4 is as follows. For dyads \(x\asymp U,\ b\asymp V,\ UV\ll N\), suppose both slots have fixed positive exponents, x is prime, and the step cost is \(O_\eta(\tau(b)^2)\). On the ordered prime list decompose the step function into initial intervals with the sum of absolute multipliers at each b at most its variation plus supremum; decompose those intervals on a binary tree. At a fixed tree level the intervals on the prime side are disjoint, and the sum of the squares of the b-coefficients over all nodes and b is \(O_\eta(V\ell^{15})\) by the fourth divisor moment. For modulus \(l=h f\) and nonprincipal characters induced from primitive conductor f, retain coprimality to h on both slots. For \(f\le\ell^{30000}\) use prime Siegel–Walfisz on the intervals and partial summation, removing at most \(\omega(h)\) primes for extra coprimality. Their point losses are negligible because the prime slot has fixed positive exponent; the conductor and harmonic costs are logarithmic powers. For \(f\asymp F>\ell^{30000}\) the multiplicative large sieve and Cauchy over the nodes and characters on this one level give, at fixed h,
\[
 \ll_\eta\frac{\ell^{8}\sqrt{UV(U+F^2)(V+F^2)}}{F\varphi(h)}
 \ll_\eta\frac{\ell^8}{\varphi(h)}
    \big(N/F+N/\sqrt{\min(U,V)}+\sqrt N F\big).
\]
Use \(\varphi(hf)\ge\varphi(h)\varphi(f)\) and \(1/\varphi(f)\ll F^{-1}f/\varphi(f)\). Summing tree levels, dyads, conductors and h costs at most \(O(\ell^{10})\) beyond the displayed bound. This in fact gives \(O_\eta(N\ell^{-10000})\) up to \(\sqrt N/\ell^{20000}\). For E the sum and constants use fixed \(a_*\) instead of \(\eta\). The same proof applies to \(S_B\), using the larger prime as x and the strict ordering as an interval. Its mass is \(O_A(N\log\ell/\ell^2)=o(N/\ell)\).

Apply the nonnegative upper sieve in §2 to the opposite endpoint through Y, omitting primes dividing N. Its auxiliary moduli are below \(N^{.01}\). At either tested column the restricted principal numerator may be replaced by the unrestricted one at negligible cost: if a support integer v has \(P^-v\ge\ell^{.6A}\), then
\[
 \sum_{l\le N^{.01},\ (v,l)>1}1/\varphi(l)
  \ll \ell\sum_{p\mid v}1/p\ll\ell^{2-.6A}.
\]
This lower bound on \(P^-v\) holds for E and \(S_B\). The full model rate for the sieve is \(1/(p-1)\) at primes not dividing N, giving survival \(O(\mathfrak S/(\sigma\ell))\) by Mertens and the bounded bracket ratios. It follows that
\[
 \sum_{m+n=N,\ m\in J,\ P^-m>Y}(E(n)+S_B(n))=o_\eta(H).
\]
Since \(\sum_s|A_s(m)|\le1_{P^-m>Y}2^{1/\sigma}\), the **sum over all actual labels of the absolute replacement errors** is \(o_\eta(H)\). This fixed-\(\eta\) factor is used on a little-oh in N only. In particular this step does not replace C by a good-row indicator without paying its contaminants.

It remains to test K. We prove the rapid estimate for the sum of absolute correlations over \(s\le T\), and separately for \(A_{\rm all}\). For the latter use (1), treating the two terms in it by (7) with unit s, unit x, and cutoff Y or Z instead of Z. This yields the assertion for the single overflow label by subtraction, **not** by an absolute extrapolation to each large label.

Here is the joint sieve for these correlations. In (7) keep s fixed, use \(z=Z\) (or the stated unit variants), and on the other side write \(n=h e,\ h=p_0 q\in\mathcal H,\ P^-e>W\). On the true rows discard \((sdh,N)>1\); this forces a common prime of N above Y on the first endpoint. Then \((sd,h)=1\) is necessary. At primes through W sieve the two endpoints, with one root at primes of N. Between W and z sieve only the first endpoint. Omit the primes of s as before and \(p_0\) from these tests: it cannot divide the first endpoint, and its reappearance in e costs at most \(O(N\ell^{-.6A})\) rows by summing \(N/p_0^2\). After omission the only possible small prime through W in n is \(p_0\), so the number of choices of the remaining slots of h stays bounded by a constant depending on \(a_*\). The remaining primes of h are all above Z. The omitted-square errors on the first side are negligible by the same fixed-\(\eta\) bounds as before; no integer is charged once for each possible s in these errors.

Use the §2 bands through z with these root sets. The group containing W can have mixed rates; it still has bounded rate sum and survival bounded below. The integer estimate of §2 applies to \(D=sdc_1,\ E'=hc_2\), since \(h\le B\ell^{1.9A}\), and the omission of \(p_0\) amounts to \((c_1c_2,h)=1\), an individual condition on h for fixed \(c_1,c_2\). No additional scan over \(p_0\) is necessary. The product of local survivals is
\[
           (1+o_\eta(1))\,\mathfrak S V_0(z)V_0(W).
\]
The tail in the singular series costs \(O(\ell/W)\); the deletions of primes of s and \(p_0\) cost \(O_\eta(1/Y+\ell^{-.6A})\). Restoring the base coprimalities in the model costs \(o_\eta(H)\) in aggregate: all their exceptional primes exceed Y except possibly \(p_0\mid N\), for which \(\sum_{p_0\mid N}1/p_0\ll\ell^{1-.6A}\) and the remaining harmonic costs are bounded by fixed log powers. Opposite shared primes must exceed Y. Use the one-arm harmonic bound proved at the start of this section. Hence the bracket loss, after normalization, is multiplied by at most \(O(z_0^{-2}(\rho/\sigma)^2)\), where \(z_0=\log_N z\), not by a growing log. The signed main term has the factor \(L_s\) of §2 (or \(J_z(B)\) on a unit variant), giving the rapid bound and finishing (8).

## 4. Full unsieved opposite prefix

For \(|\theta_\lambda|\le1\) as in §1 let \(F=\sum\theta_\lambda A_\lambda\). We show
\[
                         \langle F,M_B\rangle=o_\eta(H)               \tag{9}
\]
uniformly in these coefficients. This avoids multiplying the fixed-parameter joint-sieve error by the large absolute harmonic sum for the **unsieved** opposite prefix.

On its nonzero support write \(m=bx,\ x=P^+m\), so \(x>Y\). We must have \(x\le N^{.5+\rho}\): otherwise \(1<b<B<x\) for large N, and the full sum of Möbius values over divisors of b is zero. Consequently b has exponent at least .48. If \(x>Z\) the full label is already fixed by b. If \(x\le Z\) the entire integer m is the profile and \(m>T\), so its coefficient is precisely the **one** coefficient \(\theta_*\), independent of x. The restriction \(Y<P^-m\le Z\) is a fixed condition on b on this squarefree composite support. For each b, as \(x>P^+b\) varies, the formula for \(M_B(bx)\) in §3 therefore gives the required step cost \(O(\tau(b)^2)\), including the cut at Z. The tree estimate of §3 applies. Arbitrary phases on individual profiles equal to m have **not** been allowed.

Remove \((m,N)>1\) in (9) on the true support at cost \(o_\eta(H)\) by \(P^-m>Y\) and the divisor bound. Then \(N-m\) is a unit modulo N. Expand its squarefree indicator with \(r^2\mid N-m\), keeping \(r\le\ell^{1000}\). The tail costs \(o_\eta(H)\): use Cauchy on the \(O(N\ell^{-1000})\) integers admitting a larger square divisor, the bound \(\tau(N-m)^2\) for their absolute weights there and the fourth divisor moment. The resulting moduli \([d,r^2]\le B\ell^{2000}\) from \(d\le B\) are covered by the tree estimate, with multiplicity at most \(\ell^{3000}\), since d is squarefree and is fixed away from the factors of r. Restrict to moduli prime to N; terms with non-unit m that one restores for the progression count cost \(o_\eta(H)\) by the earlier common-prime bound and divisor multiplicity. The coprime principal numerator can be replaced by \(\sum_J F\) by the estimate of §3 with Y in place of \(\ell^{.6A}\), using the same proof up to these larger moduli.

The scalar multiplying that unrestricted numerator is
\[
  \sum_{\substack{d\le B,\ r\le\ell^{1000}\\(dr,N)=1}}
              \frac{\mu(d)\mu(r)}{\varphi([d,r^2])}\ll\ell^{-100}.   \tag{10}
\]
For example, write \(d=t d'\) with \(t\mid r,\ (d',r)=1\); then \(\varphi([d,r^2])=\varphi(r^2)\varphi(d')\). The sum of \(\mu(d')/\varphi(d')\) up to \(B/t\) with \((d',rN)=1\) has arbitrary logarithmic savings. Indeed its series factors as \(1/\zeta(1+z')\) times a series whose absolute coefficients weighted by \(j^{1/\log\ell}\) sum to at most \((\log\ell)^{O(1)}\): the ordinary local ratios start with \(O(p^{-2+1/\log\ell})\) in absolute tail mass, and the factors at \(p\mid rN\) are bounded by splitting at \(\ell\) and using Mertens. Convolve with the classical prime-number-theorem bound for the sum of \(\mu(j)/j\), splitting at \(\sqrt{B/t}\). This proves (10) with room. Thus (9) holds for the aggregate phase **including** the overflow. Taking the optimizing phase and using (8) proves (3). No higher distribution assumption was used.

## 5. What is left against the actual prime, with and without an extra hypothesis

We now locate the unpaid term on a thin range of moduli, without assuming that its sign is favorable. For the selected interval \(I=J\) or either strict half put
\[
 I_P=\int_I\frac{dx}{\log(N-x)},\qquad
 {\cal D}(q)=\sum_{\substack{m\in I\\q\mid m}}P(N-m)-I_P/\varphi(q)
 \quad ((q,N)=1).
\]
Use the even upper bracket \(U=U_\sigma\) of §2 for the single condition \(P^-m>Y\), and the corresponding lower \(L=L_\sigma\). Thus
\(U(m)=\sum_{c\in{\cal C},\,c\mid m}\mu(c)\)
where \({\cal C}\) consists of the squarefree c on primes through Y with at most \(k_i\) in band i, including 1. In particular \(c\le N^\chi\). Let h in this section denote a squarefree product of primes in \((Y,Z]\), **not** a TC marker. For an exact label \(1<s\le T\) define
\[
 F_s(b)=\sum_{\substack{x\mid s\\x\le b}}\mu(x),\qquad
 {\cal B}_s=
 \sum_{\substack{s\mid h,\ h\le T,\ c\in{\cal C}\\
                  d\le B,\ P^-d>Z,\ (hdc,N)=1}}
    \mu(h/s)\mu(d)\mu(c)F_s(B/d)\,{\cal D}(hdc).
\]
The decomposition of any modulus \(q=hdc\) here into its three ranges is unique. Since \(F_s(B/d)=0\) if \(d\le B/s\), each active modulus satisfies
\(B<q\le BN^{2\chi}\). We claim **unconditionally**
\[
 \sum_{1<s\le T}|\langle A_s,P\rangle_I-{\cal B}_s|
       +\sum_{s>T}\langle |A_s|,P\rangle_I\prec H .                \tag{11}
\]
The complete prime sum has an even simpler coefficient:
\[
 \langle A_{\rm all},P\rangle_I
   =-\sum_{q\in{\cal Q}}\mu(q){\cal D}(q)+E,\quad E\prec H,\qquad
 {\cal Q}=\{q=chd:(q,N)=1,\ \mu^2(q)=1,\
    c\in{\cal C},\ h\le T,\ P^-d>Z,\ d\le B<hd\}.                 \tag{12}
\]
Indeed
\[
 \sum_{s\mid h}\mu(h/s)\sum_{\substack{x\mid s\\ x\le B/d}}\mu(x)
     =\mu(h)1_{hd\le B}
\]
by interchanging the divisors, including \(s=1\). Subtracting the unit term \(\mu(h)\) at \(d\le B\) gives exactly the minus sign in (12).

Here is the proof of (11). The second sum is already covered by (6), as the true prime lies above Y. In the first sum replace \(A_s\) by
\[
 \widetilde A_s(m)=U(m)
  \sum_{\substack{s\mid h,\ h\mid m\\h\le T}}\mu(h/s)
  \sum_{\substack{d\mid m,\ d\le B\\P^-d>Z}}\mu(d)F_s(B/d).
\]
When \(t=s(m)\le T\), the h sum is \(1_{s=t}\). With \(1_{P^-m>Y}\) instead of U, the replacement is then exact except for squares of primes above Y. Those exceptions cost \(O_\eta(N/Y)\) in absolute sum before introducing U. The summed replacement error for the brackets is bounded pointwise by
\(O(d_Y(m)^4)(U-L)(m)\) there. For \(t>T\) the summed cost of the new terms is at most \(O(d_Y(m)^4)U(m)\), since the h and s choices, the divisor count in d, and \(|F_s|\) are each at most \(d_Y(m)\). The old terms on this range are covered by (6).

To pay these two bounds on the real prime test, first use (5) with \(k=4\); on \(t>T\) insert also the crossing divisor r of §2. Every fixed short base \(w=a\) or \([a,r]\) dividing m has \(P^-w>Y\) and \((w,N)=1\), after the following negligible removal. Discard first all rows with \(P(N-m)=1\) and \((m,N)>1\). There are at most \(\omega(N)\), and their fixed divisor powers (also after the bracket expansion) are \(N^{o(1)}\). On what remains restrict to unit w and use \(P(N-m)\le U(N-m)\), now relaxing other conditions. The sieve moduli on the two ends may share primes: use exact CRT, allowing both hits at p precisely when \(p\mid N\). All rounding errors together cost at most \(N^{.1+3\chi+\rho+o(1)}\).

For specificity the resulting model expectations on the two ends obey
\[
 {\bf E}(U_mU_n)\ll\mathfrak S V_0(Y)^2,\qquad
 {\bf E}((U_m-L_m)U_n)\ll e^{-c\chi/\sigma}\mathfrak S V_0(Y)^2 .
\]
In each band the total hit count D on both ends, counting a coincident hit twice, has \({\bf E}8^D\ll1\): at a prime its factor is at most \(1+126/p\) and the band's reciprocal sum is bounded. The product of the two even brackets differs from exact joint survival by at most \(2\cdot 2^D1_{D\ge k_i}\); the one-band even–odd difference times the opposite even bracket has the same bound. Their expectation errors are \(O(4^{-k_i})\). The exact joint survival is bounded below in each band, so multiplication and the telescoping lower yield the two estimates, also at \(2\mid N\). The short-divisor harmonic costs are consequently at most \(O(\eta^{-C})\) after normalizing by H, with \(e^{-c\chi/\sigma}\) on the bracket difference, or \(e^{-\chi/\rho}\) from r on the tail as in (6). Both errors are rapid. This proves the replacement in total absolute error over s.

Now open \(\widetilde A_s\) against P. Moduli with \((hdc,N)>1\) cost \(N^{o(1)}\) in total by the same \(\omega(N)\) exception. Insert \(I_P/\varphi(hdc)\) on the rest. The three ranges are disjoint. The signed c sum is \(O(\mathfrak S/(\sigma\ell))\), by the upper sieve with rates \(1/(p-1)\) off N and zero on N. After opening \(F_s\), the d sum is
\[
 \sum_{\substack{d\le B/x\\ P^-d>Z,\ (d,N)=1}}
  \frac{\mu(d)}{\varphi(d)}=J_Z(B/x)+o_\eta(1)
\]
uniformly in \(x\le T\), by \(\sum_{p>Z}p^{-2}\) and \(\sum_{p\mid N,p>Z}p^{-1}\). The absolute h cost including the two nested divisors \(x\mid s\mid h\) is
\(\ll\prod_{Y<p\le Z}(1+3/(p-1))\ll(\rho/\sigma)^3\).
Thus the principal contribution is rapid by §2, proving (11).

For example, for \(F=A_{\rm all}1_I\), (4) becomes
\[
 g(N)=2H+\langle R-F,R-F\rangle+
             2\sum_{q\in{\cal Q}}\mu(q){\cal D}(q)+E,\qquad E\prec H.      \tag{13}
\]
A sufficient **extra hypothesis** to remove the discrepancy in (11) even with arbitrary coefficients on the specified small labels would be
\[
 \sum_{\substack{B<q\le BN^{2\chi}\\(q,N)=1}}|{\cal D}(q)|=o_\eta(H)       \tag{14}
\]
for each sufficiently small fixed \(\eta\): the multiplicity and \(|F_s|\) at any q are then bounded in terms of fixed \(\eta\) only. For (13) only the signed sum over \({\cal Q}\) is needed. Neither (14) nor its signed substitute follows here from ordinary Bombieri–Vinogradov, whose upper range stops below the relevant moduli. A near-full-level assumption is **not** used in deriving (11)–(13). Even if (14) were supplied, (13) does not establish a lower bound for the remaining full signed product, nor does it identify the original residual with any clipped or low-rank version.

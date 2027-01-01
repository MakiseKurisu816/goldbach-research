# Whole opposite-giant raw Vaughan sector: exact prime–triple difference and classical signed cap

**GPT and ZL, 1 January 2027.** This concerns the whole physical opposite-giant subset of the genuine two-long remainder, with no restriction on the other arm's largest prime. It is an additional *alternative sector bound*, not additive to the existing two-giant estimate, and not a Goldbach proof.

## 1. Carrier and exact compression

Take the exact reassembled raw remainder in the collaborator's [Round 37, commit 5c77b31b](https://github.com/MakiseKurisu816/goldbach-research/blob/5c77b31b0627fc502c1845c68836406cbc28e781/notes/fixed-even-two-unique-giants-raw-vaughan-signed-compression-20270101.md). Fix an even \(N\), \(L=\log N\), a nonzero nonnegative smooth central weight \(W\), \(M=\mathfrak S(N)N\int W/L^2\), and
\[
 f(t)=2(1-t)^3-3(1-t)^2=-1+3t^2-2t^3,\quad
 g_\eta(t)=f(t)\tau((1-t)/\eta),\qquad 0<\eta<1/8,
\]
where \(\tau=0\) on \((-∞,1]\) and \(\tau=1\) on \([2,\infty)\). Choose the original lower cutoff \(D=N^{1/2}/L^C\), with \(C\) sufficiently large for both prime and product Bombieri–Vinogradov below. This is an allowed choice in the original prime BV localization. Keep the original Vaughan parameters \(U=N^{1/2-2\kappa}\), \(V=N^\kappa\), and \(B_V(c)=\sum_{j\mid c,j>V}\Lambda(j)\). Here \(\kappa>0\) is fixed and sufficiently small in that raw reduction. Fix \(1/2<h<1\) with
\[
 2\kappa<h-1/2,\qquad \kappa<1-h .
\]
All inequalities have fixed strict margins. Denote by \(R_h\) the exact subset of the already formed raw remainder
\[
 \sum_{dt+bc=N,\,(dt,N)=1\atop D<d\le N^{1-\eta},\ b>U,\ c>V}
  \mu(d)\mu(b) B_V(c)\,\frac{W(bc/N)}{\log(bc)}
       g_\eta\left(\frac{\log d}{\log(dt)}\right)                  \tag{1}
\]
on physical rows \(m=bc=QH\) with an actual prime \(Q>N^h\). There is no additional restriction on \(n=dt=N-m\). All \(d,b,c,t\) dyads are reassembled before this restriction is used. In particular we are not attributing a physical mask to previously discarded Type-I errors.

Such \(Q\) is unique. Since \(H<N^{1-h}<U\), every \(b>U\) dividing \(m\) is exactly \(Qe\), \(e\mid H\), and all these divisors exceed \(U\). As \(Q>H\), \(\mu(Qe)=-\mu(e)\) even when \(H\) is not squarefree. The condition \(c>V\) may be removed because \(B_V(c)=0\) otherwise. The whole opposite sum on this row is exactly
\[
 \sum_{b\mid m,b>U}\mu(b) B_V(m/b)
  =-\sum_{e\mid H}\mu(e) B_V(H/e)=-\Lambda_{>V}(H),                \tag{2}
\]
where \(\Lambda_{>V}(H)=\Lambda(H)1_{H>V}\). The upper cutoff \(d\le N^{1-\eta}\) is likewise automatic from the literal support of \(g_\eta\), since \(n\le N\). The only surviving \(H\)'s are genuine prime powers greater than \(V\), and the higher powers have total contribution \(o(M)\): the divisor expansion in \(n\) is bounded by \(C_\eta\tau(n)=N^{o(1)}\), the log weight is bounded, and the count per \(H\) is at most \(N/H\). Use \(\sum_{\ell^j>V,j\ge2}\ell^{-j}\ll V^{-1/2}\) over primes \(\ell\) (split \(\ell\le\sqrt V\) and its complement). This proves the exact sector reduction
\[
 R_h=-[S_{g_\eta}^{>D},A]+o(M),\quad
 A(m)=\begin{cases}
 \log\ell/\log m,&m=Q\ell,\ Q,\ell\text{ prime},\ Q>N^h,\ \ell>N^\kappa,\\
 0,&\text{otherwise}.
 \end{cases}                                                     \tag{3}
\]
Here temporarily \([X,Y]\) is the physical ordered sum of \(W(m/N)X(n)Y(m)\) over \(n+m=N\), \((nm,N)=1\), without squarefree/rough masks on \(n\), and \(S_b^{>D}(n)=\sum_{d\mid n,d>D}\mu(d)b(\log d/\log n)\). The designation of \(Q,\ell\) in \(A\) is unique, not an ordering factor.

## 2. The whole short signed polynomial contribution is negligible

We show \([S_f^{\le D},A]=o(M)\) on this same raw carrier. The prime product \(A\) has the usual convolution BV to \(D\), with arbitrary fixed log saving for sufficiently large \(C\). Here are details to ensure that separated factor ranges, the actual residue \(N\), and the log weight are legitimate.

For separated prime boxes of lengths \(X,Y\gg N^{\kappa/2}\) with \(XY\asymp_W N\), apply character orthogonality to \(a_\ell b_Q\), where the weights are respectively \(1_{\ell\ prime,(\ell,N)=1}\log\ell/L\) and \(1_{Q\ prime,(Q,N)=1}\) on their intervals. Imprimitive characters of modulus \(sk\) lifted from primitive conductor \(s>1\) use the same coefficients with the mask \((\cdot,k)=1\). The factor \(1/\phi(sk)\) is \(\ll (\log L)^O(1)/(sk)\). For conductors \(s\asymp S\ge L^K\), the multiplicative large sieve and Cauchy give, uniformly in fixed \(k\), a bound
\[
 \frac{((X+S^2)(Y+S^2))^{1/2}\sqrt{XY}}{S}
 \ll XY\left(S^{-1}+X^{-1/2}+Y^{-1/2}+\frac{S}{\sqrt{XY}}\right).
\]
For \(S\le D\) this saves arbitrary logarithms on choosing \(K,C\). Summation over \(k\) with weight \(1/k\) and conductor dyads costs only logs. At conductors \(1<s<L^K\) the prime Siegel–Walfisz estimate on separated intervals gives \(\sum a_\ell\chi^*(\ell)\ll_B X/L^B\) for arbitrary fixed \(B\); omitting primes dividing \(kN\) costs \(O(L)\). The other sum is bounded trivially. This also gives arbitrary log saving after reindexing and summing the small conductors. The estimate is for the sum of maximum reduced-residue errors (triangle inequality in the character expansion); the residue \(N\) is allowed wherever \((d,N)=1\).

For the cumulative product constraint \(m\le y\) in the central interval, subdivide each factor range with ratio \(1+L^{-J}\); the cutoff boxes at the hyperbola lie in an actual product interval of length \(O_W(NL^{-J})\). Each product has at most one marked giant factorization. Even if \(y\) varies with the modulus, the omitted interval has at most \(O_W(NL^{-J}/d+1)\) terms in a residue and principal mass \(O_W(NL^{-J}/\phi(d))\), costing \(O_W(NL^{2-J}+D)\) in the sum over \(d\le D\). There are polynomially many in \(L\) separated boxes in total, so the arbitrary savings above absorb them. The factor \(L/\log m\) and \(W(m/N) f(\log d/\log(N-m))\) have uniformly bounded total variation in central \(m\), independently of \(d\le D\); partial summation proves the weighted version. (All cutoff boxes, including those abutting \(N^h,N^\kappa\), retain the original exact prime intervals.)

Opening the short sum over \(d\), this gives its principal
\[
 \sum_{m} W(m/N) A(m)1_{(m,N)=1}
 \sum_{d\le D,(d,Nm)=1}\frac{\mu(d)}{\phi(d)}
       f\left(\frac{\log d}{\log(N-m)}\right)+o(M).              \tag{4}
\]
Since \(m=Q\ell\), \(Q>D\), \(\ell>N^\kappa\), replacing \((d,Nm)=1\) by \((d,N)=1\) costs \(\ll L/\ell\) per row by the elementary reciprocal \(\phi\) harmonic, hence a power saving in (4). The product \(A\) has total mass \(O_W(N/L)\): for each allowed \(\ell\), the actual giant prime count is \(O(N/(\ell L))\), and \(\sum_{\ell\le N^{1-h}}(\log\ell/L)/\ell\ll 1\).

Write the reciprocal series for \(u_N(d)=\mu(d)1_{(d,N)=1}/\phi(d)\) as \(\zeta(1+s)^{-1}H_N(s)\). At \(p\mid N\), the local factor of \(H_N\) is \((1-p^{-1-s})^{-1}\), hence its \(p^j\) coefficient is \(p^{-j}\). At \(p\nmid N\), the coefficient is \(-p^{-j}/(p-1)\). All fixed absolute logarithmic moments of these convolution coefficients are \(O_j((\log L)^{O_j(1)})\), uniformly in \(N\), by splitting the target primes at \(L^2\) and using \(\#\{p\mid N\}\le L/\log2\). If the convolution index exceeds \(D^{1/2}\), arbitrarily high such moments give arbitrary negative powers of \(L\). Below that split, the classical reciprocal Möbius PNT and its fixed logarithmic moments for the remaining index hold up to \(D/e\gg N^{1/5}\), with arbitrary log saving. Consequently
\[
 \sum_{d\le D}u_N(d)\ll_A L^{-A},\qquad
 \sum_{d\le D}u_N(d)(\log d)^j\ll_j(\log L)^{O_j(1)}\quad(j=2,3).
\]
In the first assertion the full reciprocal Möbius sum is zero, \(1/\zeta(1)=0\); in the second the full moments are finite derivatives of the reciprocal zeta function at one. The actual polynomial \(f(t)=-1+3t^2-2t^3\) has no linear term. Thus the inner sum in (4) is \(O((\log L)^O(1)/L^2)\) uniformly on central \(m\), proving \([S_f^{\le D},A]=o(M)\). Since \(\eta<1/8\), \(g_\eta=f\) on all such short divisors for sufficiently large \(N\).

## 3. Endpoint and genuine squarefree/native restoration on this carrier

We need these absolute estimates on the whole source arm, not merely on the both-giant subset already considered in Round 37. For fixed \(\ell\), the actual giant receiver is a prime \(Q\) in a central interval of length comparable to \(X=N/\ell\ge N^h\); the other arm is \(n=N-\ell Q\). Define two nonnegative multiplicative weights on prime powers: the prime-arm majorant \(J(r^j)=\log_N r\) for \(r\le N\), and the other-arm angular increment majorant \(H(r^j)=H(r)\in[0,2]\). Extend boundedly to larger primes and put zero local weights at target primes \(r\mid N\) on both arms. Thus \(1_{Q\ prime}\le h^{-1}J(Q)\) on the genuine giant range. Using the corrected [Henriot New Theorem 5, 2014 erratum](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B0BD208D979495FE06B8192209E710EA/S0305004114000280a.pdf) on the actual primitive linear polynomials
\[
 q(j)=2j+1,\qquad n(j)=N-\ell(2j+1)
\]
gives
\[
 \sum_{Q\text{ prime, central},\ (Qn,N)=1} \prod_{r\mid n}H(r)
 \ll_{W,h}\frac{\mathfrak S(N)X}{L^2}
       \exp\left(\sum_{r\le N}\frac{H(r)}r\right).                \tag{5}
\]
For clarity: the degree is two, the resultant is \(2N\) up to sign, both polynomials primitive because \((\ell,N)=1\) and \(N\) is even. Their coefficient norm is \(O(N^2)\); the interval length and start are comparable to \(X\), so one may cover by a bounded number of intervals \(x<j\le x+y\), \(y=x\), with \(x\gg N^h\), and use fixed theorem parameters \(\alpha=1/2,\delta_{\mathrm H}=h/10\). All growth bounds are uniform because both prime-power weights are bounded by two, hence by divisor growth on composite arguments. At each odd non-target, non-leading-coefficient prime, the two distinct simple roots give the Euler factor at most \(1+(J(r)+H(r))/r+O(1/r^2)\), with an absolute constant and coefficient one in the exponent. This follows by extending the theorem's positive sum by the local valuation classes: exact positive valuation \(e\ge1\) of a simple root has density \((1-1/r)r^{-e}\), and the small-prime sieve correction is \((1-\nu(r)/r)^{-1}\) for the marked local factors. At target primes both functions are zero on positive valuation, so the local marked factor is one; the root-count product has a single root there. The exceptional leading coefficient prime \(\ell\) has a nonzero constant \(n\) modulo \(\ell\) and at most one simple root in \(q\); its root-count factor changes by at most \((\ell-1)/(\ell-2)\). The odd parity is already explicit. Thus the theorem's outside product is \(\ll\mathfrak S(N)/L^2\) uniformly (\(\log X\asymp_h L\)); the prime-arm harmonic exponent \(\sum_r J(r)/r\) is bounded. This proves (5) and retains the sharp coefficient one in the \(H\) exponent, rather than an unspecified multiple. The constant is independent of \(\ell,N,H\).

For a prescribed small prime \(p\mid n\), \(p\nmid N\ell\), with \(p\le N^\beta\), \(0<\beta<h/4\), impose the true residue and write
\[
 Q=a+2pj,\quad n/p=b-2\ell j,\qquad pb+\ell a=N,\quad 0<a<2p.
\]
Here \(a\) is the unique odd residue giving \(p\mid N-\ell Q\); the new polynomials are primitive by \((p\ell,N)=1\), odd, and again have resultant \(2N\) up to sign. The interval scale is now \(X/p\gg N^{3h/4}\), and coefficient norm is still \(O(N^2)\); the same fixed Henriot parameters apply. Remove the prescribed weight \(H(p)\) and set the remaining \(p\)-local angular weight equal to one to avoid double counting when \(p^2\mid n\). At this additional leading coefficient prime the root-count correction is at most \((p-1)/(p-2)\le2\); the harmonic change is bounded. Therefore the right side of (5) for the actual marked subfamily acquires the explicit factor \(O_{W,h}(H(p)/p)\). No arbitrary mark on a model configuration is used.

For an ordinary Fourier frequency \(\xi\) of any fixed smooth divisor profile, use
\[
 H(r)=\min(2,\ |1-e^{i\xi\log_N r}|+C_W|\xi|\log_N r/L).
\]
The literal Möbius divisor expansion gives \(\big|\sum_{d\mid n}\mu(d)e^{i\xi\log d/\log n}\big|\le\prod_{r\mid n}H(r)\), even on squareful \(n\). Formula (5) with the additional true prime mark shows that the contribution of some \(p\le N^\beta\) dividing \(n\) is bounded by \(O(\beta+1/L)M\) for each fixed smooth profile after integration of its rapidly decreasing transform. Indeed \(\sum_{p\le N^\beta} H(p)/p\ll_W |\xi|(\beta+1/L)\), and the other product exponent has a uniform polynomial-in-\((1+|\xi|)\) bound using \(H(r)\le\min(2,C_W|\xi|\log_N r)\). In these applications sum over \(\ell\) with its true weight \(\log\ell/\log m\ll(\log\ell)/L\); the factor \(X=N/\ell\) in (5) leaves bounded \(\sum_\ell(\log\ell/L)/\ell\). For fixed \(\beta\), the remaining squareful \(n\)'s have \(p^2\mid n\) for some \(p>N^\beta\), at most \(O(N^{1-\beta}+\sqrt N)\) rows, and the fixed-score weight is \(N^{o(1)}\), with \(A\le1\). First \(N\to\infty\), then \(\beta\downarrow0\), proves that raw \([S_f,A]\) may be replaced by its genuine squarefree version, also with the native floor \(P^-(nm)>e^{\sqrt L}\), at cost \(o(M)\). The receiver \(A\) already has that floor. The squarefree identity \(S_f=T-P\), \(T(n)=12xyz\) on true products of three distinct primes with angles \(x,y,z\), now yields
\[
 [S_f,A]_{\rm raw}=[T-P,A]_{\rm native}+o(M).                       \tag{6}
\]

For the upper endpoint \(f-g_\eta\), write it as \(\eta^2G_2((1-t)/\eta)+\eta^3G_3((1-t)/\eta)\) with fixed smooth compact extensions below zero of \(-3x^2(1-\tau(x))\) and \(2x^3(1-\tau(x))\) on \(x\ge0\). On *any* raw \(n\), complement squarefree divisors literally in \(\operatorname{rad}(n)\): the argument \(\log(n/d)/\log n\) becomes \(\log(n/\operatorname{rad}n)/\log n+\log b/\log n\), \(b\mid\operatorname{rad}n\), and the Möbius factor changes by \(\mu(\operatorname{rad}n)\). Fourier inversion of \(e^xG_j(x)\) now gives damped kernels \(e^{-(1-iv)x}\). The first argument contributes a factor of modulus at most one, regardless of squarefulness; the other factors are bounded by (5) with
\[
 H(r)=\min\left(2,\ |1-e^{-(1-iv)\log_N r/\eta}|
                    +C_W(1+|v|)\log_N r/(\eta L)\right).
\]
For fixed \(\eta,v\), the limiting harmonic exponent is at most
\[
 \int_0^1 |1-e^{-(1-iv)x/\eta}|\frac{dx}{x}
 \le \log(1/\eta)+2\log(1+|v|)+O(1).
\]
Use the splits \(\eta/(1+|v|),\eta\), with respective bounds \((1+|v|)x/\eta,2,1+e^{-x/\eta}\). The radial correction costs \(O_W((1+|v|)/(\eta L))\) in the reciprocal-prime sum. The bound \(H(r)\le\min(2,C_W(1+|v|)\log_Nr/\eta)\) gives a polynomial majorant uniformly in \(N\) for each fixed \(\eta\). Reverse Fatou against the rapidly decreasing transforms is consequently justified in the \(N\)-first order. Integration gives \(O(\eta^{-1})\) for the mean of the absolute damped product. Including the height \(\eta^2+\eta^3\), and again summing the weighted genuine \(\ell\)'s, proves
\[
 \limsup_{N\to\infty}\frac{[|S_f-S_{g_\eta}|,A]_{\rm raw}}M
   \ll_{W,h,\tau}\eta.                                           \tag{7}
\]
In particular no complement identity on nonsquarefree integers has been assumed.

## 4. Exact asymptotic sector and numerical upper

Combining (3), (4), (6), (7),
\[
 \limsup_{N\to\infty}\frac{|R_h-[P,A]+[T,A]|}{M}
   \ll_{W,h,\tau}\eta.                                            \tag{8}
\]
Here the two brackets on the right are on the exact native squarefree carrier with the original orientation \(W(m/N)\). This is a true signed identity: the favorable \(-[T,A]\) has been retained, not replaced by an independent density. It is valid over all source prime-factor shapes. Since \([T,A]\ge0\), any upper for \([P,A]\) gives a signed cap.

Use the genuine linear sieve on source primes \(p=n\equiv N\pmod\ell\) and quotient \(k=(N-p)/\ell\), for each actual marked prime \(\ell>N^\kappa\), \(\ell\le N^{1-h}\), \((\ell,N)=1\). The receiver prime condition \(k=Q>N^h\) implies every sieve exclusion \(r\le z_\ell=(D/\ell)^{1/2}\), where the primes dividing \(N\ell\) are left out. For squarefree sieve divisor \(d\le D/\ell\), \((d,N\ell)=1\), the genuine count is the prime count in the reduced residue \(N\bmod\ell d\), with the nonnegative central weight \(W((N-p)/N)\). The local sieve density is \(1/(r-1)\); the omitted primes only improve the uniform dimension-one upper condition. Its Euler product satisfies
\[
 V_\ell(z_\ell)=(1+o(1))e^{-\gamma}\mathfrak S(N)/\log z_\ell
\]
uniformly in \(\ell\) and \(N\): omitting \(\ell>N^\kappa\) or target primes above \(z_\ell\ge N^{(h-1/2)/3}\) changes the relative value by \(1+o(1)\). Here \(\mathfrak S(N)=2C_2\prod_{r\mid N,r>2}(r-1)/(r-2)\) is the standard ordered Goldbach singular factor. The classical upper linear-sieve function at \(s=\log(D/\ell)/\log z_\ell=2\) is \(F(2)=e^\gamma\). The sieve supports \(\ell d\le D\) with weights bounded by one. Every such modulus occurs for at most \(1/\kappa\) distinct prime labels \(\ell>N^\kappa\), so summed prime BV pays all remainders, including radial partial summation. The main prime count has weight \(N\int W/(\phi(\ell)L)(1+O_W(1/L))\). Freeze the true marked multiplier \(\log\ell/\log m=(\log\ell)/L\cdot(1+O_W(1/L))\) in this positive upper. Therefore
\[
 \limsup_N \frac{[P,A]}M
 \le 2\int_{\kappa}^{1-h}\frac{da}{1/2-a}
 =2\log\frac{1/2-\kappa}{h-1/2}.                                 \tag{9}
\]
The prime harmonic measure used here is \((\log\ell/L)/\ell\) at angle \(a=\log\ell/L\), converging ordinarily to \(da\); the denominator is bounded away from zero. This uses only classical BV, not a beyond-root estimate. In particular with \(h=9/10\), \(\kappa=1/1000\), the cap is \(2\log(499/400)<0.442284\); the fixed margins are \(2\kappa=0.002<0.4\) and \(\kappa<0.1\). The numerical upper follows directly from the positive atanh series with \(r=99/899\), \(2\log(499/400)=4\sum_{j\ge0}r^{2j+1}/(2j+1)\) and geometric upper remainder after six terms.

Equations (8)–(9) give
\[
 \limsup_N R_h/M\le
 2\log((1/2-\kappa)/(h-1/2))+O_{W,h,\tau}(\eta).
\]
This covers the whole *opposite* giant class, including nongiant source rows; there is exact cancellation of every other opposite giant cofactor. The prior both-giant estimate is sharper on its own subset and **cannot be added to this bound** without replacing that subset and separately pricing its subtraction. The actual unpriced opposite nongiant rows remain, and a strict lower for \([T,A]\) is not supplied by (8). There is no inference about the total signed remainder or fixed-even \(G\).

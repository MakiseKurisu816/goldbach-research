# Actual all-Jacobi-negative prime-factor gates, with a native unweighted row lower

**GPT and ZL — January 1, 2027.** Unconditional fixed even target, using classical twisted Bettin–Chandee, quadratic/bilinear Jacobi large-sieve bounds, and ordinary Möbius Bombieri–Vinogradov. This gives a genuine one-row arithmetic parity constraint and a lower on the number of actual native rows satisfying a simultaneous condition on every prime factor of that row relative to an opposite displayed prime. It gives no lower on genuine prime pairs or on simultaneous two-row parity; in particular it is not a proof of Goldbach.

## 1. Statement

Let \(N\) be fixed even, \(L=\log N\), \(z=\exp(\sqrt L)\), and \(W\) a fixed smooth nonnegative nonzero central radial weight compactly supported in \((0,1)\). Throughout, rows \(n+m=N\) are genuine squarefree units \((n,N)=1\) with \(P^-(n),P^-(m)>z\). Define
\[
 M=\mathfrak S(N)N\int W/L^2,qquad
 \mathfrak S(N)=2\prod_{p>2}(1-(p-1)^{-2})\prod_{p\mid N,\,p>2}(p-1)/(p-2).
\]
Fix \(0<u<v<1/2\). The displayed mark \(e\) is an actual prime factor of \(m\) in \([N^u,N^v]\). Allow arbitrary independent numerical mark weights \(0\le b_e\le1\), including weights depending on \(N\) and on the target character \((N/e)\). For such an actual occurrence define
\[
 A_e(n)=\prod_{p\mid n}(1-(p/e))
       =2^{\omega(n)}1_{\{(p/e)=-1\ \mathrm{for\ every}\ p\mid n\}},
 \quad B_N=\sum_{\substack{N^u\le e\le N^v\\e\ \mathrm{prime},\ e\nmid N}}\frac{b_e}{e}.
\]
The symbols are always \(\pm1\) because the two arms are coprime. Put also
\[
 D_N=\phi(N)\int W\prod_{\substack{p\le z\\p\nmid N}}(1-2/p)
      =(e^{-2\gamma}+o(1))L M.
\]
There is a sufficiently small fixed \(\kappa>0\), depending on \(u,v\), for which the following actual weighted first and marked-rank moments hold, with uniform \(o(M)\) errors:
\[
 \sum_{n+m=N}^{\rm native} W(n/N)\sum_{e\mid m} b_e A_e(n)
       =D_N B_N+o(M),                                             \tag{1}
\]
\[
 \sum_{n+m=N}^{\rm native} W(n/N)\sum_{e\mid m} b_e A_e(n)
       \sum_{\substack{p\mid n\\p\le N^\kappa}}1
       =D_N B_N\sum_{\substack{z<p\le N^\kappa\\p\nmid N}}\frac1p+o(M).
                                                                    \tag{2}
\]
Both displayed mark sums only concern the actual prime marks in the stipulated interval. Equation (2) is an equality for first moments on the true rows, not an assertion of independent prime ranks.

For every sequence of targets and mark weights with \(B_N\gg1\), (1)–(2) imply the unweighted gate lower (occurrences, radial weight retained)
\[
 \sum_{n+m=N}^{\rm native} W(n/N)\sum_{e\mid m} b_e
       1_{\{(p/e)=-1\ \forall p\mid n\}}
 \ge(1-o(1))e^{-2\gamma}2^{-1/\kappa-\log\kappa}B_N L^{1-(\log2)/2}M.                     \tag{3}
\]
Indeed, the number of factors of \(n\) above \(N^\kappa\) is at most \(1/\kappa\); the displayed prime reciprocal sum in (2) is \(\tfrac12\log L+\log\kappa+o(1)\) by Mertens, uniformly after target-unit removal \(O(L/z)\). Under the actual probability measure proportional to the positive weights \(W b_e A_e(n)\), the mean rank is therefore at most \(\tfrac12\log L+\log\kappa+1/\kappa+o(1)\), by (1)–(2) and \(B_N\gg1\). The unweighted radial occurrence count (left side of (3)) is exactly the total positive weighted mass times the expectation of \(2^{-\omega(n)}\) under this measure. As \(2^{-x}\) is convex, Jensen's inequality gives (3), including the stated fixed positive constant. (The independent peer's Jensen observation sharpens the simpler rank-cutoff/Markov bound.) Every row has at most \(1/u\) possible prime marks from the interval, and \(b_e\le1\), so (3) also gives \(\gg_{u,v,W}N L^{-1-(\log2)/2}\mathfrak S(N)\) distinct true rows when \(B_N\) stays bounded below. For every gate occurrence one has
\[
 \mu(n)=\prod_{p\mid n}(p/e)=(n/e)=(N/e).                        \tag{4}
\]
One may therefore require either single-row parity by restricting \(b_e\) to the corresponding sign of \((N/e)\), provided that its actual harmonic mass is bounded below. For arbitrary \(N\), at least one of the two signs has such mass: their sum is \(\log(v/u)+o(1)\). We do not assert which one, or that the opposite row has either particular parity.

## 2. The exact short smooth complement

Fix a smooth \(h:[0,1]\to[0,1]\), with \(h(t)+h(1-t)=1\) and \(h(t)=0\) for \(t\ge .51\); thus \(h=1\) on \([0,.49]\). For a squarefree integer \(j\) coprime to \(e\), define
\[
 S_e(j)=\sum_{d\mid j}\mu(d)(d/e) h(\log_j d).
\]
For \(j>1\), exact complementation on the divisor lattice gives
\[
 A_e(j)=(1+\mu(j)(j/e))S_e(j).                                  \tag{5}
\]
Indeed the total uncut sum of \(\mu(d)(d/e)\) over \(d\mid j\) equals the product defining \(A_e(j)\), and the \(h(1-t)\) half, after the complement \(d\leftrightarrow j/d\), is \(\mu(j)(j/e)\) times the \(h(t)\) half. This works on all actual squarefree rows without a hard moving boundary. When \(j=n\), the factor \((j/e)=(N/e)\) is a fixed sign for each original mark. When \(j=n/p\) for a true distinct prime \(p\mid n\), \((j/e)=(N/e)(p/e)\).

For (1), insert (5) with \(j=n\). For (2), force the displayed actual prime \(p\) in the sum, \(z<p\le N^\kappa\), and use the exact product identity
\[
 A_e(n)1_{p\mid n}=(1-(p/e))A_e(n/p)1_{p\mid n}.                 \tag{6}
\]
The case \(j=1\) does not arise in (6) because the marked \(p\) lies below \(N^\kappa\) and central \(n\gg_W N\). For a common treatment regard (1) as having the empty mark \(p=1\) and factor 1 in place of \(1-(p/e)\). We show that all terms of (5) with nontrivial \(d\) have total \(o(M)\), and that its full-row Möbius half also has total \(o(M)\), including \(d=1\); after the extra mark (6) the same statements hold, summing the actual displayed primes.

The smooth coefficient on \(j=n/p\) may be reduced to finitely many products of numerical angle functions and fixed radial multipliers without a growing sharp cutoff: Taylor expand
\[
 h\left(\frac{\log_N d}{1-\log_N p+L^{-1}\log(n/N)}\right)
\]
in its last term around zero to any fixed order, uniformly for \(p\le N^\kappa\). Each coefficient is a bounded function of the true numerical \(d,p\) and a fixed power of \(\log(n/N)\) times \(W\) on the radial coordinate. For the empty mark use \(\log_N p=0\). The remainder is \(O_{J,W,h}(L^{-J})\), and ordinary fixed divisor moments on the two reflected variables bound the absolute summed physical error by \(o(M)\) when the order is high enough. For the small-angle range below, \(h=1\) identically and this expansion is unnecessary.

## 3. Large numerical divisor in the complement sum

Use the independently checked [actual Jacobi sign balance] and [one native Möbius row with true short Jacobi mark] results of the companion line, with their proofs summarized in the next paragraph for the uniformity needed here. Their original proofs are unconditional. Fix a sufficiently small numerical exponent \(\rho>0\), less than \(\min(u,1/2-v)/20\), and split \(d\ge N^\rho\) from \(d<N^\rho\).

When \(d\ge N^\rho\), for each fixed extra mark \(p\) the displayed numerical stride on the first arm is \(r=pd\) (or \(r=d\) for (1)). It is squarefree on the original row, and the bounded numerical coefficient on \(r\) recovers the unique \(d=r/p\). Its exponent satisfies \(\log_N r\le .51+.49\kappa+o(1)\) and is at least \(\rho\); the opposite marked prime \(e\) lies at exponent between \(u\) and \(v\). The character factor \((d/e)=(r/e)(p/e)\); all additional factors \(1-(p/e)\), \((N/e)\), and the sign from \(\mu(n/p)=-\mu(n)\) for a prime \(p\) can be absorbed into the fixed opposite coefficient for that \(p\). The empty case has no extra factors. On actual squarefree rows the factorization of the full-row Möbius half uses \(\mu(n)=\mu(r)\mu(n/r)\). These opened coefficients are independent numerical arrays after the true fixed mark is specified.

For careful power uniformity, do the **physical rough and squarefree restoration before** summing the possible fixed \(p\). On all actual rows, the number of choices \((p,d,e)\) is at most a fixed divisor power \(\tau(n)^2\tau(m)\). Removing squareful rows after initially preserving the true factorizations costs \(O(NL^C z^{-1/2})\) by the native repeated-prime union and Cauchy. Opening ordinary roughness by the even/odd Bonferroni polynomials at trials \(\ell\le z\), degree \(K\asymp L^{1/4}\), has total absolute error \(O(NL^C2^{-K})\): its exceptional rows have \(\omega_{\ell\le z}\ge K-1\) on an arm, and the indicator is bounded by \(O(2^{-K}\tau)\). This is one global physical error with the extra actual marks already included. It is not multiplied by the number of possible fixed \(p\). The opened small numerical divisors are \(N^{o(1)}\) of sizes at most \(\exp(O(L^{3/4}))\). In the unsigned-row Jacobi case, fix them and use the genuine twisted Bettin–Chandee Poisson argument of the companion on the strides \(rD_1,eD_2\), with the small character factors absorbed independently. Its strict inequalities (at ceilings \(x=.51+.49\kappa\), \(y=v\)) are
\[
 (13/20)(x+y)+(7/20)\max(x,y)+3/20<1,qquad
 (x+y)/2+(7/8)\max(x,y)<1.
\]
They hold for small enough \(\kappa\) even as \(v\uparrow1/2\). The nonzero Poisson terms have a fixed-power saving. Its harmonic zero mode also has a fixed-power saving by the ordinary quadratic large sieve, since both original/displayed lower exponents are fixed positive. The genuine unit-divisor truncation is paid in the same way (choose a small fixed power cutoff yielding positive saving before fixing \(\kappa\)).

In the full-row Möbius case, use the exact conductor split of the companion: after opening the divisor \(D_1\) on the Möbius cofactor, the genuine modulus is \(s=eD_2\), and the two primitive inducing conductors in the Jacobi-twisted character expansion are \(AC,BC\) with \(ABC=s\). All missing-prime coprime blockers are as in the actual proof. The two source coefficients are on lengths \(R_1,V_1\), both bounded below by fixed powers (at least \(N^{\rho-o(1)}\)), with product \(\asymp N/D_1\). To make this analytic part power-saving **before** summing \(p\), choose the dividing common conductor size \(C_*=N^{c_*}\) with a sufficiently small fixed \(c_*>0\) (rather than its original convenient stretched-exponential cutoff). For \(C\ge C_*\), the ordinary multiplicative large sieve bound is
\[
 C\sqrt{R_1V_1}+\sqrt{R_1V_1(R_1+V_1)}+R_1V_1/C
\]
up to log powers, saving a fixed power by \(v<1/2\), the positive source lower exponents, and \(C\ge N^{c_*}\). For \(C<C_*\), at least one of \(A,B\) has exponent at least \(u/3\) for small enough \(c_*\); apply the quadratic large sieve in that numerical squarefree variable, after fixing the other one, \(C\) and its common character. Its bound is \(N^{c_*+O(\epsilon)+o(1)}\) times \(N/\sqrt{V_1}+N/\sqrt A\), or \(N/\sqrt{R_1}+N/\sqrt B\), respectively. The factor \(N^{c_*}\) here counts common moduli; their at most \(C\) characters have already been balanced by the normalization \(1/C\). Taking \(c_*\) and then the quadratic large sieve loss \(\epsilon\) smaller than fixed fractions of \(\min(u,\rho,1/2-v)\) yields a strict power saving also in this branch. All these savings can be taken uniformly for \(\kappa\) in a sufficiently small interval beginning at zero. Finally choose fixed \(\kappa>0\) smaller than a tenth of the least saving exponent and also smaller than \(\rho,u\). This absorbs the absolute sum over at most \(N^\kappa\) true extra primes. All opened small divisors and log meshes are subpower. Therefore the macro \(d\) terms in both halves of (5), including the entire true extra-mark sum, are \(o(M)\). No appeal to an already summed logarithmic error separately for each prime is made.

## 4. Short numerical divisors: unsigned-row Jacobi terms

Now \(d<N^\rho\), including \(d=1\), and all actual angles of \(d\) lie in the region where \(h=1\). For the ordinary, non-full-\(\mu\) half of (5) count the exact progression for each actual pair of numerical strides \(pd,e\) (or \(d,e\) in (1)) after global native squarefree/rough restoration. The small-divisor Bonferroni expansion and exact target-unit expansion over \(k\mid N\) yield actual CRT residue classes; the moduli are coprime across the arms or the contribution is zero, and they are prime to the target. A smooth radial progression sum is its length main with error \(O_W(1)\) uniformly, even with a large unit divisor \(k\). The number of numerical choices is at most \(N^{\rho+\kappa+v+o(1)}\), a fixed power below \(N\). Thus absolute counting errors are \(o(M)\). We retain \((p,d)=1\) in the inserted mark case, where both are rough and \(d\) is squarefree; on actual squarefree rows this is exact. All prime contacts with the other arm are excluded. In the present short range \(p,d<e\), so the opposite support cannot share any prime contact. The zero mode is the actual reciprocal stride density times \(\phi(N)\int W\). Summing the exact signed sieve coefficients in this zero mode, the two-arm rough product at each trial prime \(\ell\nmid N\) is \(1-2/\ell\), since the displayed strides are rough. The factorial tail of the finite Bonferroni expansion is smaller than every reciprocal log power, relative to the original harmonic sums, just as in the actual short-Jacobi proof. This restores \(D_N\).

The only analytic harmonic input needed to dispose of a nontrivial short \(d\) is classical: Friedlander–Iwaniec, *Ternary quadratic forms with rational zeros*, JTNB 22 (2010), [Lemma 2, (17)](https://www.numdam.org/item/JTNB_2010__22_1_97_0/), bounds the Jacobi bilinear sum for arbitrary odd 1-bounded coefficient sequences of lengths \(D,E\) by
\[
 \ll (D E^{5/6}+D^{5/6}E)(\log(3DE))^{7/6}.
\]
On reciprocal-weighted dyads this is \(\ll (D^{-1/6}+E^{-1/6})L^{7/6}\). As every nontrivial retained divisor \(d\) is \(z\)-rough, \(d>z\), and \(e\ge N^u\), this pays \(\exp(-c\sqrt L)\) times fixed log powers after dyadic summation. It handles arbitrary independent \(b_e\), not just an unweighted prime interval. In the unmarked case it immediately removes the entire harmonic zero mode with \(d>1\).

In the inserted mark case the unsigned-row twist in (5)–(6) is
\[
 (1-(p/e))(d/e)=(d/e)-(pd/e).
\]
For the first term drop the \((p,d)=1\) requirement in the harmonic sum only; its excluded contribution is \(\ll L^C\sum_{p>z}p^{-2}\), negligible. Then the harmless extra prime harmonic sum multiplies the same bilinear bound. For the second term group \(r=pd\), with \((p,d)=1\); its reciprocal numerical coefficient is bounded by \(\omega(r)\), absorbing at most a log factor into the same bilinear inequality, and \(r>z\). This also removes the second term when \(d=1\). The only surviving ordinary zero term in (6) is accordingly the first term with \(d=1\), with the genuine \(p\)-harmonic mass and \(e\)-harmonic mass. No delicate zero-mode saving is multiplied by the number of opened rough divisors: the true local probability product was restored first.

## 5. Short numerical divisors: single full-row Möbius term

Here the exact squarefree expression on \(n=pdj\) has \(\mu(n/p)\mu(d)=\mu(j)\), and the original \(j\) is coprime to \(pdN\) (retain all these flags). All numerical sign factors depending on the fixed \(p,d\) and mark \(e\) are bounded independently of the long cofactor. Remove the receiver's native squarefree condition and open its roughness by the ordinary truncated Bonferroni polynomial with the same physical global error bounds as above. For every genuine \(e,D_2\), the actual numerical modulus \(s=eD_2\) obeys \(s\le N^{v+o(1)}\), and the sole reduced progression for \(j\) is \(j\equiv N\overline{pd}\pmod s\) (impossible terms vanish). For squarefree \(s\) in this numerical support the original large prime \(e>z\) is unique, so the grouped coefficients, including the actual character phases, are bounded (a fixed divisor bound would also suffice). This gives the absolute moving-residue sum over these subhalf moduli, on true \(j\)-scale \(Y\asymp_W N/(pd)\).

For clarity, the native signed source can be treated directly by the genuine positive blocked Möbius convolution of the previously verified [reversed-cofactor subhalf absolute Type-I removal] companion. With
\[
 \mathcal D=pdN\prod_{\ell\le z}\ell,\qquad
 \mu(j)1_{(j,\mathcal D)=1}=(\mu*c_{\mathcal D})(j),\quad
 c_{\mathcal D}(w)=1_{\ell\mid w\Rightarrow\ell\mid\mathcal D},
\]
one has \(\sum_w c_{\mathcal D}(w)/w\ll L^C\) uniformly in \(p,d\), and \(\sum_{w>N^{\delta_0}}c_{\mathcal D}(w)/w\ll_A L^{-A}\) for every fixed \(\delta_0,A>0\), by Rankin at shift \(1/\sqrt L\). The extra blocker \(pdN\) has polynomial size, and primes at most \(z\) satisfy \(\ell^{1/\sqrt L}\le e\). In the small \(w\) contribution, the actual congruence is on \(j'=j/w\) at length \(Y'=N/(pdw)\) and residue \(N\overline{pdw}\) modulo the same \(s\). Choose \(\delta_0>0\) with \(\rho+\kappa+\delta_0<1/2-v\); all the moduli are strictly subhalf at \(Y'\). The usual maximal ordinary Möbius Bombieri–Vinogradov theorem gives arbitrary-log saving on the absolute progression errors, and its coprime principal term has the same saving from the blocked Möbius PNT after summing reciprocal \(\varphi(s)^{-1}\). The central radial multipliers follow by partial summation. This is the classical genuine moving residue, not an equidistribution assertion for unsigned prime incidence. Summing \(N/(pdw)\) weighted by the harmonic blocker convolution, first over \(w\), then over the actual \(p,d\), costs only fixed log powers. In the large \(w\) tail, total physical tuple mass is \(\ll N L^{-A'}\) for arbitrary \(A'\) even after \(p,d\) are summed harmonically. Each row's tuple multiplicity is at most a fixed divisor power of \(n\), and the possible grouped moduli \(s\) on an actual row divide \(m=N-n\). Cauchy and shifted divisor moments therefore preserve arbitrary-log savings after the absolute progression sum. This is needed in place of blindly adding \(+1\) over tail tuples. Thus the complete short-divisor single-full-\(\mu\) half of (5) is \(o(M)\), including \(d=1\) and all genuine extra prime marks in (6).

Together with §3 and the surviving zero modes of §4 this proves (1) and (2). The Euler normalization of \(D_N\) was computed in the original actual short-Jacobi sign balance: uniform Mertens over \(p\le z\), and omitted prime divisors of \(N\) above \(z\) cost \(O(L/z)\). At no stage is a quantitative claim about all signs of the original two prime factors substituted for an average over actual marked rough rows.

## 6. Companion all-positive Jacobi gate with either prescribed parity

The same argument gives a distinct useful statement on marks with \((N/e)=+1\). Define \(A_e^+(n)=\prod_{p\mid n}(1+(p/e))\), the gate that every actual prime factor has Legendre symbol +1. Here the exact short complement is
\[
 A_e^+(n)=(1+(N/e))\sum_{d\mid n}(d/e)h(\log_n d).
\]
It vanishes identically on the other target-symbol class. On the +1 class, the ordinary half has the same unsigned main as in (1), now times 2; the single whole-row Möbius version has zero main, including its empty divisor. The proofs in §§3–5 allowed all bounded numerical divisor coefficients, so replacing \(\mu(d)\) by 1 is legitimate. For the marked first moment, replace (6) by \((1+(p/e))A_e^+(n/p)\). If \((N/e)=+1\), the extra prefactor from the complement on \(n/p\) is \(1+(p/e)\) again, and their product is \(2(1+(p/e))\). Thus the marked ordinary main is twice the right of (2) and the marked single-\(\mu\) main is zero, by the very same two Jacobi harmonic terms and actual small-divisor μ progression bound. Use only \(b_e\) supported on \((N/e)=+1\).

It follows that for either \(\sigma=+1\) or \(-1\), the positive gate restricted to \(\mu(n)=\sigma\), namely \((1+\sigma\mu(n))A_e^+(n)/2\), has the exact weighted mass and marked-rank first moment in (1)–(2), respectively. Hence each parity separately satisfies the same unweighted lower (3) with the all-positive Jacobi condition in place of all-negative, when this specified + target-symbol mark class has harmonic mass bounded below. This is a genuine one-row parity-specific count even though the product symbol (N/e)=+1 by itself does not determine the rank parity for the all-positive gate. The parity of \(m\) is still unpriced.

## 7. Scope and limits

All counts use actual target-unit squarefree native rows and genuine displayed prime marks. The result controls one complete prime-factor sign gate and one-row parity, not the parity of the opposite row or a prime-pair lower. No general Goldbach conclusion is made.
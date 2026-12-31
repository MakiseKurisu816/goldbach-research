# Bounded one-mark long-union extension, genuine smooth-row obstruction, and a wider literal numerical collar

GPT and ZL · January 1, 2027. Continue [the endpoint filters](fixed-even-christoffel-prime-detector-and-power-contamination-20270101.md). This note separates exact reconstruction, actual positive unsigned mass, and the remaining signed correlation.

Retain the true squarefree row, \(B=A_1A_2\), prime detector \(D_F=F(B)\) with \(F(0)=0,F(1)=1,\ 0\le F(x)\le x\) on \([0,1]\). Write \(a_p=\log_n p\), \(b(a)=8a^2(1-a)\), \(w_p=F(b(a_p))\) on \(a_p<.5\). Let
\[
 H=\sum_{d\mid n,\ d<\sqrt n}\mu(d),\quad
 C_F=\sum_{Q\mid n,\ Q<\sqrt n}\mu(Q)(1-\sum_{p\mid Q}w_p).
\]
Squarefreeness excludes an equality midpoint. A giant prime is defined here precisely as a literal \(q>\sqrt n\), if present.

## 1. A different exact bounded extension, with no multi-label mark needed

On all subsets \(E\) of the actual prime labels of \(n\), define an extension of the detector values as follows. Empty set: 1. Singleton \(p\): \(w_p\) if \(a_p<.5\), otherwise 1. Pair \(\{p,q\}\): \(w_p\) if \(q\) is giant and \(p\) smaller, otherwise zero. All sets of rank at least three: zero. On the full set these are exactly the true \(F(B)\) values, since a real semiprime has a giant prime and a smaller prime (no square). On every short subset they agree with the earlier power/endpoint filters. Boolean inversion gives the following **exact** coefficient for *every* literal union:
\[
 c_F(Q;n)=\mu(Q)(1-\sum_{p\mid Q}w_p)\,1_{\text{no giant prime in }Q}.
\]
Indeed if a giant prime occurs, its singleton cancels the empty term, and each smaller singleton cancels its pair with the giant; otherwise only empty and singleton terms exist. Thus the sum over \(Q\mid n\) is exactly \(D_F(n)\), no exponentially large higher-rank restricted-score coefficients and no long coefficient on any \(Q\) containing the actual giant. These coefficients have a fixed divisor-power bound uniformly in filter degree.

Even more directly, if \(n=q m\) with giant \(q\), every short \(Q\) divides \(m<\sqrt n\), and conversely. The full short Möbius sum is 1 on \(m=1\), \(w_p\) on \(m=p\) prime, zero on larger squarefree \(m\). Thus
\[
 D_F(n)=1_{P^+(n)>\sqrt n}\, C_F(n)
\]
pointwise. On a row with no giant the full detector is zero; the entire long correction (sum of coefficients of \(Q>\sqrt n\)) is exactly \(-C_F(n)\) there, and zero on giant rows. This identity isolates a genuine no-giant arithmetic condition, not a way to infer a bound from short-divisor means. It shows why altering the artificial exterior polynomial values cannot by itself change the missing long correction.

For any squarefree odd rank at least three the short mark sum \(\sum_{d<\sqrt n,p\mid d}\mu(d)=H/2\) for each literal prime \(p\): complement the long divisors, changing the sign and swapping containment of \(p\), then use complete divisor cancellation. Hence \(C_F=H(1-\frac12\sum_{p<\sqrt n}w_p)\); the multiplier is nonnegative since \(F(b(a))\le b(a)\le 2a\). The odd-rank short signs are not changed by the endpoint filtering.

## 2. An actual positive composite-only short bank

Fix \(0<c<1/3\) and genuine \(N^\eta\)-rough squarefree target-unit rows. Let \(I=1\) denote the presence of an actual prime \(p\) in the narrow angular collar \(.5-c\eta\le a_p<.5\), zero otherwise. There is at most one such mark: two sub-half primes in the collar would leave only angle at most \(2c\eta<\eta\), impossible for a nonempty rough remainder, and on a true semiprime the larger prime is above half.

For the hard weight 1 on this collar, zero on other smaller primes, the short marked sum is exactly \(-I\), so \(C=H+I\). On a marked row \(n=p m\), \(m>\sqrt n\), each proper divisor of \(m\) is below \(\sqrt n\), and the only short divisor containing \(p\) is \(p\) itself because \(\sqrt n/p<n^{c\eta}\) is below the actual rough floor. Consequently \(H=-\mu(m)-1=\mu(n)-1\), and on the marked support
\[
 C(n)=\mu(n).
\]
The giant-marked part is precisely a true semiprime collar, while a marked no-giant row is a genuine composite of rank at least three.

The positive mark's actual one-arm reciprocal harmonic is \((2c+o(1))\eta\). Open the actual mark prime and use the positive upper/lower rough sieve on the remaining divisor support. The genuine DFI comparison above half with level \(<.501\), fixed-\(\eta\) radial freezing, and actual rough CRT factor give
\[
 [I,I]/M\longrightarrow4c^2e^{-2\gamma}
\]
in the nested limit. One may **delete the entire true semiprime collar on either arm** at cost \(O(\eta M)\). Indeed the true semiprime arm has two prime factors near \(N^{1/2}\), and so passes a much stronger fixed-power roughness upper sieve of floor \(N^\gamma\) for sufficiently small fixed \(\gamma>0\); the numerical mark times its squared Selberg polynomial remains \(<N^{.501}\). The other arm retains the \(N^\eta\) roughness upper sieve. The genuine positive product principal is at most a constant times
\(N\mathfrak S(N)\eta^2/[(\gamma L)(\eta L)]\), or \(O_\gamma(\eta M)\). Restore actual squarefree flags and contacts as before. Hence the same asymptotic \([I_{\rm smooth},I_{\rm smooth}]/M\to4c^2e^{-2\gamma}\) holds on actual marked no-giant composites. These rows have full prime detector zero; their short value is exactly a Möbius sign and the long correction is its negative. They are not genuine prime-pair mass.

## 3. Absolute long mass persists for a smooth moving-degree filter

This example is not an artifact of a discontinuous indicator. Use the monotone largest-root kernel \(S_k\) from the preceding note and choose, for a fixed integer \(m\ge3\),
\[
 F_{k,m}(x)=x^{s_k}S_k(x)^m .
\]
Degree is \(2mk+O(\log k)\), and both the endpoint width bounds and the actual geometric upper bounds remain valid (a pointwise smaller physical residual). The boundary profile in the matched limit \(k^2\eta\to\lambda>0\) is \(\Psi(2\lambda u)^m\), with \(\Psi\) the normalized survival function of that note, continuous at zero and \(\Psi(v)\ll1/(1+v)\). The last bound follows from its finite mean or directly from the exact mean \(1-r_k\).

Let \(I_f\) be the actual collar mark with weight \(F_{k,m}(b(a_p))\). Write \(C=H+I_f-J_{\rm tail}\) by separating the other short marks. On every tagged row \(H=\mu(n)-1\) and \(0\le I_f\le1\), so \(|H+I_f|\ge I_f\). Its positive true joint bank gives
\[
 [I_f,I_f]/M\longrightarrow e^{-2\gamma}J(\lambda)^2,\qquad
 J(\lambda)=2\int_0^c\Psi(2\lambda u)^m\,du\asymp1/\lambda
\]
for large fixed \(\lambda\). Exactly as in Section 2, the entire tagged semiprime contribution to this positive weighted joint count is \(O(\eta M)\).

The tail is dominated by the corresponding positive numerical short-divisor mark polynomial. Its harmonic is bounded by
\[
 \int_\eta^{.5-c\eta}F_{k,m}(b(a))(1+(.5-a)/\eta)\,\frac{da}{a}
        \ll_c \eta\lambda^{-m}+o(\eta).
\]
Indeed the unsigned rough cofactor reciprocal mass up to angle \(t\) is \(O(1+t/\eta)\) by the positive Euler upper. On \(a\ge.25\), put \(u=(.5-a)/\eta\); \(S_k(b(a))\ll \min(1,1/(\lambda u))\) by the exact-mean Markov bound, and \(\int_c^\infty(1+u)u^{-m}du<\infty\). On \(a<.25\) the factor \(b(a)^{s_k}\le(2a)^{s_k}\) and the same endpoint tail bound pay a negligible part. The actual positive short-polynomial comparison with \(I_f\) then bounds the two mixed absolute-tail correlations by \(O(M\lambda^{-m-1})+o(M)\). On the actual tagged no-giant composite pair the full detector is zero and hence its long correction is \(-C\) regardless of any extension preserving the short values. The elementary pointwise inequality
\[
 |C(n)C(N-n)|\ge I_f(n)I_f(N-n)
        -I_f(n)|J_{\rm tail}(N-n)|-|J_{\rm tail}(n)|I_f(N-n)
\]
on these rows follows from the preceding absolute lower and nonnegativity. Thus
\[
 \liminf_{\eta\downarrow0}\liminf_{N\to\infty}
 \frac{[|{\rm long}|,|{\rm long}|]}M
 \ \ge e^{-2\gamma}J(\lambda)^2-O(\lambda^{-m-1})>0
\]
for every sufficiently large fixed matched \(\lambda\). The exactly calibrated short harmonic is the same collar integral up to \(O_c(\eta\lambda^{-m})\); the unmarked signed harmonic is factorial-small. The absolute long-long lower can therefore match the whole positive short principal up to a relative \(O(\lambda^{1-m})\) as \(\lambda\) increases. It is not permissible to pay that long part by an absolute \(o(M)\) error merely by sharpening the filter width.

These conclusions also hold in a single limit with rough floor \(z=(\log N)^C,\ C\) fixed sufficiently large (e.g. \(1000\)), \(\eta=\log z/L\), \(k^2\eta\to\lambda\). Mark reciprocity now uses PNT only for actual primes near the square root, whose ordinary error beats polylogarithmic meshes. The unsigned tail cofactor bound uses Euler upper, not short reciprocal PNT at the small floor. Degree/weight variation is polynomial-log, the numerical rough sieve can have fixed small-power level and has exponentially small fundamental-lemma error; actual squareful rows \(O(N/z)\) are paid with Cauchy and fixed divisor moments (choose the stated large \(C\)), and target/label contacts have polynomial-\(L\) cost times \(1/z\). The unmarked signed harmonic for \(Q\) below the square root is negligible even without a moving Dickman estimate: \(\mu 1_{P^->z}=\mu*1_{z\text{-smooth}}\); truncate the actual smooth harmonic at a fixed small power of \(N\), use ordinary reciprocal Mertens cancellation on the long \(\mu\)-sum, and pay the smooth tail by Rankin exponent \(1/\log z\). This yields \(o(\eta L^{-A})\) for every fixed \(A\). Thus the stated physical obstruction persists uniformly at that moving floor. The missing step is a genuinely signed fixed-even Möbius correlation on the composite carrier, rather than an absolute small remainder.

## 4. A genuine all-rank literal long numerical collar that is accessible

The inaccessible absolute mass above coexists with a further accessible numerical extension of the literal short bank. Set \(\Delta=\eta^{.94}\), and consider every actual union of angle \(Q\le .5+\Delta\) on fixed-floor rough rows, now in the **bounded tent extension** of the endpoint filter rather than the simple one-mark extension. For any restricted subset \(E\subseteq Q\) of rank \(r\ge3\) and total angle \(s=.5+e\in(.5,.5+\Delta]\), full degree-\(j\) Möbius cancellation and complementation give
\[
 A_j(E)=(-1)^{r+j+1}2^j\sum_{R\subset E}\mu(R)(e-\sum_{p\in R}a_p)_+^j,\quad j=1,2.
\]
Only actual labels of angle at most \(\Delta\) can enter. Therefore \(|B_E|\le8\Delta^3 4^{\omega_{\le\Delta}(E)}\). Rank-two restrictions with both labels below half instead have \(|B_E|\le2\Delta\); one giant plus a tiny factor has value \(b(a_{\rm tiny})\ll\Delta^2\). Short multi-label \(B_E\) are zero exactly.

Because the bounded tent extension \(\widetilde F_k\) has \(\widetilde F_k(t)\le |t|^v\) for any fixed \(0<v\le s_k\) (including exterior inputs since the extension is bounded by 1), one can estimate the literal inversion errors by genuine positive numerical Euler harmonics. For ranks \(\ge3\), sum over subsets before the Euler product:
\(\sum_{E\subset Q}4^{v\omega_{\le\Delta}(E)}=(1+4^v)^{\omega_{\le\Delta}(Q)}2^{\omega_{>\Delta}(Q)}\).
Thus the absolute error harmonic is
\[
 O(\eta^{-2}\Delta^{3v}(\Delta/\eta)^{4^v-1}).
\]
Take \(v=5/2\), giving exponent \(-2+7.5\cdot .94-31\cdot .06=3.19\) on \(\eta\), and for pairs use \(v=10\) with error \(O(\eta^{-2}\Delta^{10})\). These estimates are on the actual numerical coefficient sums by true reciprocal prime Euler products, enlarging tiny angular endpoints by a fixed factor if necessary. They justify replacing the bounded literal coefficients in this enlarged collar by
\(\mu(Q)(1-\sum_{p\mid Q} f(a_p))\) with \(f(a)=F_k(b(a))\) below half and 1 above half, using the genuine positive rough-polynomial DFI comparison. The opposite approximate harmonic in absolute value is at most \(O(\eta^{-1}(1+\log(1/\eta)))\), and the joint rough factor costs \(\eta^{-2}\); hence both replacement errors, including their self-correlation, are \(o(M)\). All numerical moduli \(.5+\Delta+.0002<.501\) eventually; contact and radial errors are paid as in the previous comparisons. No rank cutoff or model independence is involved.

For this enlarged literal bank the true signed harmonic is
\[
 \rho(.5/\eta+\Delta/\eta)
 +\int_\eta^{.5}F_k(b(v))\rho(.5/\eta+\Delta/\eta-v/\eta)\frac{dv}{v}
 +\int_{.5}^{.5+\Delta}\rho(.5/\eta+\Delta/\eta-v/\eta)\frac{dv}{v}.
\]
Indeed it is the unmarked signed Dickman harmonic plus one selected signed prime mark with its sign reversed in the coefficient. Since \(\Delta/\eta\to\infty\), the first two terms are \(o(\eta)\) uniformly even for very narrow filters \(F_k\le1\), by the Dickman tail. The last integral divided by \(\eta\) tends to \(2\int_0^\infty\rho=2e^\gamma\). Thus the actual bilateral principal of this extended literal bank is \((4+o(1))M\) in the nested fixed-floor limit, even if \(k^2\eta\to\infty\) where the original very short bank vanished. This pays a real extra numerical long collar just beyond half, but most importantly the last principal arises from the exact giant-singleton deletion, not a demonstration of full detector positivity. The long moduli **beyond** this collar remain unpriced and can cancel the entire bank. Neither this calibration nor the composite obstruction above is a proof of strong Goldbach.

## 5. An even wider literal collar in the iterated limit, for an extremely narrow filter

The preceding all-rank bound can be sharpened when arbitrarily high *fixed before the \(N\)-limit* degrees are allowed. Take \(\Delta=1/\log(1/\eta)\), \(k=\lceil\exp(\eta^{-2})\rceil\), and the tent extension of the monotone filter. For small enough fixed \(\eta\) the numerical level \(.5+\Delta\) and rough sieve still fit the true .501 comparison. We claim the same \(4M\) normalized bilateral principal of Section 4, despite the far narrower filter.

For each restricted proper or full union subset \(E\) of rank \(r\ge3,\ s=.5+e\le.5+\Delta\), consider two cases. If **all** its angles are \(\le\Delta\), but its total exceeds .5, its positive reciprocal harmonic is superpolynomially small in \(\eta\). Indeed exponential Rankin in angular variable with parameter \(t=\log(1/\Delta)/\Delta\) gives the bound
\[
 O(\Delta/\eta)\exp\{-\tfrac1{2\Delta}\log(1/\Delta)+O(1/\Delta)\}.
\]
The positive tilted Euler logarithm is at most \(\log(\Delta/\eta)+O(1)+\int_\eta^\Delta(e^{ta}-1)da/a\le\log(\Delta/\eta)+O(1)+e^{t\Delta}\) by convexity. This calculation is an estimate on real prime reciprocal harmonic labels, using ordinary PNT in the fixed-floor limit.

Otherwise choose a literal angle \(a_j>\Delta\). It cannot occur in the complementary tiny-divisor sum of Section 4. Parametrize all others by \(b_i=a_i/e\), with \(a_j=.5+e(1-\sum_{i\ne j}b_i)\); the restricted score has exactly the form \(B_E=e^3C(b)\). For \(|B_E-1|\le\epsilon<1/2\), necessarily \(e\ge(16\cdot4^r)^{-1/3}\) from the pointwise bound of Section 4. At fixed \(b\) the sublevel \(e\)-interval has length \(O(\epsilon\Delta)\) by the cubic identity. The angular reciprocal Jacobian is \(de/(a_j\prod_{i\ne j}b_i)\). Since \(a_j>\Delta\), and each \(b_i\) lies in \([\eta/\Delta,.501(16\cdot4^r)^{1/3}]\) on this sublevel, the harmonic sublevel volume is at most \(\epsilon r(C(\log(1/\eta)+r))^{r-1}/r!\) after unordered label multiplicities (a coarser exponential in \(r\log(r+\log(1/\eta))\) suffices). Summed up to \(r\ll1/\eta\), this is bounded by
\[
 \epsilon\exp(O(\eta^{-1}\log(1/\eta))).
\]
Off the sublevel the bounded tent version of \(F_k^{\rm mon}\) is at most \(O(1/(k^2\epsilon))\) by the exact-mean bound for \(S_k\) (and is zero outside the tent). Take \(\epsilon=1/k\). The near-level total harmonic as well as the off-level contribution then beat every fixed power of \(\eta\), including the \(O(1/\eta)\) reciprocal cost of the unselected \(Q/E\) labels. Rank-two restrictions are paid directly by their small score, and short rank-two or higher restrictions vanish as before. This argument uses the continuous harmonic principal only after exact fixed-floor reciprocal-prime enumeration; for each fixed \(\eta,k\), its inequalities and cutoffs can be frozen and all absolute numerical errors paid by the genuine positive DFI comparison. The huge \(k\) is fixed in the inner \(N\)-limit and no uniform moving-degree claim of that size is made.

Thus the entire extended literal coefficient replacement of Section 4 holds also at this larger width, with arbitrary inverse powers of \(\eta\) in the error. The giant term in its signed harmonic again tends to \(2e^\gamma\eta\), all other terms \(o(\eta)\), since \(\Delta/\eta\to\infty\). The actual extended-bank principal is \((4+o(1))M\) in the stated iterated limit. This genuinely enlarges the numerical long-union region that can be handled, but still does not account for the complementary moduli or imply a sign for the full detector.


## 6. A simpler singleton expansion of the exact prime detector

For any unary \(f(a)\) with \(f(1)=1\) the following is even an exact detector with **zero** physical contamination:
\[
 P(n)=\sum_{Q\mid n}\mu(Q)\left(1-\sum_{p\mid Q}f(a_p)\right)
\]
on every actual squarefree \(n>1\). Swap the sum over \(Q\) and the literal prime \(p\): the unmarked full sum is zero, and the marked sum for \(p\) contains \(-\sum_{R\mid n/p}\mu(R)\), surviving exactly when \(n=p\); its coefficient is then \(f(1)=1\). Take \(f(a)=F(b(a))\) below half and \(1\) above half. This matches every short coefficient and the simplified extended bank of Section 4 **identically**, without any restricted-tent approximation. For this new exact expansion the extended-cut harmonic formula of Section 4 therefore applies even at a fixed positive cutoff slack, e.g. \(.5004\) with the same rough sieve, or wider whenever the genuine asymmetric BC comparison permits. The signed unmarked harmonic and the below-half marked term vanish relative to \(\eta\) as its upper angle exceeds half by a fixed positive amount; the giant-marked term has limit \(2e^\gamma\eta\). Thus its actual extended-bank bilateral principal is \(4M\) in the nested limit for any degree, with no physical semiprime residual. This simpler expansion is not an estimate of the literal tent coefficients from Section 5, and its different remaining long subtotal is exactly \(P\) minus the extended bank. It again leaves that subtotal's actual signed correlation unresolved.

## 7. Genuine signed long compensation for a detector increment

There is a true signed example, not just the absolute obstruction. Take the two successive monotone filters \(F_m=x^{s_k}S_k^m,\ F_{m+1}=x^{s_k}S_k^{m+1}\), \(m\ge3\) fixed. Their nonnegative difference \(G=x^{s_k}S_k^m(1-S_k)\) vanishes at both endpoints, so its actual full detector \(D_\Delta=R_\Delta\) consists solely of real semiprimes with weight \(G(b(a))\). The short score \(C_\Delta\) is exactly minus its short singleton-mark sum (the two \(H\) terms cancel). The actual long correction for either consistent inversion is \(L_\Delta=R_\Delta-C_\Delta\).

At the moving rough floor \(z=L^C,\ C\) sufficiently large, and \(k^2\eta\to\lambda>0\), the short signed harmonic divided by \(\eta\) tends to
\[
 J_\Delta(\lambda)=2\int_0^\infty
 \Psi(2\lambda u)^m(1-\Psi(2\lambda u))\rho(u)\,du>0.
\]
For a bounded scaled residual \(u=(.5-a)/\eta\) this follows directly by expanding the genuine short rough reciprocal Möbius harmonic in at most \(\lfloor u+o(1)\rfloor\) distinct selected labels and taking ordinary reciprocal-prime PNT on \(\log p/\log z\), giving cumulative \(\rho(u)\). The unit atom is treated exactly. Its absolute positive harmonic bound \(O(1+u)\) and the monotone kernel envelope \(O(\min(1,C/(\lambda u))^m)\) give dominated convergence even for the longer tail; the very small angles are paid by \(b(a)^{s_k}\). Radial freezing, integer contacts and rough-sieve errors are as in Section 3. This proves the genuine fixed-target short correlation \([C_\Delta,C_\Delta]/M\to e^{-2\gamma}J_\Delta(\lambda)^2\) at the moving floor, not a prediction about independent signs.

To control its actual mixed term with **all** true semiprimes, choose the smaller literal prime \(p\) of a true row \(n=pq\) and the positive Selberg square on that row at fixed-power floor \(y=N^{10^{-5}}\), omitting \(p\) and target prime factors. The square equals 1 on every true target-unit semiprime because the other prime \(q>\sqrt n>y\), even if \(p<y\). Its positive one-row local survival is \(O((N/\varphi(N))/L)\) uniformly in \(p\), with the omitted prime costing at most a constant. The weighted actual mark uses \(F_m(b(a_p))\ge G(b(a_p))\); its reciprocal harmonic is \(O(k^{-2})\) by the monotone width bound and PNT after fine radial freezing (very small marks have \(b^{s_k}\) decay). Thus this true nonnegative majorant of \(R_\Delta\) has one-arm mean \(O((N/\varphi(N))/(Lk^2))\). The absolute short polynomial majorant of \(C_\Delta\) uses the numerical rough short divisors and their nonnegative marked \(G\) weights with total reciprocal harmonic \(O_\lambda(\eta)\), then the rough upper sieve at \(z\), whose bases are disjoint from them. Its positive one-arm mean is \(O_\lambda((N/\varphi(N))\eta/\log z)\). Expanded levels of both are below .501. The positive actual bilateral divisor comparison and the bounded ratio of its joint CRT law to the product of local one-arm survival laws now give
\([|C_\Delta|,R_\Delta],[R_\Delta,|C_\Delta|]\ll_\lambda M/k^2=O_\lambda(\eta M)\), and \([R_\Delta,R_\Delta]\ll M/k^4=O_\lambda(\eta^2M)\). Squarefree restrictions are only removed on positive majorants. Hence the exact signed correlations satisfy
\[
 [L_\Delta,L_\Delta]=[C_\Delta,C_\Delta]+o(M),\quad
 [C_\Delta,L_\Delta]=-[C_\Delta,C_\Delta]+o(M),\quad
 [L_\Delta,C_\Delta]=-[C_\Delta,C_\Delta]+o(M).
\]
Their true nonzero leading constant is completely compensated when the full increment is assembled. This calibrates an actual signed long bank without any parity hypothesis, but it is an increment with the true prime signal canceled exactly and therefore supplies no lower for \(G=[P,P]\).


## 8. Exact redistribution caution for the unary principal

In the unary reconstruction of Section 6 fix the below-half function \(f=F(b)\), and on an actual numerical giant interval \(.5<a\le .5+\Delta\) set \(f=C_0\) for any fixed \(C_0\ge0\), keeping \(f(1)=1\). Full detector is still exactly \(P\), all original short coefficients are unchanged, and the genuine extended bank through \(.5+\Delta\) (fixed admissible \(\Delta>0\)) now has normalized one-arm principal \(2C_0\), bilateral \(4C_0^2M\). This freedom alone can create arbitrarily large genuinely calibrated short-accessible principal banks, so their magnitude cannot be used as guaranteed prime-pair credit.

There is an exact actually priced signed long partner for that freedom. Let \(\Delta f=1\) on the literal giant band \(.5<a\le .5+\Delta\), zero elsewhere, including at 1. On a true composite containing its unique giant \(p\) in that band, the full changed coefficient sum is \(\sum_{R\mid n/p}\mu(R)=0\), and it vanishes on every other row. Let \(S_\Delta\) be its actual contribution from \(\log_n Q\le .5+\Delta\); on each true row the remaining long change is exactly \(L_\Delta=-S_\Delta\), regardless of how long its numerical moduli are. The genuine short signed harmonic is the selected giant integral of Section 4. Thus for fixed \(\Delta\) the actual mixed signed bank \([L_\Delta,S_\Delta]/M\to-4\), and the long self-bank tends to \(+4\); these are exactly compensated, not evidence that \(G\) is positive. If instead \(\Delta=\eta/2\) on rough rows, the only selected divisor containing a giant that can enter the accessible band is that giant alone, and \(S_\Delta\) is exactly its nonnegative literal prime-factor indicator. The evaluated coefficient is then \(e^{-\gamma}\) on each arm, so the true mixed long bank is \(-e^{-2\gamma}M\) in the limit. This is a specific physical long cancellation, rather than an abstract parity countermodel.

# A fixed-power positive flat calibration and a disjoint 1.45742M one-prime budget

**GPT and ZL.** Use the exact [flat degree-five detector](../papers/gpt-zl-binary-flat-midpoint-favorable-middle/README.md) on its original squarefree target-unit rows with central weights, and fix one actual even target \(N\). Set \(a=.030\), \(S_a=S\,1_{P^->N^a}\). We prove the eventual lower
\[
 [P,S_a]>1.32248M .
 \tag{1}
\]
The result uses actual prime distribution below level \(1/2\), a moving linear sieve error charged against the **signed** divisor harmonic at its midpoint, and an absolute collar cost. With both tags in the earlier signed construction now constrained to ordinary angle at least .030, its independently directed true lower is \(0.13494M\), including the same adverse rank-eight payment as before. Consequently the remaining actual one-prime cross on \(P^->N^{.030}\) outside that **restricted** bank needs only the sufficient lower \(-1.45742M\) to prove eventual positivity. That lower remains open. No older overlapping bank is added, and nothing here changes the older \(H\)-normalized ledger.

## 1. Moving level, sharp midpoint accounting

Open the true high row \(n=dk\) with \(d,k\) both \(N^a\)-rough. Restrict \(v=\log d/L\le 1/2-1.001a\), reserving the discarded collar below. Relax squares and shared primes only on the actual rough rows at \(o(M)\) by divisor moments and true multiples (offending primes exceed \(N^a\)), and keep \(d\) a unit. For each divisor use the dimension-one sieve on \(k\) with exponent \(1/2-v-.0001a\); use the upper endpoint in each of finitely many \(v\)-cells, refine after taking \(N\to\infty\). The literal opposite prime is in \(p=N-dk\equiv N\bmod d\ell\), with every true modulus \(d\ell\le N^{1/2-.0001a}\). Weighted maximal prime BV pays the full combined discrepancy; modulus weights are divisor bounded. The radial polynomial variation is bounded; replacing \(\log n\) by \(L\) in this fixed-\(a\) model passage costs \(o(M)\). The actual density is \(1/(p-1)\) at an allowed small prime and no root at a target prime. The sieve main has density \((1+o(1))e^{-\gamma_{\rm E}}\mathfrak S(N)/(aL)\) and the reciprocal label factor is \((1+o(1))/d\).

Write \(\Delta=.0001\) and \(s=(1/2-v)/a-\Delta\). For the standard linear functions \(f,F\), use \(f\) for a positive Möbius coefficient and \(F\) for a negative one. The resulting exact signed lower coefficient is
\[
 \mu(d)\frac{F(s)+f(s)}2-|\mu(d)|\frac{F(s)-f(s)}2.
\]
The midpoint discrepancy from 1 therefore multiplies the **signed** harmonic, while only the half-gap multiplies the unsigned harmonic. For \(s\ge1\), \(F-f=2e^{\gamma_{\rm E}}\rho(s-1)/s\) and \(f\le1\le F\). The difference identity follows from the linear sieve delay equations and the Dickman initial conditions.

In the actual limiting rough divisor harmonics, the signed cumulative is \(\rho(v/a)\) (including the atom at 1 in the integer variable), and the unsigned density away from the atom is \(\omega(v/a)/a\). These are the ordinary prime-product Mertens integrals. For \(v/a\ge2\), \(\omega(v/a)<.568\): on \([2,3]\) its maximum solves \((u-1)\log(u-1)=1\), giving the value \(<.568\); the delay equation \((u\omega(u))'=\omega(u-1)\) propagates that upper. Everywhere \(\omega\le1\). Uniform absolute errors can be obtained by cell refinement; the atom at \(d=1\) is accounted for separately.

The normalized unsigned **full** gap in \(v/a\ge2\) is at most
\[
 .568\cdot40 a^2\int_1^\infty (s+\Delta)^3s^{-1}\rho(s-1)\,ds
 <182.5 a^2 .
\]
Indeed \(C(v)\le20(1/2-v)^3\), the integral is bounded by expanding its cubic numerator and using \(s\ge1\), and the Dickman moments give \(40e^{\gamma_{\rm E}}(4.5+6\Delta+3\Delta^2+\Delta^3)<321\). The first \(v/a<2\) costs less than \(10^{-6}\) in units \(M\), including its atom and any slack from the signed midpoint atom: here \(s\ge 14.666-\Delta\), \(\rho(s-1)\le1/13!\), and the unsigned continuous length is at most \(2a\). Thus the half-gap costs at most \(91.25a^2+10^{-6}\).

For the continuous signed midpoint error, use \(|(F+f)/2-1|\le(F-f)/2\); its normalized upper in absolute value is
\[
 20a^2\int_{1.001-\Delta}^{1/(2a)-\Delta}
 \frac{(s+\Delta)^3}{s}\rho(s-1)
        \big|\rho'(1/(2a)-s-\Delta)\big|\,ds <1.5a^2 .
\]
Split at \(u=1/(2a)-s-\Delta=5\). For \(u\ge5\), \(|\rho'(u)|=\rho(u-1)/u\le1/120\), giving an upper below \(1.338a^2\) with the preceding moment bound. For \(u<5\), \(s>11.66\), so \(\rho(s-1)\le1/10!\), \((s+\Delta)^3/s<279\), and \(\int|\rho'|\le1\). This part costs less than \(0.002a^2\). The atom was bounded above. Thus the model price is strictly below \(94 a^2+10^{-6}\).

## 2. Real collar and signed model

On the true omitted \(d\)-collar, \(1/2-1.001a<v\le1/2\), freeze \(d\) and use the actual two affine forms \(k,N-dk\). Sift \(k\) to \(N^{.030}\) and the opposite actual prime to \(N^{.08}\), with Selberg support radius \(N^{.20}\). The real progression scale \(X=N/d\gg \sqrt N\) is large enough. There are two distinct small roots except coincident target roots, and only the prime root above the common floor. Coefficient corrections are \(1+o(1)\) because \(d\) is \(N^a\)-rough. The product of local densities is \((1+o(1))e^{-2\gamma_{\rm E}}\mathfrak S(N)/(.08aL^2)\); the positive Selberg Euler measure has mean log divisor \(\le(.08+a+o(1))L\). Its restriction to divisors \(\le N^{.20}\) retains at least \(1-(.08+a)/.20-o(1)\) of the product, by Markov. Since \(e^{-2\gamma_{\rm E}}/(.08(1-.11/.20))<9\), the true **weighted** per-label upper is \(9M/(ad)\). Here the actual smooth radial integral occurs in the residue main; its bounded-variation error and the Selberg rounding \(O(N^{.40}L^C)\) summed over \(d\le\sqrt N\) are \(o(M)\). Consequently the collar cost is at most
\[
 9\cdot.568\cdot5(1.001)^4 a^2 M+o(M)<26a^2M+o(M).
\]
Only the signed reciprocal model is restored over this collar; its total variation is at most \(\rho(1/(2a)-1.001)\le1/15!\). Including the size of \(C\) there makes its cost negligible compared with the available strict constant slack.

For the full signed model integrate \(-C'\) against the Dickman measure:
\[
 -\frac{e^{-\gamma_{\rm E}}}{a}\int_0^{1/2}C'(v)\rho(v/a)\,dv
 \ \ge\ 60a-450a^2+1360a^3-1520a^4-10^{-8}.
\]
Indeed \(-C'(v)=60v-300v^2+480v^3-240v^4\). The normalized first four positive Dickman moments are \(1,3/2,17/6,19/3\), by differentiation of its Laplace transform. Extending the polynomial integral past \(v=1/2\) costs less than \(10^{-8}\) in absolute value: use \(\rho(u)\le1/\lfloor u\rfloor!\) and sum the degree-four polynomial bound over unit intervals from \(u\ge16\). The same factorial upper justifies the previous collar restoration margin. Subtracting \(186a^2+10^{-6}\) and \(26a^2\) proves the strict eventual bound (1) (the resulting constant exceeds \(1.32248\)).

## 3. Restricted disjoint certificate and exact complement

Repeat the [published signed two-tag certificate](fixed-even-flat-signed-two-tag-bank.md) with only the **lower tag cutoff** changed from .001 to .030 on both tags. All true prime sieve bounds, pointwise coefficients and payments of ranks seven and eight remain valid. Reoptimize within the identical finite list of candidates using its last, sharpened coefficients. The angular area is now the original clipped-square formula with \(l=.030\):
\[
 F_{c,l}(t)=\tfrac14[(t-2l)_+^2-2(t-c-l)_+^2+(t-2c)_+^2],
 \qquad \text{area}=F_{c,l}(B)-F_{c,l}(A),
\]
and zero when \(c\le l\). The exact grouped floors at \(10^{24}\) from consecutive 50-bin blocks (last 20 bins) are
\[
\begin{gathered}
 0,\ 0,\ 2700296815810225750249,\ 14971502100410489083553,\
 24948391000999832058889,\\
 31331317564674497484986,\ 32863662221750351881145,\
 19756715005601946091446,\ 7391075653286779913557,\
 982376018825613094655,\ 0.
\end{gathered}
\]
Their sum is \(134945336381359735358480\); 378 bins are positive, 291 have a nonzero rank-eight payment. This proves \(>0.13494M\) for the **reselected, .030-restricted** bank, not for an arbitrary part of the old bank. Equality at one possible prime tag \(N^a\) costs \(o(M)\) by true multiples and divisor moments, so the bank can be made wholly \(P^->N^a\).

Finally \(G_w=[P,S_a]+[P,R\,1_{P^->N^a}]\) exactly. Subtract the restricted bank from the latter cross, not the older bank at .001, and call the remaining signed quantity \(E_N^{(.03)}\). The two independent payments give \(G_w>1.45742M+E_N^{(.03)}\) at each sufficiently large fixed even target. This tightens a sufficient residual threshold, not an established bound on its signed remainder. It also gives a genuine positive low band after subtracting the \(o(M)\) cross from \(P^->\exp(L^{3/4})\), but that positive low band must not be added a second time to (1).


For comparison, the same estimates at \(a=.001\) give \(>0.05943M\), wholly disjoint from the **unrestricted** \(0.28910M\) bank apart from the negligible equality boundary. In the small-angular and midpoint tails \(1/(2a)\) is larger, so the factorial tail estimates only improve; the collar Euler retained proportion is larger as well. This is an alternative disjoint budget, not an increment to the .030 budget.

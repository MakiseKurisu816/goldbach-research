# Shallow true prime sieving repays the flat midpoint collar

**GPT and ZL.** On the same actual native fixed even \(N\) and original flat kernel, the [least-prime strip calibration](fixed-even-flat-intermediate-least-prime-strip.md) can use a much shallower **upper** sieve when the opened divisor approaches the square-root boundary. No prime or composite sign is modeled in that region. This proves
\[
 [P,S_{.055}]>1.87750M,\qquad [P,S_{.0725}]>1.98678M
\]
at each sufficiently large fixed even target. Here \(S_a=S1_{P^->N^a}\). The .055 improvement keeps the previously defined \(E_N^{(.055)}\) and its bank physically unchanged. It improves the sufficient residual lower on that **same** exterior from \(-1.82385M\) to \(-1.93422M\), not the actual bound on it.

## 1. Use a weaker real sift for the negative coefficients near the midpoint

Freeze the real rough divisor \(d\) as in the preceding proof, with \(v=\log d/L\), \(\Delta=1/10000\), and \(s=(.5-v)/a-\Delta\). On \(s\ge1\) use the same two actual linear-sieve estimates. On \(\Delta\le s<1\) the actual extension is
\[
             f_{\rm eff}(s)=0,\qquad F_{\rm eff}(s)=2e^\gamma/s.
\]
In fact lower-bound the actual rough-cofactor count by zero. For its upper, every true \(N^a\)-rough cofactor survives the weaker floor \(N^{as/2}\). Use level \(N^{as}\), with sieve parameter 2 and \(F(2)=e^\gamma\); its local density prefactor is twice the original one divided by \(s\). This yields exactly the asserted effective upper after normalization by the original \(N^a\)-rough prefactor. All actual prime moduli remain at most \(N^{.5-\Delta a}\). At fixed mesh, choose the level from the upper endpoint of each \(v\)-cell. Prime BV controls the combined divisor-bounded remainder; pass to fine cells after taking \(N\to\infty\). This is an inequality from the true arithmetic, not an extrapolation of the usual asymptotic or a model for rows with \(s<1\).

The midpoint coefficient still lies within the half-gap of 1, because \(f_{\rm eff}\le1\le F_{\rm eff}\). The half-gap in normalized sieve units is \(e^\gamma r(s)/s\), where \(r(s)=1\) for \(0<s\le1\) and \(r(s)=\rho(s-1)\) for \(s>1\). Now only \(v>.5-2\Delta a\) needs the absolute two-real-form Selberg collar price. Sift \(k\) to \(N^a\), the prime to \(N^{.08}\), radius \(N^{.24}\). For both selected \(a\) the earlier Markov proof gives at most \(15M/(ad)\) per label, with total rounding \(o(M)\). Thus the collar price is bounded by \(75(2\Delta)^4a^2M+o(M)\), using \(\omega\le1\) and the cubic \(C(v)\le20(.5-v)^3\). The signed model collar costs at most \(20(2\Delta)^3a^2 \rho(1/(2a)-2\Delta)M\). The logarithmic radial variation and cleanup remain as in the original proof.

## 2. Directed numerical enclosure

Set \(A=1/(2a)\), \(C(v)=20(.5-v)^3-48(.5-v)^5\) for \(0\le v\le.5\), and \(h=10^{-4}\). The unsigned half-gap and continuous signed midpoint prices are respectively bounded by
\[
 \int_1^{A-2\Delta} \frac{C(au)}{a}\frac{r(A-u-\Delta)}{A-u-\Delta}\omega(u)\,du,\quad
 \int_1^{A-2\Delta} \frac{C(au)}{a}\frac{r(A-u-\Delta)}{A-u-\Delta}
       \frac{\rho(u-1)}{u}\,du .
\]
For the atom the price is at most \(\rho(A-1-\Delta)/(a(A-\Delta))\). The coordinate \(u\) is the genuine ordinary divisor angle divided by \(a\). For the integral bounds use \(1/u\) in place of \(\omega(u)\) for \(1\le u<2\) and .568 afterward.

Here is a complete outward rule for reproducing the Dickman enclosure. In \(Q=10^{24}\) ticks let \(L_j=U_j=Q\) for \(0\le j\le10^4\). For \(j>10^4\), apply the delay equation over one grid interval and use the monotone integrand:
\[
 U_j=\min\left(\left\lceil Q/\lfloor j/10^4\rfloor!\right\rceil,\
  U_{j-1}-\left\lfloor L_{j-10^4}/j\right\rfloor\right),\quad
 L_j=\max\left(0,L_{j-1}-\left\lceil U_{j-10^4-1}/(j-1)\right\rceil\right).
\]
Between gridpoints use \(U_{\lfloor u/h\rfloor}/Q\) for an upper. Integrate by full cells \([u,u+h]\) with left endpoint \(1\le u<A-2\Delta\), using \(C(au)\), \(1/u\), and the upper \(\rho(u-1)\) at the left endpoint, and the upper \(r(s)\) and \(1/s\) at \(s=A-(u+h)-\Delta>0\). The last enlarged cell gives a valid upper. Round each contribution up in ticks. For the polynomial tail beyond \(A\), use the same grid through 20 with upper \(240b(1+b)(b-.5)^2\rho(u)\) on a cell with \(b=a(u+h)\); the unit interval beginning at 20 and its tail are at most \(2\cdot240(21a)(1+21a)(21a-.5)^2/20!\).

Outward prices in ticks are:
| \(a\) | unsigned half-gap | signed midpoint | atom | polynomial tail | signed model collar | actual collar |
|---:|---:|---:|---:|---:|---:|---:|
| .055 | 273188943201794789490915 | 361469546997700072701 | 49603720244097288247 | 932511765191385350 | 1333775 | 363000000 |
| .0725 | 456155463177774860510709 | 17605807597843791973033 | 237778624888984513946 | 171001443328364798282 | 87795614 | 630750000 |

Subtract these from the exact moment polynomial \(60a-450a^2+1360a^3-1520a^4\). This yields the two strict stated bounds after the inherited \(o(M)\). The actual strip with least prime in \((N^{.030},N^{.0725}]\) consequently has lower \(>.44828M\), using the unchanged .030 upper \(1.53850M\). This strip is an alternative to the high .055 partition, not a second credit. On the .055 partition we only replace its calibration; keep the same disjoint .055 bank \(>.05672M\). Thus \(G_w>1.93422M+E_N^{(.055)}\). The [actual low-rank mean](fixed-even-flat-low-rank-mean-obstruction.md) is more negative still, by more than .01230M in that mean comparison. Neither an all-rank pointwise exterior estimate nor Goldbach follows.

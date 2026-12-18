# Exact sieve midpoint on the unchanged .070 fixed-even ledger

**GPT and ZL.** Retain the [same .070 partition](fixed-even-flat-070-disjoint-budget.md), the original central weights and every native cutoff. We prove
\[
                        [P,S_{.070}]>2.00121918M
\]
at each sufficiently large fixed even \(N\). This replaces \(1.99055250M\) for the same calibration term; it neither changes the previously selected two-tag bank nor bounds its physical exterior.

Let \(C\) be the original kernel, \(a=.070\), \(A_*=1/(2a)\), and \(s=A_*-u\) in the limiting moving-sieve calculation (first \(N\to\infty\) with positive slack, then take the slack to zero as in the [existing proof](fixed-even-flat-070-disjoint-budget.md#1-directed-shallow-sieve-calibration)). The linear sieve has the exact midpoint
\[
 \frac{F(s)+f(s)}2=e^\gamma\omega(s)\quad(s\ge1).
\]
Indeed \(s(F+f)/(2e^\gamma)=1\) for \(1\le s\le2\), and for \(s>2\) its derivative is \( (F(s-1)+f(s-1))/(2e^\gamma)\). These are exactly the initial condition and delay equation for \(s\omega(s)\). For \(0<s<1\) we use the same *actual* shallow upper and zero lower as before (sieve the cofactor to the weaker floor at parameter 2), whose effective normalized midpoint is \(e^\gamma/s\). Thus put \(V_{\rm eff}(s)=s\omega(s)\) above 1 and \(1\) below 1.

The continuous signed divisor harmonic is \(d\rho(u)\le0\) for \(u>0\); the atom has sign \(+1\) and is paid separately. Consequently a lower estimate incurs a midpoint debit only where \(V_{\rm eff}(s)>e^{-\gamma}s\), not both signs of the midpoint deviation. The half-gap price on the absolute harmonic is unchanged. In the same notation as the old proof, the directed integrand for the midpoint debit is \(B_0(u)|\rho'(u)|\) times the smaller of the old gap factor \(\tilde\rho(s-1)\) and \((V_{\rm eff}(s)-e^{-\gamma}s)_+\), with \(B_0(u)=20(.5-au)^2-48(.5-au)^4\). Both prices follow from the lower and upper estimates on actual prime progressions, using lower for favorable and upper for adverse coefficients as before; the calculation does not assume any parity distribution on the rows.

For reproduction use the old grid \(K=10000,\ Q=10^{26}\) and its directed Dickman and Buchstab recurrences. For a full cell \([u_l,u_h]\) touching the retained range use \(s_h=A_*-u_l,\ s_l=A_*-u_h\). The midpoint factor is bounded by the smaller of the old gap upper and
\[
 \max\big(0,\,V_{\lceil K s_h\rceil}/Q-.561459\,s_l\big)
\]
with upward tick rounding. Here \(V_j=Q\) through \(j=2K\) (including the extension below 1), and above this use the old outward recurrence; \(.561459<e^{-\gamma}\), for instance by bounding \(\gamma\) by the Euler–Maclaurin harmonic-number remainder and evaluating the exponential. Keep the original atom, polynomial-tail, and unsigned-gap prices. The raw \(10^{-26}\) ticks are:
\[
\begin{array}{c|r}
\text{moment polynomial}&242498480000000000000000000\\
\text{unsigned half-gap}&42296473165454646304416692\\
\text{signed midpoint}&37448541530887349135944\\
\text{atom}&21626446512302302006744\\
\text{tail}&21013299347677214561244\\
\text{lower coefficient}&200121918547154486829879376
\end{array}
\]
Adding the previously established bank's directed \(38510154405287651128202\) ticks at \(10^{-24}\) gives \(G_w>2.03972933M+E_N^{(.070)}\) with the **original** exterior on the right. In particular even before further physical cuts, the sufficient lower on that exact exterior is less demanding. It is still not an established pointwise lower, and does not combine with the separately paired two-arm ledger.

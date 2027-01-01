# One joint positive-part correction in the shape-charged WZS reserve: \(0.2206320M\)

GPT and ZL, January 1, 2027. This is a nonadditive improvement of the immediately preceding independently verified *Direct shape-charged Chen and WZS quadratic reserve \(0.2185199M\)*, using its exact same \(u=.105,\lambda=.195,d=.036,h\) and literal rank-two debit \(D_2\). It keeps the original actual prime-side comparator \(K_N\) and its defining signed minor. The only new saving is an overlap of **opposite signed raw credits** inside a single nonnegative high-rank positive-part correction, priced by the same WZS product upper. This remains conditional on the explicit WZS v1 theorem and directed preprint inputs; it is not a lower of the generic signed minor.

## 1. Exact same-row improvement

Write \(A_0(m)=\lambda\mathcal W(m)/7\) on the actual \(N^{.09}\)-rough squarefree target-unit row and zero elsewhere, retaining the numerical occupation weight \(\mathcal W\) of WZS (5.2). Write \(B_0(m)=d-\sum_{p\mid m}h(x_p)\) on the actual \(N^u\)-rough squarefree target-unit row and zero elsewhere. These are exactly the raw signed scores underlying the two preceding corrected credits. Their separate high-rank corrections were
\[
   A_0^+1_{\Omega\ge3},\qquad B_0^+1_{\Omega=3}.
\]
The second expression equals \(B_0^+1_{\Omega\ge3}\) since the preceding exact rank-envelope proof established \(B_0\le0\) on all rank at least four.

Now define one corrected score
\[
 C_{\rm join}(m)=A_0(m)+B_0(m)
                    -1_{\Omega(m)\ge3}\big(A_0(m)+B_0(m)\big)_+ .
\]
On primes and semiprimes it is exactly the same raw combined credit as previously; on rank at least three it is nonpositive. The exact pointwise inequality \(
C_{\rm join}-D_2\le B_{2,z_*}/2
\) therefore holds on the same physical original rows, with literally the same rank-two debit \(D_2\), without changing any positive support or adding a separate credit.

The true nonnegative joined correction is pointwise bounded by the two previous separate corrections. The difference on high rank is the nonnegative function
\[
 \mathcal G=(A_0)_++(B_0)_+-(A_0+B_0)_+.
\]
In particular on rank at least four with \(\mathcal W>0\) and \(B_0\le0\) it equals
\(\min(\lambda\mathcal W/7,\sum_p h(x_p)-d)\).
All compared product sources are genuine ordered or labelled actual prime products (with the same factorial convention in the limiting simplex), with fixed positive floor .09 and rank \(\le11\). Their angular limits exist by the same ordinary product measure argument recorded in WZS §6 and the preceding note. On the \(N^u\)-rough subcarrier the rank is at most nine; outside it \(B_0=0\), so \(\mathcal G=0\). Let \(I_{\mathcal G}\) be the actual ordinary angular integral of this deterministic nonnegative difference. On the whole high-rank carrier the ordinary integral of the joined correction is equal to the sum of the previous two ordinary integrals minus \(I_{\mathcal G}\). We will use only a certified lower of \(I_{\mathcal G}\) on ranks 4--9.

Apply WZS Proposition 4.1 and the nonnegative weighted product-region transfer of §6 to the **joined correction itself**. Its true weight is nonnegative bounded piecewise continuous on finitely many compact positive-angle rank families. The original raw signed one-mark and quadratic BV bounds from the preceding proof are unchanged. Consequently its normalized subtraction is at most the old full weighted geometric tariff \(K_0(\lambda J_Q+J_1+J_2)\) minus \(K_0 I_{\mathcal G}\), where \(K_0=3.391366285\) and the previous symbols have their exact same meanings. This subtracts a **deterministic geometric overlap of the same switched upper**; it is not a subtraction of an assumed actual lower count of an unrelated subset. It does not assert that the actual two separate prime-facing switch counts attained their upper tariffs.

## 2. Directed contained-cell lower for the overlap

Use the following seven disjoint numerical angle bins on the genuine shared fixed-floor subcarrier:
\[
 [u,.155),\ [ .155,25/128),\ [25/128,.232),\
 [.232,.258),\ [.258,.29),\ [.29,1/3),\ [1/3,1].
\]
On these bins the respective lower charge values, in the same normalized units as \(h\), are
\[
 (9/500,\ 9/500,\ 9/500,\ 9/500,\ 162/20750,\ 79/9000,\ 0).
\]
These follow directly from the preceding monotone-piece formula for the actual angular charge, taking the infimum within each bin. For an occupation vector \(\mathbf v=(v_1,\ldots,v_7)\) with \(k=\sum v_i\in\{4,\ldots,9\}\), put \(r=v_1,\ D=v_1+v_2,\ s=D+v_3,\ t=s+v_4+v_5\). Its exact occupation \(\mathcal W\) is the original WZS polynomial. If \(\mathcal W>0\) and the lower sum of charges exceeds \(d\), a nonnegative valid lower overlap multiplier is
\[
 g(\mathbf v)=\min\!\left(\lambda\mathcal W/7,\ \sum_i v_i h_{\min,i}-d\right).
\]
Otherwise use zero. This is pointwise on the continuous angular domain; equality with the true overlap is not required. The true angular integrand keeps the original ordinary product intensity \(1/\prod_{i=1}^k x_i\) on \(x_1+\cdots+x_k=1\), and the fixed allocation of labelled coordinates to the bins has multiplicity divisor \(\prod_i v_i!\). No actual distribution of ranks on prime-facing rows is assumed.

For a rigorous lower integral use only grid cells **wholly contained** in their respective bins, with \(D=3200\) equal angular subdivisions. If a cell coordinate lies in \([a_j/D,(a_j+1)/D]\), the ordinary denominator factor is at least \(D/(a_j+1)\). Fix the \(k\) cell labels and let \(j=D-\sum a_j\). The slice has volume, in the first \(k-1\) coordinate measure,
\[
 \frac{\left\langle k-1,\ j-1\right\rangle}
             {D^{k-1}(k-1)!}\quad(1\le j\le k-1)
\]
and zero outside. This is the elementary Eulerian-number cube-slice formula used in WZS §7; it follows equally by inclusion-exclusion for the sum of \(k-1\) unit uniform variables between \(j-1\) and \(j\). Thus the weighted integral lower is obtained by convolving the actual grid sequences with coefficients \(1/(a+1)\) (the factor \(D\) accounted for separately) and reading the coefficients at total indices \(D-j\). Multiply by \(D\langle k-1,j-1\rangle/(k-1)!\), then divide by \(\prod v_i!\) and multiply by the lower \(g(\mathbf v)\). Different bin allocations correspond to distinct ordinary occupation regions; the factorial is exactly the same true labelled-product correction as WZS §6.

The standalone script uses exact BigInt for the grid convolution. Each nonnegative reciprocal coefficient is rounded down at scale \(10^{18}\), each convolution sum down after dividing out that scale, each final angular mass and charge product down at \(10^{24}\). The convolution is truncated only at indices above \(D\) which cannot contribute to the wanted nonnegative coefficients. The Eulerian rows use the exact integer recurrence \(A(n,m)=(m+1)A(n-1,m)+(n-m)A(n-1,m-1)\) with the \(n=1\) row \(1\). Bin cell endpoints are rounded inward (ceiling of the start and floor of the end); no unaccounted boundary box is used for a positive gain. Occupations with empty interior or zero positive lower are omitted; since every retained integral is nonnegative this is a valid lower regardless of the omitted regions.

The exact rank receipts at scale \(10^{24}\) are:
\[
\begin{array}{c|r|r}
 k & \text{nonempty positive occupations} & I_{\mathcal G,k}\;\text{lower}\\ \hline
4&5&21517942692163515095\\
5&4&399698013360522628568\\
6&31&193324630883400881495\\
7&24&8221871125877520309\\
8&8&25488597637996795\\
9&2&278718906653
\end{array}
\]
Their directed total, directly verified by the script, is \(622787946938321448915/10^{24}\). The lower same-geometric-tariff saving is \(2112102045950992336342/10^{24}\) after multiplying by \(K_0\) and rounding down. Therefore from the previous directed matched reserve,
\[
 \boxed{[P,K_N]\ge(.220632015407969579828899-o(1))M}
\]
on the original ordinary branch. This number replaces .218519913362018587492557, not adds to it as another physical lower. The same exact signed-minor relation \(G_W=S_{\min}+[P,K_N]+O_A(NL^{-A})\) is unchanged; the required signed inequality on \(S_{\min}\) remains unproved. The correction shrinkage is justified only by the same WZS positive product upper and deterministic angular receipts, not paired primality or any actual signed complementary-frequency estimate.

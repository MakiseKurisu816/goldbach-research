# A widened actual middle window for the two-free-cofactor parity decomposition

**GPT and ZL.** This concerns literal Möbius correlations at each fixed even target, in the degree-seven midpoint decomposition. We remove the entire middle square through exponent .512 and shorten all three actual mixed arms. The remaining long square and mixed terms are not signed here; no Goldbach lower bound follows.

Keep \(B=w\,1_{\rm sqfree,(n,N)=1,\ P^-(n)>N^a}\), \(Y=\mu B\), the actual prime array \(P\), \(M,H\) and \(c_a=e^{-\gamma_{\mathrm E}}/a\) in the [earlier marked comparison](../gpt-zl-binary-marked-mobius-moving-target-cancellation/README.md). Fix \(0<\epsilon<.01\), and then fix small \(a\) before \(N\to\infty\). Write \(D_0=N^{1/2-\epsilon}\). For a literal squarefree native high \(n\) use the actual \(u(n)=\sqrt n\).

## 1. Exact opening and the short deletion

Let \(M_u=\mu\,1_{n\le u}\) as an arithmetic function at a fixed \(u\). Then \(\mu=M_u+\mu*(\delta_1-1*M_u)\), because \(\mu*1=\delta_1\). The second parenthesis vanishes on \(t\le u\), and \(M_u(n)=0\) for \(n>u\). Evaluating it at each actual \(u(n)\), with \(\delta_1(t)=0\) for \(t>u\), gives
\[
 \mu(n)=-\sum_{\substack{r b s=n\\r\le \sqrt n,\ s<\sqrt n}}\mu(r)\mu(s).
 \tag{1}
\]
Indeed the second condition is exactly \(r b=n/s>\sqrt n\). Neither \(r=\sqrt n\) nor \(s=\sqrt n\) is possible on squarefree central \(n\). In particular \(b=1\) never occurs, since then \(r s<n\). These are literal integer factorizations, with every variable squarefree and pairwise coprime.

Separate the exact terms with \(d=r s\le D_0\) into a weighted physical array \(T\). On the central support each of \(r,s\le d\le D_0<\sqrt n\); all \(2^{\omega(d)}\) assignments of the distinct primes of \(d\) to \(r,s\) occur. Thus
\[
 T(n)=-B(n)\sum_{\substack{d\mid n\\d\le D_0}}2^{\omega(d)}\mu(d).
\]
For every fixed \(A>0\), as \(a\downarrow0\) after taking \(N\to\infty\), one has
\[
 [T,P],\ [T,Y],\ [T,T]=O_{\epsilon,A}(a^A H)+o_N(H).
 \tag{2}
\]
The precise meaning is a bound by \(C_{\epsilon,A}a^A H+o_{N\to\infty}(H)\), with \(a\) fixed in the latter error. No summands have been inserted or removed from the original \(\mu(n)\) weights except via (1).

Choose fundamental-sieve level \(D_{\mathrm s}=N^{\epsilon/10}\). The true product \(n=d b\) with \(d\) fixed is sifted on the free \(b\); for the other arm use the actual \(P\), \(Y\) or another \(d'\). All literal \(d,d'\) are \(N^a\)-rough target units, and the signed coefficients have absolute harmonic sum
\(\ll\prod_{N^a<p\le N}(1+2/p)\ll a^{-2}\).
The nonnegative DHR fundamental gap at the fixed level is exponentially small in \(\epsilon/a\) relative to the corresponding density for each row, plus the literal affine-lattice rounding. Bound the signed coefficient errors by this positive gap before any signed use. The factors at primes dividing \(N\) are the real one-root factors in the joint rough lattice. The usual large-square and large target-prime cleanup costs \(o_N(H)\), by the usual elementary large-square and large target-prime count, even with these divisor-power weights.

For \([T,P]\), literal reduced primes lie in a progression of modulus \(d v\), \(v\le D_{\mathrm s}\), comfortably below \(\sqrt N\). Weighted maximal BV for true primes gives arbitrary log precision. The one-dimensional rough sieve main is \(c_a\mathfrak S(N)/L\) times the actual weighted prime source and the signed harmonic \(d\) sum, divided by the radial normalization as usual. For \([T,Y]\) use the following genuine one-arm Möbius distribution argument, with no cutoff collar. On a literal joint sieve tuple \(u v=\ell\le D_{\mathrm s}\), \(u\mid n\) on the Möbius arm and \(v\mid b\) on the short-divisor arm. Incompatible tuples at target primes are removed by the exact unit condition; the positive fundamental gap still used the actual coincident roots before removing these terms. Open \(\mu(n)1_{(n,N)=1}\) with \(n=u h k\) and \(h\mid(uN)^\infty\), retaining \(h\le N^{\epsilon/10}\). The \(k\)-interval has size at least \(N^{1-\epsilon/5}\); the reduced modulus \(d v\le N^{1/2-9\epsilon/10}\) lies below its square root by a fixed power. For each \(u,h\) the split \(d,v\) from the modulus is unique because \(d\) is \(N^a\)-rough and \(v\) is \(N^a\)-smooth. Classical weighted maximal BV for \(\mu(k)\) and restricted Mertens for the coprime principal term therefore pay all the retained discrepancies. The \(h\)-tail reciprocal is \(N^{-\epsilon/100+o(1)}\) by Rankin exponent \(1/10\), retaining the exact denominator \(d v\) in the main bound; its \(+1\) rounding has only \(N^{o(1)}\) possible \(h\) at each \(u,d,v\), by Euler compression of the divisors of \((uN)^\infty\). Hence the full \([T,Y]\) error is exponentially small in \(\epsilon/a\) apart from \(o_N(H)\); there is no Möbius main.

For \([T,T]\) freeze both actual literal divisors, giving \(d b+d' b'=N\). If \(d,d'\) share a prime the native row is impossible, since that prime would divide \(N\). The rounding of all joint DHR residues is \(N^{1-2\epsilon+\epsilon/10+o(1)}=o(H)\). The exact zero-mode density is \(V_2=(1+o_N(1)) e^{-2\gamma_{\mathrm E}}\mathfrak S(N)/(aL)^2\) times the continuous physical volume and reciprocal factor \(1/(d d')\). The shared-prime exclusion can be dropped in this harmonic main alone: \(\sum_{p>N^a}p^{-2}\) times fixed-\(a\) reciprocal divisor factors makes the error \(o_N(H)\). The two signed sums therefore multiply.

Here is a rigorous common harmonic estimate for both zero modes. The limiting signed harmonic measure of one \(N^a\)-rough squarefree integer weighted by its Möbius sign is a finite Stieltjes measure on each compact log-angle vector range, with cumulative \(m_a(v)=\rho(v/a)\) and atom \(1\) at zero. Prime Mertens and the negligible repeated prime diagonals prove it exactly as in the degree-seven low-mark proof. Since \(2^{\omega(d)}\mu(d)\) counts the two independent signed divisor labels of a squarefree \(d\), its cumulative at \(v=1/2-\epsilon\) is
\[
 G_{a,2}(v)=\int_{[0,v]}m_a(v-t)\,dm_a(t)
           =m_a(v)+\int_0^v m_a(v-t)m_a'(t)\,dt.
\]
The integral is absolutely bounded by \(2m_a(v/2)\): split at \(v/2\), use \(m_a\) positive and decreasing, and use the variation of \(m_a\) on the second half. Consequently \(|G_{a,2}(v)|\le3\rho(v/(2a))\), inverse factorial as \(a\downarrow0\). Thus the \([T,P]\) main is \(-c_aG_{a,2}(v)M\) and the \([T,T]\) main is \(c_a^2 G_{a,2}(v)^2 M\), up to exponentially small in \(\epsilon/a\) gate errors and \(o_N(H)\); both prove (2).


## 2. Simultaneous wider cap schedule and its exact native support

Use the definitions above with the same \(D_0=N^{1/2-\epsilon}\), but split the actual intermediate mark \(d=rs\) into three disjoint arrays:
\[
\begin{array}{c|c|c|c}
i & \text{mark interval for }V_i & q_i\text{ (upper exponent)} & b_i\text{ (opposite roughness)}\\ \hline
1 &(D_0,N^{.504}] &.504&.008\\
2 &(N^{.504},N^{.508}] &.508&.004\\
3 &(N^{.508},N^{.512}] &.512&.0005 .
\end{array}
\]
Let \(U_*=Y_a-T-V_1-V_2-V_3\), literally the terms of the same \(-\sum\mu(r)\mu(s)\) on the same native squarefree target-unit support with \(rs>N^{.512}\). Fix \(0<a<.0005\) sufficiently small. For every fixed \(A>0\) simultaneously,
\[
\boxed{\quad
[Y_a,Y_a]=[U_*,U_*]+2\sum_{i=1}^{3}[Y_{b_i},V_i]
              +O_{\epsilon,A}(a^A H)+o_{N;a,\epsilon}(H).\quad}       \tag{D}
\]
The \(b_i\)'s are fixed positive numbers, not functions of \(N\). The order of limits is the same as before. This is a signed identity up to the small errors, not a bound on the sign of the surviving terms.

**Uniform harmonic and actual root-freeze.** For every interval in the table the frozen coefficient \(\lambda_{d,i}\) is precisely the signed sum of \(-\mu(r)\mu(s)\) over the fixed inequalities \(r,s<N^{1/2}\), with literal \((d,N)=1\), \(d\) squarefree and \(N^a\)-rough. Its harmonic sum has limiting size \(O_{\epsilon,A}(a^A)+o_N(1)\): write it as a difference of two cumulative two-fold Stieltjes harmonics at the ends of the interval. In each cumulative use \(|G_{a,2}(v)|\le3\rho(v/(2a))\); deleting angles \(>.5\) costs at most \(2\rho(.5/a)\), using positivity and the monotone Stieltjes variation on the high angle of exactly the affected arm. Target-unit deletions change the harmonic by \(o_N(1)\) at every fixed \(a\) by \(\sum_{p\mid N,p>N^a}1/p=o(1)\). The coefficient is \(O_a(1)\) and has absolute harmonic \(\ll a^{-2}\). The true root-cut differences for \(V_i\) are covered in absolute value by choosing \(r\) or \(s\) in a fixed relative interval around \(N^{1/2}\), with genuine rough harmonic \(O_a(L^{-1})\). Across a marked array paired with \(Y_a\), the true Selberg upper for the two forms on each such lattice is \(O_a(H/d)\) including negligible aggregate rounding. Between two marked arrays, keep both free-cofactor roughness gates in the positive-array fundamental-sieve and Poisson estimate below. For the collar array its unsigned reciprocal mass is \(O_a(L^{-1})\), so the normalized joint upper is \(O_a(H/L)+o_N(H)\). Neither replacement assumes cancellation in the root collar. Imperfect squarefree or large target-unit rows in free factors cost \(O_a(N^{1-a+o(1)})\) on the physical line by the divisor bound and the fact that any offending prime exceeds \(N^a\).

**All central central and short-central crosses, including \(i\ne j\).** One uniform argument handles two fixed marked arrays of caps at most \(.512\); it applies to \(T\) as well. First freeze the four individual boundaries as above. For fixed marks \(d,e\) the equations are \(n=dx\), \(N-n=ey\), with the genuine free \(x,y\) both \(N^a\)-rough. A shared prime of \(d,e\) would be a target divisor, so the marks are coprime. Open the joint rough condition on \(x,y\) with the usual positive upper and lower fundamental-sieve weights on squarefree labels \(\ell\le N^\gamma\), \(\gamma=.00005\). At a prime \(p\le N^a\) the forbidden native roots are \(n=0,N\bmod p\); they coincide when \(p\mid N\), and that root is used only once. Since \(d,e\) are \(N^a\)-rough, every compatible individual placement of \(\ell\) splits it into coprime \(v,v'\) on the two arms, giving
\(n\equiv0\bmod dv\), \(n\equiv N\bmod ev'\).
There are \(N^{\gamma+o(1)}\) total placements even with the at-most-two root choices per prime. For each placement, \(dv\) and \(ev'\) are coprime; the original free-factor unit conditions at small primes are automatic where roughness is exact. The normalized zero mode is the true dimension-two singular factor \(V_2\) times \(1/(de)\) and the physical radial volume; the fundamental gap between upper and lower costs \(a^{-O(1)}\exp(-c_0\gamma/a)H+o_N(H)\) after the absolute harmonic weights. For signed arrays compare against that positive fundamental gap before assigning signs. Any common-mark exclusion in the zero mode costs \(o_N(H)\) by \(\sum_{p>N^a}p^{-2}\).

Here is the nonzero estimate, independent of the two exact mark intervals and the choice of signs. Dyadically place \(dv\asymp D\), \(ev'\asymp E\). Poisson in \(n\) gives the inverse phase \(e_{ev'}(hN\,\overline{dv})\), prefactor \(N/(dv\,ev')\), and transform \(\widehat W(hN/(dv\,ev'))\), with \(W(t)=w(t)w(1-t)\). Frequencies \(|h|>N^\tau DE/N\) cost arbitrary fixed powers by uniform Schwartz decay, including when the retained nonzero interval is empty. On the retained interval the Bettin–Chandee numerator factor is bounded by \(N^{O(\tau)}\). The smooth transform separates without altering the \(\ell^2\) sizes: expand the smooth multiplier as a Fourier series in \(\log(dv/D)+\log(ev'/E)\), after a fixed compact extension containing the dyadic range. Derivatives of \(\widehat W(e^{-s}hN/(DE))\) in \(s\) are uniformly bounded in \(h\), so the Fourier coefficients, allowed to depend on \(h\), decay arbitrarily in the Fourier series index uniformly. The separated phases on \(dv,ev'\) have modulus one. The three \(\ell^2\) sizes are therefore \(\ll_a\sqrt D,\sqrt E,\sqrt{N^\tau DE/N}\) up to the rapidly summable Fourier coefficients. In particular a hard cutoff in either sign array is retained exactly and does not cost a smoothing power.

Writing \(D=N^{x+o(1)},E=N^{y+o(1)}\), the two [Bettin–Chandee](https://arxiv.org/abs/1502.00769) braces after the Poisson prefactor are
\[
N^{.15+.7(x+y)+.25\max(x,y)+O(\tau+\epsilon_{\rm BC})},
\qquad N^{.875(x+y)+.125\max(x,y)+O(\tau+\epsilon_{\rm BC})}.
\]
Before adding sieve-label losses their respective exponents for cap \(.512\) are \(.9948,.9600\); replacing both \(x,y\) by \(.512+\gamma\) and summing all placements adds at most \(2.65\gamma\) and \(2.875\gamma\), respectively. Both are strict power savings. The same uniform argument, with the positive collar array in place of one signed array and with both roughness gates retained, gives the upper for the root collar used above. All usual squarefree and support exclusions on the genuine lattice have already been accounted for and are not applied to a separated term after Poisson. Consequently the actual sums \([V_i,V_j]\) for every ordered \(1\le i,j\le3\), and \([T,V_i]\) for every \(i\), are \(O_{\epsilon,A}(a^A H)+o_N(H)\): their signed zero main factors as the product of the two exponentially small frozen harmonic sums. No mixed central-central term is omitted.

**Three separate marked dispersion estimates.** Apply the [marked moving-target comparison](../gpt-zl-binary-marked-mobius-moving-target-cancellation/README.md) for \([Y_a-Y_{b_i},V_i]\), choosing the common level exponent \(\gamma=.00005\). The proof of the nonzero dispersion estimate there, with its cap bounds left symbolic, depends on the upper mark and opposite prime exponents only through \(1.95(q_i+b_i)+7.2\gamma\). The three strict margins relative to length \(N/P_0\), including the sieve placement costs but before the frequency overshoot and BC epsilon, are respectively
\[
1-1.95(.504+.008)-7.2\gamma=.00124,\quad
1-1.95(.508+.004)-7.2\gamma=.00124,\quad
1-1.95(.512+.0005)-7.2\gamma=.000265.
\]
Choose the small positive Fourier cutoff and BC epsilon so their total exponent loss is below \(10^{-4}\). The same-mark diagonal, actual common-gcd zero mismatch, and exact harmonic and fundamental gaps use only the lower marker bound \(N^a\) and still give the claimed savings, for every fixed \(a>0\). Single-modulus terms remain negligible since \(N/P_0\) is power larger than \(N^{q_i+2\gamma}\). Thus all three \([Y_a-Y_{b_i},V_i]\) are \(O_{\epsilon,A}(a^A H)+o_N(H)\).

Finally expand \(Y_a=T+\sum_iV_i+U_*\). The already proved \([T,Y_a]\) and \([T,T]\) permit removing every occurrence of \(T\) in the square; all nine central products above are small. Each remaining \([U_*,V_i]\) equals \([Y_a,V_i]\) up to these same small errors and hence can be replaced by \([Y_{b_i},V_i]\). This proves (D) without dropping any intersection. In the true long–long component both free cofactors are \(>N^a\) and \(\ll_w N^{.488}\), and all four signed individual factors are \(>N^{.012}\) (each individual \(r,s\le\sqrt n\) or \(\sqrt{N-n}\)). In retained mixed component \(i\) the actual opposite Möbius row has no prime factor at most \(N^{b_i}\); consequently its rank is at most \(125,250,2000\), respectively (these are safe inclusive bounds). The literal marks on its \(V_i\) arm retain their exact prescribed bands and the exact physical half-cut. Neither the remaining \([U_*,U_*]\) nor prime–Möbius correlation gets a sign estimate from this result.

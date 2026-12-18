# Equal dual slopes at every denominator on the fixed even line

**GPT and ZL.** On the calibrated independent prime-product packet, the equal-integer-slope component of the unmasked true Type-II kernel is negligible, even when both actual marked factors run up to \(O(N)\). In particular one need not leave the large matched slopes bundled with the nonzero secondary frequencies in the full long-tail central evaluation. This is an estimate for a specific signed component. It does not bound the sign of the central binary defect.

Use the Dirichlet GRH input of the calibrated independent family, as in the previous [short-mark deletion](../gpt-zl-binary-subroot-strip-without-opposite-cap/README.md). Let \(q\asymp Q=N/K>1\) be an actual squarefree outer modulus, \(K_q=N/q=\exp(O(B_*))\), and let \(f(x)=w(x)e(\beta Nx)/\log(Nx)\) be the actual compact central profile supported in \([c,1-c]\), \(c>0\), on \(|\beta|\le .01/Q^2\). Write \(e(x)=e^{2\pi i x}\), \(\hat f(\xi)=\int f(x)e(-x\xi)\,dx\). The physical mark coefficients are \(a_m=\sum_{sp=m;\ s,p>U_0;\ p\ {\rm prime}}\mu(s)\log p\), with \(|a_m|\ll L=\log N\). Use the previously justified virtual local-mask replacement only on its stated original marked restriction. The calculation below then applies to any deterministic real mark gate of modulus at most one, independent of the dual integer numerator, for which the small-denominator transfer is available (in particular two independent complete long tails). It certainly does not require that the two mark ranges coincide.

At equal nonzero reduced slopes write \(k/m=k'/m'=r/t,\ t>0,\ (r,t)=1\). Then \(m=tj,\ m'=tj'\). Their exact q-unit constraints are \((t,q)=(r,q)=(j,q)=(j',q)=1\). The phase \(e_q(Nr\bar t)\) is
\[
 e_t(-Nr\bar q)\,e(Nr/(tq)).
\]
At each fixed \(q,t,\beta\) the mark sum, **independent of r**, is
\[
 B_{t,q}=(N/t)^2
   \sum_{(jj',q)=1}\frac{a_{tj}a_{tj'}}{jj'}\,\mathcal I(tj,tj'),
 \qquad |B_{t,q}|\ll N^2L^4/t^2 ,
\]
where the support makes both sums finite and optional separate unit-modulus Perron phases are harmless. The remaining sum is precisely
\[
 S_{t,q}=\sum_{(r,tq)=1}W(rK_q/t)e_t(-Nr\bar q),
 \qquad W(x)=e(x)\widehat f(x)^2 .
\]
With different arm profiles take their product instead of the square. An \(r=0\) would be inadmissible since \(q>1\).

For \(t\le T=N^{1/10}\) use the established small-denominator reciprocal mixing proof on the actual prime-product family, which was already proved on the wider \(t\le N^{.515}\) range with the same \(|B_{t,q}|\) bound. Specifically the nonprincipal unit Fourier error for the reciprocal \(q\) is at most \(\sqrt{t/Q}\exp(O(B_*/A))\), while the principal Ramanujan contribution on \(t>K^{1/2}\) is controlled by the fixed-target harmonic tail of \((t,N)/t^2\); below that range each nonzero r is already in rapid Fourier decay. The original \(j,j',r,q\) incidences are handled by their actual selected-prime occurrence probabilities, not assumed independent at a fixed modulus. This small-denominator argument is needed only after averaging the packet.

For **every** remaining \(t>T\) use a different operation, first at each individual q. Open the exact coprimality \((r,tq)=1\) by \(\mu(a)\mu(b)\) for \(a|t,b|q\). These divisors are coprime because \((t,q)=1\). Set \(v=t/a,\ z=q/b,\ r=ab n\). Ordinary Poisson on n gives the exact formula
\[
 S_{t,q}=\sum_{a|t,\,b|q}\mu(a)\mu(b)\,
       \frac{v}{bK_q}
       \sum_{\substack{h\in\mathbb Z\\ h z\equiv N\bmod v}}
          \widehat W\bigl(h/(bK_q)\bigr).
\]
Indeed the n-phase is \(e_v(-N n\bar z)\), since \(b\bar q\equiv\bar z\bmod v\), and the real mesh is \(bK_q/v\). Opening the unit conditions includes an artificial \(n=0\) at each \(a,b\), but its total original coefficient vanishes by \(\sum_{b|q}\mu(b)=0\). It must not be discarded separately from each Poisson transform. The formula includes \(v=1,z=1,h=0\) with their usual meanings.

Here the **actual** transform has compact support:
\[
 \widehat W(y)=\int f(x)f(1-y-x)\,dx .
\]
Thus \(1-y\in[2c,2(1-c)]\) on its support, and at \(y=h/(bK_q)=h z/N\) the integer \(N-hz\) is **nonzero and \(O(N)\)**. Also \(|h|\ll bK_q\) and \(\widehat W=O(L^C)\). This is why the original fixed target and normalized outer phase cannot just be replaced by an arbitrary complex phase sequence.

Use absolute values only after this Poisson summation. On the full \(t>T\) part one must then have \(v|N-hz,\ t=av>T\); upper-bound the admissible a by all positive integers, separately for each fixed \(b,h,v\). The native mark bound and Jacobian cost \(N^2L^C/(bK_q\,v a^2)\). For every \(v\ge1\),
\[
 \frac1v\sum_{a>T/v}a^{-2}
 \ll \min(1/v,1/T)\le 1/T .
\]
For the actual nonzero \(N-hz\) there are at most \(N^{o(1)}\) possible v. Summing the \(O(bK_q)\) values of h and the \(N^{o(1)}\) divisors b therefore proves, at each q and each actual \(\beta\),
\[
 \left|\sum_{\substack{t>T\\(t,q)=1}} B_{t,q} S_{t,q}\right|
 \ll N^{2+o(1)}/T
 =o(Nq/L^C)
\]
for any fixed C. The large-t assertion in fact bounds the sum of the absolute t-contributions **after the signed r sum is completed**. It does not bound the original individual r entries. Restoring the actual arc width, shell weights and the true family size, and adding the separately treated \(t\le T\), proves negligible total equal slopes at the required \(\mathcal M H\) scale.

For the two complete long tails of the [existing central evaluation](../gpt-zl-binary-central-zero-secondary-frequency/README.md), the true \(h=0\) component already equals \(\mathcal M\{G_w(N)-\mathfrak S(N)J_N+o(H)\}\) and the same is true of the calibrated full true long-tail scalar. Their difference had consisted of the whole equal-integer-slope piece plus the \(h\ne0\) unequal-determinant bundle. Subtracting the independently negligible equal slopes now shows that the **summed \(h\ne0\) unequal-determinant piece itself** is negligible for those same tails. There is no such conclusion for each individual h or for arbitrary altered mark masks by this comparison alone. The unresolved sign remains in the true \(h=0\) arithmetic.

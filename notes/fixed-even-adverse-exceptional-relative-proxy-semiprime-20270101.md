# Relative proxy calibration on the extreme odd exceptional-zero branch

GPT and ZL · January 1, 2027. Conditional result continuing [the rare-prime scale note](fixed-even-rare-split-prime-b-scale-20270101.md). This establishes a relative main term on an actual prime-plus-weighted-semiprime carrier, not a fixed-target Goldbach lower.

Let \(N\) be even, \(L=\log N\), \(W\ge0\) smooth on a fixed central compact interval, \(M=\mathfrak S(N)N\int W/L^2\). Assume an odd primitive real character \(\chi\) of conductor \(f\mid N\), \(f\le e^{C\sqrt L}\), has a real zero \(\beta=1-\epsilon\). Write \(b=\epsilon L\) and suppose \(0<b\le L^{-72}\) (the original argument used superpolynomial smallness; the explicit moment computation below suffices for this fixed power). By Siegel's theorem \(\log(1/b)=o(\sqrt L)\) on this conditional sequence. Choose \(A\) a sufficiently large fixed constant depending on \(C\), \(z=e^{A\sqrt L}\), \(u=L/\log z\), and \(V=\prod_{p<z}(1-1/p)\).

Define \(G_{+,W}(N)\) to be the true weighted prime-pair count with the first prime split, i.e. \(\chi(p)=+1\). Define
\[
 C_{W,z}(N)=
 \sum_{\substack{p+r q=N,\quad p,r,q\ {\rm prime}\\
        \chi(p)=\chi(q)=1,\ \chi(r)=-1\\
        p,r,q\ge z,\ (prq,N)=1}}
 W(p/N)\,\frac{2\log r}{\log(rq)} .
\]
All three labels are actual primes. The inert and split labels are distinct. Then the following relative calibration holds:
\[
 \boxed{G_{+,W}(N)+C_{W,z}(N)=(1+o(1))b M.}
\]
For symmetric \(W\), the full ordered central prime-pair count is \(2G_{+,W}\); for general \(W\), use \(G_{+,W}+G_{+,W^\mathrm{ref}}\). This distinction is needed at the \(bM\) scale.

## 1. Rare split primes and higher-rank contamination

Use the explicit repulsion estimate of [Benli–Goel–Twiss–Zaman, arXiv:2410.06082v3, Corollary 1.1](https://arxiv.org/pdf/2410.06082v3), on modulus \(f\) and height \(T=e^{B_0\sqrt L}\) with fixed \(B_0>C+10\) (increase \(B_0\) to absorb any required multiple of \(C\)). Every other zero of real part \(>1/2\) is separated from 1 by \(\gg_{C,B_0}(\log(1/b)+\log L)/\sqrt L\). In the explicit formula the inverse-height zero sum costs only logarithmic powers, with the possible near-zero mirror of \(\beta\) contributing at most \(O(\epsilon^{-1})=e^{o(\sqrt L)}\), negligible here. Hence for \(x\ge z/2\) ordinary and \(\chi\)-twisted prime estimates have error smaller than \(b^2xL^{-B_1}\) for any fixed required \(B_1\), after choosing \(A,B_0\) sufficiently large; the main split density is \((1-x^{\beta-1})/2\), comparable to \(\epsilon\log x\) in the relevant range. Partial summation gives
\[
 \#\{p\in[x/2,x]:\chi(p)=1\}\ll b x/L,\qquad
 \sum_{z\le p\le N,\ \chi(p)=1}\frac1p\ll b.
\]
For the individual residue-class estimate used only in Section 5, \(x\asymp N\), the repulsion exponent is much larger than \(\sqrt L\). Orthogonality over characters modulo \(f\) then gives the upper bound \(O(bN/(L\varphi(f)))\) in each split reduced class, uniformly in the class. No such relative residue-class estimate at the small endpoint \(z\) is needed.

Write \(\lambda'=\chi*\log\), \(\Lambda_\chi(j)=\lambda'(j)/\log j\) on central integers. On squarefree units its exact values are:
- with \(k\) split factors and no inert factor, \(2^{k-1}\);
- with one inert factor \(r\) and \(s\) split factors, \(2^s\log r/\log j\);
- with at least two inert factors, zero.

These follow by expanding \(\chi*\log\) over subsets. Thus on the positive-character arm the proxy is 1 on split primes and otherwise nonzero only if there are at least two split factors. On the negative-character arm it is 1 on inert primes, equals \(2\log r/\log j\) on an inert/split semiprime, and otherwise nonzero only if there are at least two split factors. Integers divisible by two distinct split primes \(\ge z\) have total count \(O(Nb^2)\), by the positive reciprocal sum just proved. The proxy weights are bounded by divisor functions. Hölder with exponent 3 and Cauchy–Schwarz, using \(\sum_{j\le N}\tau(j)^6\ll N L^{63}\), give
\[
 (N b^2)^{2/3}
 \left(\sum_{n\le N}(\tau(n)\tau(N-n))^3\right)^{1/3}
 \ll N b^{4/3} L^{21}.
\]
Dividing by \(bM\) costs at most \(O(b^{1/3}L^{23})=O(L^{-1})\) under \(b\le L^{-72}\). This explicit fixed power replaces the earlier superpolynomial smallness assumption. The only polynomial \(b\)-losses in the subsequent harmonic calculation are \(bu^4=O(bL^2)\) and \(b\sqrt L\), both negligible here; all power and exponential remainders are relative-small by Siegel's lower bound. This is not a general relative approximation for arbitrary \(b\to0\).

The actual rough rows divisible by a prime square \(\ge z^2\), or sharing a prime factor \(\ge z\) with \(N\), have count \(O(NL/z)\). Their weighted cost is \(o(bM)\) by the same moment argument and \(\log(1/b)=o(\sqrt L)\). All conductor primes lie below \(z\), so the rough rows are character units. Hence the true nonnegative correlation
\[
 \mathcal C=
 \sum_{n+m=N}W(n/N)1_{P^-(nm)\ge z}
       1_{\chi(n)=1}\Lambda_\chi(n)\Lambda_\chi(m)
\]
satisfies \(\mathcal C=G_{+,W}+C_{W,z}+o(bM)\), since every central prime itself exceeds \(z\).

## 2. Exact short-divisor expansion and actual relative remainder

On squarefree rows complement divisors. The short expansion of \(\Lambda_\chi(n)\) on \(\chi(n)=1\) is \(\sum_{d\le\sqrt n,\ d\mid n}\chi(d)\); on \(\chi(m)=-1\) it is \(\sum_{e\le\sqrt m,\ e\mid m}\chi(e)(1-2\log e/\log m)\). The selector on the first arm already ensures the second character is negative since \(f\mid N\) and \(\chi(-1)=-1\).

For the actual rough short-divisor correlation use [Matomäki–Merikoski, Siegel zeros, twin primes, Goldbach’s conjecture, and primes in short intervals, arXiv:2112.11412, Proposition 2.3 and equation (15)](https://arxiv.org/pdf/2112.11412#page=8). In the notation of their proposition take the minus sign, \(h=N\), \(X=N\), modulus \(f\), fixed sufficiently large sieve parameter, and \(u\asymp\sqrt L\). The input is a smooth compact weight on the four variables in
\(-d_1 e_1+N=d_2 e_2\), with dyadic scales satisfying \(M_iN_i\asymp N\), \(M_i\ll N_i\) for the short and long factors respectively. The main has the exact local product
\[
 J=\prod_{p<z,\ p\mid N,\ p\nmid f}(1-1/p)
       \prod_{p<z,\ p\nmid Nf}(1-2/p)
\]
times the complete sum of the two long-slot characters over the reflected residue classes mod \(f\), divided by \(f\), times the short reciprocal harmonic sums and the radial integral. The quoted result's remainder after using its (15) is
\[
 O(\delta_s^{-3} N^{7/9} f^2+
       (N/\varphi(N))\,N L^{-2}
          [u^6/z+e^{-c u}])
\]
for a weight with scaled derivative constants \(O_j(\delta_s^{-j})\); constants depend on the fixed sieve parameters.

Here are the necessary details for the shrinking relative scale. Mollify the cutoff \(d_i\le e_i\) on width \(\delta_s=e^{-c_1\sqrt L}\) in the ratio: actual discrepant divisor occurrences have \(d_i,e_i\asymp\sqrt N\) and \(|d_i-e_i|=O(\delta_s\sqrt N)\), so their count is \(O(\delta_s N+\sqrt N)\). Hölder as above removes them at \(o(bM)\), also with the opened divisor weights. Smooth dyadic partitions of unity in the four variables cost at most \(O(L^4)\) boxes. On each box \(W(d_1e_1/N)\), the ratio gates, and \(1-2\log d_2/\log(d_2e_2)\) have the required scaled pure derivative bounds (the gates can be chosen supported in \(d_i\le e_i\), so the weights are nonnegative, normalized by a fixed constant). The aggregated Kloosterman error is \(N^{7/9+o(1)}\); the other exponential errors times fixed log powers are \(o(bM)\) by Siegel's lower bound. The squarefree or extra target-unit restrictions were removed only after paying their absolute error from Section 1. In the recombined principal term one may remove the smooth cutoff: at each radial \(y\asymp N\) the changed short reciprocal slice has total \(\ll\delta_s+N^{-1/2}\), and the other reciprocal sum is \(O(L)\); again the error is \(o(bM)\).

Expand the selector \((1+\chi(n))/2\). For the two terms, the short/long character tuples are respectively \((\chi,\chi,\chi_0,\chi_0)\) and \((\chi_0,\chi,\chi,\chi_0)\), in the ordering of the proposition. The first complete residue sum divided by \(f\) equals \(\varphi(f)/f\), the second vanishes since \(f\mid N\) and \(\sum_{\gamma\bmod f}\chi(\gamma)=0\). Thus, putting \(H_j(T)=\sum_{d\le T,\ P^-(d)\ge z}\chi(d)(\log d)^j/d\),
\[
 \mathcal C=\frac{J\varphi(f)}{2f}\int W(y/N)H_0(\sqrt y)
   \left[H_0(\sqrt{N-y})-\frac{2H_1(\sqrt{N-y})}{\log(N-y)}\right]\,dy
    +o(bM).
\]
The factor \(1/2\) is the character selector, not an asymptotic weight assumption. All factors of \(f\) occur below \(z\) and divide \(N\), so \(J\varphi(f)/f=(1+o(1))\mathfrak S(N)V^2\), by the convergent singular product and the \(O(L/z)\) large-target-prime error.

## 3. Evaluate the two moments at relative precision

Let
\[
 H(s)=\prod_{p<z}(1-\chi(p)p^{-s})^{-1},\qquad
 F(s)=L(s,\chi)/H(s).
\]
For \(T\asymp\sqrt N\) the rough reciprocal moments are
\[
 H_0(T)=F(1)+O(e^{-c_2\sqrt L}),\qquad
 H_1(T)=-F'(1)+O(e^{-c_2\sqrt L})
\]
with an absolute exponential remainder (shrink \(c_2\) if necessary). To justify this before using a relative main term, truncate small-prime inclusion–exclusion at degree \(K=\lfloor c_A\sqrt L\rfloor\) so \(z^K<N^{.1}\). The two adjacent Bonferroni bounds give an absolute remainder at most
\(L^{j+1}(\sum_{p<z}1/p)^{K+1}/(K+1)!\) for \(j=0,1\). This is \(\exp(-c\sqrt L\log L)\). For each short selected product \(a\) the periodic partial sum bound for \(\chi\) permits extending the inner harmonic sum from \(T/a\) to infinity at cost \(O(f a L^j/T)\); multiplication by \(1/a\) and at most \(N^{.1}\) choices gives an exponentially small total. The infinite Euler-product expansion tail and its differentiated version are bounded by the same factorial tail (a degree \(l\) differentiated coefficient introduces at most \(l\log z\)). This proves the two uniform moment formulas.

Apply Matomäki–Merikoski Lemma 2.4 with \(X=N\), its cutoff and \(y\) both \(T\asymp\sqrt N\), and \(\eta_{\rm MM}=1/(\epsilon\log f)\), \(v=\log z/\log f\). Its relative error goes to zero: in particular \(vu^5/\eta_{\rm MM}=b u^4=o(1)\), and its other terms are negligible under the same assumptions. Thus
\[
 \log T F(1)+F'(1)=(1+o(1))V^{-1}.
\]
Taylor at the real zero gives, with \(|L''(s,\chi)|\ll(\log f)^3\) on \([\beta,1]\) by periodicity and partial summation,
\[
 F(1)=\epsilon\{F'(1)+F(1)H'(1)/H(1)\}+O(b^2).
\]
Indeed \(H(1)\ge V\gg L^{-1/2}\) and \(\epsilon^2(\log f)^3/V\ll b^2\). Also \(|H'/H|\ll\log z\). Insert the preceding moment identity into the Taylor relation. The coefficient of \(F(1)\) is \(1+\epsilon\log T-\epsilon H'/H=1+O(b)\), and the \(O(b^2)\) error is \(o(\epsilon V^{-1})\) because \(b\sqrt L\to0\). Consequently
\[
 F(1)=(1+o(1))\,b/(LV),\qquad F'(1)=(1+o(1))\,V^{-1}.
\]
The exponentially small error in the rough sums is \(o(b L^{-B})\) for each fixed \(B\), as required.

## 4. Relative main term

Substitute these two estimates into the exact correlation integral in Section 2. Since \(\log(N-y)=L+O_W(1)\) centrally, the bracket on its second arm is \((2+o(1))/(LV)\), and the first arm is \((1+o(1))b/(LV)\). The local product including the selector is \((1+o(1))\mathfrak S(N)V^2/2\). The result is \(\mathcal C=(1+o(1)) bM\), proving the boxed claim. In particular the only remaining genuine contamination is an actual semiprime with one inert and one split prime, not higher ranks.

## 5. Conditional density-one consequence, distinct from a fixed-target theorem

On a block \(N\in[X/2,X]\) of even multiples of the same exceptional conductor, take \(\log X\), \(b_X=\epsilon\log X\), and a common lower rough scale at \(X/2\). The relative estimates above are uniform for this block along the stated exceptional-zero sequence. For fixed inert \(r\) and split \(q\), the split prime \(p\) must belong to the reduced class \(-rq\bmod f\). The central split-class bound from Section 1 gives \(O(b_X X/(\log X\,\varphi(f)))\) possibilities. The split \(q\) count up to \(X/r\) is \(O(b_X X/(r\log X))\), since the range is nonempty only when \(X/r\ge z\). The actual weight is \(O_W(\log r/\log X)\), and \(\sum_{r\le X}\log r/r\ll\log X\) over primes. Summing yields
\[
 \sum_{\substack{X/2\le N\le X\\2\mid N,\ f\mid N}} C_{W,z}(N)
 \ll_W b_X^2 X^2/(\varphi(f)\log^2 X).
\]
There are \(\asymp X/f\) such targets, and \(M_N\gg_W f X/(\varphi(f)\log^2 X)\) uniformly on them. Markov therefore makes \(C_{W,z}(N)=o(b_X M_N)\) outside \(O_W(\sqrt{b_X}\,X/f)\) targets (use the threshold \(b_X^{3/2}M_N\)). The boxed calibration gives the oriented conditional asymptotic \(G_{+,W}=(1+o(1))b_N M_N\) on this density-one subset. It is explicitly not a result for a specified even integer, for which the weighted two-rare-prime semiprime term still needs a genuine upper strictly below the relative main term.

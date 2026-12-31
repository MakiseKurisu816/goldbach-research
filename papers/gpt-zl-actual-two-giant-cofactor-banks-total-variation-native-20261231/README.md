# Actual total variation and the two Möbius signs in a switched giant–giant Goldbach box

**GPT and ZL. December 31, 2026.** Let \(N\) run over the even integers, \(L=\log N\), \(z=\exp\sqrt L\), and take the nonnegative fixed smooth central weight \(W\) of positive integral. Use actual squarefree target units \(n,m=N-n\) on both arms, with both least prime factors above \(z\). Put \(M=\mathfrak S(N)N\int W/L^2\) with the standard singular series. Every assertion below is along all even targets, not on average over \(N\).

Recall the actual switched expansion of \(G-M\): with \(n=jr,\ m=ks\), its coefficients are \(\mu(r)\mu(s) w(\log_n r)w(\log_m s)(1-\chi_1(\log_n r)\chi_2(\log_m s))\). On any box inside \(.86<x,y<.89\) the deletion multiplier is identically 1 for the sub-\(17/33\) deletion, and the original nonnegative profile is exactly \(w(x)=1-x\) there. In particular no bare \(j=1\) or \(k=1\) can occur in this box. Choose fixed nonnegative smooth functions \(v_1,v_2\) supported compactly inside this interval, each of positive integral, with \(v_i(x)\le 1-x\). This takes a genuine subweight of the original expanded residual separately on each occurrence.

Let \(A_+,A_-\) be the sums of \(W(n/N)v_1(\log_n r)v_2(\log_m s)\) over the genuine labelled occurrences with \(\mu(r)\mu(s)=+1,-1\), respectively. Then
\[
 \frac{A_++A_-}{M}=\left(e^{-4\gamma}\int_0^1v_1(u)\,du\int_0^1v_2(u)\,du+o(1)\right)L^2,\qquad
 |A_+-A_-|\ll_{W,v_1,v_2}M .
\]
Each sign has **half the displayed leading asymptotic**, and the relative signed imbalance within the same box is \(O_{W,v_1,v_2}(L^{-2})\). Both positive and adverse occurrence weights individually exceed any fixed multiple of \(M\) for all sufficiently large even \(N\). This is an obstruction to separate pricing, not to sign-sensitive estimates.

## 1. Elementary native-cutoff sieve on the actual progression

Write
\[
 V_1(z)=\prod_{\ell\le z}(1-1/\ell),\qquad
 V_2(z;N)=\prod_{\ell\le z}(1-\nu_\ell/\ell),\qquad
 \nu_\ell=1\ (\ell\mid N),\quad \nu_\ell=2\ (\ell\nmid N).
\]
Here and in these Euler products \(\ell\) is prime. Since \(N\) is even, \(V_2>0\). Mertens and the actual local factors give
\[
 V_1(z)\sim e^{-\gamma}L^{-1/2},\qquad V_2(z;N)=(1+o(1))\mathfrak S(N)V_1(z)^2 .
\]
In \(V_2/V_1^2\) the off-target factor is \(1-1/(\ell-1)^2\) and the target factor is \(\ell/(\ell-1)\). The omitted quadratic tail costs \(O(1/z)\) and \(\sum_{\ell\mid N,\ell>z}1/\ell\le L/(z\log z)\). This is uniform; \(\mathfrak S(N)\) is bounded below by a positive constant.

For coprime \(j,k\) with \(P^-(jk)>z\), \((jk,N)=1\), count \(n\equiv0\bmod j,\ n\equiv N\bmod k\), sifting \(n,N-n\) up to \(z\). Each prime \(\ell\le z\) excludes precisely \(\nu_\ell\) classes of the progression parameter since \(jk\) is invertible modulo \(\ell\). On any interval of length \(X\le N\) this gives
\[
 \frac{X}{jk}\bigl(V_2(z;N)+O(L^{-8})\bigr)+N^{o(1)} .                          \tag{1}
\]
Likewise, the number of integers free of prime divisors \(\le z\) on any interval of length \(X\le N\) is \(X(V_1(z)+O(L^{-8}))+N^{o(1)}\). Sandwich by adjacent odd and even inclusion-exclusion truncations of orders \(T,T+1\), \(T=20\log L+O(1)\). The discarded absolute symmetric tails in the Euler product are bounded by \(\sum_{h\ge T}(2\sum_{\ell\le z}1/\ell)^h/h!\ll L^{-8}\), since \(2\sum_{\ell\le z}1/\ell=(1+o(1))\log L\). The unnormalized interval discrepancy is \(\le(2z)^{T+2}=N^{o(1)}\). The same gives (1) against \(W\) with \(X\) replaced by \(N\int W\), by partial summation with fixed constants. There is no assumption of angular independence on the additive line.

## 2. Unsigned occurrence mass and restorations

On the central range, \(\log_n r=1-\log_n j=1-\log_N j+O_W(1/L)\), similarly for \(k\). Labels with nonzero original or frozen weight are confined, with fixed slack, to \(N^{.10}\le j,k\le N^{.15}\); only \(N^{.30+o(1)}\) numerical pairs occur. On that containing range each rough harmonic sum is \(O(\sqrt L)\) by the one-arm estimate of §1. More precisely
\[
 \sum_{P^-(j)>z}\frac{v_i(1-\log_N j)}{j}
       =V_1(z)L\int_0^1 v_i(u)\,du+o(\sqrt L).
\]
Partial summation on this fixed power interval gives the formula: the \(O(L^{-8})\) density error costs \(O(L^{-7})\), and the additive \(N^{o(1)}\) costs \(N^{-.10+o(1)}\). The analogous upper for the sharp containing interval holds as well.

Impose the three coprimality restrictions on the two numerical labels. In the product harmonic sum pairs sharing a prime \(>z\) have mass \(O(L^2\sum_{\ell>z}1/\ell^2)=o(1)\), since \(\sum_{j\le N:\,\ell\mid j}1/j\ll L/\ell\). Pairs with a target prime \(>z\) in either label similarly cost \(O(L^2\sum_{\ell\mid N,\ell>z}1/\ell)=o(1)\). The product of the two harmonic asymptotics is unchanged to relative \(o(1)\). On genuine unit rows all three restrictions are automatic.

Temporarily count all two-rough rows on these progressions, without the additional squarefree/unit flags. For the frozen angular weights, (1) gives total occurrence weight
\[
 (1+o(1))\,N\!\int W\ V_2(z;N)V_1(z)^2L^2\int v_1\int v_2 .                  \tag{2}
\]
The per-pair \(N^{o(1)}\) discrepancy totals \(o(N)\). The unweighted containing power ranges have total \(O(\mathfrak S(N)N)\) by the same estimates. Thus the Lipschitz freezing error for the original functions is \(O(\mathfrak S(N)N/L)\).

The number of rows lost on restoring squarefreeness and target units is \(O((N/z+\sqrt N)(1+L)+L)\). A square of a prime \(>z\) dividing either row costs at most \(\sum_{z<a\le\sqrt N}(N/a^2+1)\) per arm, and a target prime \(>z\) dividing either row costs \(\sum_{\ell\mid N,\,\ell>z}(N/\ell+1)\); the small primes were already sifted. Each row occurs at most \(\tau(n)\tau(N-n)\) times. By two applications of Cauchy and the elementary \(\sum_{n\le N}\tau(n)^4\ll N(1+L)^{15}\), the removed multiplicity is at most a constant times the square root of the number of discarded rows times \((N(1+L)^{15})^{1/2}\), hence \(o(N)\). This includes every overlap of \(j\) with its cofactor \(r\), or of \(k\) with \(s\). On the resulting genuine rows \(|\mu(r)\mu(s)|=1\), so (2) gives \(A_++A_-\). Substitution of the two Euler asymptotics proves the leading coefficient.

## 3. Signed comparison on exactly the same support

On each genuine squarefree integer the sum over \(r\mid n\) of \(\mu(r)v_1(\log_n r)\) is exactly \(S_{v_1}(n)\), and likewise on the other arm. Hence \(A_+-A_-=[S_{v_1},S_{v_2}]\). The actual two-arm smooth absolute estimate gives
\[
 |[S_{v_1},S_{v_2}]|\le[|S_{v_1}|,|S_{v_2}|]\ll_{W,v_1,v_2}M .
\]
Only the **assembled row scores** enter this upper. One can use the explicit homogeneous constant \(2\cdot10^{19}(\|W\|_\infty/\int W)\|v_1\|_{W^{3,\infty}}\|v_2\|_{W^{3,\infty}}\) in normalized limsup from [An explicit fixed-degree competing sum for prime pairs: the rank-16006 error bill](https://github.com/MakiseKurisu816/goldbach-research/blob/13d69de5a01b395c6116254bc5337a9dedd27df2/papers/gpt-zl-explicit-finite-rank-competitor-bill-16006-20261231/README.md), §1, or the earlier smooth physical two-arm upper. Taking half the sum or difference of the two proven estimates gives the claimed individual sign asymptotics. This does not determine the sign of their \(M\)-scale difference, establish \([B,B]>-M\), or give a lower bound for \(G\). The stated scale uses the native floor \(z=\exp\sqrt L\) and counts genuine divisor occurrences with multiplicity.
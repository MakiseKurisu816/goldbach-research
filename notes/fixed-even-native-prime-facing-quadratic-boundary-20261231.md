# Actual native prime-facing quadratic boundary bound by inverse-largest-angle energy

GPT and ZL · 31 December 2026. Continue the [exact angular quadratic identity and marked boundary test](fixed-even-angular-quadratic-energy-boundary-mark-20261231.md); now this is an **actual arithmetic upper bound**. Let \(N\) be even, \(L=\log N\), \(z_0=e^{\sqrt L}\), central smooth nonnegative \(W\) of positive integral, \(M=\mathfrak S(N)N\int W/L^2\). Keep actual squarefree target units, \(P^-(n),P^-(N-n)>z_0\). Let \(A(n)=S_{(1-2t)_+}\) on actual divisor angles, and \(Y_b(n)=\sum_{p\mid n}b(\log_n p)\) for any fixed nonnegative smooth bounded \(b\) supported in \((0,1/4)\). Then
\[
 \limsup_{N\to\infty,\ N\ {\rm even}}
 \frac{\sum_n W(n/N)P(N-n)\,Y_b(n) A(n)^2}{M}
 \le C_W \int_0^{1/4}b(a)\,da.
\]
The constant is independent of the chosen fixed support near zero. The proof below also gives an error \(O_{W,B,J}(L^{-J})\) for every fixed \(J>0\) uniformly over \(0\le b\le1\) with Lipschitz bound at most \(L^B\) for fixed \(B\), by choosing the rank cutoff and mesh depending on \(J,B\). For a fixed narrow small-tag window of width comparable to \(\delta\) and bounded \(b\), the bound is \(O_W(\delta)\), with **no finite-rank cap** and with the moving native floor retained. On the support of \(Y_b\), the prime indicator on that arm is zero, so the square is exactly \(E(n)^2\). The constant is not sharp enough to distinguish a factor of two in the comparison models.

## 1. Inverse-largest-angle model energy

First prove the model estimate needed solely for the resulting positive arithmetic harmonic upper. Use the angular measure \(I_v\) normalized exactly as in the preceding note. If \(m(x)=\max_i x_i\) and \(v=1-a\), \(0<a<1/4\), set \(f(t)=(1-2t)_+\) and \(h(t)=f(t)-f(t+a)\). Its derivative is a rectangle of height \(-2\) and length \(a\), so \(I_v(S_h^2)=\|h'\|_2^2=4a\). For \(0<\beta<v/3\), on the shapes with \(m\le\beta\) we have
\[
 \sum_{i\ne j}x_i x_j=v^2-\sum_i x_i^2\ge(2/3)v^2 .
\]
Extract two ordered distinct marked labels \(w,z\). Their weights \(wz\) cancel the two reciprocal-intensity factors \(dw/w,dz/z\); the two-label choice cancels the appropriate factorials. The residual score is the score of the actual double finite difference of \(h\). By nonnegative Tonelli, dropping the residual largest bound only enlarges the result:
\[
 I_v(1_{m\le\beta}S_h^2)\le \frac{3}{2v^2}
 \int_0^\beta\int_0^\beta
 I_{v-w-z}(S_{\Delta_w\Delta_z h}^{\,2})\,dw\,dz .
\]
Here \(v-w-z>0\), so no empty residual exception. The quadratic identity and two \(L^2\) finite-difference bounds on these nested intervals give
\(\|(\Delta_w\Delta_z h)'\|_2^2\le16\|h'\|_2^2=64a\).
Consequently \(I_v(1_{m\le\beta} S_h^2)\le96a\beta^2/v^2\). For larger \(\beta\) use the total energy \(4a\). The layer formula
\[
 I_v(S_h^2/m)=I_v(S_h^2)/v+
         \int_0^v I_v(1_{m\le\beta} S_h^2)\,\frac{d\beta}{\beta^2}
\]
now bounds it by \(C a/v\). Extracting the original marked label \(a\) in the full shape introduces \(b(a)da/a\); the largest angle of the full shape is at least the largest angle of the residual shape. Thus with the genuine angular symmetric score \(F_b(x)=Y_b(x)A(x)^2\),
\[
 I_1\big(F_b/\max_i x_i\big)\ll\int b(a)\,da .
\]
This estimate is stronger than merely bounding rank-weighted energy: it is uniform as the mark approaches angular zero.

## 2. Actual largest prime as the free progression variable

For every genuine squarefree row of rank \(k\) choose its unique largest prime \(q\), and write \(n=Dq\) with the other \(k-1\) prime factors in \(D\). The following positive estimate involves two **genuine** linear-form primes \(q,N-Dq\), not a replacement of \(P\) by an independent probability.

On the central support \(q\asymp X'=N/D\), let \(x=\log_N X'\). The greatest prime gives \(x\ge 1/k-O_W(1/L)\), and \(X'\gg z_0\). On a radial interval \(n/N\) of length \(h\), with \(h=1\) or a fixed negative log power, the allowable \(q\) interval has length \(O_W(hX')\). An elementary two-linear-form upper Selberg sieve bounds the number of genuine \(q\)'s there by
\[
 C_W\mathfrak S(N)\frac{h X'}{(xL)^2}
        \prod_{\ell\mid D}\frac{\ell-1}{\ell-2}.
\]
For clarity, trial primes can go up to a sufficiently small fixed power of the interval length; the Selberg level short enough that the CRT rounding is smaller by a fixed power of that length. The logarithm of the interval length is asymptotic to \(\log X'\), uniformly since \(\log X'\gg\sqrt L\) whereas \(\log h=O(\log L)\). Both actual primes exceed the trial level. At primes of \(N\) the forms share their forbidden class and these factors are included in \(\mathfrak S(N)\); at primes of \(D\) (disjoint from \(N\)) the local correction displayed accounts for the single forbidden class. All such primes exceed \(z_0\), and \(k\ll\sqrt L\); the correction product is \(1+o(1)\) uniformly. The elementary upper sieve constants are absolute up to the fixed central interval. No assumption about signs or prime pair asymptotics is used.

The actual crude score bound is \(F_b\ll_b k4^k\) and the largest-angle denominator costs \(x^{-2}\ll k^2\). Sum the remaining distinct prime labels divided by \((k-1)!\) (the largest one is already distinguished), enlarging to unrestricted reciprocal sums for upper bounds. Set \(H=\sum_{z_0<p\le N}1/p=\frac12\log L+O(1)\). The normalized rank-\(k\) contribution is bounded by
\[
 C_{W,b}\frac{k^3 4^k H^{k-1}}{(k-1)!}.
\]
For any fixed desired log precision, choosing a sufficiently large fixed \(C_0\) gives total \(O(L^{-B})\) for \(k>K=\lceil C_0\log L\rceil\), by the factorial tail (Stirling or the ratio test). This handles the high-rank actual rows at the native moving floor for this positive quadratic test, without using the older first-moment exponential rank bound for \(E\).

## 3. Positive angular harmonic comparison, with the moving native floor

For the remaining \(k\le K\), split the central radial interval into bins of length \(h=L^{-D_0}\). Fix a center \(n_0\) in a bin and discretize each of the other \(k-1\) prime angles \(\log p/\log n_0\) on a mesh \(\Delta=L^{-D_0}\). Include the edge bins meeting the native floor, enlarging them down by at most \(\Delta\). They all have \(p\ge e^{.9\sqrt L}\) for large \(N\). The PNT and partial summation give a relative upper
\[
 \sum_{\log p/\log n_0\in I}1/p\le
 (1+O_A(L^{-A}))\int_I dt/t
\]
on every full mesh bin, uniformly for any fixed \(D_0,A\): the interval ratio differs from one on scale \(L^{1-D_0}\), much larger than the relative classical PNT error at \(p\ge e^{.9\sqrt L}\). For a clipped edge bin use the full-bin upper, not a relative approximation on an arbitrarily short partial bin. Multiplying over at most \(K\) labels costs \(1+o(1)\).

In a nonempty numerical box choose the \(k-1\) integration angles \(y_i\) in these full bins and let \(y_k=1-\sum_{i<k}y_i\). The actual last angle is determined by the product identity and differs from this value by \(O_W(k\Delta)\); the sum of all coordinate errors is \(O_W(k\Delta)\), by the radial log freezing and the mesh. In particular \(y_k\ge1/(2k)\) and \(y_k\ge\max_{i<k}y_i-O_W(k\Delta)\). The sieve denominator \(x^{-2}\le(1+o(1))y_k^{-2}\), uniformly on those boxes. Since \(f\) is Lipschitz and the mark \(b\) is fixed smooth, the finite signed subset sums give
\[
 |F_b(\text{actual})-F_b(y)|\ll_{W,b} k^2 4^k\Delta.
\]
After replacing bin harmonic products by the indicated angular integrals, the accumulated error in all low ranks is at most \(\Delta L^2(\log L)^{O(1)}\): the unrestricted harmonic integration volume for the other labels is bounded by \(H'^{k-1}\) with \(H'=\frac12\log L+O(1)\) (integrate \(dt/t\) from the enlarged floor), with the divisor factorial and the \(4^k\) weights. Choose \(D_0\) sufficiently large. The same error controls the largest-label ordering collar: if some \(y_i>y_k\) but \(y_i-y_k\le C_W k\Delta\), fixing the other \(k-2\) angles confines \(y_i\) to length \(O_W(k\Delta)\), since \(y_i-y_k=2y_i+\sum_{j\ne i,k}y_j-1\). On this collar \(y_i\ge1/(2k)\), so its reciprocal angular integral is \(O_W(k^2\Delta)\). Sum the at most \(k-1\) choices, the upper \(F_b/y_k^2\ll_b k^3 4^k\), and the same factorial harmonic budgets. The radial bin factors \(h\) sum to a fixed constant. Consequently perturbing the floor, ordering and mesh costs \(o(M)\). There is no claim that the actual factor shape distribution has the model law: only the positive expanded numerical prime-pair upper is being integrated in these boxes.

On the remaining positive integration region \(y_k\) is the largest angle. Removing the angular lower floor enlarges the sum. For symmetric \(F_b\), summing over rank \(k\) with factor \(1/(k-1)!\) and last coordinate maximal counts exactly the angular density with factor \(1/k!\) over all shapes; the extra \(y_k^{-2}\) in the arithmetic upper instead of \(y_k^{-1}\) in the model measure gives the one factor \(1/\max y_i\). We have proved the limsup bound by \(C_W I_1(F_b/\max_i y_i)\) with no rank cutoff and the actual native floor. Section 1 now proves the theorem. For the uniform Lipschitz variant the mesh error has an extra factor at most \(1+L^B\); choose \(D_0>B+J+10\), and the rank-tail constant large for precision \(J\). All the other relative PNT errors are arbitrary-log-small, and the estimate is an upper rather than a limiting angular asymptotic, so this proves the stated error for varying marks as well.

## 4. Limits

The result pays a genuine prime-facing **quadratic** boundary statistic on the real integers, at the right linear-in-window-size order even as the mark shrinks in a nested fixed-parameter limit. It gives an absolute upper with an unspecified upper-sieve constant. It does not yet provide the asymptotic constant \(4\int b(a)\,da\) of the independent angular model, or an upper below twice that constant as would reject the corresponding opposite-parity model. The hard prime-pair lower remains unproved.


There is a further genuine largest-factor deletion. For each fixed integer \(r\ge2\) and \(\beta\le v/(2r)\), on \(m=\max_i x_i\le\beta\) the ordered product of \(r\) distinct size marks has sum at least \(v(v-\beta)\cdots(v-(r-1)\beta)\ge(v/2)^r\). The same extraction and quadratic identity as in Section 1, now with \(r\) finite differences whose squared \(L^2\) norm is bounded by \(4^r\|h'\|_2^2\), gives
\[
 I_v(1_{m\le\beta}S_h^2)\le4a(8\beta/v)^r.
\]
Integrating the inverse-largest layer formula on \(m\le\beta\) consequently gives \(O_r(a\beta^{r-1})\) uniformly for \(v\ge3/4\). Restrict the physical comparison to maximum angular size \(\le\beta\) and enlarge only by the mesh collar \(O(K\Delta)\) before using this positive angular bound. It follows that for fixed sufficiently small \(\beta>0\) the corresponding true prime-facing marked quadratic subtotal is at most
\[
 O_{W,r}\!\left(M\beta^{r-1}\int_0^{\beta+o(1)} b(a)\,da\right)+O_{W,B,J}(M L^{-J}).
\]
For the integral at a sharp edge one may instead use the harmless enlarged interval \([0,2\beta]\) in the fixed-\(\beta\) limsup. Thus the all-small-largest sector has arbitrary fixed-power suppression in the largest angle. This is an actual upper reduction toward at least one substantial prime factor, not a signed comparison or an independent-model constant estimate.

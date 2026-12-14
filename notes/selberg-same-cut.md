# A same-cutoff two-arm estimate on the exact reflected line

This is a fixed-even-target truncation lemma. Both arms may be cut below their own full levels **by the same amount**, with a uniform quadratic loss in the limiting normalized absolute error. It does not assume an angular model or a distribution conjecture. It also does **not** evaluate the remaining joint sum: two individually subcritical moduli can still have product greater than the target.

## 1. Test columns

Let \(N\) be even, \(L=\log N\), \(w\) bounded nonnegative and symmetric about \(1/2\), supported on \([1/4,3/4]\), with \(I_w=\int w>0\). Write
\[
 \mathfrak S=\prod_{p\mid N}(1-1/p)^{-1}
      \prod_{p\nmid N}(1-1/(p-1)^2),\qquad
 B=\mathfrak S NI_w/L^2,\qquad
 [F,G]=\sum_{m+n=N} w(m/N)F(m)G(n).
\]
Set all columns below to zero off squarefree integers \(m>1\). On this support use
\[
 P=1_{\rm prime},\qquad
 E(m)=12\,1_{\omega(m)=2}\prod_{p\mid m}(\log_m p)^2,\qquad
 O(m)=720\,1_{\omega(m)=3}\prod_{p\mid m}(\log_m p)^2.
\]
Take a fixed smooth real function \(0\le\chi\le1\), zero on \((-\infty,1]\) and one on \([2,\infty)\). For \(a=1-y-z\), \(0<h\le1/4\) put
\[
 F_{2,h}(y,z)=a_+^4\chi(a/h),\qquad
 F_{3,h}(y,z)=-(15(y-z)^2a_+^4+a_+^6)\chi(a/h),
\]
and write \(F_{i,0}\) for the same expressions without the cutoff. Define
\[
 R_{i,h}(m)=\sum_{d,e\mid m}\mu(d)\mu(e)F_{i,h}(\log_m d,\log_m e),
 \qquad Z_{2,h}=R_{2,h}-E,\qquad Z_{3,h}=O-R_{3,h}.                    \tag{1}
\]
Thus \(de\le m^{1-h}\) in the retained divisor part of each arm. There is no assertion that E or O is a truncated divisor test.

We have \(R_{2,0}=P+E,\ R_{3,0}=O-P\), so \(Z_{2,0}=Z_{3,0}=P\). For either \(A=R\) or \(A=Z\), and any \(i,j\in\{2,3\}\), we prove
\[
 \limsup_{\substack{N\to\infty\\2\mid N}}\frac1B
 \sum_{m+n=N}w(m/N)
  \left|A_{i,h}(m)A_{j,h'}(n)-A_{i,0}(m)A_{j,0}(n)\right|
                 \ll_{w,\chi} h^2+(h')^2 .                            \tag{2}
\]
Here \(0\le h,h'\le1/4\) are fixed first; equal cutoffs are allowed. The proof also gives the uniform prelimit bound with exponent \(1/4\) in place of 2.

### Exact endpoint check

Write \(\Lambda_m(t)=-\sum_{d\mid m,\ \log_m d\le t}\mu(d)\),
\(T_m v=\int_0^1 \Lambda_m(t)v(t)\,dt\). The sign convention yields
\(\Lambda_m(1-t)=-\mu(m)\Lambda_m(t)\) almost everywhere. With
\(u_2(t)=\sqrt6(1-2t)\), \(u_3(t)=\sqrt{10}(6t^2-6t+1)\) on \((0,1)\),
\[
 T_m1=-P,\qquad T_m(u_i^2)T_m1=2P,\qquad
 (T_m u_2)^2=2E,\qquad (T_m u_3)^2=2O .
\]
For the first and last two identities use the finite differences of primitives of \(1,u_2,u_3\); both \(u_i\) have mean zero, reflection kills the other unwanted parity, and the top differences are \(-2\sqrt6\prod\log_m p\) and \(-12\sqrt{10}\prod\log_m p\) at ranks two and three. For the second identity only primes matter, and \(\int_0^1u_i^2=2\). Hence
\[
 \begin{split}
 P+E&=\tfrac14\iint (u_2(t)+u_2(s))^2\Lambda_m(t)\Lambda_m(s)\,dt\,ds,\\
 O-P&=-\tfrac14\iint (u_3(t)-u_3(s))^2\Lambda_m(t)\Lambda_m(s)\,dt\,ds
 \end{split}
\]
on the full square. Simultaneous reflection folds these integrals to \(t+s<1\) with kernels \(12(1-t-s)^2\) and \(-180(t-s)^2(1-t-s)^2\). Integrating each over \(t\ge y,\ s\ge z,\ t+s<1\) gives \(F_{2,0}\) and \(F_{3,0}\) respectively. This proves the exact formulas in (1) at zero. In (1) the cutoff is applied **after** this integration.

## 2. The joint positive majorant

For real \(\alpha\) put \(\langle\alpha\rangle=1+|\alpha|\) and
\[
 S_\alpha(m)=\sum_{d\mid m}\mu(d)e^{i\alpha\log_m d},\qquad
 G_\alpha(m)=|S_\alpha(m)|^2
          =\prod_{p\mid m}\left(2-2\cos(\alpha\log_m p)\right)
\]
on the stipulated squarefree support. We shall use
\[
 \begin{split}
 B^{-1}[G_\alpha,G_\beta]
      &\ll_w \langle\alpha\rangle^{15/4}\langle\beta\rangle^{15/4}
                              &&\text{uniformly in }N,\alpha,\beta,\\
 \limsup_{\substack{N\to\infty\\2\mid N}} B^{-1}[G_\alpha,G_\beta]
      &\ll_w \langle\alpha\rangle^2\langle\beta\rangle^2
                              &&\text{for each fixed }\alpha,\beta.
 \end{split}                                                         \tag{3}
\]
The implied constant on the second line is independent of the two fixed frequencies. We give the details as the reflected line and the primes dividing N must be retained.

If \(\max(|\alpha|,|\beta|)>N^{1/10}\), the first bound follows immediately by \(G_\alpha(m)\le4^{\omega(m)}\ll_\epsilon N^\epsilon\) and the same bound for n. Otherwise split the interval of m into \(\lceil N^{1/10}\rceil\) equal real cells of length \(X\asymp N^{9/10}\), and take a representative \(m_0\) in each, with \(n_0=N-m_0\). For \(x_p=\log p/L\), on this cell the m factor at p is at most
\[
 f_p=\min\{4,\ 2-2\cos(\alpha_0 x_p)+C x_p/L\},
                  \qquad \alpha_0=\alpha L/\log m_0 .
\]
Indeed \(|\alpha|\,|\log_m p-\log_{m_0}p|\ll x_p/L\). Use \(g_p\) for the corresponding n bound with \(\beta_0=\beta L/\log n_0\).

We first prove the cell estimate
\[
 \sum_{\substack{m\ {\rm in\ cell}\\n=N-m}}G_\alpha(m)G_\beta(n)
 \ll \frac{\mathfrak S X}{L^2}
    \exp\left(\sum_{p\le N}\frac{f_p+g_p}{p}
                    +\sum_{p\mid N}\frac{f_p g_p}{p}\right).          \tag{4}
\]
Bound w separately by its supremum. Take \(\delta=1/200\). On m take primes in increasing order through \(N^\delta\), stopping as soon as their product s reaches \(N^\delta\); if this never happens, take all of them. In the crossing case \(s\le N^{2\delta}\) and choose the unique \(t=\delta 2^{-j-1},\ j\ge0\), with \(t<\log_N P^+(s)\le2t\). Otherwise \(s<N^\delta\) and set \(t=\delta\). In either case all remaining primes exceed \(N^t\), so
\[
                    G_\alpha(m)\le4^{1/t}\prod_{p\mid s} f_p .
\]
Use \(s',t'\) for n. For each fixed pair \(s,s'\) we may ignore the ordering constraints, retaining the two divisibilities and the necessary roughness of the cofactors.

The two divisibilities are compatible only when \((s,s')\mid N\), in which case m is in one class modulo \(b=[s,s']\le N^{4\delta}\). Off primes dividing b, sieve out \(m\equiv0\bmod p\) through \(N^t\) and \(m\equiv N\bmod p\) through \(N^{t'}\). The count is at most
\[
                 \ll\frac{\mathfrak S X}{b\,L^2t t'}
                       \prod_{p\mid b}(1+C_1/p).                     \tag{5}
\]
Indeed if \(\nu_p\) denotes the number of distinct forbidden classes then \(\nu_p<p\) since N is even. Comparing \(\prod(1-\nu_p/p)\) with the two one-root products, in the overlap off b the ratio is \(1/(1-1/p)\) for \(p\mid N\) and \(1-1/(p-1)^2\) otherwise. Dropped primes in b cost at most \(1+C_1/p\) each. Mertens' bounds give the displayed density, including when \(tL\) or \(t'L\) is small.

For clarity, take the elementary Selberg square on primes with \(\nu_p>0\), using divisors through \(D=N^{1/10}\). With \(a_p=\nu_p/p\), \(h_p=a_p/(1-a_p)\) extended multiplicatively on squarefree divisors composed of these primes, set \(H=\sum_{d\le D}h_d\) over those divisors, and use
\[
             \lambda_d=\frac{\mu(d)h_d}{a_d H}
                       \sum_{\substack{e\le D/d\\(e,d)=1}} h_e .
\]
All sums here use the same support. Then \(\lambda_1=1,\ |\lambda_d|\le1\) by appending all divisors of d to e in H. The mean square is \(1/H\) by \(\sum_{d:r\mid d}\lambda_d a_d=\mu(r)h_r/H\) (sum over d divisible by fixed r), and \(a_{[d,e]}=a_d a_e\sum_{r\mid(d,e)}1/h_r\). The square is applied to the divisor sum on the product of primes where a forbidden class occurs. The fraction \(H/\prod(1+h_p)\) is bounded below by a constant: choose each p independently with probability \(a_p\), so the expected logarithm of the divisor is at most \(2\delta L+O(1)\) by \(\sum_{p\le x}\log p/p=\log x+O(1)\), and use Markov. The rounding \(O(N^{1/5+o(1)})\) from at most \(2^{\omega([d,e])}\) classes per pair is absorbed in (5).

In the crossing case multiply the bound for each s by
\[
           \exp(-A\delta/t)\prod_{p\mid s}\exp(A x_p/t)\ge1,
                        \qquad A=500.
\]
Use multiplier one in the noncrossing case. Let \(F_p=f_p\exp(A x_p/t)\) for \(x_p\le2t\) in a crossing case, \(F_p=f_p\) for \(x_p\le t=\delta\) otherwise, and \(F_p=0\) at all remaining p; define \(H_p\) from \(g_p,t'\) the same way. The terms from (5) and the two small parts now sum, apart from the factors outside s and \(s'\), to at most
\[
   \prod_{p\le N}\left(1+(1+C_1/p)
                       \frac{F_p+H_p+1_{p\mid N}F_p H_p}{p}\right).
\]
The third term is essential: a prime of both small parts costs \(1/p\), not \(1/p^2\), and is allowed precisely at primes dividing N. All local weights are bounded by \(4e^{2A}\). The logarithm of this product is bounded above by the exponent in (4) plus \(O_A(1)\), since
\[
  \sum_{p\le N^{2t}}\frac{e^{A x_p/t}-1}{p}
            \ll_A \sum_{p\le N^{2t}}\frac{\log p}{tLp}\ll_A1,
\]
uniformly even at the lowest nonempty scale, and the extra \(O_A(1/p^2)\) factors are summable. The factors still outside the sum cost
\[
 \frac{4^{1/t}}t\exp(-A\delta/t)
\]
for each crossing scale, summable since \(A\delta>\log4\); the single noncrossing scale costs an absolute constant. The same is true on the second arm. This proves (4).

## 3. Frequency estimates including the common primes

For real u, absolute convergence at \(\sigma=1+1/L\) gives
\[
 \sum_{p\le N}\frac{2-2\cos(u x_p)}p
              =2\log L-2\log|\zeta(\sigma+iu/L)|+O(1).              \tag{6}
\]
Indeed prime powers of exponent at least two cost \(O(1)\) in the Euler logarithm. Replacing \(p^{-\sigma}\) by \(1/p\) up to N costs \(O(1)\) by the log-weighted prime sum, and \(\sum_{p>N}p^{-\sigma}\ll1\) by the elementary Chebyshev upper bound and partial summation. Adding \(C x_p/L\) inside the prime sum for (4) costs \(O(1)\).

When \(|u|\le cL\) for a sufficiently small absolute c, the Laurent expansion at 1 bounds (6) by \(2\log\langle u\rangle+O(1)\). Otherwise use
\[
                  \zeta(\sigma)^3|\zeta(\sigma+i v)|^4
                              |\zeta(\sigma+2i v)|\ge1,
                    \qquad v=u/L,
\]
by \(3+4\cos x+\cos 2x\ge0\) in the Euler logarithm. For \(|v|\ge c\), summing to \(2+|v|\) and comparing the tail with its integral gives
\(|\zeta(\sigma+2iv)|\ll_c\log(2+|v|)\). Thus the exponential of (6) is at most
\[
            \ll L^{7/2}(\log(2+|u|))^{1/2}
                        \ll\langle u\rangle^{29/8}
             \qquad (|u|>cL).                                       \tag{7}
\]
In particular no zero-free hypothesis is used. The cell frequencies \(\alpha_0,\beta_0\) are each within a factor two of the original absolute frequencies.

Finally, if \(\min(|\alpha|,|\beta|)\le \sqrt L\), then at \(p\le L^2\) the corresponding local weight in (4) is \(O((\log L)^2/L)\) by \(2-2\cos x\le x^2\); at \(p\mid N,\ p>L^2\) use \(\sum 1/p\le L/(L^2\log 2)\). The common-prime exponential factor in (4) is therefore \(O(1)\). If both frequencies exceed \(\sqrt L\), the same split and Mertens' estimate give at most \(O((\log(2+L))^{16})\), which is \(O(\langle\alpha\rangle^{1/8})\). Combining with (7) and summing cells proves the uniform bound in (3). For fixed frequencies only the first cases apply for all sufficiently large N, proving the second bound.

## 4. Realizing the cutoff with absolutely summable transforms

Use the Fourier convention \(\widehat f(u)=\int f(a)e^{-iua}\,da\). For \(k=4,6\), write
\[
 D_{k,h}(a)=a_+^k(1-\chi(a/h)),\qquad
 |\widehat D_{k,h}(u)|\ll_\chi \frac{h^{k+1}}{(1+h|u|)^{k+1}} .
\]
This follows by scaling from \(h=1\) and the bounded variation of its kth derivative, including the jump at zero. In particular for \(0\le b<4\),
\[
            \int |\widehat D_{k,h}(u)|\langle u\rangle^b\,du
                          \ll_{b,\chi} h^{k-b}.                       \tag{8}
\]
For the full uncut kernel on the actual range \(a\le1\), take \(h=1\) here, since \(D_{k,1}(a)=a_+^k\) there. To handle \(1\) and \((y-z)^2\) use fixed smooth compactly supported extensions \(\varphi\) of the corresponding functions of \(y-z\) from \([-1,1]\).

Fourier inversion of \(D_{k,h}(1-y-z)\varphi(y-z)\) in (1) gives, up to the Fourier normalization, the integrand
\[
               \widehat D_{k,h}(u)\widehat\varphi(v)e^{iu}
                             S_{v-u}(m)S_{-v-u}(m).
\]
The absolute value of the product of the S factors is at most
\((G_{v-u}(m)+G_{-v-u}(m))/2\). Consequently there are positive finite measures \(\nu_h\) on real frequencies, independent of N, such that
\[
  |R_{i,h}-R_{i,0}|=|Z_{i,h}-P|
       \le \int G_\alpha\, d\nu_h(\alpha),\qquad
  \int\langle\alpha\rangle^b\,d\nu_h(\alpha)\ll_{b,\chi}h^{4-b}
                \quad(0\le b<4).                                   \tag{9}
\]
For instance take the sum of the two pushforwards at \(v-u,-v-u\) of the absolute transform weights for all displayed terms, including the factor 15. Use \(\langle u\pm v\rangle\le\langle u\rangle\langle v\rangle\) and (8). Put \(\nu_0=0\) for the **difference**. For the uncut R use the analogous fixed measure constructed from \(D_{k,1}\); for P the measure \(\tfrac14\delta_\pi\) suffices since \(G_\pi(m)=4\) on primes.

For two such fixed positive measures \(\nu,\nu'\), (3) and reverse Fatou with the integrable \(15/4\)-power majorant imply
\[
 \limsup_{\substack{N\to\infty\\2\mid N}}
 \iint \frac{[G_\alpha,G_\beta]}B\,d\nu(\alpha)d\nu'(\beta)
          \ll_w \int\langle\alpha\rangle^2d\nu(\alpha)
                     \int\langle\beta\rangle^2d\nu'(\beta).
\]
Expand the desired difference into two terms with one cut error and one uncut arm, and one term with two cut errors. The last display and (9) give (2), even with different choices of R or Z on the two arms. Using the uniform bound of (3) instead gives a prelimit bound \(O_{w,\chi}(h^{1/4}+(h')^{1/4})\) for all sufficiently large N.

The argument controls actual simultaneous truncation error by a positive upper sieve. It provides no new lower bound for the resulting two-arm test, and a factorization of its mixed main terms is not a consequence of (2).

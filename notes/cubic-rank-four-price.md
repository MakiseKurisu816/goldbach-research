# A one-dimensional deficit for the actual cubic rank-four payment

This is a **separate upper bound**, not an additional debit to subtract from an upper bound already covering rank four. In particular, it is not a bound on the sum of all three composite ranks by the same number.

## 1. The signed comparison on the original half

Use [CA](cubic-antichain.md) and [CFP](cubic-fourier-price.md), with the same even \(N\), \(L=\log N\), \(J_-=[N/L^8,N/2)\), \(H=\mathfrak S(N)N/(2L^2)\), the same fixed \(A\ge10^6\) in \(B=\sqrt N/L^A\), and **one** of \(X=N^{\eta^{.9995}},N^{\eta^{.9988}}\) throughout. Write
\[
 \langle F\rangle=H^{-1}\sum_{m\in J_-}\mu^2(m)1_{P^-m>X}
                                  F(m)1_{N-m\ {\rm prime}},
 \qquad A_j(m)=\sum_{d\mid m}\mu(d)(1-2\log_m d)_+^j .
\]
Only squarefree rows will be used. Put \(\mathcal C_{X,k}=\langle1_{\omega=k} A_3\rangle\) for \(k=2,3,4\); \(O_{\rm ls}\) refers to the first limsup, \(N\to\infty\) at fixed small \(\eta\), then \(\eta\downarrow0\). The claim is
\[
 \boxed{\mathcal C_{X,4}\le 2.263+O_{\rm ls}(\eta^{.043}).}          \tag{1}
\]
We use no almost-prime substitute on the right. The leading constant from applying the angular upper price to this rank alone would have been \(4d_4(A_3)=2.6015\ldots\).

For either \(j=3,4\), CA (4) gives \(\langle A_j\rangle=2j+O_{\rm ls}(\eta^{.043})\): in CA §1 integrate against \(-{\rm d}(1-2u)^j\), so the coefficient of the Dickman integral is \(2j\) at zero. The same finite first moment and \(O_A(\log L/L)\) per divisor suffice to change exponents and restore the cutoff on both powers. Set \(T=A_4-A_3\). We have \(\langle T\rangle=2+O_{\rm ls}(\eta^{.043})\).

List \(t_i=\log_m p_i\) in increasing order. On ranks one and two \(T\ge0\) immediately. On rank three, if the largest coordinate is below \(1/2\), the only nontrivial low divisors are singletons, and \(T\ge0\) follows term by term. Otherwise let \(x,y\) be the first two and \(M=1-x-y\). Ordinary differences give for independent \(U,V\) uniform on \([0,x],[0,y]\)
\[
 A_j=4j(j-1)xy\,\mathbb E(1-2U-2V)^{j-2}.
\]
Thus \(A_4/A_3\ge2M\ge1\) by the second-moment inequality.

At odd ranks above three \(A_3=0\); at even ranks above four \(A_4=0\), by complementary divisors and the full polynomial difference. At rank five \(A_4\ge0\) and at rank seven \(A_4\le0\). Indeed take four differences by integration as in CA (5) and the fifth by differencing the resulting threshold. This gives \(16\cdot 4!\) times the convolution of the five interval indicators at \(1/2\), followed by the remaining differences. That convolution is symmetric unimodal about \((\sum_{i\le5}t_i)/2\). At rank seven the two outer evaluations have distance \((t_6+t_7)/2\) from the center and the two inner evaluations distance \(|t_6-t_7|/2\). This proves both signs. At rank six \(A_3\le0\) by CA §2. Consequently the only costs in upper bounding the rank-four part of \(T\) by its full mean are the positive \(A_3\) tail at even ranks at least eight and the negative \(A_4\) tail at odd ranks at least seven.

## 2. The fourth-power tail

Use the ordered angular measure \(d_k\) of CFP §2, namely \({\rm d}t_1\cdots {\rm d}t_{k-1}/\prod t_i\) on \(0<t_1<\dots<t_k,\ \sum t_i=1\). The positive \(A_3\) tail costs less than \(.044\) by CFP §4. The following independent calculation bounds the negative \(A_4\) tail by \(.044\) as well.

For odd \(k\ge7\), put \(u_k=d_k(A_4),\, v_k=d_k(|A_4|)\). Precisely as in CFP (3), now using
\[
 x|x|^3=\frac{48}{\pi}\int_0^\infty
 \big(\sin(yx)-yx+(yx)^3/6\big)\frac{{\rm d}y}{y^5},
 \qquad x_+^4=(x^4+x|x|^3)/2 ,
\]
we get
\[
 u_k=\frac{4(-1)^{(k-1)/2}}{\pi k!}\int_0^\infty
             (2\arctan y)^k\frac{{\rm d}y}{y^5},\qquad
 v_k\le\frac{4}{\pi k!}\int_0^\infty G(y)^k\frac{{\rm d}y}{y^5}.       \tag{2}
\]
The first identity on the preceding line of kernels follows by one integration by parts from the cubic cosine identity. The sine difference gives the imaginary part of \(i^k\prod_j 2\sin(yt_j)\), and the radial Laplace factor is \(\Gamma(4)=6\). The bound for \(G\) in CFP (4) gives absolute convergence, justifying the integration.

The signs alternate with decreasing magnitudes (successive ratio at most \(\pi^2/((k+1)(k+2))\)). Therefore \(\sum_{k\ge9,\ {\rm odd}}u_k\ge0\). For \(b=1.274/4\), use \(e^{1.60/b}<153\), the same split at one and the translated exponential integral in CFP §3. This gives
\[
 \sum_{k\ge9,\ {\rm odd}}v_k\le\frac4\pi\left(
 \frac{2^9}{9!\,5(1-4/110)}
 +\frac{153 b^9}{4(1-b^2)}\right)<.00221.
\]
Also \(-u_7<.00976\). A rational verifier for these bounds is below. By the rank-seven sign and by pricing nonnegative angular parts with CFP (2) **before** extending to full simplices, the cost is at most \(4(.00976+.00221/2)<.044\). At fixed \(\eta\) only finitely many actual ranks occur, and extension here is of nonnegative angular quantities, not of signed actual tails. Thus
\[
   \langle1_{\omega=4}T\rangle\le2.088+O_{\rm ls}(\eta^{.043}).       \tag{3}
\]

```python
from fractions import Fraction as F
from math import factorial
lo, hi = F(333,106), F(355,113)
b = F(1274,4000)
a = F(8,5)/b
assert sum(a**i/factorial(i) for i in range(31)) + (
    a**31/factorial(31))/(1-a/32) < 153
assert 4/lo*(F(2**9, factorial(9)*5)/(1-F(4,110))
           + 153*b**9/(4*(1-b*b))) < F(221,100000)
def power(a,k):
    c = [F(1)]
    for _ in range(k):
        h = [F(0)]*(len(c)+len(a)-1)
        for i,x in enumerate(c):
            for j,y in enumerate(a):
                h[i+j] += x*y
        c = h
    return c
p, q = [F(0)]*30, [hi]+[F(0)]*31
for j in range(16):
    t = F(2*(-1)**j, 2*j+1)
    if j < 15:
        p[2*j+1] = t
    q[2*j+1] = -t
I = sum(t/(i-4) for i,t in enumerate(power(p,7)) if t)
I += sum(t/(i+4) for i,t in enumerate(power(q,7)))
assert 4/lo/factorial(7)*I < F(976,100000)
```

## 3. The one-dimensional deficit at rank four

For this rank write \(M=t_4\). Complementation and CA (5) give
\[
    A_4=192\prod_i t_i,\qquad
    \frac{A_3}{A_4}=\frac14\,f_{\boldsymbol t}(0),
\]
where \(f_{\boldsymbol t}\) is the density of the sum of independent centered uniforms of lengths \(t_i\). If \(M\ge 1/2\), \(f_{\boldsymbol t}(0)=1/M\). If \(M\le1/2\) we have \(f_{\boldsymbol t}(0)\ge2\). For the latter, transferring length from a smaller to a larger coordinate, staying below \(1/2\), can only decrease the central density. Indeed at fixed sum of two lengths \(x\ge y>0\), the one-sided tail of their centered uniforms' sum beyond \(r\ge0\) is
\[
 \begin{cases}
   1/2-r/x,&2r\le x-y,\\
   ((x+y)/2-r)^2/(2xy),&x-y<2r<x+y,\\
   0,&2r\ge x+y .
 \end{cases}
\]
It increases weakly with x. Integrate against the remaining symmetric unimodal density by its centered interval level sets. This proves the assertion; zero lengths are obtained by limits (at least two lengths remain positive and their sum has continuous density). Finish at \((1/2,1/2,0,0)\), of center density 2.

Use \(a=.39\). We only need the positive deficit \((A_3-a A_4)_+\). Its integral is
\[
 \begin{split}
 D&=d_4(A_3)-\tfrac43 a+
     \tfrac43\int_{b}^{1}\left(a-\tfrac1{4t}\right)12(1-t)^2\,{\rm d}t,\\
 &\hspace{35mm} b=1/(4a)>1/2.                                      \tag{4}
 \end{split}
\]
Indeed \(d_4(A_4)=192/(4!\,3!)=4/3\), the normalized \(A_4\) measure is uniform on the full simplex after random ordering, and above one half the density of its largest coordinate is \(12(1-t)^2\). The integral on the right is
\[
          4a(1-b)^3-3(-\log b-3/2+2b-b^2/2)<.008323 .
\]
For reproducibility, CFP (3) holds also for \(k=4\), since all polynomial terms still vanish and the integral converges at zero. Thus
\[
 d_4(A_3)=\frac2\pi\int_0^\infty\frac{(\arctan y)^4}{y^4}{\rm d}y
    =4\log2-\frac{\pi^2}{6}-\frac{\pi^2}{3}\log2+\frac32\zeta(3)<.6504 .
\]
For the evaluation put \(J_j=\int_0^{\pi/2}x^j\cot x\,{\rm d}x\). Integration by parts and \(y=\tan x\) give the integral before multiplication by \(2/\pi\) as \(4J_1-\pi^3/12-(4/3)J_3\). Integrating \(\log(2\sin x)=-\sum_{n\ge1}\cos(2nx)/n\) (or its Abel limit, dominated by \(O(1+|\log x|)\)) gives \(J_1=(\pi/2)\log2\) and \(J_3=(\pi/2)^3\log2-9\pi\zeta(3)/16\). For the upper bound use \(\pi>3.14159\), \(\zeta(3)\le\sum_{n\le100}n^{-3}+1/20000<1.202058\), and for both logarithms use ten terms of \(2\sum_{j\ge0}s^{2j+1}/(2j+1)\), \(s=(x-1)/(x+1)\), with absolute remainder at most \(2|s|^{21}/(21(1-s^2))\).

Hence \(D<.1415\). On each actual rank-four row,
\((1-a)A_3=aT+(A_3-aA_4)\).
Apply (3) and CFP (2) to the positive deficit only, obtaining
\[
 \mathcal C_{X,4}\le\frac{.39\cdot 2.088+4\cdot.1415}{.61}
           +O_{\rm ls}(\eta^{.043})<2.263+O_{\rm ls}(\eta^{.043}).
\]
The remaining direct upper-sieve loss here is on \(M<25/39\); larger M cannot create a positive deficit. No assertion of a positive prime-pair count follows from this single-rank bound.

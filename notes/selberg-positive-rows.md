# Positive complete rows in the original four-term high-lcm expression

This is a genuine lower bound on the **whole incident family** of a six-prime sector in the exact joint mask of [the two-ended high-lcm remainder](selberg-joint-lcm.md) (JL). The other endpoint is unrestricted. In particular positivity is not obtained by discarding adverse partner classes. Pairs whose two endpoints lie in the chosen sector have negative sign and are counted just once. The assertion is local: the signed sum on the complement is unknown.

## 1. The original kernel and a fixed open box

Use the even target \(N,\ L=\log N,\ \nu d=(\log d)/L\), the nonnegative smooth symmetric weight \(w(t)=w(1-t)\) supported in \([1/4,3/4]\), and the normalization
\[
 I=\int w>0,\quad \mathfrak S=\prod_{p\mid N}(1-1/p)^{-1}
             \prod_{p\nmid N}(1-1/(p-1)^2),\quad B=\mathfrak S NI/L^2,
 \qquad [F,G]=\sum_{m+n=N}w(m/N)F(m)G(n).
\]
Use precisely the smooth functions, coefficients and cutoffs \(A_i,R_i^*,T_i,u,v,z,\Psi,H_i\) of JL (1)–(2), with \(0<h<.001\), and write
\[
 \begin{split}
 L_i(m)&=R_i^*(m)-H_i(m)
     =1_{(m,N)=1}\sum_{k\mid m}A_i(k)(1-u(\nu k)),\\
 \mathcal K(m,n)&=H_2(m)T_3(n)+T_2(m)H_3(n)-T_2(m)T_3(n)\\
 &\qquad -1_{(m,N)=1}\sum_{k\mid m,\ l\mid n} A_2(k)A_3(l)\Psi(\nu k,\nu l).
 \end{split}                                                          \tag{1}
\]
Thus \(\sum w(m/N)\mathcal K(m,n)\) is precisely the four-term sum added to \(2B\) in JL (3). As there, take even N to infinity first at fixed h, and then h down to zero.

Define \(Z(m)\) to indicate that \((m,N)=1\) and m is the product of six distinct primes, five with exponents \(x_i=\nu p_i\) in the first interval below and the sixth with \(y=\nu p_6\) in the second:
\[
            .1424<x_i<.1436,\qquad .2819<y<.2881 .                  \tag{2}
\]
The five primes are unordered. Our result is
\[
 \boxed{\displaystyle
 \liminf_{h\downarrow0}\liminf_{\substack{N\to\infty\\ 2\mid N}}
  \frac{1}{B}\sum_{m+n=N} w(m/N)\,
    1_{Z(m)+Z(n)>0}\,\mathcal K(m,n)> 1.3\cdot10^{-13}.}             \tag{3}
\]
The numerical value is only a convenient conservative floor. The more informative assertion is the signed formula in §4: a positive multiple of B plus a nonnegative weighted prime measurement, before a favorable overlap correction. Prime indicators in that formula come from a comparison of the full partner column, not from counting any prime row of (1) as nonzero.

## 2. Pointwise evaluation at the marked endpoint

Every subset of the six primes with total exponent below \(1/2\) consists of at most three of the first five, or the sixth and at most one of the first five. These totals are \(\le .4317\). All others have exponent \(\ge\min(4\cdot.1424,.2819+2\cdot.1424)=.5667\). Thus the low column includes exactly the first list with weight one; on that list \(1-\nu d-\nu e\ge1-2\cdot.4317\) for \([d,e]=k\), so the smooth cutoff is identically one. On the high list \(u(\nu k)=v(\nu k)=1\). For any \(u(\nu l)\ne0\),
\[
             \nu k+\nu l>.5667+.5-.001/4>1.010.
\]
Consequently \(\Psi(\nu k,\nu l)=u(\nu k)u(\nu l)\) on **all** terms when \(k\mid m\) and \(Z(m)=1\), with the same equality in reverse. This is not claimed if neither endpoint is marked.

For transparency here is a short polynomial calculation of both low entries. For a low subset S, write \(t_j\) for the exponents in it. Set
\[
 \begin{array}{ll}
 a(t)=-12t^2+24t^3-14t^4, & b(t,r)=24t^2r^2,\\
 c(t)=-30t^4+60t^5-32t^6, & d(t,r)=-360t^2r^2(1-t-r)^2 .
 \end{array}
\]
Then \(A_2(k)=\mu(k)V_2(S),\ A_3(k)=-\mu(k)V_3(S)\), where
\[
 \begin{split}
 V_2(S)&=1+\sum_j a(t_j)+\sum_{j<l} b(t_j,t_l),\\
 V_3(S)&=1+\sum_j c(t_j)+\sum_{j<l} d(t_j,t_l)
              +1440\sum_{j<l<r}t_j^2t_l^2t_r^2 .
 \end{split}                                                          \tag{4}
\]
Indeed with \(g_j(z)=2e^{-t_jz}-e^{-2t_jz}\), these polynomials are
\[
 4![z^4]e^z\prod_j g_j(z),\qquad
 6![z^6]e^z\left(\prod_jg_j(z)+z^2\sum_j t_j^2 e^{-t_jz}
                              \prod_{l\ne j}g_l(z)\right).
\]
For each prime in the lcm the two exclusive placements and one shared placement give \(g_j\) after extracting its Möbius sign. In the squared difference \((\nu d-\nu e)^2\) the cross terms cancel by the two exclusive placements. A marked exclusive prime contributes \(2t_j^2e^{-t_jz}\); the count is \(15\cdot4!\cdot2=6!\). Expansion gives (4), using \(g_j(z)=1+O(z^2)\).

On summing over the low list with sign \((-1)^{|S|}\), the constant coefficient is zero. A marked small prime, the sixth alone, a pair of small primes, a mixed pair, or a triple of small primes has coefficient \(-2,4,-2,1,-1\), respectively; triples involving y have zero. Hence on this box
\[
 \begin{split}
 L_2&=4a(y)-2\sum_i a(x_i)-2\sum_{i<j}b(x_i,x_j)+\sum_i b(x_i,y),\\
 L_3&=-4c(y)+2\sum_i c(x_i)+2\sum_{i<j}d(x_i,x_j)-\sum_i d(x_i,y)
                 +1440\sum_{i<j<r}x_i^2x_j^2x_r^2 .
 \end{split}                                                          \tag{5}
\]
Here i,j,r run over the first five. At \(x_i=.143,\ y=.285\) the entries are \(-.23673225634\) and \(-.11682653028118\ldots\). Throughout (2),
\[
          -.288<L_2<-.186,\qquad -.174<L_3<-.0604 .                 \tag{6}
\]
For example a and c are decreasing and b and \(-d\) are increasing in each variable on the applicable rectangles (for \(-d\), use \(2t+r<1,\ t+2r<1\)). Thus put \(x_\pm=.143\pm.0006,\ y_\pm=.285\pm.0031\); an upper bound for each entry is
\[
 \begin{split}
 &4a(y_-)-10a(x_+)-20b(x_-,x_-)+5b(x_+,y_+),\\
 &-4c(y_+)+10c(x_-)+20d(x_-,x_-)-5d(x_+,y_+)+14400x_+^6.
 \end{split}
\]
Reverse every subscript for lower bounds. These rational evaluations give (6).

Finally, at a marked endpoint on the support of w, the uncut columns in logarithms to base m vanish by the exact identities of *A same-cutoff two-arm estimate on the exact reflected line* (SCut), §1, since the rank is six. Changing to base N costs \(O(1/L)\) uniformly by the bounded derivatives of the two uncut positive-part kernels and \(|1-\nu m|\le\log4/L\). The cutoff then costs at most \(4^6\cdot16(2h)^4\), since \(\chi\in[0,1]\) and only \(0<1-\nu d-\nu e<2h\) changes. Thus
\[
             |H_i(m)+L_i(m)|\le 4^6\cdot16(2h)^4+O(1/L).
\]
For all sufficiently large N this implies
\[
                H_2>H_3>.060,\qquad H_2<.289,\qquad H_2-H_3>.011 . \tag{7}
\]

## 3. Testing the unrestricted partner

Write \(D_i=ZH_i\), and let \(h_i(\mathbf x,y)\) denote the actual function \(H_i\) on a list from (2) prime to N: sum \(A_i(k)\) over the high list in §2 using the subset coordinates. At fixed h it is smooth, with a compactly supported smooth extension on a neighborhood of the closed box. Set
\[
 d_i=\frac1{5!}\int_{(.1424,.1436)^5}
       \frac{h_i(\mathbf x,1-\sum x_j)}
       {(1-\sum x_j)x_1x_2x_3x_4x_5}\,d\mathbf x,\qquad
 d_Z=\frac1{5!}\int_{(.1424,.1436)^5}
       \frac{d\mathbf x}{(1-\sum x_j)x_1x_2x_3x_4x_5}.
\]
Indeed \(1-\sum x_j\) is in \((.282,.288)\), strictly inside the last interval. Formula (7) holds also on this limiting simplex (no \(O(1/L)\) change of logarithms), so \(d_3>.060d_Z,\ 0<d_2<.289d_Z\).

Use \(s_2=1,\ s_3=-1\), and the exact constants of JL (7):
\[
       b_2=2,\qquad b_3=-15\int_0^1 t^4(1-\chi(t/h))\,dt,\qquad
                              |b_3|\le96h^5 .
\]
We need, for \(i,j\in\{2,3\}\),
\[
 \begin{split}
 [D_i,L_j]&=(d_i b_j+o_h(1))B,\\
 [D_i,\,|R_j^*-T_j-s_jP|]&\le (O(h^2)+o_h(1))B .                    \tag{8}
 \end{split}
\]
The second line has a constant independent of h. In particular no absolute reciprocal sum of lcm coefficients is used to absorb an \(O(h^2)\) error in the first.

For the first line use the fixed-rank proof of JL §5 with the following details. On each prime list, allowing repetitions among the first five and dividing by \(5!\) removes the ordering restriction: repetitions and nonunits at N cost \(O(N^{1-.1424+o(1)})\) even with the divisor weights, by counting multiples of \(p^2\) and of \(p\mid N\) with \(p>N^{.1424}\). The same loss up to log powers suffices in the prospective principal terms by reciprocal summation. For \(k\le N^{.5-h/8}\), \((k,N)=1\), replace \(1_{m\equiv N\bmod k}\) by \(1_{(m,k)=1}/\varphi(k)\) against the weighted six-prime column.

For clarity, the required sum over k of absolute discrepancies has arbitrary log savings. Truncate \(\tau(k)^2\) at a fixed sufficiently large log power, using \(|A_j(k)|\ll\tau(k)^2\), the trivial count \(O(N/k+1)\), and the log-power bound on \(\sum_{k\le N}\tau(k)^4/\varphi(k)\) as in JL §5. On each prime dyad box meeting the product support, separate \(h_i\) by Fourier inversion in the six exponents, leaving the individual prime intervals unchanged. Separate w by Fourier inversion in \(\log(m/N)\). At fixed h these smooth factors have finite transform norms of every polynomial order, so frequencies beyond a sufficiently large fixed log power cost arbitrary log savings by counting ordered products, with bounded multiplicity, in each progression. Isolate the sixth prime of length U and group the remaining five at length V. The coefficients are bounded independently of N after separation, \(UV\asymp N,\ \min(U,V)\gg N^{.14}\). The small-conductor step is Siegel–Walfisz on the sixth prime and partial summation, omitting the \(O(L)\) possible primes dividing k. For conductor \(q\asymp Q>L^C\), the reduced primitive-character large sieve of JL §5, with \(k=qt\) and the extra t-coprimality on the two groups, costs at most
\[
             L^{O(1)}(N/Q+N^{.93}+\sqrt N Q)
\]
including the \(\sum_t1/\varphi(t)\) price and boxes. The first term saves arbitrarily many log powers by choosing C, and the last saves a power at fixed h. Thus the replacement holds. Removing \((m,k)=1\) in this main term costs \(N^{1-.1424+o(1)}\), since every affected prime of k exceeds \(N^{.1424}\). The prime number theorem in the sixth prime, and reciprocal summation in the other five, give \(\sum_m w(m/N)D_i(m)=(d_i+o_h(1))NI/L\). The fixed margin at both ends of the sixth interval makes this uniform over the other five. Now use the signed second line of JL (8) to get the first line of (8) here.

For the second line, \(0\le D_i\ll Z\) by (7), with a uniform constant. On this fixed six-prime box, Z is bounded by a fixed multiple of either normalization of the positive Fourier majorant \(G_\pi\) of SCut and JL, since all exponents stay above .14. JL §3 therefore transfers \(R_j^*\) to the squarefree cut column with logarithms to the endpoint base at cost \(o_h(B)\), including all prime-power exceptions on the partner. SCut (3),(9) bound the absolute change to the uncut kernel by \(O(h^2 B)\) in limsup: use its \(15/4\) majorant first and its exponent 2 for each fixed frequency, against \(G_\pi\). The uncut column equals \(s_jP+T_{j,0}\) exactly by SCut §1. Cutting \(T_{j,0}\) at \(P^->N^h\) costs \(O(h^2B)\) in limsup by JL (6) at the two frequencies \(\pi\), summing \((\log p/L)^2/p\) for \(p\le N^h\). This proves (8). The use of absolute bounds here does not presuppose a sign for the unrestricted partner.

## 4. Both orientations and exact removal of duplicates

On the marked m, \(T_i(m)=0\). The exact mask identity in §2 gives
\[
 \begin{split}
 \sum_{m+n=N} w(m/N) Z(m)
              \big(\mathcal K(m,n)+\mathcal K(n,m)\big)
   &=[D_2,T_3-H_3]+[D_3,T_2-H_2]\\
   &=(2d_3+b_3d_2)B+[D_2-D_3,P]
                        +(O(h^2)+o_h(1))B.                            \tag{9}
 \end{split}
\]
Indeed \(T_j-H_j=L_j-s_jP-(R_j^*-T_j-s_jP)\) pointwise, and (8) applies to each term. Crucially the unestimated measurement in (9) has **nonnegative** coefficient by (7); no distribution of actual reflected primes on these rows is needed.

The ordered sum over the union in (3) equals the first line of (9) **minus**
\(\sum w(m/N)Z(m)Z(n)\mathcal K(m,n)\), by symmetry of w. At such a double hit,
\(\mathcal K(m,n)=-H_2(m)H_3(n)<0\) pointwise, including both possible orderings. Thus the entire correction is favorable, without any independence assumption. Finally the iterated lower limit of the normalized union is at least
\[
    .120\,d_Z\ \ge\
     .120\,\frac{(.0012)^5}{120(.144)^5(.29)}
                      >1.3\cdot 10^{-13}.
\]
This proves (3). The whole argument concerns the same original mask on the exact reflected integers. It does not assert a positive total for the other rows, nor may it be added to a separate subfamily estimate unless an overlap has actually been removed.

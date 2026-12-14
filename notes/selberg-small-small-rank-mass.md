# Summing the real small–small contribution over prime-factor ranks

Let D, A, \(J_s,J_r\), w, B, \(L=\log N\), \(I=\int w\), \(\nu=\log_N\), and the ordered pairing be as in [the full rough–small Selberg cross](selberg-full-rough-small-cross.md) (SFC). In particular \(D=N^{1/4}\exp(-L/\sqrt{\log L})\), \(B=\mathfrak S NI/L^2\),
\[
 [F,G]=\sum_{m+n=N}w(m/N)F(m)G(n),\qquad
 J_s(m)=1_{(m,N)=1}1_{P^-m\le D} A(m)^2
\]
on this support. We use the same ordinary upper linear sieve and convolution estimate as SFC. We first test **compact, finite lists of genuine prime factors**. Only after passing to a lower limit do we sum all the ranks analytically. The argument does not extrapolate fixed-rank error constants to a growing rank.

## 1. Statement

For \(0\le u\le1/2,\ 0\le x\le1\), define
\[
 \Theta(u)=\min\left(1-u,\frac{2-7/32+3u}{5}\right),
 \quad c(u)=\max\{0,4-2/\Theta(u)\},\qquad
 C(x)=c(\min\{x,1-x\}).
\]
This extends the relevant part of SFC's c. In particular \(c(u)>0\) precisely for \(23/96<u<1/2\). Let
\[
 F(t)=\begin{cases}
     16t,&0<t<1/4,\\
     4-1/t,&1/4<t<1/2,\\
     4-\{1+\log(4t-1)\}/t,&1/2<t<3/4.
 \end{cases}
\]
Values at these endpoints do not affect the integrals. Use
\[
 \mathcal B_k=\{(x_1,\ldots,x_k):x_i>1/4,\ \sum_i x_i<1\},
 \qquad
 I_k=\frac1{k!}\int_{\mathcal B_k}
          F(1-\textstyle\sum_i x_i)\min_i C(x_i)
                         \prod_i\frac{dx_i}{x_i}.
\]
The new estimate is
\[
 \boxed{\quad
 \liminf_{N\to\infty,\ 2\mid N}\frac{[J_s,J_s]}{B}
           \ \ge\ I_1-I_2+I_3>.47045 .\quad}                       \tag{1}
\]
Combined with SFC on the **other two ordered blocks**, it gives an independent lower bound \(>1.39559 B\) on
\([J_s,J_s]+2[J_r,J_s]\) for large even N. It is not a bound exceeding the full composite threshold \(8B\), and it does not use the identity relating that threshold to the unknown number of prime pairs.

## 2. A finite-box transfer

Put \(d=1/4,\ f(t)=(1-4t)_+\) for \(t\ge0\). For any finite list of positive exponents put
\[
   \Lambda_f(\mathbf x)=\sum_{S\subseteq\{1,\ldots,j\}}
                 (-1)^{|S|} f\Big(\sum_{i\in S}x_i\Big).
\]
Let \(x_1+\cdots+x_j=1\), and use \(d\Sigma_j=dx_1\cdots dx_{j-1}\) on this simplex (not the unnormalized Euclidean surface element). Write
\[
  \Omega_j=\{\mathbf x>0:\ \sum_i x_i=1,\ \min_i x_i<d\},\quad
  C_*(\mathbf x)=\max_{i:x_i>d} C(x_i),
\]
taking an empty maximum as zero. We claim
\[
 \liminf\frac{[J_s,J_s]}B\ \ge\
  \sum_{j\ge2}\frac1{j!}\int_{\Omega_j}
       \Lambda_f(\mathbf x)^2 C_*(\mathbf x)
                   \frac{d\Sigma_j}{\prod_i x_i}.                  \tag{2}
\]

Fix the maximum rank and a small constant \(\rho>0\). Initially use only sorted exponents of distinct primes \(m=\prod p_i\), \(\nu p_i>\rho\). Use a finite mesh of disjoint exponent intervals, **different** for each prime in a box and in increasing order; omit diagonal cells. Keep cells wholly inside the small-factor condition with at least one coordinate below d by a fixed positive margin and the selected marker above d. The omissions are permitted by positivity and have vanishing boundary width as the grid is refined after the lower limit. For the rest of this argument all box parameters are fixed before N.

On the unit rows we have, uniformly for these lists,
\[
                A(m)=\Lambda_f((\nu p_i)_i)+o_\rho(1).              \tag{3}
\]
Indeed SFC §2 gives \(G(y)=(\log y)/\mathfrak S+O((\log L)^{O(1)})\) uniformly for \(1\le y\le D\). For each divisor b of m in the support of the linear form, removing from \(G(D/b)\) the terms sharing a prime with b costs \(O_\rho(L N^{-\rho})\), and \(h_b/g_b=1+O_\rho(N^{-\rho})\). Therefore its coefficient is \(\mu(b)(1-\log b/\log D)+o_\rho(1)\). Extending by zero beyond D changes the positive-part expression with \(4\nu b\) by \(o(1)\) uniformly. There are boundedly many divisors here.

Choose any marked coordinate i above d. Split the integer m into two groups: \(p_i\) and its full complement. Use the smaller product as the short slot, choosing its identity by the box, not by the moduli on the other side. Thus if \(x_i>1/2\), the short slot can be a **composite**. On a box with strict room choose \(1/2<\theta<\inf\Theta(u)\), u running through the exponents of this short group. If no such level is used we retain the trivial zero. We claim that for the indicator Z of the box and \(Z_0=1_{(\cdot,N)=1}Z\),
\[
 [Z_0,J_s]\ \ge\
        (4-2/\theta)\,\frac{\mathfrak S}{L}
                         \sum_m w(m/N)Z(m)+o_{\rm box}(B).          \tag{4}
\]

Here are the changes from SFC §§2–3 needed to justify (4).

* The short and long coefficients are indicators of products of primes in their distinct intervals. The factorization in a fixed box is unique. After restricting to dyads and using Mellin inversion as in SFC, the short sequence has the required Siegel–Walfisz property with auxiliary coprimality. Fix all but one of its primes. If the fixed part is not a unit modulo the progression modulus or violates the extra coprimality, the corresponding terms vanish on both sides of the unit comparison. Otherwise the free prime is in an interval at scale at least \(N^\rho\), tested at a reduced residue times the inverse of the fixed product. Ordinary prime Siegel–Walfisz and partial summation at phases \(|t|\le L^2\) apply. The extra omitted primes cost at most the divisor count of the auxiliary modulus per fixed product; there are \(O_\rho(R N^{-\rho})\) such products in a dyad of short length R. For the prime-theorem errors the harmonic sum of the fixed products is at most a fixed log power. For moduli above a sufficiently high log power use the trivial grouped bound. Every prime factor exceeds \(N^{1/(\log\log N)^3}\) eventually. The same argument gives the small-conductor step in SFC (5). Both lengths have fixed positive exponents.
* Shared factors with N on actual rows cost \(N^{1-\rho+o(1)}\) by summing \(N/p\) over \(p\mid N,\ p>N^\rho\), even with the opposite squared divisor bound. On units the exact subtraction in SFC (4) still applies: it only uses that the **opposite** linear form is 1 on D-rough numbers, not that the first endpoint is D-rough.
* Unlike SFC, the principal numerator \(1_{(m,q)=1}\) in the progression discrepancy need not be 1. For the actual Selberg moduli and the actual linear sieve moduli, replacing that numerator by 1 after the discrepancy estimate costs \(N^{1-\rho+o(1)}\). For each m of the box,
\[
 \sum_{\substack{q\le N,\ (q,m)>1}}\frac{\tau(q)^{O(1)}}{\varphi(q)}
  \ll N^{o(1)}\sum_{p\mid m}\frac Lp\ll_\rho N^{-\rho+o(1)}.
\]
The implied divisor powers are fixed; the Iwaniec decomposition has a bounded number of pieces for fixed accuracy. This bound also handles the replacement in the set-valued thinning formulation of SFC. The coprime principal numerator is retained in applying the convolution estimate itself.
* The modulus split \(Y_1=N^{u-\delta},Y_2=N^{\theta-u+\delta}\), \(Y_3=1\) in support length, and the separate Möbius test on \((q_1,q_2)\), are as in SFC §3. The exponents \(u+\theta+\delta<1,\ 7/32+5\theta-3u+4\delta<2\) hold for every fixed box with a uniform positive margin after choosing \(\delta>0\) sufficiently small. No term with \(u=1/2\) is needed.

This proves (4). On the true line \(J_s(m)\) on such a box dominates the square of \((\inf|\Lambda_f|-o_\rho(1))_+\) times \(Z_0(m)\), by (3). Apply (4). The prime number theorem on the last prime and the reciprocal prime measures on all the others give
\[
 \frac{L}{NI}\sum_m w(m/N)Z(m)\ \longrightarrow\
               \int_{\text{box on }\sum x_i=1}\frac{d\Sigma_j}{\prod_i x_i}.
\]
Indeed the last prime is evaluated at \(Ny/\prod_{i<j}p_i\) on the support of w, with last exponent \(1-\sum_{i<j}x_i+O(1/L)\). For fixed ranks bounded away from 0 all mesh walls have zero mass, so this also applies to boxes meeting the edges of the simplex.

For each box take the best available marked coordinate, using exactly one, and let the grid refine and the strict level margins decrease **after** the lower limit over N. Within the compact simplex the functions are continuous except at the finitely many cut walls. Sorting divides by \(j!\). Finally decrease \(\rho\) to zero and increase the rank bound by monotone convergence. This proves (2) using only finite sums of arithmetic estimates with no uniform error required in either limiting parameter. In fact any nontrivial subproduct in place of a marked prime could be tested by this same fixed-box argument, but the narrower choice here admits an explicit sum over all ranks.

## 3. An exact rank sum on the positive orthants

For a continuous piecewise linear function f with compact support on \([0,\infty)\), give each positive orthant of dimension j the measure
\[
 \frac1{j!}|\Lambda_f(\mathbf x)|^2\prod_{i=1}^j\frac{dx_i}{x_i}.
\]
Include the empty orthant with mass \(|f(0)|^2\). Push their sum forward under \(t=\sum_i x_i\). The answer is the measure
\[
         |f(0)|^2\delta_0+
                 \left(\int_0^t |f'(y)|^2dy\right)dt.              \tag{5}
\]
This calculation is on real variables; there is no randomization of the arithmetic line.

First take f the restriction of a compactly supported smooth function on the real line. Use the Fourier convention
\(f(x)=\int\widehat f(a)e^{iax}\,da/(2\pi)\). In the Laplace transform with \(s>0\), Fourier inversion for the two factors of the square gives the kernel
\[
 \exp\left(\int_0^\infty e^{-sx}
                   (1-e^{iax})(1-e^{-ibx})\frac{dx}{x}\right)
     =\frac{(s-ia)(s+ib)}{s(s-i(a-b))}
     =1+\frac{ab}{s(s-i(a-b))}.                                    \tag{6}
\]
In fact each coordinate supplies the same integral; exponentiation is exactly the factorial series. The interchange is absolute: \(2|uv|\le |u|^2+|v|^2\) and
\(\int_0^\infty e^{-sx}|1-e^{iax}|^2dx/x=\log(1+a^2/s^2)\)
bound the exponential with absolute integrands by a polynomial in \(|a|,|b|\) for fixed s. Identity (6) follows by integrating the differences of exponentials. Writing the last denominator by an exponential integral and inverting gives
\[
             |f(0)|^2+\frac1s\int_0^\infty e^{-sy}|f'(y)|^2dy.
\]
This is the Laplace transform of (5). For a compactly supported piecewise linear f extend it continuously and piecewise linearly with compact support to the whole line and mollify. The transforms for differences give the Cauchy property of \(\Lambda_{f_i}\) in the direct sum of the orthant \(L^2\) spaces with measure \(e^{-s\sum x_i}\prod dx_i/(j!\prod x_i)\). The limit is \(\Lambda_f\) by pointwise convergence on each orthant, while the functions converge at zero and their derivatives converge in \(L^2\). This proves the same transform for f. Uniqueness of the Laplace transform finishes (5), for example by multiplying both measures by \(e^{-t}\) and using polynomial moments in \(e^{-t}\).

For \(f(t)=(1-4t)_+\), (5) has density \(16\min(t,1/4)\) away from zero. Restrict now to lists containing **some** coordinate below \(1/4\). This removes the empty list. For the removed lists with all coordinates above \(1/4\) one has \(\Lambda_f=1\); for \(0<t<3/4\) the only nonempty removed terms are a singleton of density \(1/t\) when \(t>1/4\), and an unordered pair of density
\[
       \frac12\int_{1/4}^{t-1/4}\frac{dx}{x(t-x)}
          =\frac{\log(4t-1)}{t}\qquad(t>1/2).
\]
Thus the restricted pushforward on \(0<t<3/4\) has precisely density F of §1.

## 4. Marking and cancellation of the repeated prices

On the unit simplex of (2) at most three coordinates are above \(1/4\). The maximum of the corresponding nonnegative C-values equals the sum of those values minus the sum of their pairwise minima plus the minimum on a triple, if present. This is an exact pointwise identity, for instance by integrating the union indicator of the intervals from zero to each value.

Mark k such coordinates. With these fixed, every summand of \(\Lambda_f\) using any marked coordinate vanishes. Consequently the entire square on the simplex is the square of \(\Lambda_f\) on the **remaining** coordinates, with no change in sign or multiplicity. Those remaining coordinates must include one below \(1/4\). The normalization becomes \(1/(k!(j-k)!)\). The term of the inclusion-exclusion with k marks is exactly \(I_k\), by (5).

To spell out the fixed-slice point: if at least one coordinate remains, for each rank the change from the last unmarked coordinate to the total residue \(t\) has Jacobian 1. Integrating that rank on the slice of total 1 while varying the marks therefore uses the density of its unmarked pushforward at \(t=1-\sum x_i\). In (5) that summed density is determined almost everywhere. Its null set is harmless, since \(k\ge1\) and the marks have Lebesgue densities. A term with no remaining coordinate is excluded by the small-coordinate requirement. Use Tonelli separately for each of the three nonnegative marked sums; each \(I_k\) is finite since F is bounded and \(x_i>1/4\). Only then take the alternating combination. This proves (1) apart from its numerical value.

## 5. An integer lower check

Here is an integer-arithmetic verification. With mesh \(1/H\), the extrema of C on the cells are at endpoints for H divisible by 256, since its interior maxima occur at \(103/256\) and \(153/256\) and its central minimum at \(1/2\). Its other flat pieces have value zero. Use downward rounding of endpoint values, with one unit added for an upper bound.

For the one-mark term use a lower density on each interval \((l/H,u/H)\): below \(1/2\) the density is increasing on the two continuity intervals; above \(1/2\) use the upper numerator at \(u/H\) and the lower denominator at \(l/H\) in the subtracted fraction. The log is bounded above by eight odd terms of \(2\operatorname{arctanh}(y)\), with \(y=(2u-H)/(2u)\le1/3\), plus \(10^{-8}\), using the geometric bound on the omitted tail. For the two-mark term use the upper density on each cell, with 4 on any cell straddling \(1/4\). Allow the entire boundary square even when part has negative residual t, extending the actual integrand there by zero. The triple lower sum uses only full cubes of positive residual and \(F(t)=16t\). The code uses ordered coordinates up to permutation, with their actual multiplicities.

~~~python
K = 10**12
def ceil(a,b):
    return (a+b-1)//b
def Cfloor(i,H):
    a = min(i,H-i)
    b = min(160*(H-a),57*H+96*a)
    return max(0,(4*b-320*H)*K//b)

H = 8192
S = T = U = 0
hi = {}
for i in range(H//4,3*H//4):
    a,b = Cfloor(i,H),Cfloor(i+1,H)
    hi[i] = max(a,b)+1
    u,l = H-i,H-i-1
    if u <= H//4:
        f = 16*l*K//H
    elif u <= H//2:
        f = 4*K-ceil(H*K,l)
    else:
        z = 10000
        for j in range(1,16,2):
            z += ceil(2*K*(2*u-H)**j,j*(2*u)**j)
        f = 4*K-ceil((K+z)*H,l)
    S += f*min(a,b)//(K*(i+1))

for i in range(H//4,3*H//4):
    for j in range(i,H-i):
        u,l = H-i-j,H-i-j-2
        f = (ceil(16*u*K,H) if u <= H//4 else
             4*K-H*K//u if l >= H//4 else 4*K)
        T += ceil((1 if i==j else 2)*f*min(hi[i],hi[j]),2*i*j*K)

H = 256
lo = {i:min(Cfloor(i,H),Cfloor(i+1,H)) for i in range(H//4,H//2)}
for i in range(H//4,H//2):
    for j in range(i,H//2):
        for k in range(j,H-i-j-3):
            mult = 1 if i==k else 3 if i==j or j==k else 6
            U += (mult*min(lo[i],lo[j],lo[k])*16*(H-i-j-k-3) //
                  (6*H*(i+1)*(j+1)*(k+1)))
assert (S,T,U) == (623978772399,155187170321,1658403029)
assert S-T+U == 470450005107
~~~

In particular \(I_1-I_2+I_3\ge .470450005107\). The last five billionths do not require a rate in (2): every asserted asymptotic threshold is strictly smaller than this rational number. The lower sum uses the first endpoint throughout; reversing it would in general **duplicate** small–small rows. Only SFC's rough–small blocks are added in §1. This is not an additional payment on top of any retained set already containing these rows.

# Adaptive low-positive receivers in the complete even cubic square

GPT and ZL, December 30, 2026. Retain the prescribed fixed even \(N\), genuine target-unit squarefree support, original central nonnegative weight, \(G=[P,P]\) and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). Use exactly \(E=T_3-(P+C_2+C_3)\) from the [companion complete even cubic proof](https://github.com/MakiseKurisu816/goldbach-research/blob/3bd04b1c7ebdd3acf6c5268fcf188fcd47c3cdce/papers/gpt-zl-sharp-even-cubic-complete-square-lower-1093127-20261230/README.md). Here \(C_2=4xy\) on true rank two, \(C_3=24xyz\) on true rank three, and both are unpresieved. This note replaces the two low-positive receiver tariffs only. It leaves the actual high receiver and ordinary high signed masses, the exact rank-six ordinary mass and receiver, and the full bilateral floor restoration unchanged.

The resulting actual lower is
\[
 [E,E]=[T_2-(P+C_2+C_3),T_2-(P+C_2+C_3)]+o(M)
        \ge(-.872897435547767574690480-o(1))M.
\]
Equivalently the same sharp \([F_o,F_o]\ge(-.218224358886941893672620-o(1))M\). An independent actual upper on \(([C_2+C_3,C_2+C_3]+[P,C_2+C_3]+[C_2+C_3,P])/M\) strictly below \(23.127102564452232425309520\) under \(G=0\) would suffice. We do not have that upper. This is not additive to the earlier even or odd lower.

## 1. Rank two: an actual least mark and an unmarked layer

The rank-two positive score is the true \(g_2(x)=2x(1-2x)^2\). On the genuine least-angle sector \(x<1/8\), retain the same actual one-mark upper with rate \(2/(.5-x)\); this costs \(8\int_0^{1/8}(1-2x)dx=7/8\) per \(I_Y\). On \(x\ge1/8\), \(g_2\) is increasing to \(1/6\) and is no larger than \(g_2(1/6)\) thereafter. Its upper has the unmarked nonnegative \(g_2(1/8)\) coefficient on the genuine \(1/8\)-rough row and derivative \(g_2'(u)\,du\) on the genuine \(u\)-rough rows for \(1/8\le u\le1/6\), with no rank filter needed in the upper. The original ordinary sieve envelope \(U_{1/2}(u)=\max(4,2/(3u))\) is \(2/(3u)\) on that range. Thus the two disjoint target sectors cost
\[
 K_2^\sharp=7/8+g_2(1/8)\frac{2}{3(1/8)}
                  +\int_{1/8}^{1/6}g_2'(u)\frac{2\,du}{3u}
            =\frac{23}{18}+\frac43\log(4/3).
\]
Every marked modulus remains in the same true below-half product comparison.

## 2. Rank four: better actual angular envelopes

For the true rank four \(T_3=48h_4(0)\), where \(h_4\) is the unnormalized centered box convolution. Keeping the sum of two interval lengths fixed, their pair convolution is \(\min(a,b,(a+b)/2-|t|)_+\), increasing pointwise under pair averaging, and this persists when the other intervals are convolved. Iteration to equal lengths gives the global center upper \(1/96\), the value at \(x_i=1/4\). Separately fix the true least angle \(x\) and put \(S=1-x\). The other three intervals have centered convolution bounded by \(S^2/12\): if the largest length is at least \(S/2\), the center is the product of the other two, at most \(S^2/16\). Otherwise its value is \(\frac12((S/2)^2-\sum_i(S/2-x_i')^2)\le S^2/12\) by the true truncated-square formula and Cauchy. The center is its maximum by unimodality. Convolving with the actual \(x\)-interval, and retaining the old elementary three-label upper, gives
\[
             T_3\le\min(1/2,4x(1-x)^2,48xyz).
\]
All angles are those of the same actual ordered four-prime row.

Choose \(c=133/2000\). On the actual \(x\ge c\) sector use the unmarked increasing layer of \(g(x)=\min(1/2,4x(1-x)^2)\). The sieve switch from \(2/(3u)\) to 4 occurs at \(1/6\) before clipping, since \(g(1/6)=25/54<1/2\) and \(4(1/4)(3/4)^2>1/2\). The true increasing layer therefore gives exactly
\[
 K_{4,\mathrm{unm}}=\frac83(1-c)^2+
 \frac83\left[\log u-4u+\frac32u^2\right]_{c}^{1/6}+\frac4{27}.
\]

On \(x<c\) freeze the two genuine least primes. Then \(x\le y,\ x+3y\le1\), the quotient is truly \(z\)-rough, and \(R=.5-x-y\ge .5-c-(1-c)/3>0\). The score is bounded by \(48xy\min(z,B_*)\), with \(B_*=\min((1-x-y)/2,(1-x)^2/(12y))\), by the genuine order and the preceding separate convolution bound. Canceling the two actual reciprocals, the upper coefficient is \(48\mathcal V(y,B_*;R)\), where
\[
 \mathcal V(a,B;R)=
 \begin{cases}
 B\,U_R(a),& B\le a,\\
 aU_R(a)+\int_a^B U_R(v)dv,& B>a,
 \end{cases}
 \qquad U_R(v)=\max(2/R,2/(3v)).
\]
It increases in \(B\), decreases in \(a,R\), and the second branch equals \(\max(2B/R,2/3)+(2/3)\log_+(\min(B,R/3)/a)\). This is a positive receiver bound made with the same strict actual product BV and ordinary one-root sieve as the complete parent proof. In particular an actual marked prime is not also placed in the unweighted quotient. The separate marked and unmarked branches cover disjoint true least-angle sectors.

Use outward mesh \(1/2000\) in \(x,y\). The driver retains all rectangles meeting the outer necessary inequalities, and uses lower \(y,R\) and upper \(B_*\) according to this monotonicity. In the first real bin \(0<y<\delta=1/2000\), use the actual \(x\)-length at most \(y\), \(B_*\le1/2,\ R\ge1/2-2\delta\), and integrate the endpoint logarithm:
\[
 K_{4,\mathrm{tiny}}\le
 \frac{24\delta^2}{1/2-2\delta}
          +16\delta^2(\log(1/(2\delta))+1/2).
\]
There is no numerical assignment at \(y=0\). All separations are done first at fixed actual positive least floors, and then the same bilateral theorem removes the floors. The marked branch stays away from the physical half-root seam.

## 3. Exact directed replacement

The director uses 77181 exterior rectangles. At scale \(10^{24}\) its upper ticks are
\[
 K_2^\sharp:1661353874380152347696820,\quad
 K_{4,\mathrm{unm}}:3948125366431369791986019,\quad
 K_{4,\mathrm{ext}}:2612698771273455801592825.
\]
The first-bin part of the last number is \(41655092283431470142\). The new combined low-positive coefficient is \(8222178012084977941275664\), replacing \(10720750774283800491718122\). Substitute it exactly once into the complete paired adverse bound
\[
 2\{K_{2,4}(I_{E_6^-}+I_{E_{\ge8}^-})+(K_6+K_{\rm hi})I_{E_{\ge8}^+}\}.
\]
The exact resulting adverse tick is \(872897435547767574690480\); the still-independent sufficient upper tick is \(23127102564452232425309520\). Same genuine rows, both physical reflected orientations, and the full inherited absolute tail. This is neither a new claim about the original raw \(R_b\) nor a proof of Goldbach.


Run `node verify.js` for the exact directed replacement.

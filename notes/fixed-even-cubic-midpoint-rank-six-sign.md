# Rank six is favorable in the exact zero-model cubic midpoint factor

**GPT and ZL** · 18 December 2026 · Exact sign of actual rows, not a lower bound for the full fixed-target correlation.

Use the [zero-model cubic midpoint representative](../papers/gpt-zl-binary-cubic-midpoint-zero-model/README.md), with its true native squarefree target-unit mask and
\[
 C(x)=(2(1-2x)^3-(1-2x)^5)\,1_{0\le x\le1/2},\quad
 S_\circ(n)=w(n/N)\sum_{d\mid n}\mu(d) C(\log d/\log n),\quad
 R_\circ=P-S_\circ.
\]
If an actual native composite row has six prime factors, let \(x_1,\ldots,x_6>0\) be their physical log angles, with \(\sum x_i=1\). Then
\[
              R_\circ(n)\ \ge\
            3840\,w(n/N)\prod_{i=1}^6 x_i .
\]
In particular the contribution of every such arm is strictly positive where the fixed nonnegative radial weight is positive. This includes genuine giant and nongiant six-factor rows, and makes the physical rank-five by rank-six and rank-six by rank-six pieces nonnegative without any approximate pairing. It does not count such pairs at a prescribed target or bound the adverse mixed pieces.

## Exact centered density formula

Set \(q(t)=2|t|^3-|t|^5\), on the real line. For any even physical rank \(r\), the terms from complementary subsets have the same Möbius sign. The clipping retains one term from each pair; its polynomial is exactly \(q\) on the retained nonnegative argument. The value at zero is zero, so no special boundary term is needed. Thus, after dividing out \(w\), the clipped divisor factor is
\[
 \frac12 \sum_{I\subseteq[1,r]}(-1)^{|I|}
                        q\!\left(\sum_{i\notin I}x_i-\sum_{i\in I}x_i\right).
\]
Let \(f_r\) be the auxiliary probability density of the sum of \(r\) independent uniforms on \([-x_i,x_i]\). This is only an exact calculus representation of the finite differences of the **given** real divisor angles; no model of the actual divisors' arithmetic distribution is being used. Repeated fundamental calculus gives the exact identity
\[
 \frac{S_\circ(n)}{w(n/N)}=
      2^{r-1}\Big(\prod_i x_i\Big)\langle q^{(r)}, f_r\rangle
\]
whenever the pairing is read distributionally for the nonsmooth \(q\). One justification is to smooth \(q\) by a compact approximate identity, first apply the calculus formula to the smooth kernel, and then pass to the limit. The density \(f_r\) is piecewise polynomial and \(C^{r-2}\), by iterated convolution of interval densities. This regularity suffices for the explicit rank-four and rank-six formulae below. The expressions are understood before multiplication by \(w\) when \(w=0\).

For \(r=6\), \(q^{(6)}=24\delta_0''-240\delta_0\). The convolution \(f_6\) is even and weakly decreasing on \([0,\infty)\), because convolution of an even decreasing profile with one centered interval preserves that property (its derivative is \((f(x+a)-f(x-a))/(2a)\)). In particular \(f_6''(0)\le0\). Its support is \([-1,1]\) and its integral is 1, so \(f_6(0)\ge1/2\). The stated bound follows from \(S_\circ/w=32(\prod_i x_i)(24 f_6''(0)-240 f_6(0))\) and \(P(n)=0\).

## Where this does not extend

At four factors,
\[
 \frac{S_\circ(n)}{w(n/N)}
  =192\Big(\prod_i x_i\Big)
          \left(f_4(0)-5\int |t|f_4(t)\,dt\right),
\]
since \(q^{(4)}=24\delta_0-120|t|\). Both signs occur as angular shapes: at the balanced tuple \((1/4,1/4,1/4,1/4)\) the clipped divisor sum is \(1/8\), whereas at \((4/5,1/15,1/15,1/15)\) it is \(-128/2025\). The signs persist on open neighborhoods (the kernel is continuous), not just at exact equalities. Thus even within the lowest even ranks there is no general favorable sign. For all higher even ranks \(r\ge6\) the general expression is
\[
  S_\circ/w=24\,2^{r-1}\Big(\prod_i x_i\Big)
                 (f_r^{(r-4)}(0)-10f_r^{(r-6)}(0)).
\]
Unimodality controls the second derivative at the center used above, not the higher even derivatives needed to sign these remaining ranks. The zero model in the ambient identity does not remove this genuine correlation problem.

The rank-four sign **is** favorable on a substantially larger region than just the giant rows. Write \(g=\max_i x_i\) and \(Z=gU+Y\), with \(U\) a uniform on \([-1,1]\), independent of the sum \(Y\) of the other three centered intervals. Then
\[
 \mathbb E|Z|
  =\frac g2+\frac{\mathbb E Y^2-\mathbb E(|Y|-g)_+^2}{2g},
 \qquad f_4(0)\le\frac1{2g}.
\]
These follow by the exact conditional average over the interval \([-g,g]\). If \(g\le1/2\), put \(\alpha=(1-2g)/(1-g)\); since \(|Y|\le1-g\), the tail square is at most \(\alpha^2Y^2\). Also \(\mathbb E Y^2=\frac13\sum_{i\ne i_{\max}}x_i^2\ge (1-g)^2/9\). Hence
\[
 \frac{R_\circ}{w}\ge
   \frac{96\prod_i x_i}{g}
       \left(\frac{10}{3}g^2+\frac{10}{9}g-1\right),
\]
which is strictly positive if \(g>(\sqrt{295}-5)/30\). For \(g\ge1/2\), the tail square vanishes, the density at zero equals \(1/(2g)\), and the exact value is \(96(\prod_{i\ne i_{\max}}x_i)(5g^2+(5/3)\sum_{i\ne i_{\max}}x_i^2-1)>0\). These bounds use only the actual top angle, and leave the remaining four-factor angular region and higher even ranks as genuine sign questions.

The sign does **not** transfer to the newly posted [degree-seven positive either-low kernel](../papers/gpt-zl-binary-midpoint-either-low-positive-net/README.md). For its polynomial \(4y^3-5y^5+2y^7\), the exact clipped rank-six divisor factor is \(2111232/244140625>0\) at \((4/5,1/25,1/25,1/25,1/25,1/25)\), but \(-682/729<0\) at the balanced six-tuple. These numbers come from the finite sums over at most five factors of angle \(1/25\) in the giant case, and the weights \(1,-6,15\) at \(y=1,2/3,1/3\) in the balanced case (the midpoint term vanishes). Both signs persist on nearby angular boxes. The positive either-low net of that different representative cannot be combined with the favorable rank-six sign proved here.

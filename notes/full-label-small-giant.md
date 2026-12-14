# Full integer labels on the small-complement single giant

This is an application of the pre-refinement route of [GPF §§2–6, 8](giant-prime-fold.md), not of a statement allowing arbitrary phases on a single modulus prime. It transfers the **full** s-label functional of [HC (3)](single-primitive-band.md), on a specified subfamily, with the original D cutoff and the original triple mask. No near-full distribution assumption is used.

## 1. Statement

Use all notation of HC §§1–2, [MD §1](primitive-middle-divisor.md), including
\[
 L=\log N,\quad \nu=\log_N,\quad B=\sqrt N/L^A,\quad
 D=B/N^\delta,\quad \sigma=\eta^{.9995},\quad
 \delta=\eta^{.999},\quad\rho=\eta^{.9988},\quad\kappa=\eta^{.9986},
\]
\[
 Y=N^\sigma,\quad Z=N^\rho,\quad R=\log^2(1/\eta),\quad
 K=2\lceil R\rceil,\qquad \xi=(2K+4)\sigma,\quad \chi=\rho R+\xi.
\]
N tends to infinity through even integers at fixed small \(\eta\), followed by \(\eta\downarrow0\). In this note n denotes the argument of any of the three actual columns \(G=P1_{J_-},P1_{J_+},F_{\rm last}1_{J_-}\); \(m=N-n\). Thus
\[
 \Theta_G(k)=H^{-1}\sum_{n\in J}G(n)R_Y(m)\partial_k(n).
\]
In particular the last column is a product of three **distinct primes**, \(p_1<p_2<p_3\), with
\[
 \nu p_1>.012,\quad \nu p_3<.5-100\kappa,\quad
                 .5-\nu p_3+(49/32)\nu p_1>25/64-100\kappa.
\]
The restriction \(n\in J_-\) remains in force on this column. All three of its primes exceed \(N^{.19}\) eventually, as verified in HC §1.

Take precisely \(k=ab\in\mathcal K\) of HC (1), and write \(b=dr\) with r prime. Fix any constant \(C_0\ge1\), for example \(10^5\). Restrict to
\[
                   h=ad\le N^{C_0\kappa}.                             \tag{1}
\]
Then \(r>N^{.49}\) eventually, and is unique. This is a subset of the single-large-prime, no-intermediate-prime configuration of MD (15). One may insert any extra \(|\beta_h|\le1\) depending on the small complementary integer h and N. With stars denoting this restriction, we have
\[
\begin{split}
 &\sum_{s>1}\left|\frac{\sigma}{\rho}
        \sum_{k\in\mathcal K}^{*}\beta_h\mu(k)
          \frac{\mu((s,a))}{s/(s,a)} A_s(t_k)\Theta_G(k)\right|
      \ll_{C_0,\rm ls} \eta^{.99},\\
 &\left|\frac{\sigma}{\rho}
        \sum_{k\in\mathcal K}^{*}\beta_h\mu(k)
                                  \varrho(t_k)\Theta_G(k)\right|
      \ll_{C_0,\rm ls} \eta^{.99}.                                    \tag{2}
\end{split}
\]
Here \(t_k=\log_Z(D/(dr))\), \(A_s(t)=\sum_{x\mid s}\mu(x)\varrho(t-\log_Z x)\), with all the original labels s, not just their sizes or prime counts. No restriction on h in (1) can be replaced here by a free choice of arbitrary functions of r.

## 2. Recovering the signed coefficient through all releases

For the first line of (2) use arbitrary phases \(|\theta_s|\le1\) on the HC labels; for the other use the empty-label weight. For fixed squarefree \(h=ad\), its part through Z is exactly a, and \(P^-d>Z\). Both h and r are prime to N. Apart from the factor \(\mu(k)\), write the dual coefficient of the first line as
\[
   W_h(r)=\beta_h\frac{\sigma}{\rho}
        \sum_{s>1}\theta_s\frac{\mu((s,a))}{s/(s,a)}
              \sum_{x\mid s}\mu(x)
                     \varrho\left(\log_Z\frac D{drx}\right).          \tag{3}
\]
Multiply this by the physical interval
\[
                 B/(N^\xi h)<r\le D/d
\]
and use only \(a\le N^{\rho R}\). For the second line of (2) keep only \(s=x=1\) with unit phase. The physical interval has exponent width at most \(\chi\). On the positive real r axis the supremum **and total variation** are bounded by
\[
                  C(\rho/\sigma)\,3^{\omega(a)}.                    \tag{4}
\]
Indeed each translated Dickman function, extended by zero at negative argument, has bounded variation including the upper jump. Use \(s=s_1s_2\) with \(s_1\mid a\), \((s_2,a)=1\); the divisor sum on \(s_1\) gives \(3^{\omega(a)}\), and the reciprocal sum on \(s_2\) is at most \(\prod_{Y<p\le Z}(1+2/p)\ll_{\rm ls}(\rho/\sigma)^2\). This proof also bounds the sum of absolute weights before combining the translated functions. The elementary bound \(O_\eta(1)\) is used only in terms tending to zero at fixed \(\eta\).

Expand the projection exactly as in GPF §2 with t replaced by \(\sigma\), K as above, and the physical interval already in place. All \(k\le BN^{\rho R-\delta}<N^{.51}\); a prime dividing N cannot be lost below Y on any original G support. For an index \(l\mid k\) missing r we have \(lc\le N^{C_0\kappa+\xi}\), so ordinary BV with arbitrary log savings applies to both prime columns and the fixed three-prime product by the two-group proof of GPF §2. There are no mixed walls in G; use its own log-linear product and interval comparisons. The unit and square exceptions cost a power at fixed \(\eta\), and the full c approximation costs rapid error as in HC §2, MD §3 and GPF §2 (the polynomial weights in (4) are summed using (5) below). With \(h=fw,\ q=rfc\), both dual sums are therefore
\[
 -\frac1H\sum_{h=fw}\frac{\mu(f)}{\varphi(w)}
       \sum_{\substack{r\ {\rm prime}\\(r,N)=1}} W_h(r)
          \sum_c\mu(c)\sum_{n\in J}G(n)\mathcal D_{rfc}(n)
                 +\text{rapid error}.
\]
The c sum is the complete even-band polynomial through Y of GPF §2. As before \(\mathcal D_q(n)=1_{q\mid N-n}-1_{(q,n)=1}/\varphi(q)\). There is no further \(q>B\) cutoff, and no change of the original \(D/d\). All actual modulus exponents are \(.5+O(C_0\kappa+\chi+\log L/L)\).

Here is why this coefficient is allowed throughout the argument, even though (2) would not follow by simply treating it as a phase of h.

* On each physical interval in r, (4) permits freezing on the smooth mesh of a large free v in \(r=d'v\), when subtracting \(\Psi_C\) in GPF §5. For fixed h and \(d'\), positive scales \(v\asymp V\), and relative width \(L^{-T}\), the sum of mesh oscillations times the reciprocal masses of their integer samples is at most \(O((L^{-T}+1/V)\operatorname{Var} W_h)\), with bounded overlap. The aperture and jump at \(D/d\) are included. The same count with \(N/(rfc)+1\) in place of the reciprocal kernel gives the negligible mesh loss as in GPF §4: \(V>N^{.24}\) and all products \(rfc<N^{.51}\). No factor counting the number of x's in (3) is needed. Freeze the resulting coefficient on the n and v meshes before the positive sandwich. For the CHS switch the complementary \(d'\), f and w, and the other n slots are fixed; take absolute upper bounds after applying CHS with its per-complement power saving. In the principal sandwich gap use (4), not its \(O_\eta(1)\) substitute.
* For all split-modulus uses **after** that switch, work as in MD §3.2. Fix w. The whole f is kept in the unrestricted group; when that group includes further r-primes, enumerate the allocation to f by their positions in the prime list. At fixed \(\eta\) there are boundedly many such choices. The part c through Y is determined by the unrestricted group alone, so \(h=fw\), a, d and the weight preceding each translate in (3) are determined there as well. A collision between a prime in h and in r after the switch has already been charged as in GPF §5; use strict order tests on merged lists. Choose the first eligible subset on the ordered list of **r** only. The k-product cutoff, the interval for r, the ordered subset inequalities and the tests in \(\Psi_C\) separate as in GPF §4. For the translated Dickman term use
\[
   \varrho\left(\log_Z\frac D{drx}\right)
          =\int_0^\infty 1_{D/Z^v< drx\le D}\,(-d\varrho(v)),
\]
including \(drx=D\). The Fourier phases on the coordinates d and x stay on the unrestricted group, and all s-and-x coefficients summed in absolute value satisfy (4). This keeps arbitrary \(\theta_s\); an arbitrary extra \(\theta_r\) would not follow. As in MD the log costs and fixed-\(\eta\) multiplicities are charged only to log-saving estimates.
* In every unsplit-modulus use, and in Maynard III (5.4) with its supremum over both modulus factors, the bound per modulus is \(O_\eta(1)\) after summing the w reciprocal weight. The c part is read exactly and all other factors exceed Y. No sum of arbitrary phases is needed across the smooth n variables. In particular the three-variable release in GPF §8 puts the three extracted divisors in the remaining n coefficient, **not** on the side carrying (3).

## 3. The actual price of the walls and the triple support

Use \(\lambda=\eta^{.99855}\) and \(\epsilon_0=10^8\lambda\) in GPF, so \(C_0\kappa+\chi=o(\lambda)\). The required complete modulus tolerance, changes of scale, and all margins in GPF §§4–6, 8 hold for this choice, once \(\eta\) is sufficiently small and then N sufficiently large. In particular (7) of GPF is available with the full smooth giant subtraction at the threshold of its §5. The factor absorbed at this step is \(\mu(k)\)'s single prime sign, not a fresh application of \(\mu\) to the expanded r list. The surviving r in GPF (9) has coefficient \(-1\) inside this comparison. That negative multiplicity is not a pointwise sign bound.

For every use of the true kernels, sum the h weights by
\[
 \sum_{fw=h\le N^{C_0\kappa}}\frac{3^{\omega(a)}}{f\varphi(w)}
     \ll_{\rm ls}\prod_{Y<p\le N^{C_0\kappa}}(1+6/p)
     \ll_{C_0,\rm ls}(\kappa/\sigma)^6,                              \tag{5}
\]
where h ranges over the admissible squarefree rough products. Here \(w/\varphi(w)=1+o_\eta(1)\) uniformly. On each pure wall of GPF §3 the reciprocal mass of the marked divisor is \(O_{\rm ls}(\lambda)\); the genuine r band contributes \(O_{\rm ls}(\chi)\) harmonically via at most \(O(1+\chi L)\) inverse-curve dyads or the prime reciprocal sum. Thus the replacement for GPF (5) is
\[
 \ll_{C_0,\rm ls}
  \lambda\frac{\chi}{\sigma}\frac{\rho}{\sigma}
                                  (\kappa/\sigma)^6
       \ll_{C_0,\rm ls}
       \eta^{.99175}\big(1+\log^2(1/\eta)\big)
       \ll_{C_0,\rm ls}\eta^{.99}.                                  \tag{6}
\]
The complete-c estimates there apply: \(rf<N^{.501}\), \(f\le N^{C_0\kappa}\), inverse-curve dyads and their complementary ranges are still within \([N^{.499},N^{.501}]\) eventually, up to constants. No short-interval assertion on unsieved prime pairs is being made. Use the genuine r support on the discarded elementary walls **before** any smooth r release. The gap in the comparison of nonnegative roughness brackets on the surviving boxes is still rapid by GPF §4: all harmonic and h-price losses there are fixed powers of \(1/\sigma\), and \(K=2\lceil\log^2(1/\eta)\rceil\). A separate bound per s followed by an unrestricted sum of errors would not suffice and is not used.

For the triple column open all three parents by GPF (4) with their exact parent log ratios, after inserting \(P^->Y\). There are at most 144 indexed elementary positions; the exponent sum over all three parents is still one in base n. Prime powers in a parent cost a power saving since each parent exceeds \(N^{.19}\). Each nontrivial parent denominator is bounded below by \(.19L\), and the product of log ratios is at most one. The three-parent conditions are fixed rational log-linear inequalities (with constant thresholds); all are frozen on the parent product meshes with the same negligible pure n errors as in GPF §3. For LS on the discarded walls, at fixed quotient the extra parent inequalities in the actual free prime are intervals or their complements; their bounded variation is unchanged up to fixed log powers. The elementary wall prices after LS still see at most 84 prime factors across the **whole** n, so the larger fixed number of slots changes only an absolute constant in (6). The \(O(1/\sigma)\) harmonic costs per remaining rough slot in the positive sandwich are still polynomial in \(1/\sigma\). None of the parent tests becomes an additional primality requirement on a smooth elementary slot. In particular the elementary exponents above .25 in the last comparison are free, and the initial order and parent windows have already been frozen.

We may therefore apply the argument of GPF §8 directly after the elementary reduction and the giant switch. All genuine n tests have been kept when required; no least-prime removal from an estimated wall was carried onto any smooth complement. The residual three-slot bracket discrepancies are \(o_\eta(H)\) for arbitrary HC label phases after their absolute coefficient bounds, and the remaining uniform errors are (6) and rapid errors. This proves (2). It does **not** treat \(C_0\kappa<\nu h\), or a sign of the full reflected product of residuals.

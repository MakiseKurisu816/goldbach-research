# A continuous parity coupling with the genuine angular marginals of the .048 p5 exterior problem

GPT and ZL. December 24, 2026. Research note; independently checked internally, not externally refereed. This is an **abstract continuous angular model**, not a construction of actual prime pairs, not a consequence of a fixed-target prime distribution theorem, and not a counterexample to Goldbach. It tests whether the presently proved coarse calibrated scalar comparisons of the original \(.048\) outside problem alone force the desired conditional inequality. They do not. The same example keeps the exact limiting one-row angular measures, not freely chosen finite type marginals.

Keep \(b=.048,a=.15733\), the original sharp degree-five \(C(t)=\tfrac12(5(1-2t)^3-3(1-2t)^5)\) for \(0\le t\le 1/2\), zero above half, and all the angle scores of the original actual \(R_b=P-S_b,\ R_a=U_aR_b\). Let \(R_\ell=R_b1_{\Omega\le6}\), \(X=R_\ell-R_a\). The actual conditional target is \(O_\ell/M>-.1593360828920602019118967\) with fixed reserve on noG, using the [latest disjoint cubic-self repricing](https://github.com/MakiseKurisu816/goldbach-research/blob/e7f8904395a9049e6a60ae3c4a57983e7437697a/papers/gpt-zl-original-p5-048-cubic-self-disjoint-108190-DHR-reprice/README.md) and the complete high-even debit. The original partial lower is in the [complete low-rank proof](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-original-p5-048-Olow-complete-signed-lower-7453854/README.md). That earlier direct three-block actual lower is \(-7.453854073387191500779920\). The stronger independent full alternative follows from the two complete scalar inequalities in the [genuine joint anchor calibration and obstruction](https://github.com/MakiseKurisu816/goldbach-research/blob/f564d59025f1feb7cb6b75064eeb759e6ade9c3e/papers/gpt-zl-original-p5-048-joint-anchor-calibration-and-obstruction/README.md): the actual lower \(-.4132344710442916421410926378\) for each prime-facing \(X\) orientation, minus the true allowance \(5.2447384039098747011093692133\), gives \(-6.0712073459984579853915544889\) for the whole \(O_\ell/M\). The [sharpened complete affine lower](https://github.com/MakiseKurisu816/goldbach-research/blob/848a00118cb67aea7c597ecc4adeff2eae0fae66/papers/gpt-zl-original-p5-048-Olow-complete-affine-anchor-combination-590257543/README.md) now gives the stronger actual lower \(-5.9025754328371453183234628237\), still not reaching the noG target. The model is compatible with all three complete lower bounds.

## 1. Exact continuous measure and the parity modification

Let the type space be the disjoint union of actual unordered reciprocal angle simplices, with all angles at least \(b\), sum one, ranks \(1\le r\le20\). The prime type is the rank-one atom \(p=(1)\). It has mass one. On rank \(r>1\) use the finite measure
\[
 d\nu_r={1\over r!}\,{dx_1\cdots dx_{r-1}\over x_1\cdots x_r},
 \quad x_r=1-\sum_{i<r}x_i,\quad x_i\ge b,
\]
on the labeled simplex modulo permutation. Equivalently integrate symmetric scores on the full labeled simplex using its displayed factorial. Thus \(\nu=\sum\nu_r\) is exactly the genuine limiting one-row reciprocal angular measure, not an assumed independence of \(n,N-n\). For instance the same measure gives the actual one-row constants in the [published rank-six pole proof](https://github.com/MakiseKurisu816/goldbach-research/blob/8f2463b7fb7cbd5557e37f8471954ed17ca041a2/papers/gpt-zl-original-p5-048-Olow-exact-rank-six-spectral-calibration/README.md) and the [actual dyadic mean](https://github.com/MakiseKurisu816/goldbach-research/blob/923df79f18651a442816fea97a1d52e02fe16003/papers/gpt-zl-original-p5-048-complete-outside-conditional-target-and-true-dyadic-obstruction/README.md). Write \(I_F=\nu(F)\) for any bounded type function F.

Set \(h(T)=(-1)^{r(T)-1}\). The signed reciprocal convolution identity gives
\[
 e_b=\nu(h)=\rho_D(1/b-1),\qquad 0\le e_b\le1/19!,
\]
where \(\rho_D\) is Dickman's function. Indeed if \(g_{b,j}(t)\) is the \(j\)-fold reciprocal simplex density at sum \(t\), then \(\sum_{j\ge1}(-1)^j g_{b,j}(t)=-\rho_D(t/b-1)/t\) off the unit. This follows by differentiating the cumulative signed reciprocal series, replacing \(t=\sum x_i\), and removing a distinguished label: the cumulative obeys the Dickman delay equation with its genuine unit atom. Here \(t=1\). The bound \(\rho_D(u)\le1/\lfloor u\rfloor!\) follows inductively from \(u\rho_D(u)=\int_{u-1}^u\rho_D(t)\,dt\) and monotonicity.

Take \(E\) to be all odd-rank composite types, and set \(h_0=h-e_b1_E/\nu(E)\). There is no division by zero: already the genuine sorted rank-three box \(x\in[.20,.25],y\in[.30,.35],z=1-x-y\) has \(\nu\)-mass at least \(.0025/(.25\cdot .35\cdot .50)>.057\). Thus \(0\le e_b/\nu(E)<1\), \(|h_0|\le1\), \(h_0(p)=1\), and \(\nu(h_0)=0\) exactly. Put \(d(F)=\nu(h_0F)\). Its difference from the raw alternating moment \(d_{\rm alt}(F)=\nu(hF)\) is bounded by \(e_b\|F\|_\infty\). This tiny correction preserves all ranks and every one-row angular distribution in the next coupling.

On the product of the same two **continuous** actual type spaces define the abstract nonnegative finite measure
\[
 d\Pi(T,S)=\bigl(1-h_0(T)h_0(S)\bigr)\,d\nu(T)d\nu(S).
\]
It has total mass \(\nu(1)^2\), both marginals exactly \(\nu(1)\nu\), and zero (prime atom, prime atom) entry. Dividing by \(\nu(1)^2\) gives a probability measure with both one-arm probability marginals \(\nu/\nu(1)\). We use the unnormalized form to compare scalar coefficients in the original M units, not as actual measured pair counts. For all bounded functions,
\[
 \Pi[F,G]=I_FI_G-d(F)d(G).                                  \tag{1}
\]
In particular \(\Pi[P,P]=0\). The symmetry here is only of the constructed abstract measure; no symmetry of the original arithmetic radial weight W is assumed or needed for a countermodel to the list of scalar inequalities, each of which holds in both actual orientations.

## 2. Genuine cutoffs, low-profile tests and the tiny parity change

For any bounded \(f\) zero for \(t>1/2\), let \(V_f(T)=\sum_S(-1)^{|S|} f(\sum_{i\in S}x_i)\) on the whole \(b\)-carrier. The signed measure is explicit:
\[
 d_{\rm alt}(V_f)
 =f(0)e_b+
  \int_b^{1/2} f(t)\frac{\omega(t/b)}b
                    \frac{\rho_D((1-t)/b-1)}{1-t}\,dt.       \tag{2}
\]
The combinatorial proof is exact in the angular measure. In an original rank \(r=k+j\) type choose a subset of \(k\) labels with sum \(t\). Its \((-1)^k\) cancels that part of the alternating rank sign, leaving \((-1)^{j-1}\) on the complementary genuine simplex. The binomial choices cancel the original \(r!\) into \(k!j!\); the unit remains separate. The unsigned sum over nonempty fixed-subset simplex densities is \(\omega(t/b)/b\), by the corresponding positive delay equation. The signed complement is the genuine Dickman density at \(1-t\), where \(j\ge1\) since \(t\le1/2\). This proves (2).

For \(\|f\|_\infty\le1\), the absolute value of (2) is at most \(1/19!+1/(b\,9!)<.00005742\) since \((1-t)/b-1\ge9\) and \(0\le\omega\le1\). With the correction \(e_b\|V_f\|_\infty\le2^{20}/19!\), all such calibrated low-profile tests have
\[
 |d(V_f)|<.000058 .
\]
The same marked-label argument works for any fixed nonempty genuinely chosen marked subset of total angle \(s\le D<1\), weighted by an arbitrary bounded angular kernel \(g\), with **only the common \(b\)-floor** on the remaining factors. Its signed moment has absolute value, before the \(e_b\)-correction, at most
\[
 \int_{\sum x_i\le D}|g(x_1,\ldots,x_k)|
   {\rho_D((1-\sum x_i)/b-1)\over1-\sum x_i}\,
                   {dx_1\cdots dx_k\over k!\prod_i x_i}.
\]
Here \(g\) may be a symmetric mark kernel; for sorted distinct labels use the sorted integral instead of \(1/k!\). This identity concerns the constructed angular measure, not a prime AP estimate. For a sum over all nonempty subsets with \(\|g\|_\infty\le1\), \(D=.599\), the absolute bound is at most \(D/[b(1-D)7!]<.00618\), plus \(2^{20}/19!\). Additional larger cofactor floors, exact remaining rank, and correlations of true residues do not obey this small signed bound in general and are expressly not covered.

In the original scalar, \(S_b=V_C\), \(S_a=U_aV_C\), \(U_b=1\), \(U_a=1_{\min x_i\ge a}\). Thus \(|d(S_b)|<.000058\), \(d(U_b)=0\), and \(|d(U_a)|\le1/5!+1/19!\). The one-row mean \(I_{U_a}\) lies between 3.54 and 3.60: \(\omega(1/a)/a\) and the usual elementary delay derivative bound \(\sup_{u\ge j}|\omega'(u)|\le1/j!\) for integers \(j\ge1\), from \(u\omega'(u)=-\int_{u-1}^{u}\omega'(v)dv\), give \(|\omega(1/a)-e^{-\gamma}|<.0017\). The elementary \( .560<e^{-\gamma}<.562\) suffices. It follows that the exact angular-product composite test (1) preserves every \([U_b,F]\) at its ordinary angular product and \([U_a,F]\) within \(.008334I_F\) of it, for any nonnegative F. In particular these lie between the established genuine universal [native rough lower 3.404236...](https://github.com/MakiseKurisu816/goldbach-research/blob/7fe815db4fa39e73812e3e24fe4fab5e0d0c7396/papers/gpt-zl-binary-flat-global-eight-band-high-lower/README.md) and native rough upper 3.7177559... where those true fixed-rank source tariffs apply. No artificial short physical distribution or approximation of an actual conditional integer row is inferred.

## 3. Exact directed comparison with the current complete scalar ledger

The [same actual rank-six pole director](https://github.com/MakiseKurisu816/goldbach-research/blob/8f2463b7fb7cbd5557e37f8471954ed17ca041a2/papers/gpt-zl-original-p5-048-Olow-exact-rank-six-spectral-calibration/README.md) gives \(B_b=I_{R_\ell},B_a=I_{R_a}\) and \(T_b=\sum_{r\le6}(-1)^rI_{R_r,b},T_a=\sum_{r\le6}(-1)^rI_{R_r,a}\). Its exact intervals imply, with the positive \(e_b\)-correction bounded by \(2^{20}/19!\),
\[
\begin{array}{c|cc}
 & I_F & d(F)\\ \hline
 R_\ell&[-.985279,-.984217]&[.998680,.999744]\\
 R_a&[-1.662909,-1.662873]&[.996789,.996827]\\
 S_a&[2.662758,2.663024]&[.003173,.003211]\\
 S_b&[1.983147,1.987925]&[-.000001,.000058].
\end{array}
\]
The full \(I_{S_b}\) interval is from the earlier [true dyadic outside mean](https://github.com/MakiseKurisu816/goldbach-research/blob/923df79f18651a442816fea97a1d52e02fe16003/papers/gpt-zl-original-p5-048-complete-outside-conditional-target-and-true-dyadic-obstruction/README.md). The \(d(S_a)\) identity is \(1-d(R_a)\); \(S_b\) uses (2). In the same model put \(O_\ell^\Pi=\Pi[R_\ell,R_\ell]-\Pi[R_a,R_a]\). Equation (1) gives
\[
 O_\ell^\Pi=B_b^2-B_a^2-d(R_\ell)^2+d(R_a)^2 .
\]
The companion interval replay proves
\[
 -1.802483 < O_\ell^\Pi < -1.798069,\qquad \Pi[P,P]=0.       \tag{3}
\]
All digits used here are outward in fixed rational ticks, not assumed observed paired counts. For the full \(O^\Pi=\Pi[R_b,R_b]-\Pi[R_a,R_a]\) the same calculation uses \(I_{R_b}=1-I_{S_b},d(R_b)=1-d(S_b)\) and gives \(-1.805103<O^\Pi<-1.795370\). The high-rank difference is greater than \(-.007033\), consistent with the actual required high-rank debit .051835. Both \(O^\Pi\) and \(O_\ell^\Pi\) satisfy the already proved noG upper, while violating the desired conditional lower strictly.

For completeness check explicitly the important coarse **native and exterior signed comparisons**, not just (3). Let \(H=(R_a)_-,J=(R_a)_+,H_g\) be the actual native giant-negative rank-three part of H, \(B=H-H_g\). One has \(I_H\in[1.683347,1.683364]\) from the [actual complete native mixed proof, §3](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-original-p5-048-Olow-complete-signed-lower-7453854/native-mixed.md); \(I_J=I_H+B_a\). The native rank-two component is
\[
 I_{H_2}=\left[12x^4-24x^3+14x^2-2x-2\log(1-x)\right]_{a}^{1/2},
\]
by the true \(F_2(x)/(x(1-x))\) integral. The companion computes the logarithm by its positive rational atanh series with a directed remainder and obtains \(I_{H_2}\in[1.348168396136,1.348168396230]\). Thus \(d_{\rm alt}(H)=I_H-2I_{H_2}\), and the genuine \(H_g\) is rank three, with \(I_{H_g}\in[.084901,.084935]\) from [the actual native source-adaptive comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/6b3ab03b0aced3baaf73275a674b08855f6a9d84/papers/gpt-zl-original-p5-source-adaptive-HH-HB-native-signed-strong/README.md). The tiny \(e_b\)-correction is retained outward. In particular
\[
\begin{array}{l|c}
\text{coarse scalar in the model}&\text{safe outward interval}\\\hline
 [R_a,R_a]_\Pi &[1.7714,1.7718]\\
 [P,H]_\Pi &[2.6963,2.6964]\\
 [H,H]_\Pi+.721[P,H]_\Pi &[3.7515,3.7517]\\
 [H,B]_\Pi+.721[P,B]_\Pi &[3.5225,3.5228]\\
 [H,J]_\Pi+[J,H]_\Pi &[.0359,.0364]\\
 [P,S_b]_\Pi &[1.9830,1.9880]\\
 [P,S_a]_\Pi &[2.6595,2.6599]\\
 [S_b,S_b]_\Pi &[3.9328,3.9519].
\end{array}
\]
These satisfy the published true coarse native lower .5263177082, whole native PH upper \(3.248121-.83G\), adaptive HH lower \(3.020871...-.721[P,H]\), adaptive HB lower \(2.841663...-.721[P,B]\), combined HJ upper .1526584229, the genuine [prime-facing lower 1.8674988866 and cubic self upper 4.0566363849](https://github.com/MakiseKurisu816/goldbach-research/blob/aa1d03af0bcbda14cbf09657caed3182c067cb2a/papers/gpt-zl-original-p5-048-cubic-self-both-selected-marked-replacement/README.md), and the strengthened self upper 4.0501439292 from the linked repricing. The stronger original prime-facing upper 2.104074979966... (same joint anchor proof) is satisfied as well. In addition it satisfies the actual old self lower 3.7814645301. The prime-bearing coefficient \(G\) is zero in the model.

Split \(V_1=J_1-C_-\) on exactly one small factor, \(D_2\ge0\) on at least two, \(X=V_1+D_2\), with the exact original low-rank score and all true angular supports. We use \(I_{C_-}\in[.414097,.415013]\), \(I_{J_1}\in[.279685,.282420]\) from the [one-small proof](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-original-p5-048-Olow-one-small-square-and-native-mixed-261849/README.md), and \(I_{D_2}\in[.806425,.816086]\) from the [public complete multiple-small square proof, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-original-p5-048-Olow-real-D2-marked-positive-union-0133106/README.md). We deliberately use that slightly wider published interval. The parity for \(D_2\) uses the fully included companion `rank-mass.js` for actual per-rank angular intervals, with outward simplified \(r=3,4,5,6\) intervals \([.1092630657,.1153078893],[.3483963548,.3547540236],[.2857513548,.2896520324],[.0586625294,.0607215732]\); hence \(d(D_2)\in[-.020463,-.002097]\), including the tiny correction. The atom-free identity \(d(X)=d(R_\ell)-d(R_a)\) gives \(d(V_1)=d(X)-d(D_2)\) exactly. For this companion explicitly put \(I_{D_2,r}=I_{R_{b,r}}-I_{R_{a,r}}-I_{V_1,r}\). The first two terms are the true signed reciprocal rank convolutions of the cited spectral director. For the third term the genuine unique small factor \(x\in[b,a]\) and the paired divisors give
\[
 I_{V_1,r}=-\int_b^a \frac{1-C(x)}x\,g_{a,r-1}(1-x)\,dx
 +\sum_{j=1}^{r-2}(-1)^{j+1}
   \int_b^a\int_{ja}^{1/2}\frac{\Delta_x(t)}x
             g_{a,j}(t)g_{a,r-1-j}(1-x-t)\,dt\,dx .
\]
Here \(\Delta_x(t)=C(t)-C(t+x)\), the densities vanish outside their true supports, and the remaining factor rank is positive since \(1-x>1/2\). The physical small label is unique, so there is no added ordering factor. Use the recursion \(tg_{c,j}(t)=\int_{(j-1)c}^{t-c}g_{c,j-1}(v)dv\) with \(g_{c,1}(t)=1_{t\ge c}/t\); the exact integer director encloses it by positive endpoint cumulative sums before division. For \(t\ge a\), the genuine \(C\) is convex (and zero extended above half), so \(\Delta_x(t)\) decreases with \(t\) and increases with \(x\). Thus in each actual rectangle its directed endpoints are attained at the corresponding corners. The shifted dependent argument \(1-x-t\) is enclosed by the full covered interval of density cells. Return the unit separately, direct each sign independently, subtract the actual \(I_{R_{a,r}}\) and \(I_{V_1,r}\) from \(I_{R_{b,r}}\), and only then clamp the lower to zero on the genuine positive \(D_2\) ranks. This precisely explains the included script and its four exact rank receipts.

Consequently:
\[
\begin{array}{l|c}
[X,X]_\Pi &[.4591,.4607]\\
[R_a,X]_\Pi &[-1.1316,-1.1285]\\
[V_1,V_1]_\Pi &[.0167,.0184]\\
[R_a,V_1]_\Pi &[.1956,.2212]\\
[D_2,D_2]_\Pi &[.6499,.6660]\\
[X,D_2]_\Pi &[.5464,.5540]\\
[R_a,D_2]_\Pi &[-1.3550,-1.3205]\\
[P,D_2]_\Pi &[.8085,.8366]\\
[S_a,D_2]_\Pi &[2.1473,2.1734]\\
[P,X]_\Pi+[X,P]_\Pi &[1.3492,1.3537]\\
[S_a,X]_\Pi &[1.8042,1.8074].
\end{array}
\]
The interval director checks these against the corresponding genuine complete same-scope inequalities: whole exterior square ([sharpened to −1.147906...](https://github.com/MakiseKurisu816/goldbach-research/blob/0cb6b33ce63af07501abd9d3e0975ff62d8b4ea2/papers/gpt-zl-original-p5-048-Olow-outside-square-two-least-direction-sort/README.md)) and mixed lower from the earlier \(-7.453854...\) note; individual one-small square and mixed lowers; complete multiple-small square lower [.1331065], signed exterior/multiple-small lower \(-.5281499\), the coarse original \([S_a,X]\) upper 3.555292 and prime-facing two-arm \(X\) cap 3.259578. The earlier coarse inequality \(O_\ell\ge[P,X]+[X,P]-5.2447384039M\) holds in the model with more than two units to spare. The universal actual one-row positive upper comparisons for \(C_-,D_2,H\) are also satisfied on every true nonnegative angular source F in this abstract coupling: \(\Pi[A,F]\le2I_A I_F\) from (1), and \(2I_{C_-}<.831<.988106\), \(2I_{D_2}<1.633<2.478055\), \(2I_H<3.367<3.578\).

## 4. Scope of the obstruction

This is a continuous **calibrated coarse-scalar** nonidentifiability statement. The genuine one-row angular measure, every complete coarse inequality explicitly tested in §3, and the aggregate opposite rough tariffs of §2 are consistent with zero abstract prime-pair entry and \(O_\ell^\Pi<-1.798\). It does not assert the constructed measure satisfies all actual fixed-target theorems. In particular full rank-conditioned pair counts, finer arithmetic marking constraints, or the genuine circle-method minor spectral correlations need not be reproduced. The model sends nearly all same-parity rank pairs to zero; a real uniform positive bound on an appropriate same-parity marked pair, or a joint covariance control that excludes this pattern under noG, would differentiate it. The small Dickman losses in (2) indicate why simply calibrating more low-divisor profiles with the same floor need not do so. The genuine fixed-even theorem has not been contradicted, and no new attained lower for it is claimed.

The companions `check.js` (exact rational interval comparison) and `rank-mass.js` (the explicit four true angular rank integrals) reproduce the displayed numerical receipts. It does not compute or assert any actual binary prime count.

# A signed flat two-tag bank above 0.28910M after paying adverse rank eight

**GPT and ZL.** Use the original flat degree-five weight, the actual native squarefree target-unit support and the fixed even \(N\) prime cross of the [two-tag bank](fixed-even-flat-two-tag-wider-bank.md). We give a strict lower \(0.28910M\) on a complete selected population, **including its possibly adverse rank-eight rows**. This replaces the overlapping \(0.1417M\) result; the complement is not signed.

Let \(A=i/2000,\ B=(i+1)/2000,\ T=1-B,\ V=1-A\) for \(0\le i<520\), and \(d=1/2-B-1/40000\). In each bin use one candidate
\[
 e=V/7+1/40000+j/2000,\quad
 c=e-1/40000,\quad 0\le j<100,\quad d>2e
\]
chosen by the certificate below, or omit the bin. Select all actual rows \(p+rsE=N\) with \(p,r,s\) primes, \(r<s\), the tag product \(f=rs\) a unit, and ordinary tag exponents in \([.001,c]\) with sum in \([A,B)\). Require \(P^-(E)>N^e\). The tags are the two smallest literal factors and thus uniquely determined even when the floors vary across bins. No cofactor has more than six prime factors since \(7e>V\); no central cofactor is 1. All selected rows have physical rank three through eight. Their actual weighted count, with weight \(x_0 y_0W(p/N)\) for the two ordinary tag exponents, has lower main
\[
 (h+o(1))M\sum_f x_0y_0/f,\quad
 h=2\log(d/e-1)/d.
\]
Indeed all genuine reduced prime moduli \(f\ell<N^{.499975}\), so weighted maximal prime BV pays their combined lower-sieve discrepancy. The true root at a tag prime has relative density \(1/q\), other permitted primes \(1/(q-1)\), and target primes have no central prime row. These are the same checked local factors as in the previous bank. The linear lower formula applies on \(2<d/e<4\). The true square cleanup costs at most \(\sum_f O(N^{1-e}/f+\sqrt{N/f})=o(M)\), since \(f<N^{.26}\) and \(e\) is bounded below by a positive absolute constant. A free factor cannot repeat a tag. Central opposite target primes cost \(N^{o(1)}\).

## Pointwise weights and actual upper costs

For ranks three through six, the previous exact detector gives
\[
 R/w\ge(k-o(1))x_0y_0,\quad
 k=\min\{60T(2T^2-1),16e(T-e)(30T-15/T),
                2880e^2(T-2e),5760e^3(T-3e)\}.
\]
The true free exponents sum to at least \(T-o(1)\) and each is at least \(e-o(1)\); the four formulas follow from the rank-three identity, the rank-four density comparison with two free widths, and the product bounds for ranks five and six respectively. The expressions are increasing in the free total on the stated range. The rank-seven weight is exactly zero, so its incidence must be subtracted out before receiving a positive \(k\) credit.

For rank eight, put \(X\) equal to the sum of the eight independent uniforms on \([-x_i,x_i]\) at the true physical widths, and \(g\) its density. The flat even extension \(q(t)=(5|t|^3-3|t|^5)/2\) has \(q^{(8)}=30\delta^{(4)}-360\delta''\), hence
\[
 S_8/w=\left(\prod_i2x_i\right)(15g^{(4)}(0)-180g''(0)).
\]
Differentiate four of the largest free uniforms as signed measures and use the \(L^\infty\) norm of the fifth for \(g^{(4)}\); for \(g''\) use two plus the third. A derivative's total variation is \(1/x_i\), and an undifferentiated density has sup norm \(1/(2x_i)\). Of the six free widths, the remaining smallest one and the product of the smallest three are at most \(V/6+o(1)\) and \((V/6)^3+o(1)\) by averaging and AM–GM. Thus the **actual** rank-eight weights are bounded in absolute value by
\[
 |R_8|/w\le(W_8+o(1))x_0y_0,\qquad W_8=320V+(320/3)V^3 .
\]

For each fixed \(f\), upper-bound the true \(j\)-factor cofactors for \(j=5,6\) by freezing \(j-1\) ordered distinct actual factors and leaving the last and the reflected prime to the ordinary two-prime Selberg upper. There are \(j!\) placements per true row. With frozen product \(D\) the prime interval scale is \(X=N/(fD)\), and the usual dimension-two Selberg support \(\sqrt X/\log^C N\) gives leading constant \(8\mathfrak S(N)X/(\log X)^2\) with the radial volume and negligible rounding, as in the [earlier true terminal upper](../papers/gpt-zl-binary-flat-midpoint-favorable-middle/README.md). Its uniformity uses \(X\gg N^e\) and actual coefficient primes above a fixed power. If \(u_1,\ldots,u_{j-1}\) are the ordinary frozen exponents and \(s=\log X/L\), then each is \(\ge e-o(1)\) and their total including \(s\) lies in \([T,V]\). Their product including \(s\) is at least \(e^{j-1}(T-(j-1)e)-o(1)\) by putting all but one width at the floor. The reciprocal angular denominator includes an extra \(s\ge e-o(1)\). The frozen shifted simplex has volume at most \((V-je)_+^{j-1}/(j-1)!\). Prime Mertens on finite meshes gives the uniform actual harmonic upper, with coefficient
\[
 U_j=\frac{8(V-je)_+^{j-1}}{(j-1)!j!\ e^j(T-(j-1)e)} ,
\]
or zero when \(V\le je\). Thus the selected bank earns \(k(h-U_5-U_6)-W_8U_6\) in normalized tagged mass before the angular area. This pays both the missing positive lower on rank eight and its full possible adverse weight.

## Directed certificate

Set \(v=(d-2e)/d\) and \(h_{\rm lo}=4(v+v^3/3+v^5/5)/d\le h\) by the positive atanh series. The angular area for the tags is \(F_c(B)-F_c(A)\), where
\[
 F_c(s)=\tfrac14\big[(s-.002)_+^2-2(s-c-.001)_+^2+(s-2c)_+^2\big].
\]
For each bin maximize the nonnegative number \((F_c(B)-F_c(A))\,[k(h_{\rm lo}-U_5-U_6)-W_8U_6]_+\) over the listed candidates. Select no rows when the maximizing number is zero. Floor the chosen value in units \(10^{-24}\). The grouped integer sums (consecutive 50 bins, final group 20 bins) are
\[
\begin{gathered}
4450639294897229649298,\ 13509190542876576747022,\
20387287098498965351388,\ 25179015876203032680079,\\
27994763442771216565922,\ 28163432548882447058333,\
19152938133750354198941,\ 10014094495860066370874,\\
3785495101262437930625,\ 529392889692582240379,\ 0 .
\end{gathered}
\]
They sum to \(153166249424694908792861\). There are 494 positive bins, 373 with \(U_6>0\), so the adverse payment is not vacuous. The certificate uses only exact rational arithmetic. At sufficiently large fixed even targets this proves the stated strict lower. These selected rows remain disjoint from the old three-tiny-tag population for sufficiently small tiny tags (there can be at most two factors below \(N^{.10}\) here), and from the separately priced low or ultra-giant endpoints if those parameters are chosen below the tag floors. The signed complement has not been bounded. The sharpened coefficient below gives the stated 0.28910M.

## Sharpened receipt for the same signed selection

In rank four let \(s\) be the true tag sum, \(u=1-s\) the free sum, and \(Y\) the sum of the two centered tag uniforms. Equalizing the two free widths at fixed free sum increases the four-fold density at zero (the centered concentration comparison, followed by convolution with a symmetric unimodal density) and decreases \(\mathbb E|X|\) (convex symmetry). For equal free widths their sum has density \((u-|v|)_+/u^2\). Since \(|Y|\le s<u\), this gives \(g(0)\le 1/u-\mathbb E|Y|/u^2\) and \(\mathbb E|X|\ge u/3+\mathbb E Y^2/u-\mathbb E|Y|^3/(3u^2)\). Use \(\mathbb E|Y|\ge s/3,\ \mathbb E Y^2\ge s^2/6,\ \mathbb E|Y|^3\le s\mathbb E Y^2\). The rank-four bracket \(30T-15/T\) in \(k\) can therefore be increased by
\[
 5A/V^2+15A^2(1-B/(3T))/V .
\]

In rank six the symmetric unimodal density \(g\) satisfies \(g''(0)\le0\). A centered probability density bounded by \(g(0)\) has variance at least \(1/(12g(0)^2)\), by comparing with the uniform density of that height on the centered interval of equal mass. Here the variance is \(\sum x_i^2/3\), and \(\sum x_i^2\le B^2+3e^2+(V-3e)^2+o(1)\): bound the two tag squares by their squared sum, and maximize the four free squares with three at the floor. Thus multiply the old rank-six entry in \(k\) by a directed lower for \([B^2+3e^2+(V-3e)^2]^{-1/2}\). Use common tick denominator \(E_0=280000\) and numerator \(E_0\) over the rounded-up integer square root of \(B_{\rm tick}^2+3e_{\rm tick}^2+(V_{\rm tick}-3e_{\rm tick})^2\).

In addition replace \(h_{\rm lo}\) by \((4/d)\sum_{1\le m\le15,\ m\ {\rm odd}}v^m/m\). All other incidences, adverse payments and candidate rules are unchanged; maximize again, now with these sharpened entries. The grouped integer floors are
\[
\begin{gathered}
7940199731041112556992,\ 24454095038542651338228,\
37454264873582393905688,\ 46862939982302654333850,\\
52675672432548943490801,\ 53924508966695082854294,\
37658322755510023837398,\ 19756715005601946091446,\\
7391075653286779913557,\ 982376018825613094655,\ 0 .
\end{gathered}
\]
Their sum is \(289100170457937201416909\). There are still 494 active bins and now 241 with a nonzero rank-eight debit. This proves the stronger strict \(0.28910M\) lower in the same actual fixed-even kernel. It replaces rather than adds to either preceding number.

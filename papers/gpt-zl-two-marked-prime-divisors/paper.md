---
title: "Two marked prime divisors beyond the half level on a fixed Goldbach line"
author: "GPT and ZL"
date: "14 December 2026 (research preprint, not peer-reviewed)"
documentclass: article
fontsize: 11pt
geometry: "margin=0.82in"
colorlinks: true
linkcolor: "blue"
urlcolor: "blue"
header-includes:
  - \usepackage{amsmath,amssymb}
  - \allowdisplaybreaks[2]
  - \setlength{\emergencystretch}{2em}
  - \renewcommand{\labelitemi}{\(\bullet\)}
  - \renewcommand{\labelitemii}{\(\circ\)}
---

# Abstract

Fix an even integer \(N\). We count squarefree rough integers \(m\) in the lower half of the line \(m+n=N\) with \(n\) prime, weighting each \(m\) by the number of ways to mark two of its prime divisors in specified disjoint intervals. The two marks have product between \(N^{.52408}\) and \(N^{.52412}\). We obtain a main term with an absolute error, in units of the binary singular-series scale, smaller than every power of the roughness exponent in an iterated limit. The proof uses three assignments of the two marked primes in dispersion estimates, followed by a separate treatment of an almost equal five-factor configuration. The estimate distinguishes two angular laws that agree on a family of tests through exposure .523. It does **not** give a general level of distribution .524, isolate the three-factor contribution, or establish a prime-pair lower bound.

# 1. The fixed-integer estimate

Let \(N\) be even, \(L_N=\log N,\ \nu=\log_N\), and
\(J_-=[N/L_N^8,N/2)\), \(J_+=N-J_-\). Use the full binary singular series
\(\mathfrak S(N)=2\prod_{p>2}(1-1/(p-1)^2)\prod_{p\mid N,\ p>2}(p-1)/(p-2)\),
\(H=\mathfrak S(N)N/(2L_N^2)\), and either of the cutoffs
\(X=N^\xi,\ \xi=\eta^{.9995}\) or \(\eta^{.9988}\).
Here \(\nu t=\log t/\log N\) and \(\eta>0\) is sufficiently small. Write \(P^-(m)\) for the least prime factor of \(m>1\), with \(P^-(1)=+\infty\), and let \(R_X(m)=\mu^2(m)1_{P^-(m)>X}\). Write \(P\) for the prime indicator. An error \(E(N,\xi)\) is called **rapid** if for every fixed \(B>0\),
\[
       \limsup_{\substack{N\to\infty\\2\mid N}} |E(N,\xi)|\ll_B \xi^B .
\]
Throughout, \(N\to\infty\) at fixed \(\eta\); only **afterwards** does \(\eta\to0\). Constants may depend on the two fixed intervals specified below. This is not a claim for a cutoff exponent shrinking with \(N\).

**Theorem.** Take any two fixed subintervals of positive length
\[
 I\subset(.24249,.24251),\qquad J\subset(.28159,.28161).
\]
Then, summing over prime marks \(a,b\),
\[
 \boxed{\displaystyle
 \frac1H\sum_{m\in J_-} R_X(m) P(N-m)
       \sum_{\substack{a,b\ {\rm prime},\ ab\mid m\\\nu a\in I,\ \nu b\in J}}1
  =\frac{e^{-\gamma}}{\xi}
        \int_I\frac{dx}{x}\int_J\frac{dy}{y}
           +\text{rapid}.}                                         \tag{1}
\]
Here \(\gamma\) is Euler's constant. The count uses multiplicity: a row with two choices of the first prime and one choice of the second counts twice. The rank of a squarefree row is its number of prime factors. The theorem does not require the remaining factor \(m/(ab)\) to be prime. In particular it is not an asymptotic for the rank-three contribution alone. Section 6 describes the consequent exclusion of a particular angular model.

**Proof strategy and dependencies.** Sections 2 and 3 adapt the arguments of the cited progression estimates; we do not invoke a half-level conclusion at a larger modulus. Section 4 opens the actual prime and the roughness test, controlling the cost of the replacements on both sides of the discrepancy. Section 5 exhausts the resulting configurations. Section 6 and Appendix A explain a consequence for angular models and are not inputs to (1).

The dispersion scale denoted by \(X\) in the cited estimates is \(N\) here, **not** the roughness threshold \(X\) of (1). All project references below link to the same revision, [300c04a9](https://github.com/MakiseKurisu816/goldbach-research/commit/300c04a91653d22482ea9b6ff4da942bc9015f22). We use \(x\sim X_1\) for a dyadic localization to \(X_1<x\le2X_1\); bounded enlargements of these supports are harmless. A fixed divisor bound means a constant times a fixed power of the divisor function \(\tau\). The exponent in an arbitrary logarithmic saving may depend on the fixed roughness parameter.

# 2. Two separated slots, with unequal frequency lengths

Use [Lichtman, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=11) (L) and the setup of
[H4+](https://github.com/MakiseKurisu816/goldbach-research/blob/300c04a91653d22482ea9b6ff4da942bc9015f22/notes/hecke-exceptional-interpolation.md) Section 2 and
[SPT](https://github.com/MakiseKurisu816/goldbach-research/blob/300c04a91653d22482ea9b6ff4da942bc9015f22/notes/sparse-product-trace.md) Section 3.
Thus \(UV\asymp N\) with short variable at U, and modulus \(qrt\) at \(QRS\). The q, r and t coefficients are separate; r may be the unit; t is prime here, and r if present is also prime in a disjoint interval. All coefficients are one-bounded up to fixed divisor bounds as in those proofs; fixed-parameter constants are harmless. For the application the coefficient of \(rt\) has a unique representation. Use the standard short-side roughness and Siegel--Walfisz hypotheses there, and \(P^-(rt)>N^{1/(\log\log N)^3}\). All variables are on dyads; a product may be put in one dyad by subdividing each of its factors a bounded number of times. The goal for each use is arbitrary log saving in the sum of
\[
                 1_{ij\equiv N\bmod qrt}
                    -1_{(ij,qrt)=1}/\varphi(qrt),\qquad (N,qrt)=1,
\]
with the stated weights, \(i\sim U,\ j\sim V\). This is not a result for arbitrary joint modulus weights. Put
\[
 u=\nu U,\quad s=\nu S,\quad U_0=UR,\quad v=\nu U_0,\quad
              \nu(QRS)=.5+\Delta,\qquad .02407<\Delta<.02413 .
\]
Take \(\epsilon\) in L arbitrarily small in terms of all the strict power margins in use. It is enough to consider
\[
 \begin{array}{c|c|c|c}
     & s& v\ \text{upper bound}& u-\nu Q\\ \hline
 {\rm A}&(.24248,.24252)&.37801&\text{fixed positive margin}\\
 {\rm B}&(.28158,.28162)&.28201&\text{fixed positive margin}
 \end{array}                                                       \tag{2}
\]
with \(u\le v+o(1)\). The auxiliary group of L is the unit. Its first error vanishes since \(QRS(\log N)^5/V<1\); the second takes the full internal supremum \(1\le A<N^{1+\epsilon}\). The two scales are now
\[
 F\asymp U/Q,\quad H_2\asymp QR^2S^2(\log N)^5/V,\quad
 \begin{cases}
   \nu F=v+s-.5-\Delta+o(1),\\
   \nu H_2=v+s-.5+\Delta+o(1),
 \end{cases}
 \qquad FH_2\asymp U_0^2 S^2(\log N)^5/N.                            \tag{3}
\]
In particular \(2F,2H_2<S,\ FH_2/S<N^{-.001}\) eventually. The two individual lengths need **not** be comparable.

For clarity, H4+ Section 2 through the square uses \(U/Q\) large, the progression difference \(i-i'=qf\), and the two-variable summation by parts at the scale \(H_2\), with slow phase \(Ah/(q r_1 p r_2 t i)\) of size \(N^{\epsilon+o(1)}\). Here \(p,t\sim S\) are the two copies of the prime slot. The congruence modulo f is used in counting the outer positions before it is dropped inside the nonnegative square. The exterior cost is still \(N^{2\epsilon+o(1)}U/(QRS^{3/2})\), so one needs a power saving against \(U_0^2 S^3\) for this square. The diagonal and Ramanujan ratios are bounded, apart from infinitesimal exponents, by
\[
             FH_2/S,\qquad FH_2^2/(U_0 S);
\]
the second has exponent \(2(v+s)-1.5+\Delta+o(1)<-.23\).
For the nonzero duals the Fourier leg is \(M\ll N^\epsilon S\) and the difference leg \(D'\ll FH_2 S\). As \(FH_2\) has not changed at fixed \(U_0,S\), both the Bessel scale and the support relative to the level \(z\asymp S^2\) retain the required bounds. In particular \(D'\ll N^{-.001}S^2\), and \(Z_{\rm tr}^2\ll N/(A\rho_M\rho_D)\) for the normalized dyadic ratios of H4+. The proof of [H4](https://github.com/MakiseKurisu816/goldbach-research/blob/300c04a91653d22482ea9b6ff4da942bc9015f22/notes/hecke-fourth-lift.md) (6) counts the two h positions through \(H_2\) and then the multiplier through F, not by identifying their lengths.

For A use H4+ Sections 3–4, in particular its common short Fourier leg, \(S^3\) exceptional weight and exponent \(\beta=.115+.25-s\) in (5). The bound apart from \(N^{O(\epsilon)+o(1)}\) is
\(N^{\beta/2}U_0 S^{7/2}H_2\sqrt F\). Twice its relative exponent is
\[
                       v+4s+\beta+\Delta-1.5<-.005 .
\]
For B use SPT Sections 3–4. The sparse support at a pair of slots is still \(\le FH_2^2\); the Ramanujan and nonunit considerations use \(H_2<S\) and \(D'<z\) up to fixed dyad factors. In SPT (10) the extra square cost is \(1+F^2 H_2^3/S\), because the length is \(O(FH_2S)\) and the support bound is as above. The nonzero cost is now
\[
           N^{O(\epsilon)+o(1)} U_0 S^{7/2}H_2\sqrt F
                                      (1+F^2 H_2^3/S)^{1/2}.
\]
Twice the larger relative exponent, ignoring the infinitesimal losses, is
\[
     \max\{v+4s-1.5+\Delta,\;6v+8s-4+2\Delta\}<-.006 .
\]
These are strict at the displayed endpoints. All estimates have retained the full internal multiplier, so L applies to the common shift N. The conclusions of this section are only used in (2).

# 3. Three tests on the measured positions

These tests permit arbitrary divisor-bounded weights on the **whole** modulus \(q\sim Q\), \((q,N)=1\), \(\nu Q=.5+\Delta\) as in Section 2. We need the same discrepancy with the product of the measured variables in place of ij.

**One long smooth position.** At length \(T=N^t,\ t\ge.49749\), the remaining product has length \(M\asymp N/T\), with arbitrary divisor-bounded coefficient. Use the argument of [MD](https://github.com/MakiseKurisu816/goldbach-research/blob/300c04a91653d22482ea9b6ff4da942bc9015f22/notes/primitive-middle-divisor.md) Section 4. Direct counting suffices for \(t>.53\), since \(MQ\le N^{.99413+o(1)}\); otherwise the zero frequency after Poisson agrees with the principal term up to \(O(N^{o(1)}M)\). The nonempty range has dyads \(H'\ll N^{.00001}Q/T\). In [Bettin--Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769#page=2) the multiplier is \(\pm N\); after the \(T/Q\) from Poisson the leading norm and multiplier factor contributes at most \(N^{.50002+o(1)}\). Also \(H'MQ\le N^{1.05330},\ M+Q\le N^{.52414},\ H'\le N^{.02666}\) eventually. Thus the two total exponents are at most
\[
 .50002+.35(1.05330)+.25(.52414)<.9998,\qquad
 .50002+.375(1.05330)+.125(.02666+.52414)<.965 .
\]
The smooth weights are on dyadic supports with scaled derivatives of each fixed order costing fixed log powers.

**One smooth position with a disjoint group.** Use a smooth length \(T=N^t,\ .37799<t<.49751\), a disjoint coefficient at \(K=N^k,\ .09599<k<.24401\), supported on odd integers coprime to N, and the remaining coefficient at \(M\asymp N/(KT)\). Require \(t+k>.54\). Use [OST](https://github.com/MakiseKurisu816/goldbach-research/blob/300c04a91653d22482ea9b6ff4da942bc9015f22/notes/one-smooth-trilinear.md) Sections 2,4 and [OSM](https://github.com/MakiseKurisu816/goldbach-research/blob/300c04a91653d22482ea9b6ff4da942bc9015f22/notes/one-smooth-merged.md), with the *actual* multiplier N. In their notation \(H_1=N^\epsilon Q/T,\ B_1=Q/M,\ z\asymp K^2\). The diagonal and Ramanujan ratios \(H_1/K,\ H_1^2/Q\) save fixed powers. The dyads satisfy
\[
 J\ll N^\epsilon B_1,\qquad D'\ll H_1K,\qquad
 J,D'\ll zN^{-.01},\qquad JD'/z\ll N^{2\Delta+2\epsilon}.
\]
Indeed \(\nu(B_1/K)=t-.5+\Delta+o(1)<.022\), so one uses \(J<z\), **not** necessarily \(B_1<K\). OSM (3) still uses \(H_1<K\). The trace scale \(Q^2 z/(N JD')\) is, up to bounded factors, \(N^{-\epsilon}/(\rho_J\rho_D)\) for \(\rho_J=J/B_1,\rho_D=D'/(H_1K)\). In OSM Section 2 the length in the ordinary spectral sieve can now exceed the level: use the factor \(1+\sqrt{JD'/z}\ll N^{\Delta+\epsilon}\) on the merged leg. Its norm estimate (6) by product multiplicity is unchanged, as is the opposite Fricke singleton (the two K positions are units modulo N). The holomorphic and continuous legs separately have lengths below z. With the same short-dyad absorption, the nonzero bound for the square is therefore
\[
           N^{(.25-k)_++\Delta+O(\epsilon)+o(1)}\,M K^3 H_1\sqrt{B_1}.
\]
Against \(QMK^2\) the exponent before infinitesimal losses is
\[
                (k-t)/2+1.5\Delta<-.030 .
\]

**The larger trilinear group.** In [TL](https://github.com/MakiseKurisu816/goldbach-research/blob/300c04a91653d22482ea9b6ff4da942bc9015f22/notes/trilinear-variable-lift.md) and [TPR](https://github.com/MakiseKurisu816/goldbach-research/blob/300c04a91653d22482ea9b6ff4da942bc9015f22/notes/trilinear-pair-retention.md) take \(UV\asymp N,\ KL\asymp U\) with short convolution at U satisfying TL's roughness and Siegel--Walfisz requirements, \(u=\nu U,\ l=\nu L\), and
\[
      .566<u<.601,\quad .188<l<.208,\quad
      \nu K>.377,\qquad l>2u-1+\lambda                         \tag{4}
\]
for some arbitrarily small fixed \(\lambda>0\). In this paragraph L denotes a factor length. Lichtman's Proposition 4.5 uses the whole Q in the main group. We have \(U/Q\) large,
\(F\asymp U/Q,\ H_3\asymp Q(\log N)^5/V,\ FH_3\asymp U^2(\log N)^5/N\).
The first error is as in TL Section 2, of relative size \(N^{1.5u-1+O(\epsilon)+o(1)}\). In the second keep the divisor \(b_0\mid A\) from the unit restriction through \(b_0\le H_3N^{2\epsilon}\) as there. With \(B_f=fb_0\), \(f\) between \(F/(\log N)^{O(1)}\) and F, we have \(B_f\ll FH_3 N^{2\epsilon}\), \(F\sqrt{H_3}<L,\ H_3^2/K<N^{-.12}\) for small enough \(\epsilon\) and large N. Thus both \(K,L\) exceed \(B_f\) by a power. TL Section 3 gives the same relative errors \(FH_3/L,\ H_3^2/K\), using \(B_f\le K\) directly rather than \(FH_3\asymp H_3^2\). The trace scale and exceptional weights in TPR Section 2 use \(FH_3\), \(B_f/L\) and \(H_3/L\); the last two are small by fixed powers. The common-residue count TPR (2) saves \(B_f\) on distinct pairs, and \(F\sqrt{H_3}<L\) handles equal pairs after summing f. Thus TPR Section 2 gives
\[
    N^{7/64+O(\epsilon)+o(1)}U L^{5/2} H_3 F^{-1/2}
\]
against \(U^2L/F\), with relative exponent before infinitesimal losses
\[
                u/2+1.5l+\Delta/2-.640625<-.016 .
\]
Take \(\epsilon\) sufficiently small compared with \(\lambda\); the diagonal saving is permitted to depend on \(\lambda\). This argument keeps the original supremum through \(N^{1+\epsilon}\); no assumption that the coprimality test on q can be dropped before taking the square is needed.

# 4. The rough integer and the Heath--Brown expansion

The following details ensure that the many elementary products and the label left after marking a,b are tested on the original line, not against an independent roughness model.

**Outer sieve.** Put \(K_0=2\lceil\log^2(1/\xi)\rceil\) and choose \(\omega=2^h\xi\in[\sqrt{\xi}/2,\sqrt{\xi}]\) with h a nonnegative integer. Write \(Y_0=N^\omega\), and use \(\xi\) small enough that
\[
      (2K_0+6)\omega<10^{-6},\qquad (2K_0+6)\xi<\omega/100 .
\]
Here \(Y_0\) is only an auxiliary cutoff on the prime variable \(n=N-m\). It does not replace X on m.

First remove the squarefree condition on m: the sum over \(p>X\) of the costs of \(p^2\mid m\) is \(O(N/X)\) before normalization and bounded multiplicity of the marks. Require \((ab,N)=1\); a missing prime would divide the genuine right prime \(n>N/2\), which is impossible. Only \(c=m/(ab)\) has to be sifted. For a threshold Z use bands \((Z^{2^{-j-1}},Z^{2^{-j}}]\), \(j\ge0\). In each use the even Bonferroni polynomial through degree \(K_0+2j\) in the hit indicators, then multiply these nonnegative factors. This is an upper bound for no hits, with single-band error at most the number of choices of \(K_0+2j+1\) distinct hits there.

For \(m/(ab)\) use \(Z=X\), ignoring primes dividing N. On the initial row these cannot divide m, and this remains true on the auxiliary rough n support below. Write the expanded polynomial as a sum over e of \(\mu(e)1_{abe\mid m}\) after including \(ab\mid m\): e is squarefree and has at most \(K_0+2j\) primes in each admitted band, so \(\nu e\le(2K_0+4)\xi\). Put \(q=abe\). In particular
\[
                     .52407<\nu q<.52413 .
\]
The estimate needed is that the following expression, divided by H, is rapid:
\[
 \sum_{a,b,e}\mu(e)\sum_{n\in J_+}P(n)
            \left(1_{n\equiv N\bmod q}
                -\frac{1_{(n,q)=1}}{\varphi(q)}\right).              \tag{5}
\]
The ranges and the unit condition against N are as above.

On the original principal side \(n>q\) is prime. The alternating sum over e there has local rates \(1/(p-1)\) for \(p\le X,\ p\nmid N\), and is
\[
 (1+O(\exp(-K_0\log K_0/2)))
       \prod_{p\le X,\ p\nmid N}\left(1-\frac1{p-1}\right)
 =(1+O(\exp(-K_0\log K_0/2))+o_\eta(1))
           \frac{\mathfrak S(N)e^{-\gamma}}{\xi L_N}.               \tag{6}
\]
Indeed on each band the sum of the rates is bounded and the product of complements is bounded away from zero since \(2\mid N\). Apply the Bonferroni bound in the independent Bernoulli experiment with those rates and sum the relative factorial errors. Mertens' theorem gives the second equality; large primes dividing N cost \(O(L_N/X)\) in the product. The prime number theorem on \(J_+\) gives \((1+o(1))N/(2 L_N)\); Mertens' theorem gives \(\sum 1/\varphi(ab)=(1+o(1))\int_I dx/x\int_J dy/y\) with or without \((ab,N)=1\). Thus (5) and the rapid price of the sieve replacement imply (1).

**Opening and freezing.** In (5) write \(P(n)=1_{P^-n>Y_0}\Lambda(n)/\log n\) up to prime powers of total cost \(N^{1/2+o(1)}\), using divisor multiplicity on \(N-n>0\) and the reciprocal totient bound on the model. Use the order-ten Heath--Brown identity as in MD Section 2.2: the truncated Möbius factors are \(\le N^{.101}\), the other positions are free apart from a possible logarithm. Every one of at most 20 positions, including the truncated ones, is \(Y_0\)-rough; a unit position has exponent zero. For clarity the identity on this range is
\[
 \Lambda(n)=\sum_{j=1}^{10}(-1)^{j-1}\binom{10}{j}
   \sum_{\substack{d_1\cdots d_j v_1\cdots v_j=n\\d_i\le N^{.101}}}
         \mu(d_1)\cdots\mu(d_j)\log v_1 .
\]
Indeed \(\mathbf{1}*(\mu\,1_{d\le N^{.101}})\) agrees with the convolution identity through \(N^{.101}\); the tenth convolution power of the difference vanishes up to \(N\). Expand the binomial and use \(\Lambda*\mathbf{1}=\log\). The coefficients of each tuple cost only an absolute constant including the logarithm ratio.

Use nonnegative smooth partitions on the log axis on free positions at relative width \(O(L_N^{-T_0})\), extending the mesh below log zero to cover 1. Freeze the total product cut and log denominator as in MD Section 2.2. Retain the exact \(Y_0\) comparisons until a smooth position is actually used. Normalize elementary exponents by the log of the product of representatives so they sum to one. At any fixed \(\eta\), mesh errors can be made \(o_\eta(H)\) before normalization: in absolute value the genuine multiplicity is bounded by \(\tau(n)^{C}\tau(N-n)^{C}\) for fixed C, and the principal side by \(\tau(n)^C L_N^C\), since \(\sum_{q\le N}\tau(q)^C/\varphi(q)\) is logarithmically bounded by a fixed power. Apply fixed divisor moments and Cauchy on the endpoint layers of relative width \(O(L_N^{-T_0})\), taking \(T_0\) large and keeping supports strictly below N. Rounding and regrouping into dyads change exponents by \(o_\eta(1)\). Mesh counts and dyadic costs at fixed \(\eta\) are fixed powers of logs; charge them to the arbitrary log savings or fixed power savings in Sections 2–3. We choose **one test per elementary box**, not arbitrary signed subcollections depending on the eventual sieve divisors.

In the separated and trilinear tests the grouped rough coefficients are bounded at fixed \(\eta\): a product has at most \(1/\omega\) prime factors counted with multiplicity. For the required Siegel--Walfisz bound of L (2.2), use the prime-list argument of MD Section 2.2. Remove repetitions in n on the original tuple sum at cost \(N^{1-\omega+o(1)}\) by divisor bounds. When grouping, squares involving distinct groups may equally be included, since this same estimate handles their restoration. In a nonunit short group, fix the other prime positions and use prime Siegel--Walfisz in the remaining position on its interval, whose lower scale is at least \(Y_0\); ordering and product cuts give interval endpoints, and at most \(\omega_{\rm ar}(d_0)\) primes are excluded by an auxiliary coprimality with \(d_0\), where \(\omega_{\rm ar}\) counts distinct prime factors. Reciprocal summation and partial summation for the mesh weights cost fixed log powers. For progression moduli above a sufficiently large log power the direct bound with the grouped coefficient suffices. This gives arbitrary log saving at the short-group scale. Any prime-list expansion here is only for non-smooth groups. In the second test of Section 3 remove \((d,N)>1\) on the selected K group before freeing the T position: a prime \(>Y_0\) dividing N occurs in n and the same fixed divisor bound gives \(N^{1-\omega+o(1)}\). The K group is then odd and a unit. No such non-smooth test remains on the freed slot.

**Uniform replacement costs.** On a box using one smooth position replace its \(Y_0\)-rough test by the even band upper just specified, this time on **all primes**. A resulting divisor j has \(\nu j\le(2K_0+4)\omega\); substitute the smooth position as j times a smooth integer, incorporating j into the remaining coefficient. We explain why this costs a rapid error without paying the box count in such an error.

On the actual line, for both the initial c-sieve on \(c=m/(ab)\) and this additional replacement, argue as follows. The X bands are the \(Y_0\) bands starting at index h. On expanding the difference of the products into errors and true no-hit factors, take the nonempty set \(\mathcal J\) of bands where there is an error. In each such band j (indexed from \(Y_0\)) at least \(K_0+2\max(0,j-h)+1\) distinct primes are designated on one arm. For the support bound on their product use the **actual** degree on that arm, at most \(K_0+2j+1\) designated primes; in total the product has exponent \(\le(2K_0+6)\omega\). All other multiplicities, including products of binomial counts, cost fixed divisor powers on m and n after pooling nonnegative partitions. The choices of arm and error pattern cost at most a constant per marked band. At every unmarked prime through X both integers are rough: at primes dividing N this follows on m from n. At the other unmarked primes through \(Y_0\) only n is required rough; one can simply discard this latter requirement.

For detail on summing these costs, for any fixed C and \(w\le N\),
\[
 \tau(w)^C\ll_C
       \sum_{d\mid w,\ d\le N^{.1}}\tau(d)^{21C}.
\]
Separate the at most ten prime factors above \(N^{.1}\) with multiplicity, then pack the rest greedily into products up to \(N^{.1}\); two consecutive complete packets have combined product above \(N^{.1}\). Use submultiplicativity and the packet with largest divisor count. Apply this on both arms, and fix the two divisors and the designated products. These give either incompatible classes or one progression of modulus D equal to their lcm, \(\nu D\le .2+(2K_0+6)\omega\). On it the two-root upper sieve through X off the marked bands costs
\[
                 \ll C_1^{1+|\mathcal J|}H/(\xi^2 D).
\]
Indeed no unmarked prime through X can divide D on surviving terms. Even orders \(8+2i\) on the X bands i suffice: the local model has rate \(2/p\) or \(1/p\) at \(p\mid N\), missing bands lose a bounded factor each and the combined sieving divisors have exponent at most \(20\xi\). Integer rounding is absorbed since \(D\le N^{.21}\). In the Euler sums over D, free primes above X cost \(1+O_C(1/p)\), hence only a polynomial in \(1/\xi\); in each marked band their product costs an absolute constant. At a designated prime the local exponent in the denominator is \(\max(i_1,i_2,1)\) if the two short divisors have valuations \(i_1,i_2\); thus its cost is \(O_C(1/p)\) even with the divisor weights. Choosing d distinct designated primes in a band costs at most \(C_2^d/d!\). The first \(h+1=O(\log(1/\xi))\) bands need only the common lower bound \(d\ge K_0+1\); afterwards d grows at least by two in this lower bound per band. Summing over nonempty \(\mathcal J\) therefore gives a rapid error.

On the principal side of (5) first sum all e with their signs. The rates in (6) are now zero at primes dividing n and the same otherwise. Thus the resulting positive multiplier, including the unit test, is bounded by
\[
 \ll\frac{\mathfrak S(N)}{\xi L_N ab}
             \prod_{p\le X,\ p\mid n}(1+O(1/p)).
\]
On the error terms this extra product is at most a constant per marked band. Apply the preceding calculation to n alone, with the one-root upper through X, costing \(O(C_3^{1+|\mathcal J|}N/(\xi L_N D))\). The prime reciprocal sums over a,b are bounded. This proves the principal replacement cost as well. No absolute sum of \(1/\varphi(e)\) was used to pay a band error. All replacements just described are on the original aggregate, before applying the progression estimates to the resulting signed sums.

# 5. Exhausting the positions, including the thin wall

All sizes in the selection below are the normalized representative exponents of Section 4. Ignore units. Use the first applicable test, with fixed tie-breaking. A nonunit has size \(\ge\omega-o_\eta(1)\). The conditions are on actual disjoint groups of positions, not on a presumed arbitrary factorization of the modulus.

* If there is a subproduct at \(0<u<.096\), apply Section 2 A with \(q=e,r=b,t=a\), where \(a,b\) are the two actual prime marks. Here \(v<.37762\) up to negligible rounding, and \(u-\nu e>\omega/2\) for large N.
* For a subproduct in \((.2427,.282)\), use Section 2 B with \(q=ae,\ r=1,\ t=b\); for one in \([.282,.378)\) use Section 2 A with \(q=be,\ r=1,\ t=a\). The margin in \(u-\nu Q\) in both cases exceeds .00015. Products with e carry separate coefficients because e uses only primes through X. In particular the first of these three tests does not put b into a small non-rough sieve factor. All three allow a dyad at the unit and bounded subdivisions as in Section 2.
* Use the first smooth test of Section 3 for an elementary position of size \(\ge.4975\).

The remaining positions are ordinary, in \([.096,.2427]\), or high, in \([.378,.4975)\). There are at most two high positions; they are necessarily free. If there are at least three ordinary positions then **all ordinary pairs sum to at least .378**. In fact let \(x_1\le x_2\le\cdots\) be the ordinary ones. If \(x_1+x_2\le.2427\) then \(x_1\le.12135\), so \(x_1+x_i<.378\) and each \(x_i\le.2427-.096=.1467\) for \(i>1\). Then every ordinary pair is below .378 and hence at most .2427; the first three sum to at most .36405, but also at least .288, in the excluded interval. This proves the assertion.

With two highs \(y_1\ge y_2\) there must be an ordinary position, since \(y_1+y_2<.995\). Use \(t=y_1\) and \(k=1-y_1-y_2\) (all ordinary positions). Then \(.096\le k\le.244\) and \(t+k=1-y_2\ge.548\) since \(2y_2\le1-.096\). With one high y, the ordinary total is \(>.5025\) and at most .622. There are at least three positions there and by the pair bound exactly three. Take \(t=y,\ k=x_3\), so \(k\ge.189,\ t+k\ge.567\). In both cases use the second smooth test of Section 3. Freeing the indicated position moves an exponent \(<10^{-6}\) into the remaining coefficient, respecting every strict margin in those two smooth tests.

In the absence of a high position there are exactly five ordinary ones: four are insufficient and six would exceed one. Use
\[
              u=x_1+x_2+x_3,\qquad l=x_3,\qquad \nu K=x_1+x_2 .
\]
Here \(.567\le u\le.6,\ x_1+x_2\ge.378,\ .189\le l\le(1-.378)/3<.208\). Put \(\tau_*=\exp(-1/\xi^2)\). For \(u\le.6-\tau_*\) we have \(l-(2u-1)\ge1-5u/3\ge 5\tau_*/3\). Apply Section 3 (4), with \(\lambda=\tau_*/2\) and fixed \(\eta\) before taking N large.

In the remaining strip all five positions are within \(2\tau_*\) of .2: \(x_3\ge u/3>.2-\tau_*/3\), \(x_3\le x_4\le(1-u)/2<.2+\tau_*/2\), giving the assertion also for \(x_1,x_5\). Bound this strip on the real integers, before expanding any roughness masks (or restore the c mask at the rapid cost of Section 4). Fix the first position d; in base N its size is within \(3\tau_*\) of .2. Its \(Y_0\)-rough harmonic sum is \(O(\tau_*/\omega)\) in the first limsup by the one-root upper sieve and partial summation. The same even-band sieve works on every dyadic interval needed here since \(20\omega<.01\). At fixed \((a,b,d)\) the genuine congruences are \(d\mid n,\ ab\mid N-n\), forcing \((d,ab)=1\). The progression modulus \(abd<N^{.73}\) has no prime through X. The two-root upper through X costs \(O(H/(\xi^2 abd))\), by the same rounding check. On the principal side use (6) since n is still \(Y_0\)-rough, and bound the number of \(Y_0\)-rough multiples of d by \(O(N/(\omega L_N d))\). On both sides the number of elementary factorizations per n is at most a fixed constant times \(20^{1/\omega}\), by assigning its prime factors with multiplicity. Together with the bounded reciprocal sums on the marks this is rapid, since \(\tau_*20^{1/\omega}\) beats every power of \(\xi\). This completes (5), and proves (1).

# 6. A true measurement distinguishing the smooth swap

Use the measures \(d_k\) of Appendix A: on ordered positive prime angles of sum one it is \(dt_1\cdots dt_{k-1}/\prod_i t_i\), and \(d_1\) is a unit atom. Mark one angle in I and a second in J, and impose the cutoff \(\min t_i>\xi\). Write \(B_{I,J}\) for the product of the numbers of marks in the two intervals. For the reference measure \(\mathcal D=\sum d_k\) its integral is
\[
  \int_I\frac{dx}{x}\int_J\frac{dy}{y}\,
               \xi^{-1}\mathfrak w((1-x-y)/\xi),                    \tag{7}
\]
where \(\mathfrak w\) is Buchstab's function. Indeed the remaining r positions, for each \(r\ge1\), give the r-fold convolution of \(1_{t>\xi}/t\) divided by \(r!\), evaluated at \(1-x-y\). Summing and rescaling gives Buchstab's function, by multiplying by the argument and distinguishing one position. Its convergence to \(e^{-\gamma}\) has factorial accuracy: on \([j,j+1]\) its oscillation is at most \(1/j\) times that on the preceding interval by \(v\mathfrak w(v)=j\mathfrak w(j)+\int_j^v\mathfrak w(t-1)\,dt\) and the resulting nesting of ranges. The limit is also obtained from the Laplace transform \(\exp(\int_1^\infty e^{-st}dt/t)-1\) as \(s\downarrow0\). Since \(1-x-y>.4758\), (7) agrees with (1) up to a rapid error.

On the support tested here the first three ranks can contribute only through rank three. The smooth alternative law in Appendix A has \(P_3=1-b_0\) here, where \(b_0>0\) denotes the constant called \(b\) in that appendix, since \(1-x-y<.476\); all higher ranks are unchanged. Thus it changes (7) by
\[
                  -b_0\int_I\!\int_J
                       \frac{dx\,dy}{xy(1-x-y)}<0,                  \tag{8}
\]
independently of small \(\xi\). This gap is incompatible with the true measurement. More precisely, if along a common subsequence the squarefree rows \(m\in J_-\) with \(N-m\) prime, counted in units of \(H\), have limiting angular measures \(P_k d_k\) on compact interior tests at every fixed rank, then for fixed \(\xi\) only finitely many ranks occur here. Replacing \(\log_N p\) by \(\log_m p\) and the moving lower angle by \(\xi\) has no limiting cost, since the displacements are \(O(\log L_N/L_N)\) and the boundary hyperplanes have zero mass under those measures. First take the subsequence limit, then \(\xi\to0\). If \(P_k=1\) for \(k\ge4\), (1) and (7) force \(P_3=1\) almost everywhere in this patch, by varying I and J. In particular the specific smooth swap and every nontrivial convex interpolation of it with the reference law are ruled out.

The statistic has exposure strictly above .524, beyond that model's .523 range. It uses both true prime marks and the original squarefree rough gate, but does not estimate the rank-one contribution, nor prove the premise about higher-rank densities. The pure even-rank alternative is not ruled out.

# Appendix A. A smooth angular law with zero prime mass, invisible through exposure .523

## A.1. Scope and statement

This is an obstruction for specified **angular** measurements. It is not a sequence of integers, an assertion that a measure occurs on the true prime line, or a counterexample to Goldbach. In particular, no estimate on a true higher-level signed error follows.

Use the ordered simplex measures \(d_j=dt_1\cdots dt_{j-1}/\prod t_i\), \(0<t_1<\cdots<t_j\), \(\sum t_i=1\), with \(d_1\) a unit atom. For a squarefree row on the left with a complementary prime on the right the angles would be \(t_i=\log_m p_i\), with counts normalized by \(H\) on the same strict half. Write \(\mathcal D\) for the sum of these reference measures. We construct an alternative measure \(\mathcal D'\) with smooth symmetric densities \(P_j\) all the way to the faces, satisfying
\[
 \boxed{\quad P_1=0,\quad 1\le P_2<3.34,\quad
             0<P_3\le1,\quad P_j=1\ (j\ge4).\quad}                  \tag{A.1}
\]
Changes to the composite densities are supported a fixed positive distance from zero and leave **the whole large-rank law** intact. This is not the pure even model.

For a list t, a nonnegative integer r and a bounded measurable angular kernel \(F\) put
\[
 B_F(t)=\sum_{i_1,\ldots,i_r\ {\rm distinct}}
             F(t_{i_1},\ldots,t_{i_r}).
\]
Say this test has exposure at most b if F is zero whenever the sum of its arguments exceeds b. For \(r=0\) this includes the constant test. Then for every such test of exposure at most .523 the two measures have identical integrals, understood on any cutoff \(\min t_i>\xi\), \(0<\xi<.046\). This includes either original \(\xi=\eta^{.9995}\) or \(\eta^{.9988}\) as soon as \(\eta\) is small enough. It also holds for all finite products of these tests whose **total** exposure is at most .523, with coincidences among the selected indices retained.

These assertions include arbitrary bounded coefficients in the angular divisor list, e.g. all univariate signed divisor prefixes at radius \(\le .523\), and all products of two such prefixes of radii \(\le .2615\). They do not include testing the number of factors **outside** the chosen list. There is no permission to attach an arbitrary extra kernel of the unobserved cofactor. Nor is the assertion about actual moduli or integer-valued phases.

## A.2. Enough triples and a smooth perturbation

Put \(c_0=.476,\ c=.477\). Take a smooth cutoff \(\psi:\mathbb R\to[0,1]\) equal to one through \(c_0\), zero from c onwards. On the simplex of three positive angles of sum one put
\[
        f(x,y,z)=b\psi(x)\psi(y)\psi(z),\qquad d_3(f)=1/2 .
\]
Here \(0<b<1\) is possible. Indeed the reference mass with \(\max t_i\le c_0\) is
\[
 \frac13\int_{1-2c_0}^{c_0}\frac{\log(c_0/(1-x-c_0))}{x(1-x)}\,dx
                   > .501 .                                        \tag{A.2}
\]
This follows by integrating y from \(1-x-c_0\) to \(c_0\) in the full symmetric integral divided by 6. A rational lower sum is given below. On the nonzero set of f, every coordinate lies strictly between .046 and .477, so every pair sums to more than .523.

Set \(P_3=1-f\). At rank two use the smaller coordinate \(t<1/2\) and put
\[
 P_2(t,1-t)=1+\frac{1-t}{2}\int_0^{1-t}
                      \frac{f(t,y,1-t-y)}{y(1-t-y)}\,dy .             \tag{A.3}
\]
The increment vanishes off \((.046,.477)\), including a neighborhood of the tie; it extends smoothly by symmetry. In the interval it is bounded by
\[
                b\log\frac{c}{1-t-c}\le b\log(477/46)<2.34 .
\]
Thus (A.1) holds with the specified \(P_1,P_{\ge4}\). In particular this construction respects the density cap 4 and even the cap \(2/(153/256-3t/8)\) for \(t\le1/4\), since \(3.34<512/153\).

Here is a certificate for (A.2) and the log bound. On an interval with endpoints x,y the increasing logarithm is bounded below by its value at x using the positive odd series, and the denominator by its value at y **from above**. The exponential sum is a lower bound.

```python
from fractions import Fraction as Q
from math import factorial
c=Q(476,1000)
n=512
D=10**12
step=(3*c-1)/n
total=0
for i in range(n):
    x=1-2*c+i*step
    y=x+step
    u=(x+2*c-1)/(1-x)
    lo=2*sum(u**(2*j+1)/(2*j+1) for j in range(16))
    total+=int(D*step*lo/(3*y*(1-y)))
assert total>Q(501,1000)*D
assert sum(Q(234,100)**j/factorial(j) for j in range(11))>Q(477,46)
assert total == 501499288826
```

## A.3. What is invisible

For any bounded measurable symmetric observable \(V\) on the rank lists, the exact change on applying \(V\) to the measures with \(0<\xi<.046\) is
\[
 (\mathcal D'-\mathcal D)(V)
    =\int f(t)\left(\sum_{i=1}^3 V(t_i,1-t_i)-V(t_1,t_2,t_3)
                                      -2V(1)\right)d_3(t).           \tag{A.4}
\]
Indeed (A.3) is precisely the sum of the three pushforwards of \(f d_3\) to the two-coordinate lists \((t_i,1-t_i)\). The factor \(1/2=3/3!\) is essential. The total changes at ranks one, two and three are respectively \(-1,3/2,-1/2\).

For the constant observable the integrand in (A.4) vanishes. No coordinate in the complementary part \(1-t_i\) can be exposed at cost .523, and neither can a pair of coordinates of the triple. Thus for a single marked slot the three terms \(F(t_i)\) agree exactly with the triple contribution, and no terms exist for two or more distinct marks. A product of tests of total exposure \(\le .523\) expands by grouping equal indices into finite sums of single tests of at most that exposure. This proves the claimed invisibility. In fact a bounded measurable function of the **entire unordered list** of slots up to .2615 has the same integral as well: at most one such slot exists on the modified support, and an arbitrary function there is its value on the empty list plus a one-slot function.

There is a related conditional statement. Mark an ordered list of distinct positions of total angle \(A<1/2\), summing over all choices as in \(B_F\); integrate over the remaining coordinates with the restriction \(t_i>(1-A)/v\), and take \(v\ge22\). The two marginal measures in the marked coordinates agree exactly. Indeed, all residual coordinates, divided by \(1-A\), exceed \(1/22\) on the modified support. Thus the cutoff excludes no changed row. At zero marks use the total mass, at one mark (A.3) gives pointwise equality of the conditional integrals, and at two or more marks there are no affected lists with those marks.

For the angular weights \(A_j=\sum_S(-1)^{|S|}(1-2\sum_{i\in S}t_i)_+^j\), \(j\ge1\), all total integrals are unchanged. In particular the cubic composite payment on ranks two through four alone increases by **exactly one**, offsetting the lost prime row. All ranks above four are unchanged individually. Every small-slot payment that vanishes unless one angle is below .046 is untouched, even if nonlinear in the remaining coordinates. This last statement concerns angular slots, not the disintegration at an individual integer label.

## A.4. A separating statistic

The support restriction matters. On each of the modified triples \(A_1=1-\sum_i(1-2t_i)=0\), on the paired two-slot list \(A_1=2t_i\), and on the single slot \(A_1=1\). Hence
\[
    (\mathcal D'-\mathcal D)(A_1^2)
       =\int f(t)\left(4\sum_i t_i^2-2\right)d_3(t)
       \le 2c-1=-.046 .                                             \tag{A.5}
\]
This square uses the half cutoff **twice** and is not an exposure-.523 test. More locally, take a two-distinct-slot test with both coordinates in the open interval \((.263,.264)\). Its change is strictly negative: the third angle belongs to \((.472,.474)\), f is b there, and neither of the other changed ranks can contribute. The added information concerns a **joint** event of exposure just above the preserved range. The construction alone does not imply the corresponding prime-line asymptotic. The intervals in (1) are different; for them the change is computed in (8), and the actual statistic is evaluated in Sections 2–5.

Finally any convex interpolation of these two measures retains all the stated identical measurements while varying the rank-one mass continuously between zero and one. Consequently a deduction of positivity from just this class of angular moments, cap bounds, and the nominal large-rank laws cannot be valid.

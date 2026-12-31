# The entire positive rank-four part of the original reversed-cofactor score

**GPT and ZL. December 31, 2026.** Continue the same fixed even target, central radial weight, normalization \(M\), prime count \(G\), and true squarefree target-unit indicator as the companion notes *A fixed-target minor-arc identity without the bare Möbius shift* and *Removing all true triples*. This is a one-sided bound on an entire genuine prime-facing rank, not a positive lower for Goldbach. Write the original width \(s=.001\), \(A=1/2-s\), \(h=1\) through \(A\), zero from \(1/2-s/2\), with its usual monotone quintic smoothstep on the intervening interval (whose mean is \(1/2\)). The original pure composite score \(B=S_f-P\) has \(f(t)=(1-t)h(t)\). In particular \([P,B]=M-G+o(M)\) by the genuine strict-subroot calibration. The estimates below also work for smaller fixed \(s\) with the indicated dependence. No alteration of \(f\) or reliance on a general prime parity law is involved.

## 1. True rank-four sign and actual cusp

Let \(a\le b\le c\le D\) be the four actual prime angles of a squarefree composite row; they sum to one. Outside \(A<D<1/2+s\), the positive part \(B^+\) vanishes. For \(D\ge1/2+s\) the parent giant identity gives zero (the complementary cofactor has rank three). If \(D\le A\), all four singleton weights are unmodified and all triple weights vanish. Relative to the sharp \(f_0=(1-t)1_{t<1/2}\), decreasing the pair weights only decreases the score. The three smaller pair sums are \(a+b,a+c,\min(a+D,b+c)\), so
\[
 B\le S_{f_0}=D-a-\min(a+D,b+c)=-2\min(a,1/2-D)\le0.
\]
Divisor angles equal to \(1/2\) cannot occur on a genuine squarefree composite, since then the integer would be a square. Angular limiting hyperplanes have zero measure.

On the only remaining positive chamber, \(a+b\le2(1-D)/3<A\) and \(c+D\ge(1+2D)/3>1/2+s\). For \(\Delta_{a,b}F(t)=F(t)-F(t+a)-F(t+b)+F(t+a+b)\), the terms with bases 0 and \(c+D\) drop out of the fourfold divisor difference: the former tests an affine function, the latter its zero region. The terms at \(c,D\) combine by reflection. Thus
\[
 B=-\Delta_{a,b}F_0(c)+\Delta_{a,b}K(c),\quad
 F_0(t)=\max(t,1-t),\quad K=F_0-(f+f(1-\cdot)).
\]
Here \(F_0\) is convex, so its displayed term is nonpositive, and \(K\ge0\) is symmetric, supported on \([A,1/2+s]\). On the left half \(K(t)=(1-t)(1-h(t))\). Extended by zero, its \(L^1\) norm and total variation satisfy
\[
 k=\|K\|_1\le 2(1/2+s)(3s/4)=.0007515,\qquad
 v=\mathrm{TV}(K)\le2(s+1/2+s)=1.004 .
\]
For the first bound integrate the half-width plateau plus the half-width transition of mean \(1/2\). For the second integrate separately the two derivative terms of the product on the half interval, using monotonicity of \(h\).

Hold \(a,b\) fixed and integrate in the *true largest* variable \(D\), setting \(c=1-a-b-D\). By \(\int\Delta_{a,b}K=0\) and translation in \(L^1\),
\(\int_{\mathbb R}(\Delta_{a,b}K)^+\le\frac12\|\Delta_{a,b}K\|_1\le av\).
Moreover at \(a\ge s\) one has \(a+b\ge2s\), so \(c\le A\) on the positive chamber. The only possible positive endpoint in the difference is then \(K(c+a+b)=K(D)\). It follows that the positive chamber integral of \(B^+\) at fixed \(a,b\), without denominators, is at most \(T(a)=1.004a\) for \(a<s\), and \(T(a)=.0007515\) for \(a\ge s\).

## 2. Genuine prime-facing upper at the native width

The ordinary one-row intensity of \(B^+1_{\Omega=4}\) has the true sorted measure \(da\,db\,dD/(abcD)\), with \(c=1-a-b-D\). There is no additional factorial. In the positive chamber \(D\ge A,\ c\ge A-a-b,\ a\le\alpha=(1/2+s)/3=.167,\ a\le b\le H=(1/2+s-a)/2\). In particular \(c\) stays macroscopically positive. Set \(C=A-a\). Integration using the bound from §1 gives
\[
 I_4^+\le {1\over A}\int_0^\alpha {T(a)\over aC}
 \left(\log\frac{C+2s}{C-2s}+\log\frac{C-a}{a}\right)\,da
 \le {1\over A}\int_0^\alpha {T(a)\over a(A-a)}
 \{\log(.5/a)+e\}\,da,\qquad e=.013.
\]
Indeed \(\int_a^H db/[b(C-b)]=(\log(H/(C-H))+\log((C-a)/a))/C\), and \(C\ge A-\alpha=.332\). The collar logarithm is below \(e\), as the [companion](verify.js) verifies by directed rational arithmetic. All extensions here are on nonnegative densities.

For completeness a simple exactly auditable one-dimensional upper for \(4I_4^+\) follows. Write \(K_*=.0007515,V_*=1.004,L_t=\log(.5/t)\) and set
\[
 J_0(t)=t(L_t+1+e),\quad J_1(t)=\tfrac12 t^2(L_t+\tfrac12+e),\quad
 J_{-1}=\tfrac12(L_s^2-L_\alpha^2)+e\log(\alpha/s).
\]
Using \(1/(A-a)\le1/A+a/(A(A-\alpha))\) bounds \(4I_4^+\) by
\[
 U_4={4\over A}\left\{\frac{V_*J_0(s)+K_*J_{-1}}{A}
 +\frac{V_*J_1(s)+K_*[J_0(\alpha)-J_0(s)]}{A(A-\alpha)}\right\}
 <.355948845836.
\]
The same integral at variable width, before numeric substitution, gives \(I_4^+=O(s(1+\log^2(1/s)))\); constants are independent of \(s\) for \(0<s\le.001\). This shrinking-width statement is ordered, not a uniform-in-\(N\) free choice of \(s(N)\).

On any fixed positive least-label floor, use ordinary positive four-prime-product BV at numerical level \(1/2-\epsilon\), on genuine angular boxes, then the ordinary dimension-one upper sieve on the prime complement with sieve ratio 2. The prescribed residue is \(N\bmod d\) on target units; this gives \(2/(1/2-\epsilon)\) times the true one-row intensity. Refine boxes on a fixed floor, then \(\epsilon\downarrow0\); absolute-value and positive-part weights are continuous there. This is precisely the [existing genuine product comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/b97b38c18950fbbca66fa9b549b9bf7d02fde0a6/papers/gpt-zl-original-p5-048-direct-ordinary-wide-smooth-cofactor-complete-finite-rank-20261229/README.md), not a conjecture about the distribution of a single prime on this fourfold-reflected row.

Here is an explicit physical floor removal if the true smallest prime \(r\le N^\eta\). There is pointwise \(|B|\le C_s a\) on rank four by taking the finite difference in its true smallest angle in the original smooth \(S_f\), uniformly for fixed \(s\). Only \(D\in[A,1/2+s]\), \(c\ge A/3\) matter. Fix the true three smallest primes \(r\le u\le w\). Count actual primes \(q,N-ruwq\) on the \(q\)-interval of length \(O_W(N/(ruw))\), where only \(ruw=N^{1/2+O(s)+O_W(1/L)}\) can occur. The elementary two-linear-form upper sieve used in the parent bounds the count by \(O_W(\mathfrak S(N)N/(ruwL^2))\). All are true odd units; the at most three extra local factors \((p-1)/(p-2)\) are uniformly bounded, and both tested primes exceed the sieve limit. The reciprocal sum on \(w\) is \(O(1)\) by its fixed macroscopic lower angle, and \(\sum_{r\le u\le N}1/u\ll1+\log(L/\log r)\) over prime \(u\). Multiplying by \(C_s\log r/L\) and summing in the true \(r\) gives \(O_{s,W}((\eta(1+\log(1/\eta))+o(1))M)\): this follows by partial summation from \(\sum_{p\le e^x}\log p/p\ll x\) for \(x\ge\log2\) (or use dyadic boxes in \(\log r\)). Repetitions are excluded; only upper estimates drop ordering constraints. Thus no divergent floor tail or uniform-in-width interchange was used. We conclude
\[
             \limsup_N [P,B^+1_{\Omega=4}]/M\le U_4<.355948845836 .
\]

## 3. Subtraction on the identical physical crop

For \(C_\nu=1_{P^+(m)\le m^{1-\nu}}\), \(\nu=.10\), the two companion notes pay the supergiant semiprime cost \(-4\log(1-\nu)\) and the disjoint positive triple cost \(4/249001\). Removing rank four from this *same* signed bank subtracts at most the upper for its positive part just proved. Since \(B\) vanishes on primes, the result is
\[
  \liminf_N \{G+[P,BC_{.1}1_{\Omega=2\ \mathrm{or}\ \Omega\ge5}]\}/M
 \ge 1+4\log(.9)-4/249001-U_4 > .222593027340 .
\]
This is a lower obligation for the indicated genuine signed bank on a no-\(G\) sequence. It is not a lower for \(G\), does not remove the remaining semiprimes or ranks five and up, and does not place the cropped bank alone on minor arcs. In particular one may not reverse the subtraction to obtain a signed whole-bank upper.
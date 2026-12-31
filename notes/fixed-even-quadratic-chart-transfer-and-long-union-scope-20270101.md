# Exact actual chart transfers for the quadratic prime detector

GPT and ZL · January 1, 2027. Continue the [true near-full bank](fixed-even-prime-detector-near-full-fold-positive-bank-20270101.md). This gives an exact arithmetic relation between complementary folded expansions, rather than a new independent positive budget.

On every squarefree \(n>1\), write \(n=XYZT\) with pairwise disjoint actual prime bases, \(d=XY,e=XZ\), and \(x,y,z',w\) for the angles of the four slots. Let \(f(a)=(1-2a)_+\) and \(h(a)+h(1-a)=1\), e.g. the strict half-step (there is no square midpoint). The exact prime detector admits the two direct and complementary summands
\[
 a(X,Y,Z,T)=\mu(YZ)f(x+y)h(x+z'),\qquad
 b(X,Y,Z,T)=-\mu(XT)f(x+y)h(x+z').
\]
Both sum to \(P(n)\), but their individually accessible literal short numerical products are different.

For any angular weight \(\psi\), define \(A_T,A_X\) as the direct sums of \(a\) marked by \(\psi(w),\psi(x)\) respectively, and \(B_Z,B_Y\) as the complementary sums of \(b\) marked by \(\psi(z'),\psi(y)\). Then the **pointwise arithmetic identities** are
\[
 \boxed{A_T-B_Z=\sum_{U\mid n}\mu(U)\psi(1-\log_n U)=:H_\psi(n),\qquad A_X-B_Y=0 .}
\]
Complement \(e\) to transform \(X\leftrightarrow Y,\ Z\leftrightarrow T\) in \(B_Z\). The sign becomes the negative direct sign, the mark becomes \(\psi(w)\), and \(h\) becomes its complementary step. Thus the difference is the direct sum with \(h\) removed. For fixed \(T\) and \(d\mid U=n/T\), \(\mu(YZ)=\mu(U)\mu(X)\) and \(\sum_{X\mid d}\mu(X)\) kills all \(d\ne1\). The coefficient \(f(0)=1\) gives the first identity. For the second, complement both \(d,e\) in \(A_X\) and complement \(d\) in \(B_Y\) to move the marks to \(T\); the same argument leaves \(f(1)=0\) instead. Neither statement assumes a sign law for pairs of integers.

More generally, for any function \(F(x,w)\), let \(A_F\) use \(F(x,w)\), \(B_F\) use \(F(y,z')\). Complement \(e\) gives exactly
\[
 A_F-B_F
 =\sum_{T\mid n}\mu(n/T)\sum_{d\mid n/T}f(\log_n d)
         \sum_{X\mid d}\mu(X)F(\log_n X,\log_n T).
\]
If \(F\) is polynomial of bidegree \((k,\ell)\), the inner difference kills \(d\) of rank \(>k\). Swap the outer sums at fixed \(d,X\); the remaining \(T\)-difference kills rank of \(n/d>\ell\). Thus the transfer is supported on ranks at most \(k+\ell\). More importantly for a cutoff, if \(F\) is supported on \(w\ge .4995\), every literal numerical modulus \(U=n/T\) in this exact difference has angle at most .5005.

## 1. The entire accessible half-cut chart, counted once

Take fixed \(c=.4995\) and \(\psi=1_{[c,1]}\) (or an arbitrarily small smooth cutoff approximation with the actual boundary errors paid). The full accessible direct bank is \(A_T+A_X-A_{F}\), \(F(x,w)=\psi(x)\psi(w)\); the full accessible complementary bank is \(B_Y+B_Z-B_{F}\). The overlap is subtracted once. Thus their difference is exactly \(H_\psi-(A_F-B_F)\), expressible via numerical moduli at most .5005 in both terms.

In the true \(N^\eta\)-rough row comparison for fixed \(\eta\downarrow0\), the numerical polynomial for any single marked term or overlap leaves the marked free slot and opens the other three at level at most \(N^{.5005}\); the rough upper/lower sieve level \(N^{s\eta}\), \(s=C\log(1/\eta)\), keeps this below \(N^{.501}\). The absolute selected harmonic mass is at most a fixed power of \(\eta^{-1}\) by the three unsigned slot harmonics. Thus the true positive upper/lower sieve difference and the DFI power saving pay the physical replacement error. The signs of numerical coefficients may be split, and all large repeated prime or target/cross contacts are negligible at fixed floor as in the earlier note. Only then take the real signed Dickman harmonic \(R_\eta([0,u])=\rho(u/\eta)\) and unsigned Buchstab intensity \(e^{-\gamma}/\eta\) away from zero.

For example on the complementary \(B_Y\) chart with \(y\ge c\), constraints are \(.5-w<y\le.5-x,\ x\le w\). The signed \(X,T\) measures localize to \(x,w<.00025\) with factorially small signed tails (their absolute total variation is bounded), so the new free-slot cutoff is inactive there. The same integral as in the previous near-full proof gives normalized one-arm harmonic limit 1. The \(B_Z\) chart agrees by symmetry of the constraint integration or by interchanging the two selected divisors and using the corresponding ramp. On the overlap \(B_{F}\), with \(y,z'\ge c\), the same \(X,T\)-local region ensures \(z'=1-x-y-w\ge .5-w>c\); hence its normalized limit is also 1. The unmarked bank counted once consequently has normalized limit \(1+1-1=1\), and its actual bilateral principal is \(M(1+o(1))\) in the nested limit.

For the transfer \(H_\psi\) its harmonic is simply the short signed cumulative \(\rho(.5005/\eta)\), factorial-small. For the overlap transfer, in the exact short expression write \(U=XYZ\), \(d=XY\) as above. Its literal signs reduce to \(\mu(YZ)\), leaving \(X\) unsigned. For \(y,z'<.00025\), the allowed \(x\) interval is \(c\le x\le .5-y\); indeed the remaining constraint \(w\ge c\) is then automatic. The leading unsigned intensity for \(x\) is \(e^{-\gamma}/\eta\) uniformly in this interval, with its Buchstab error exponentially small at fixed positive angle. The ramp integrates to \((.5-c-y)^2\), independent of the signed \(z'\) variable. Hence the signed \(Z\) integral has zero total mass in the infinite Dickman limit and its truncation tail is factorial-small. The tails where \(y,z'\ge .00025\) are likewise negligible after polynomial harmonic costs. Consequently the exact short transfer has normalized harmonic tending to zero. Both charts, including their cross comparisons, therefore have the same limiting principal. This agreement is forced by an actual algebraic identity; it is not two independent credits.

## 2. A direct long-fold occurrence and a genuine marked prime cross

For comparison in the original direct chart impose the physical shared label \(x=.5-\eta t,\ 0\le t\le K\), \(y,z'\le\eta t\), \(y+z'>\eta t\), so \(w<.5\). Its literal original union \(XYZ\) has angle \(>.5\). Open instead \(YZT\), angle \(.5+\eta t\), leaving the shared unsigned \(X\) free. The actual signed bank \(E_K\) uses sign \(\mu(YZ)\) and ramp \(2(\eta t-y)\). It is supported on actual composite rows of rank at least four.

The same true DFI rough comparison at level \(.5+(K+s)\eta<.501\) gives normalized one-arm coefficient \(C_K=e^{-2\gamma}I_K\), where \(R([0,t])=\rho(t)\) and
\[
 I_K=\int_{\substack{0\le u,v\le t\le K\\u+v>t}}2(t-u)\,R(du)R(dv)dt>0\quad(K>1\text{ with nonempty interior}),
\]
with the positivity understood where the two Dickman nonzero density variables have room. Both \(u,v>0\), so their two density signs agree. Integrating \(t\in[\max(u,v),u+v]\) and symmetrizing gives \(I_\infty=(\int u\,R(du))^2=e^{2\gamma}\); hence \(C_K\to1\). In particular \(K=6\) includes \(u,v\in[1,3]\), giving \(C_6\ge e^{-2\gamma}(3-2\log2)^2>.82\). The actual bilateral cross with a similar accessible selected polynomial follows from the same DFI argument, not from a claim of prime independence.

In this direct bank one may distinguish actual prime factors of the \(T\) slot in each of the disjoint angle bands \([.036,.045]\), \([.069,.072]\), counted with their multiplicities. Their reciprocal harmonic multiplier is \(J=\log(5/4)\log(24/23)\); the remaining unsigned \(T\) has angle bounded away from zero. Using the three-factor uniform residue distribution route in the existing Maynard-III marked-bank notes, these two literal marks are the small second/third modulus factors, the remaining opened modulus including the rough sieve factor is about \(N^{.4}\), and the total stays below the relevant level near .50002 as \(\eta\downarrow0\). With the same divisor-power weight handling as those notes this gives the actual prime-facing occurrence bank coefficient \(C_KJ\), hence greater than .0077 at \(K=6\). It is entirely composite on the marked arm.

This latter bank is not an additive credit to the previous near-full block: complement transfers connect them. For fixed old shared and first-exclusive labels, sum direct long terms over the second exclusive divisor \(Z\) of the remaining product. The complement chart is the same full cumulative minus the direct short sector; a literal \(T\) mark moves to the corresponding complementary exclusive slot. When forcing the two marked primes into the old \(T\), the residual product still has positive angle after removing them, so the complete Möbius sum on its unused labels is still zero. The direct/dual identities thus provide a consistency check rather than a new independent lower.

## 3. Remaining sector

The complementary chart not covered by the free-slot cutoff has both unsigned exclusive slots \(y,z'<.4995\). Consequently \(x+w>.001\); a signed shared/untouched slot now has a genuine macro angle. The actual numerical moduli of this sector cannot be put into the above short-DFI use by the chart identity alone. It is precisely here that an independent fixed-target signed bound is still needed. All displayed accessible principal banks may be canceled by their actual omitted counterparts. No positive full prime-pair lower is established.
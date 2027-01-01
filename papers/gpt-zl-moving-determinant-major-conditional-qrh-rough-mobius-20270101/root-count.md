# A moving-target projective root-counting lemma for determinant paths

GPT and ZL, 1 January 2027. Unconditional auxiliary counting lemma. This is not a signed prime-correlation estimate, not a proof of the large-conductor major-arc comparison, and not a Goldbach lower. It addresses one precise geometry step that fails if one literally reuses the fixed-shift determinant conjugacy at a shift of the size of the original variables.

## 1. Moving determinant lattice

Let the fixed target \(T\) be any integer with \(T\asymp X\), \(X\to\infty\); one may take the actual even Goldbach target \(T=N\). Take a positive primitive integer root \(P=(u,v)^T\) with \((uv,T)=1\). Choose \(C=(c,d)^T\) with \(ud-vc=1\), \(0\le c<u\). Set
\[
       w=Tc\bmod u\quad(0\le w<u),\qquad
       d_T=(T+vw)/u,\qquad
       g_T=\begin{pmatrix}u&w\\v&d_T\end{pmatrix}.
\]
The integer \(d_T\) exists because \(c\equiv-\bar v\bmod u\). Thus \(\det g_T=T\). The columns form a basis for the entire index-\(T\) numerical lattice
\[
       {\cal L}_P=\{Q\in\mathbb Z^2:\det(P,Q)\equiv0\bmod T\}.
\]
Indeed in the unimodular basis \(P,C\), the second coordinate of \(Q\) is its determinant against \(P\), so the lattice is \(P\mathbb Z+TC\mathbb Z\); the displayed second column is \(TC-\lfloor Tc/u\rfloor P\).

A genuine path edge \(\det(P',Q')=T\,D(b-a)\) between positions primitive modulo \(T\) lies in the same projective component of this lattice, because modulo each prime power dividing \(T\) the primitive position \(P'\) generates the whole one-dimensional kernel of its determinant map. Thus along every such true component one may use relative integer vectors \(z,z'\) with \(P'=g_T z,\ Q'=g_T z'\), and the exact normalized edge condition is \(\det(z,z')=D(b-a)\). In the old fixed-small-shift determinant proof the coefficient was removed by one globally fixed integral linear map; that map cannot simply be reused for the coefficient \(T\). This root-specific numerical lattice gives the exact replacement for **true** edges.

Write \(\rho=w/u=\{Tc/u\}\). Then in relative coordinates
\[
       g_T z
        =\begin{pmatrix}u\, (z_1+\rho z_2)\\
                         v\, (z_1+\rho z_2)+(T/u)z_2
          \end{pmatrix}.
\]
The first coordinate projective labels at a prime \(p\nmid T\) are those of the nonzero row \((u,w)\bmod p\); the identity \(p\mid(g_T z)_1\) factors through its kernel line in \(\mathbb P^1(\mathbb F_p)\). No assumption of independent root labels has been made.

The phase \(\rho\), while not the old \(c/u\), is an actual inverse phase with moving numerator \(T\) coprime to the modulus \(u\). The following count shows that the simultaneous one-root phase and finite projective labels do remain equidistributed.

## 2. Uniform physical root count

Fix \(\eta>0\). Let scales \(U,V\) satisfy \(U,V\ge X^\eta\), \(UV\ge cX\), \(UV\le X^{1+o(1)}\), with \(c>0\) fixed. Actual preliminary determinant boxes have this form, with subpower products multiplying one scale. Let \(I_U\subset[U,16U]\), \(I_V\subset[V,16V]\), \(I_\rho\subset[0,1)\) be arbitrary intervals. Let \(S=X^{o(1)}\) be a squarefree numerical product of primes coprime to \(T\); prescribe for every \(p\mid S\) one projective line \(\ell_p\subset\mathbb F_p^2\). Count actual integer roots
\[
 u\in I_U,\quad v\in I_V,\quad (u,v)=1,\quad (uv,T)=1,\quad
 \rho=w/u\in I_\rho,\quad \ker(u,w)\bmod p=\ell_p\quad(p\mid S).
\]
Then for some \(c_\eta>0\) the count is
\[
 \boxed{
 \frac{|I_U||I_V||I_\rho|}{\zeta(2)}
 \prod_{p\mid T}\frac{p-1}{p+1}
 \prod_{p\mid S}\frac1{p+1}
  + O_\eta(UV X^{-c_\eta}).}                                  \tag{1}
\]
The error is absolute, uniform in all the lines, all interval endpoints, and the actual integer \(T\asymp X\), even if \(U\) and \(V\) are very unequal. Equivalently one may stipulate a sufficiently small fixed power \(S\le X^{c'_\eta}\) and retain a small fixed power saving. In the stated subpower formulation all divisor and fixed log losses are absorbed. In particular the main factor from target units is \(\prod_{p\mid T}(p-1)/(p+1)\), not \(\phi(T)/T\) only; the target and band factors are disjoint.

### Preliminary inverse rectangle count

For a numerical modulus \(q\), a unit \(a\bmod q\), and two actual integer intervals with progression steps \(k_1,k_2\) prime to \(q\), count their points \(i,j\) satisfying \(ij\equiv a\bmod q\). If their progression point counts are \(A,B\), the main is \(\phi(q)AB/q^2\), with discrepancy
\[
 \ll q^{1/2+o(1)}(1+A/q)(1+B/q)
\]
uniform in the residues and intervals. Using real interval lengths divided by the step sizes in place of \(A,B\) changes the estimate by a smaller endpoint error. This elementary bound is by finite Fourier inversion of the two periodic interval weights and the ordinary Weil bound for complete Kloosterman sums, with arbitrary additive frequencies and the unit multiplier \(a\). For clarity, off-zero Fourier coefficients have absolute bound \(\min(A,O(q/\operatorname{dist}(h,0)))\) after permutation of frequencies by the invertible step. The Weil gcd factor is invariant under multiplying those frequencies by units. Expanding \((h,k,q)^{1/2}\) over divisors of \(q\) bounds the off-zero harmonic products by fixed log powers and divisor factors; when just one frequency is zero the other nonzero harmonic sum has the same estimate multiplied by \(A/q\) or \(B/q\). A complete cycle contributes only at frequency zero. This also proves the looser displayed error for arbitrary long intervals, and no smallness assumption on a representative of \(a\) is made. For \(q=1\) the elementary interval estimate suffices (our application has growing moduli).

Split the prescribed primes \(S=S_0S_1\) as follows: \(p\mid S_0\) exactly when \(\ell_p=[1:0]\); otherwise the kernel condition is \(p\nmid u,\ w\equiv t_p u\bmod p\) for a unique \(t_p\bmod p\). Combine these into one \(t\bmod S_1\). Since \(p\nmid T\), \(v w\equiv -T\bmod u\) ensures \(w\not\equiv0\bmod p\) whenever \(p\mid u\). Thus the complete finite line conditions are exactly
\[
       S_0\mid u,\quad (u,S_1)=1,\quad w\equiv t u\bmod S_1.    \tag{2}
\]

### Case \(U\le V\): use modulus \(u\)

Hold an actual \(u\in I_U\), \((u,T)=1\), \(S_0\mid u,\ (u,S_1)=1\). The variables \(v,w\) satisfy the genuine unit inverse equation \(v w\equiv -T\bmod u\), with intervals \(v\in I_V,w\in u I_\rho\) and progression \(w\equiv t u\bmod S_1\). Open the actual target unit restriction \((v,T)=1\) by \(k\mid T,\ k\mid v\) with Möbius coefficients. Both progression steps \(k,S_1\) are coprime to \(u\). Apply the inverse rectangle count and sum over \(k\mid T\); the total off-main error after summing over all \(u\) is
\[
                 X^{o(1)}(U^{3/2}+V U^{1/2})
                       \ll UV X^{-\eta/2+o(1)}.
\]
The exact zero factor from \(k\) is \(\sum_{k\mid T}\mu(k)/k=\phi(T)/T\), so the remaining main is
\[
  \frac{|I_V||I_\rho|}{S_1}\frac{\phi(T)}{T}
      \sum_{\substack{u\in I_U\\ S_0\mid u,\ (u,T S_1)=1}}
          \frac{\phi(u)}u.                                    \tag{3}
\]
The mean in (3) is obtained by the elementary expansion \(\phi(u)/u=\sum_{d\mid u}\mu(d)/d\), retaining (2) and the unit restriction. Explicitly, write \(u=S_0 u'\): at each \(p\mid S_0\) the factor \((1-1/p)\) is fixed and there is a numerical factor \(1/p\) from the required divisibility; for \(p\mid T S_1\) divisibility is excluded. The baseline unrestricted local mean is \(1-1/p^2\). Their ratios are therefore \(1/(p+1)\) for \(p\mid S_0\) and \(p/(p+1)\) for \(p\mid T S_1\). These local products give the actual asymptotic with error \(X^{o(1)}\): after opening the coprimality condition by \(k'\mid T S_1\), the \(d\)-sum costs \(\sum_{d\le16U/S_0}1/d\), the number of \(k'\) is subpower, and the extension of each main tail to infinity uses \([d,k']\ge d\) and \(\sum_{d>B}d^{-2}\ll1/B\) at \(B\asymp U/S_0\). Multiply by the outer \(1/S_1\) and \(\phi(T)/T\) in (3). This gives exactly (1).

### Case \(V<U\): use modulus \(vS_1\), not modulus \(u\)

It is not legitimate to complete a rectangle modulo the larger \(u\) uniformly in this case. Hold the actual \(v\in I_V\) with \((v,T S_0)=1\). The equivalence
\[
         u d_T-vw=T,\qquad
         w/u\in I_\rho\ \Longleftrightarrow\
         d_T/v\in I_\rho + T/(u v)
\]
gives a smaller-modulus inverse count for \(u,d_T\). The finite projective condition \(w\equiv t u\bmod S_1\) is exactly
\[
         u d_T\equiv T+v t u\bmod vS_1,\quad (u,vS_1)=1,
\]
equivalently
\[
                   d_T-vt\equiv T\bar u\bmod vS_1 .           \tag{4}
\]
This equivalence includes primes dividing both \(v\) and \(S_1\): it is a congruence modulo their product \(vS_1\), not merely their least common multiple. Dividing only by the literal \(v\) restores (2), so those local lifts are not silently omitted. Since \((vS_1,T)=1\) the numerator \(T\) in (4) is a unit.

Open the remaining \((u,T)=1\) by \(k\mid T\), \(k\mid u\). Condition \(S_0\mid u\) then means the actual step \(kS_0\), prime to \(vS_1\). Partition \(I_U\) into \(O(X^{\epsilon_0})\) intervals of length \(\ll U X^{-\epsilon_0}\), with \(0<\epsilon_0<\eta/8\) fixed. On each such interval the variation of \(T/(uv)\) is \(O(X^{-\epsilon_0})\), uniformly, since \(UV\gg X\). Freeze it at the interval center and use expanded and contracted \(d_T/v\) intervals with this tolerance; a contracted empty interval is harmless. The shifted variable \(d_T-vt\) is restricted to a literal interval and the progression of \(u\) has the invertible step just noted. Every such count is the inverse rectangle problem for modulus \(vS_1\) and unit numerator \(T\); its solutions give actual \(w=(u d_T-T)/v\) in the indicated interval and recover the original root conditions.

The summed off-main error after the mesh, all \(v,k\), and the finite line modulus is
\[
    X^{o(1)}(X^{\epsilon_0}V^{3/2}+U V^{1/2})
                            \ll UV X^{-c_\eta}.
\]
The enlarged/contracted principal difference is \(O(UV X^{-\epsilon_0+o(1)})\). The main, after summing the mesh and \(\mu(k)\), is
\[
  \frac{|I_U||I_\rho|}{S_0S_1}\frac{\phi(T)}T
       \sum_{\substack{v\in I_V\\(v,T S_0)=1}}
                          \frac{\phi(vS_1)}{vS_1}.
\]
At \(p\mid S_1\) the totient factor is fixed \((1-1/p)\) independently of the divisibility of \(v\). At primes of \(T S_0\) it is 1 with the divisibility excluded, and the ordinary mean at unmarked primes is \(1-1/p^2\). The Möbius expansion over primes not dividing \(S_1\), with the same unit exclusion as in the preceding case, again has error \(X^{o(1)}\). The local product is therefore \(1/\zeta(2)\) times \(p/(p+1)\) at every prime of \(T S\). The exterior \(1/(S_0S_1)\) and \(\phi(T)/T\) give exactly the factors in (1). This proves (1) in both length regimes.

The box form implies its smooth-test version for bounded root functions with fixed (or subpower) scaled derivative bounds, upon choosing a sufficiently fine fixed-power mesh in the three normalized coordinates. Taking a smaller fixed power than the one in (1) absorbs the number of boxes. For discontinuous path tests an appropriate actual control of their boundaries must be checked separately; none is implicitly assumed by (1).

## 3. What this does and does not repair

For the fixed-target determinant condition obtained by comparing
\((T-mn)/a=(T-rs)/b\) with \((a,b)=1\), the genuine relation is
\(bmn-ars=T(b-a)\) (sign conventions can be flipped). A kernel supported on the true divisibility \(T\mid(bmn-ars)\) has the exact root lattice of §1; inside such a component the determinant becomes the small \(b-a\) condition rather than a large moving coefficient. Equation (1) establishes the finite projective label count and the moving inverse phase on genuine unit primitive roots without any fixed-residue hypothesis. This specifically addresses the geometry/root equidistribution step of a potential moving-target extension of the prime-list determinant method in Lü–Wang–Wu, arXiv:2610.20242v1, §§4.2–4.3 and Appendix A, rather than assuming the fixed-small-shift parity conjugacy unchanged.

There remain two real analytic tasks before it could be used in a correlation theorem. First, one must retain the restriction to the same projective lattice also in the major comparator and control the extra high-conductor frequencies it creates. Second, one must handle the unit and primitive conditions throughout the actual graph and its relative paths: for the root's complement choice \(k=\lfloor Tc/u\rfloor\) the condition that \(g_T z\) is unit modulo \(T\) is \((z_1-k z_2,T)=1\), not merely primitivity of \(z\). The one-root count (1) only treats the actual primitive unit roots; it does not by itself remove or average these intermediate path tests. In addition, any later use aimed at the prime-only target has to justify its actual auxiliary-band support: a test forcing genuine auxiliary prime factors does not automatically apply to a row which has none. These gaps are left explicit. No signed estimate or positive \(G\) is deduced here.
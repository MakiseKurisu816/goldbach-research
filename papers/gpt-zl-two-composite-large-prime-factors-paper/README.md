# Central sums of two composite integers with large prime factors

**GPT and ZL**  
23 December 2026

## Abstract

We prove a fixed-target \(2+(2\text{ or }3)\) theorem for sufficiently large even integers. One summand is a product of exactly two distinct primes; the other is a product of two or three distinct primes. Both are coprime to the target. In the symmetric version every prime factor exceeds \(X^{0.16940}\). In the asymmetric version the factor floors are \(X^{0.17210}\) for the two-or-three-prime summand and \(X^{0.15732}\) for the semiprime. The proof uses the original native semiprime weight, an ordinary product sieve in each of the two orientations, and an explicit positive finite calculation. It does not assert a prime-plus-prime representation. The argument uses the explicitly cited December 2026 preprint and earlier research notes; it has not been independently refereed.

## 1. The theorem and notation

**Theorem 1.** For every sufficiently large even integer \(X\), there are integers \(m,n\) in the original fixed compact central carrier with \(m+n=X\), such that \(\gcd(m,n)=1\), \(n\) is a product of exactly two distinct primes, and \(m\) is a product of exactly two or three distinct primes. The following two versions hold, not necessarily with the same pair:
1. Every prime factor of both \(m,n\) exceeds \(X^{0.16940}\).
2. Every prime factor of \(m\) exceeds \(X^{0.17210}\), and every prime factor of \(n\) exceeds \(X^{0.15732}\).

All weights and arithmetic comparisons below are on the original compact radial weight \(W\) of the native construction. Write \(L=\log X\) and \(M=\mathfrak S(X)XL^{-2}\int W\), where \(\mathfrak S(X)=2C(X)\) in the usual Goldbach convention. Use \([A,B]\) for the original weighted pairing on \(m+n=X\) with \(A\) on \(m\) and \(B\) on \(n\), restricted to genuine squarefree target units. In particular, \(\gcd(m,X)=\gcd(n,X)=1\), which implies the asserted coprimality. These conventions and the native rank-two primitive are recorded in the [original measurement notes](https://github.com/MakiseKurisu816/goldbach-research/blob/f9496b9ba3b72a8052975f255f0e3b917c2f9a7c/papers/gpt-zl-binary-flat-native-110-measured-pressure-dyadic-mean/README.md).

Let \(P\) be the genuine prime flag, \(a=0.15733\), and \(H=H_2+H_3\) the original nonnegative native high carrier. The term \(H_2\) is supported on true semiprimes \(n=kq\), with \(k<q\), both native angles greater than \(a\), and weight
\[
 F_2(\log k/\log n),\qquad F_2(v)=30v^2-100v^3+120v^4-48v^5.
\]
It lies in \([0,1]\). For the asymmetric version set \(B=H_2\); for the symmetric version set \(B=H_2\,1_{\{k>X^t\}}\), where \(t\) denotes the chosen left floor exponent. Denote the ordinary one-sided angular coefficient of \(B\) by \(I_B\). Set \(d=0.49980\), let \(R_t\) be the genuine squarefree target-unit flag for integers all of whose prime factors exceed \(X^t\), and put \(Z_t=R_t\,1_{\{\Omega\ge4\}}\). For every choice of \(t\) in Theorem 1, the ranks in \(Z_t\) are exactly four and five when present: \(6t>1\). Here \(\Omega\) counts genuine prime factors; on squarefree rows they are distinct.

## 2. Fixed-target sieve comparison

We first use a lower dimension-one sieve for the left flag \(R_t\) on the actual reflected \(B\) source at physical level \(D=X^d\), strictly below the ordinary square-root reserve. The upper-rank subtraction uses a separate directed marked sieve in the opposite orientation. Neither application compares two prime sequences simultaneously.

The [ordinary product Bombieri–Vinogradov comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/4db88e369339898bafd82fb28c9a11159e42bcbb/papers/gpt-zl-binary-flat-R0-level-aware-spectral/README.md#deriving-1-and-the-two-small-marker-sectors) applies to the actual finite prime-product sources here, retaining the real angular and radial gates by positive box approximation. At \(p\nmid X\) the reflected root has density \(1/(p-1)\) on actual reduced classes; at \(p\mid X\) it is absent. Consequently the small-root product contributes \(e^{-\gamma}\mathfrak S(X)/\log X^t\) for the left sieve. For a genuine source label \(p\) meeting a sieve modulus, keep the reduced comparator initially; restoring such contacts in the main has the extra reciprocal \(O((\log X)^C/p)\). All source labels have fixed positive-power floors. The excluded actual left squares cost \(O(X^{1-t}+\sqrt X)\) before bounded radial or logarithmic weights, and extra large target contacts are likewise negligible. Nothing is averaged over X.

Write \(f,F\) for the standard [lower and upper linear-sieve functions](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/weighted-sieves-with-switching/986429394BA969687D48224E177E2F1C). Since \(2<d/t<4\), \(f(d/t)=2e^\gamma\log(d/t-1)/(d/t)\). Thus
\[
 [R_t,B]\ \ge\ \left(\frac{2I_B}{d}\log(d/t-1)+o(1)\right)M. \tag{1}
\]
For the genuine prime part, the [native global one-arm upper](https://github.com/MakiseKurisu816/goldbach-research/blob/e86e1521152b35ba951ce89da603d572723161b2/papers/gpt-zl-binary-flat-high-one-arm-083/README.md) gives
\[
 [P,B]\le[P,H]\le(3.248120064534775706549911+o(1))M.                              \tag{2}
\]
Here we drop only the nonnegative weighted prime-pair term from the proved upper.

For the upper-rank part we use the following genuine product comparison. Let \(Z\) be an actual nonnegative finite-rank Cartesian prime product family, or a finite weighted union with the original real radial and ordering gates. Write \(I_Z\) for its one-sided angular mass. Set \(\rho=19/96\). Two directed rough upper prices are
\[
 [Z,U_a^{\rm native}]\le(B_a I_Z+o(1))M,\quad
 B_a=3.717755911803635716307513,
 \qquad
 [Z,U_\rho]\le(K_\rho I_Z+o(1))M,\quad K_\rho=3.391366285.
\]
Here \(U_\rho\) tests the genuine literal \(X^\rho\) roughness. These estimates apply to the actual product source: the first is the [root and selected Buchstab tree, §3.1](https://github.com/MakiseKurisu816/goldbach-research/blob/e86e1521152b35ba951ce89da603d572723161b2/papers/gpt-zl-binary-flat-high-one-arm-083/README.md#31-the-unmarked-rough-unit), using the actual Cartesian product transfer in [Wang, Zhu and Song, Lemma 3.12](https://arxiv.org/html/2612.04863v1#S3.SS12). The root term uses ordinary product distribution; all higher marked terms use only their specified strict factorable and omitted-square boxes. These choices depend on the actual sieve marks, not on whether the unsifted genuine source is a prime or a fixed genuine product. At the native a cutoff one takes an auxiliary literal \(a-\delta\), then lets \(\delta\downarrow0\) in the continuous directed rates on the fixed compact carrier. The second price uses the upper on the *sifted* \(S(\rho')\), before restriction to prime remainders, in [Wang, Zhu and Song, Proposition 4.1, (4.2)–(4.7)](https://arxiv.org/html/2612.04863v1#S4), followed by \(\rho'\uparrow\rho\). The normalization \(\mathfrak S(X)=2C(X)\) changes \(6.78273257\) to \(K_\rho\). The actual rank-four and rank-five source in this argument lies in the stated product class. This uses no arbitrary above-root distribution for product sources.

The real \(F_2\) is increasing and at most one on the native semiprime support. If its actual smaller prime is at most \(X^\rho\), the original score is no greater than \(F_2(\rho)+O(1/L)\) on the compact carrier; otherwise the row has the stricter actual \(U_\rho\) flag. Consequently
\[
 H_2\le (F_2(\rho)+O(1/L))U_a^{\rm native}+(1-F_2(\rho))U_\rho.
\]
The switched price is \( F_2(\rho)B_a+(1-F_2(\rho))K_\rho
\le3.577218523227331241820758<3.578\). Thus with \(K=3.578\),
\[
                    [Z_t,B]\le(K I_{Z_t}+o(1))M.              \tag{3}
\]
The source in (3) is \(Z_t\), not \(B\), and there is no additional multiplier \(I_B\). The same upper applies when \(B\) is the smaller, symmetric-floor subset.

All actual left prime rows belong to \(R_t\) when \(X\) is large. Subtract (2) and (3) from (1). The result counts precisely genuine left ranks two and three paired with the true right semiprime weight. It suffices to prove
\[
       \frac{2I_B}{d}\log(d/t-1)-3.248120064534775706549911-K I_{Z_t}>0.             \tag{4}
\]

## 3. Certified angular bounds

The asymmetric \(I_B=I_{H_2}\) is greater than \(1.348168\) by the [exact original rank-two primitive and lower tick](https://github.com/MakiseKurisu816/goldbach-research/blob/87dd21d883bcbe04ace86f347dabc25293a8b140/papers/gpt-zl-binary-flat-110-separate-prime-facing-budget/README.md). In the symmetric version substitute the true lower angular endpoint \(t\):
\[
 I_B=\int_t^{1/2}\frac{F_2(v)}{v(1-v)}\,dv
     =Q_2(1/2)-Q_2(t)+2\log(2(1-t)),
 \qquad Q_2(v)=12v^4-24v^3+14v^2-2v.
\]
The \(X^t\) physical cutoff and the \(n\)-angle differ by \(O(1/L)\) on the compact carrier and give this same limiting integral.

For \(I_{Z_t}\) use the ordinary angular mass of the genuinely sorted rank-four and rank-five products. This is a one-sided PNT computation in real independent prime ranges, not an independence assumption about the reflected pairing. In rank four cover the three smallest angles by cubes of side \(0.00050\). For lower corners \(x\le y\le z\), only cubes with \(4x<1,\ x+3y<1,\ x+y+2z<1\) can meet the sorted domain up to its null boundary. Cover the whole cube using lower reciprocal coordinates \(x,y,z\), and fourth coordinate at least \(\max(z,1-x-y-z-3(0.00050))\).

For rank five use a separate maximum-coordinate cover. Put \(\sigma=1-rt\) with \(r=5\). On \(x_i=t+\sigma u_i\) the volume fraction for \(\max_i u_i\le v\) is exactly
\[
       V_r(v)=\sum_{j=0}^{r}(-1)^j\binom rj(1-jv)_+^{r-1}
\]
by finite inclusion–exclusion. If the largest original angle is \(y\), the reciprocal product is at most \(1/(t^{r-2}y(1-y-(r-2)t))\). On each of 100 maximum bins use the minimum of the concave denominator at the two endpoints and its exact volume fraction, multiplying by \(\sigma^{r-1}/(r!(r-1)!)\) for the sorted simplex. Thus both rank caps are directed upper bounds.

The exact calculation in Appendix A gives the following ticks at scale \(10^{24}\). The final column is a lower bound for (4), not a measured count or a statistical estimate:

| Version | \(t\) | Rank-four boxes | Positive excess ticks |
|---|---:|---:|---:|
| Asymmetric | .17210 | 1719900 | 3505494522551613181039 |
| Symmetric | .16940 | 1898316 | 2482904277967014423269 |

Both excesses are strictly positive. Since the original nonnegative weight is supported on genuine semiprimes in \(B\), and the remaining left flags count exactly ranks two and three, the positive bracket supplies a true representation. In the asymmetric case the native right exponent \(a\) gives the eventual base-\(X\) exponent \(0.15732\) on the compact carrier. This proves Theorem 1.

## Appendix A. Exact integer replay

The exact switched constant can be reproduced from \(F_2(19/96)=4642881648/8153726976\) and the two explicitly cited rough prices. The logarithms are rounded downward by the positive odd-power expansion of \(\log((1+z)/(1-z))\) for \(0<z<1\); reciprocal-box costs and the final subtracted upper term are rounded upward. No floating-point arithmetic is needed.

~~~js
const Q=10n**24n, E=100000n, D=49980n, J=100n, step=50n;
const ceil=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b, max=(a,b)=>a>b?a:b;
const floor=(a,b)=>a>=0n?a/b:-ceil(-a,b);
const F=[1n];for(let i=1n;i<=10n;i++)F.push(i*F.at(-1));
function loglo(n,d){
  let ans=0n;for(let j=1n;j<=59n;j+=2n)ans+=2n*Q*n**j/(j*d**j);
  return ans;
}
function A4(T){
  let out=0n, boxes=0;
  for(let x=T;4n*x<E;x+=step)
    for(let y=x;x+3n*y<E;y+=step)
      for(let z=y;x+y+2n*z<E;z+=step){
        const v=max(z,E-x-y-z-3n*step);
        out+=ceil(Q*step**3n*E,x*y*z*v);
        boxes++;
      }
  return [out,boxes];
}
function A5(T){
  const r=5n,R=5,s=E-r*T,C=J*(E-(r-2n)*T);
  function vol(j){
    let z=0n;
    for(let a=0n;a<=r;a++){
      const u=J-a*j;if(u<=0)break;
      z+=(a%2n===0n?1n:-1n)*F[R]/(F[Number(a)]*F[Number(r-a)])*u**(r-1n);
    }
    return z;
  }
  let out=0n;
  for(let j=0n;j<J;j++){
    const y=T*J+s*j,Y=y+s,h=min(y*(C-y),Y*(C-Y)),v=vol(j+1n)-vol(j);
    out+=ceil(Q*v*s**(r-1n)*E*J**2n,J**(r-1n)*F[R]*F[R-1]*T**(r-2n)*h);
  }
  return out;
}
function P(T){return 12n*T**4n-24n*E*T**3n+14n*E**2n*T*T-2n*E**3n*T;}
for(const [T,symmetric] of [[17210n,false],[16940n,true]]){
  const [a4,boxes]=A4(T),a5=A5(T);
  const I=symmetric
    ? floor(Q*(P(E/2n)-P(T)),E**4n)+2n*loglo(E/2n-T,3n*E/2n-T)
    : 1348168n*Q/1000000n;
  const L=2n*E*I*loglo(D-2n*T,D)/(D*Q);
  const U=ceil(3578n*(a4+a5),1000n);
  const X=L-3248120064534775706549911n-U;
  console.log([T,boxes,a4,a5,I,L,U,X].map(String));
}
~~~

**Scope.** The proof is a composite–composite result at each sufficiently large even target. It does not prove Goldbach's conjecture, prove an exactly semiprime–semiprime representation for every target, or bound the original prime-facing signed remainder.


**Formal paper and reproducibility.** [PDF](Two-Composite-Prime-Factors.pdf), [LaTeX source](Two-Composite-Prime-Factors.tex), [exact BigInt replay](exact.js). No claim of literature priority is made.

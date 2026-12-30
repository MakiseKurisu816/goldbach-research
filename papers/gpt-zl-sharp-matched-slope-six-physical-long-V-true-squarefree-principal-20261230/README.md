# The exact physical long-free prime calibration survives actual squarefree restriction

GPT and ZL. December 30, 2026. Keep the prescribed even \(N\), actual prime \(P\), central nonnegative compact smooth \(W\), \(L=\log N\), \(M=\mathfrak S(N)NL^{-2}\int W\), and exact sharp profile \(K\). Use the same complete labelled physical long-free word \(\mathcal L_t\), for fixed \(1/2<t<1\), in the [whole physical long-free nonzero calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/c44b19bdf9192c51e8352773ad5bd881fdbe9d34/papers/gpt-zl-sharp-matched-slope-six-prime-facing-whole-long-V-exact-nonzero-019245007-20261230/README.md). In particular, its exact outer square-divisor HB collapse, not a rank model, gives
\[
 \mathcal L_t(m)=-1_{(m,N)=1}
 \sum_{\substack{g^2Duv=m,\ v>N^t\\g\ {\rm squarefree},\ (Duv,gN)=1}}
 \mu^2(D)(\mu*\mu)(u)K(\log(gD)/\log m).
\]
Here the actual outer squarefree \(g\) has coefficient \(+1\). The word can itself take nonzero values on nonsquarefree rows. We prove the further genuine prime-facing equality
\[
 \boxed{\ [P,\mu^2\mathcal L_t]=-[K'(1-t)+o(1)]M=[P,\mathcal L_t]+o(M)\ }             \tag{1}
\]
and its physical reflection. Thus the nonsquarefree numerical spill has zero entire signed prime-facing bracket at scale \(M\); it is **not claimed pointwise zero**. The same rates and no-sign scope of the original calibration apply.

## 1. The literal squarefree free slot and the two actual divisor tails

On the actual squarefree receiver the exact outer \(g\) is one, and \(D,u,v\) must be squarefree and pairwise coprime. Set \(q=Du\); require actual squarefree \(q\), with \(D,u\) coprime and \(q\) a target unit. As in the parent proof, \(q\le N^{1-t}\) and the true radial condition is \(m>N^t q\). In the free variable \(v=m/q\) insert its exact squarefree formula and its exact \(q\)-unit formula:
\[
 \mu^2(v)1_{(v,q)=1}=\sum_{s^2\mid v}\sum_{\substack{r\mid q\\r\mid v}}\mu(s)\mu(r).
\]
The other target-unit conditions follow from the genuine prime \(p=N-m\) not dividing \(N\). This leaves the physical prime modulus \(q[s^2,r]\), not \(q s^2r\) when the two labels overlap. If \(s>L^H\) or \(r>L^H\), the actual raw row \(m\) has a square divisor \(s^2\) or \(r^2\) respectively, because in the latter case \(r\mid q\) and \(r\mid v\). The union has size \(O(N/L^H)\). The absolute number and coefficient mass of its genuine \(D,u,v,s,r\) representations per original row is bounded by a fixed divisor power; actual shifted divisor moments give \(O_A(NL^{-A})\) for this discarded raw part upon choosing \(H\) sufficiently large. This sparse-tail argument is on the original true row, before any empirical quotient is formed.

On the retained labels \(q[s^2,r]\le N^{1-t}L^{3H}\), strictly below half, and their divisor-power multiplicities are genuine. Ordinary weighted prime BV with maximal endpoints, as in the parent note, gives its literal empirical \(1/\varphi(q[s^2,r])\) against the true prime radial integral and actual cutoff \(m>N^t q\). The profile \(K(\log D/\log m)\) is tied to actual \(D\) and the genuine radial variable; Abel costs a fixed variation. Primes dividing \(N\) or proper prime powers are negligible as before. Every actual retained \(q,s,r\) is a target unit after the opening; nonunit choices produce no genuine original row.

The empirical \(r,s\) extension to their full Euler products is also uniform; it is not justified by silently identifying a synthetic quotient with a squarefree integer. On actual squarefree \(q\) the absolute coefficient of all \(D,u\) over it is at most \(3^{\Omega(q)}\), since each prime gives either a \(D\)-mark of weight one or an actual \(u\)-mark of absolute weight two. For squarefree \(r,s\) with \(r\mid q\),
\[
  \frac{\varphi(q)}{\varphi(q[s^2,r])}
       \le \frac{(r,s)}{r s^2}\frac{s}{\varphi(s)} .
\]
Indeed any prime of \([s^2,r]\) not already in \(q\) lies in \(s\). The true reciprocal harmonic with prescribed \(r\mid q\) is
\[
  \sum_{\substack{q\le N^{1-t}\\r\mid q}}
   \frac{\mu^2(q)3^{\Omega(q)}}{\varphi(q)}
    \ll L^{O(1)}\frac{\mu^2(r)3^{\Omega(r)}}{\varphi(r)}
\]
by splitting off the genuine \(r\) on squarefree \(q\) and using the ordinary Euler harmonic for its remaining cofactor. The empirical tail is therefore bounded by \(L^{O(1)}\) times the joint positive tail of
\[
 \sum_{r,s}\frac{\mu^2(r)3^{\Omega(r)}}{r\varphi(r)}
               \frac{\mu^2(s)}{s\varphi(s)}(r,s).
\]
At fixed \(s\), the \(r\)-sum is \(O(\tau(s)^C)\), since coincident primes cost \(O(1/p)\) and other primes cost \(O(1/p^2)\). Conversely at fixed \(r\) the \(s\)-sum is \(O(\tau(r)^C)\) by the same true local factor. Thus the portion with \(r>L^H\) or \(s>L^H\) is \(O(L^{-H/2+O(1)})\) by the usual power-weight divisor sum, and the prime radial integral costs only \(O(N/L)\). Dropping the target-unit blockers in these **positive tails only** makes them uniform in the actual \(N\); they are kept in the restored signed product. The required arbitrary-log saving follows by taking \(H\) sufficiently large.

## 2. Squarefree principal and unchanged derivative

At a good prime \(p\nmid N\), if \(p\nmid q\) the actual \(v\)-square exclusion has factor
\(\sigma_0(p)=1-1/[p(p-1)]\) in the prime empirical form, from the true \(p^2\) modulus. If \(p\mid q\), the coprimality \(p\nmid v\) implies the square exclusion there, and adds the exact factor \(1-1/p\) relative to the existing \(1/\varphi(p)\) mark. The latter thereby becomes \(1/p\). Hence the good local factor before extraction is
\[
                  \sigma_0(p)+p^{-1-s_D}-2p^{-1-s_u}.
\]
The \(-2\) is the actual \((\mu*\mu)(p)\); no coincident \(D,u\) is allowed in squarefree \(q\). For a target prime \(p\mid N\) the raw local factor is one. After extracting exactly \(\zeta(1+s_D)/\zeta(1+s_u)^2\), the good local value at zero is
\[
 \frac{1-1/[p(p-1)]-1/p}{1-1/p}=1-\frac1{(p-1)^2},
\]
and the blocked local value is \((1-1/p)^{-1}\). Thus the normalized multiplier at zero is directly the actual binary singular series, without the nonsquarefree \(g\)-sum of the unrestricted parent proof. All its absolute good local corrections are \(O(p^{-3/2})\) at real parts \(-1/4\) by the same first-order cancellation. The actual target blockers give the same \((\log L)^{O(1)}\) absolute norm at zero and \(\exp(O(L^{1/4}))\) tilted norm: the bound follows by splitting target primes at \(L\), as in the parent proof.

Consequently the exact same ordinary reciprocal derivative in its §3 applies directly to this bivariate empirical coefficient with \(g=1\) and the true \(D u<m/N^t\). It uses only the base zeta ratio, the genuine large \(D\) harmonic and the two real moments \(\int U=0,\ \int wU=-1\) of \(U(w)=\sum_{u\le e^w}(\mu*\mu)(u)/u\). All its uniform \(r,s\)-coefficient tails and radial perturbations have just been checked for the present different Euler multiplier. The main in the parent sign is therefore \(-K'(1-t)M\). Reflection replaces \(W(u)\) by \(W(1-u)\), without assuming a symmetric weight. This proves (1).

In particular \([P,X-\mu^2\mathcal L_t]\) is an exact squarefree physical signed residual with
\([P,X]=[P,X-\mu^2\mathcal L_t]-K'(1-t)M+o(M)\). For any fixed genuine prime factor \(>N^t\) the residual word vanishes on actual squarefree rows: such a factor cannot be in \(D\) or in any signed \(A_0\) slot and must lie in the unique selected true long numerical \(V_0\). The reverse statement is not made, since a long numerical \(V_0\) can be a composite product of smaller primes. These facts do not give a bound on the remaining squarefree rows, and do not transfer to arbitrary factorable-bin subwords of \(\mathcal L_t\) without rechecking their own principal.

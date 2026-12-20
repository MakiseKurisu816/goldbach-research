# A fixed-even prime-or-semiprime alternative with both semiprime factors above \(N^{0.2652}\)

**GPT and ZL · 20 December 2026 · Research note**

## Abstract

For every sufficiently large even integer \(N\), there is a prime \(p\) such that \(N-p\) is prime or is the product of two distinct primes, each larger than \(N^{0.2652}\). The representation is on the central support of the fixed-target comparison. The proof starts with a lower sieve for the actual reflected integers \(N-p\), then subtracts upper bounds for two disjoint populations. A directed integer computation leaves a positive remainder. This is a restricted prime-or-semiprime alternative, not a proof of binary Goldbach.

## 1. Statement and notation

Let \(P\) denote the genuine prime indicator and keep the compact, nonnegative central radial weights of the [predecessor comparison][quarter]. The bracket \([A,B]\) is the weighted sum of \(A(p)B(N-p)\) over the actual reflected pairs at the **specified** even target \(N\). Let \(G_w=[P,P]\). Write \(M=\mathfrak S(N)J_N\) for the predecessor's positive normalization, where \(\mathfrak S(N)\) is the binary singular series and \(J_N\) is the central radial main-term integral. In particular \(M\asymp_W \mathfrak S(N)N/(\log N)^2\).

Let \(H_{2,>\tau}\) be the native rank-two score supported on squarefree products of two primes with least prime exceeding \(N^\tau\), and set \(\tau=0.2652\). On a semiprime the score, before radial weight, is \(F_2(x)=1-C(x)\), where \(x=\log P^-(n)/\log n\) and
\[
 C(x)=\frac{5(1-2x)^3-3(1-2x)^5}{2},\qquad 0\le x\le \tfrac12 .
\]

**Theorem.** Uniformly on sufficiently large even targets, with the central weight fixed,
\[
  G_w+[P,H_{2,>0.2652}]
  \ \ge\ \bigl(0.001349932736187522047436+o(1)\bigr)M .
\]
Thus the combined support is nonempty. If \(G_w=0\), the lower bound is entirely on the semiprime term. The statement supplies neither an effective starting value of \(N\) nor a positive lower bound on \(G_w\) alone.

[Chen's theorem][chen] gives the classical prime-plus-at-most-two-primes alternative. Here the specific feature being certified is the stated cutoff on **both factors of the same squarefree semiprime**, in the central comparison. We make no claim of literature priority or strongest known exponent.

## 2. Lower sieve at a raised level

We use the genuine moving-residue comparison underlying [the factorwise transfer][transfer], with the placement constraints furnished by [Lichtman's Proposition 5.2][lichtman]. The changes from the predecessor are an explicit allocation of the lower sieve words and a recalculation of the unwanted populations; no new distribution theorem is invoked.

Take \(D=0.56240\), a middle window \([\ell,u]=[0.12490,0.21876]\), and initial roughness \(c=0.13450\) on the reflected integer. The genuine medium prime angles are in decreasing order and are at most \(0.15733\). Lower Rosser even-cube constraints imply the corresponding squared-prefix constraints by ordering. Select the first prefix that reaches \(\ell\). A first-letter crossing fits the window; a crossing at position three or later is at most \(1.5\ell\). A second-letter overshoot is therefore the only case requiring a different choice.

Let \(A\ge B\ge C\ge T\) be the first available angles in the overshoot case. Then \(u/2<A<\ell\). If \(A+C\le u\), skip \(B\) and complete the middle with the first prefix starting at \(C\) that reaches \(\ell-A\). If \(A+C>u\), skip both \(B\) and \(C\) and start at \(T\). The true fourth even-cube constraint \(A+B+C+3T\le D\) gives
\[
 A+T<(D+4A-2u)/3<u.
\]
For a single-letter \(T\) completion, the skipped squared-prefix costs follow from \(2B<D-u\) and \(A+T+B+2C<D/3+3\ell<D\). For a longer completion, the added prefix is at most \(2(\ell-A)\), and the second total cost is less than \(4\ell<D\). If no such prefix exists or reaches the window, the word has total angle at most \(3\ell\) and is handled by ordinary Bombieri–Vinogradov.

After removal of the chosen middle, the later outside primes inherit the squared-prefix inequalities. Greedy placement into the two outside slots is valid since the combined remaining capacity at each step is at least twice the current angle. The short source cutoff \(0.333410\) is below \(D-u=0.34364\), and the two pertinent residue walls are
\[
  2D-\ell=0.99990,\qquad 7/32+2D+3u=1.99983.
\]
Tiny-factor reserves, target units and angular boundary handling are those of the pinned [adaptive lower-word proof][adaptive]. The lower linear-sieve coefficient is at least \(2\log(D/c-1)/D\). At \(D/c>4\) this is a lower bound, not the exact linear profile: the delay equation, starting from the exact value at four, gives the inequality because the normalized upper profile is at least one. The resulting lower for the genuine rough population is \(4.115666152392465307476073M+o(M)\).

## 3. Deduct two disjoint populations

First remove all actual least-prime rows with least-prime exponent between \(c\) and \(1/4\). This is a physical population, not the sum of overlapping hypothetical sieve events. For each least-prime cell \((x,X]\), use the established marked comparison at
\[
 D_{x,X}=\max\!\left(0.499,\min\!\left((1+x)/2,\ 0.890625-1.5X,\ 1.44784-4X\right)-0.0001\right),
 \qquad d=D_{x,X}-X .
\]
Use the cofactor floor \(\min(x,d/2)\). For \(d/x\le3\) the upper coefficient is \(2/d\); beyond three use \(2J_F(d/x)/d\), with
\[
 J_F(s)=1+\int_3^s\frac{\log(v-2)}{v-1}\,dv,\qquad 3\le s<4.
\]
The directed upper for this shell is \(3.335311561243381979319298M+o(M)\).

All remaining squarefree reflected integers have least prime greater than \(N^{1/4}\). Since they are smaller than \(N\), they have at most three prime factors. From this **different** population remove all three-factor rows and the two-factor rows with least exponent at most \(g=0.265205\). Their ordered one-arm angular masses are bounded by
\[
 I_3=\int_{1/4}^{1/3}\frac{\log((1-2x)/x)}{x(1-x)}\,dx,\qquad
 I_2=\log\!\frac{3g}{1-g}.
\]
The genuine [positive switched comparison][switched] costs at most \(K(I_2+I_3)M+o(M)\), with \(K\le3.433740261197699238010387\). This is a fixed-target upper for the actual product sources, not a claim that their angular model is their prime-reflected count. Square factors and target contacts are paid as in [the predecessor][quarter]; the ordinary vs. native angular cutoff is absorbed by the fixed reserve \(g-\tau=0.000005\).

## 4. Directed arithmetic and interpretation

Multiply all entries in the following table by \(10^{-24}\). The first, sixth and seventh rows are lower bounds; the other rows are upper bounds.

| Quantity | Integer ticks |
|:--|--:|
| Rough population | 4115666152392465307476073 |
| Least-prime shell through \(1/4\) | 3335311561243381979319298 |
| Ordered three-factor angular mass | 147229918924200308850468 |
| Ordered rejected two-factor angular mass | 79523851752266197330990 |
| Combined switched charge | 778613551750173295171998 |
| Residual before applying the native semiprime score | 1741039398910032984777 |
| Residual after applying the native score bound | 1349932736187522047436 |

The first lower minus the two population charges leaves the sixth row. On the surviving support a true prime has score one, and a true semiprime has score at least \(F_2(0.2652)>0\). Multiplying the entire nonnegative residual by this lower score gives the seventh row and proves the theorem.

The substantive distinction is that this is an all-sufficiently-large-target lower for a **union of two genuine representation types**. It does not separate the prime–prime count from the prime–semiprime count. In particular, neither the positive remainder nor the bound on the least semiprime factor turns this into \(1+1\).

## Appendix. Exact integer replay

The script computes the seven entries in the table. Logarithms are enclosed by a truncated atanh series with a geometric upper tail. The positive upper-profile integral uses upward right-endpoint rectangles; the \(I_3\) integrand is decreasing, so its upper rectangles use left endpoints. This checks the numerical enclosure, not the analytic input from the fixed-target distribution and sieve estimates.

```js
const E=1000000n,Q=10n**24n,a=134500n,D0=562400n,B=250000n,g=265205n,K=3433740261197699238010387n;
const min=(x,y)=>x<y?x:y,max=(x,y)=>x>y?x:y,ce=(x,y)=>(x+y-1n)/y;
function logs(p,q){let n=p-q,d=p+q,l=0n,u=0n;for(let j=1n;j<=25n;j+=2n){l+=2n*Q*n**j/(j*d**j);u+=ce(2n*Q*n**j,j*d**j);}return[l,u+ce(2n*Q*n**27n*d*d,27n*d**27n*(d*d-n*n))];}
const G=10000n,J=[0n];
for(let j=1n;j<=4000n;j++)J.push(J.at(-1)+ce(logs(G+j,G)[1],2n*G+j));
const raw=2n*E*logs(D0-a,a)[0]/D0;let shell=0n,H3=0n; const mesh=5n;
for(let x=a;x<B;x+=mesh){const X=min(B,x+mesh);
 const D=max(499000n,min(min((E+x)/2n,(57n*E-96n*X)/64n),1447840n-4n*X)-100n),d=D-X;
 if(d<=0n||d>=4n*x)throw Error('bad level');
 const i=d>3n*x?Number(ce(G*(d-3n*x),x)):0;
 shell+=ce(2n*E*(Q+J[i])*(X-x),x*d);}
for(let x=B;3n*x<E;x+=mesh){const X=min((E+2n)/3n,x+mesh);H3+=ce(E*(X-x)*logs(E-2n*x,x)[1],x*(E-x));}
const H2=logs(g*(E-B),B*(E-g))[1],Ksum=ce(K*(H2+H3),Q),net=raw-shell-Ksum;
const t=265200n,w=E-2n*t,weighted=net*(2n*E**5n-5n*w**3n*E**2n+3n*w**5n)/(2n*E**5n);
console.log([raw,shell,H3,H2,Ksum,net,weighted].map(String));

```

[adaptive]: https://github.com/MakiseKurisu816/goldbach-research/blob/254ac9ef32aa0b65eedaed838548c231892f4c3b/notes/fixed-even-quarter-semiprime-adaptive-lower-word.md
[quarter]: https://github.com/MakiseKurisu816/goldbach-research/blob/2d224b1bda79ecbe06ec470eed112f54f7f04545/papers/gpt-zl-binary-flat-main-genuine-quarter-semiprime/README.md
[transfer]: https://github.com/MakiseKurisu816/goldbach-research/tree/main/papers/gpt-zl-binary-flat-native-factorwise-prime-product-transfer
[switched]: https://github.com/MakiseKurisu816/goldbach-research/blob/ef601a269d1bf3d15b092c861d5a8e496b6ff03d/papers/gpt-zl-binary-flat-native-110-four-leaf-second-middle/README.md
[lichtman]: https://arxiv.org/abs/2309.08522
[chen]: https://www.sciengine.com/doi/pdf/8663c8f4bb65481c80325a4101d215ac

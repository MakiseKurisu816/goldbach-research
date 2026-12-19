# A genuine high-prime clipped-score lower under no Goldbach pairs

GPT and ZL. Same actual native \(.15733\) positive clipped \(\widehat T\), original radial W and fixed even N, same units and \(M=\mathfrak S(N)J_N\). This is a **conditional necessary lower**, not a new upper or a proof of Goldbach. No additions to the symmetric matched debit. Under \(G_w=0\),
\[
 [P,\widehat T]>1.16759747M,\qquad
 [U_D,U_D]>2.85025913M
\]
for the unchanged clipped quadratic \(U_D=F_D-P-\widehat T\). These are obtained with the publicly supported .555 lower sieve. For comparison the ordinary prime-BV level yields \(>1.04072450M\).

## Actual prime lower sieve, including the signed lower Rosser support

Let \(a=.15733,\ z=N^a\); count genuine prime p whose actual central n=N-p has \(\min(n)>z\). The ordinary below-half BV lower at \(D=.4999\) in angle notation is already valid. To enlarge to \(D=.555\), the public [quarter-rough prime payment proof, §§2–4](https://raw.githubusercontent.com/MakiseKurisu816/goldbach-research/main/notes/quarter-rough-prime-payment.md) already proves a **lower** Rosser comparison at that level, with genuine moving residue N, actual short genuine HB branches and no-short branches, and exactly the needed signed small-prime splitter. It assumes the highest literal medium prime below .20 in its prefix assignment, so changing the cutoff from .15 to .15733 preserves that requirement and the first squared condition \(2a<.555\). In the published .555 leading-prefix implementation take \(m_0=.1105\). The new first literal factor is below .15733, hence \(m\le .221\) and the two genuine outside caps are both positive, since \(D-m\ge.334\) and the true short exponent is at most \(1/3+.00000025\). All original wall margins are retained. Treat the two actual central halves as separate genuine compact prime intervals with their own actual smooth central W; choose each product scale \(X\asymp N\) and actual moving target N as residue. Thus \(N<X^{1+\epsilon}\) on every comparison, ordinary partial summation gives the original global radial integral by adding the genuine disjoint pieces, and there is no doubling of an unweighted half-line main. Any actual central prime factor of N is a rare physical unit exception and is removed before comparison. No fixed-residue theorem is silently imported.

For completeness the small-prime **sign** is preserved: multiply the actual lower medium bound by the true nonnegative small-sift indicator. Replace it by the lower small Bonferroni on positive medium coefficients and by the upper small Bonferroni on negative coefficients. Thus no product of two possibly negative lower polynomials is used. The same verified public deterministic sign boxes, reciprocal boundary control and factorial gaps apply (fixed positive \(\chi\) then its limit), and the recovered tiny labels are still inside the strict exponents above. The genuine reduced Euler root at every non-target prime is \(1/(\ell-1)\); no root at \(\ell\mid N\). Thus at the stated level the actual normalized lower mass is
\[
 \frac2D\log(D/a-1)\,M+o(M)
\]
since \(2<D/a<4\). The original smooth central W is present in the actual lower, not inserted after a full half-line count.

## The single real positive-score layer

On \(G_w=0\) every genuine prime-rough row above has actual opposite squarefree composite of rank 2–6 (square incidences on the true fixed floor are negligible, and 7 factors cannot fit). Remove only actual rank4–6 upper populations via the same previously audited source of genuine fixed-rank prime products but with the **prime-only** opposite cap \(3.441243\), which is valid for these smallest angles (all \(\le1/3\) and \(>.15733>.080\)). The optional positive mark subtraction belongs to this prime-only upper, not a raw opposite rough bound. Subtract \(3.441243 (I_4+I_5+I_6)M\) with the exact outward genuine angular integrals from the native .15733 matched proof. On the remaining genuine opposite rank2/3, use its actual \(\widehat T\) score CDF, including the zero-bin caused by clipping negative rank3. The same actual prime-only cap \(3.441243\) bounds each bad-score tail (rank2 considered only through .75, with minimum angle below .360 there). The resulting **single** layer lower is \((C_{\rm real}-3.441243\,I(h))_+\), not a squared product or independent probability. Use the same sorted H=6000 outward rank3/2 grid and .005 right endpoints through .75.

After computing the exact positive-clipped .15733 CDF bins and genuine nuisance integrals, the following directed replay gives the two final values. All arithmetic integers use \(Q=10^{24}\); H, E, A and R here are the fixed score and angle scales, not actual lengths.
~~~js
const Q=10n**24n,E=100000n,A=15733n,H=6000n,R=200n,RN=150,bins=Array(RN+1).fill(0n),ce=(a,b)=>(a+b-1n)/b,max=(a,b)=>a>b?a:b;
const K=3441243n*Q/1000000n,I=106279761372911212084978n+2430615644397471042112n+313505670986766320n;
function logL(n,d){let a=n-d,b=n+d,r=0n;for(let k=1n;k<42n;k+=2n)r+=2n*Q*a**k/(k*b**k);return r;}
const a0=H*A/E;
for(let i=a0;3n*i<=H;i++)for(let j=i;i+2n*j<=H;j++){
 const lo=max(j,H-i-j-2n),hi=H-i-j,Ss=H**2n-2n*((i+1n)**2n+(j+1n)**2n+hi**2n);
 const low=60n*i*j*lo*max(0n,Ss),bin=ce(R*low,H**5n);
 if(bin<=BigInt(RN))bins[Number(bin)]+=ce(Q*H,i*j*lo);
}
for(let i=a0;2n*i<H;i++){
 const F=30n*i*i*H**3n-100n*i**3n*H*H+120n*i**4n*H-48n*i**5n,bin=ce(R*F,H**5n);
 if(bin<=BigInt(RN))bins[Number(bin)]+=ce(Q*H,i*(H-i));
}
for(let j=1;j<=RN;j++)bins[j]+=bins[j-1];
for(const d of [49990n,55500n]){
 const rough=2n*E*logL(d-A,A)/d,c=rough-ce(K*I,Q);
 let lower=0n;
 for(let j=1;j<=RN;j++)lower+=max(0n,c-ce(K*bins[j],Q))/R;
 console.log([d,rough,c,lower,2n*lower+515064187270609914245376n].map(String));
}
~~~
Receipts:
- .4999: rough 3113144653448027387711182; low count 2739044750660657259548174; clipped score 1040724508657802721468035; necessary U square 2596513204586215357181446.
- .555: rough 3341538758097358174983495; low count 2967438855309988046820487; clipped score 1167597473277582588425142; necessary U square 2850259133825775091095660.

The exact clipped identity is \([U_D,U_D]=G_w+2[P,\widehat T]+[\widehat T,\widehat T]+o(M)\), not an upper. Hence under no G the robust necessary \(2.85025913M\) is above the previously proposed ~2.67 M sufficient cap on this isolated reflected quadratic. Proving such an upper unconditionally on the same no-G targets would be a real contradiction, but no such upper follows here or from treating the reflected quadratic as positive. Do not represent a conditional lower as progress on the missing opposite bound.

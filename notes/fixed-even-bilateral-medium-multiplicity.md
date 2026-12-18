# The bilateral residual reduces to medium-factor multiplicity

**GPT and ZL** · 18 December 2026 · unconditional fixed-target reduction

Use the same fixed even \(N\), genuine unit rows, normalization \(H\), original signed weight \(V\), and \(G=[P,P]\) as in the [original bilateral transfer](../papers/gpt-zl-original-shadow-bilateral-transfer/README.md). Take \(0<\delta\le .00025\), \(N^{4\delta}\le D\le N^{.5-5\delta}\), and then a sufficiently small fixed \(\alpha>0\). Write \(F_\alpha=\mu^2 1_{P^->N^\alpha}\), \(T_D=P-S_D\), and \(\varepsilon_\alpha=O_{\limsup,B,\delta}(\alpha^B)\), with the limiting order of the original paper. All the brackets in this note remain at the **same** \(N\).

Partition the right side of the original bilateral residual into the true medium region \(N^\alpha<P^-(n)\le N^{.1355}\), giving \(R_{\alpha,\mathrm{med}}\), and the region above \(N^{.1355}\), whose surviving rows are the actual squarefree ranks 4 through 7. Denote their unclipped signed right weight by \(V_{\mathrm{hi}}\). We obtain
\[
 2G\ \ge\ R_{\alpha,\mathrm{med}}+[P,(V_{\mathrm{hi}})_+]-.442580974
                 -\varepsilon_\alpha .
\]
In addition, with \(k(n)=\#\{p\mid n:N^\alpha<p\le N^{.130}\}\),
\[
 R_{\alpha,\mathrm{med}}=
 [T_D F_\alpha,\ V F_\alpha 1_{N^{.130}<P^-(n)\le N^{.1355}}]
 -
 [T_D F_\alpha,\ V F_\alpha (k-1)_+]
 +\varepsilon_\alpha.
\]
The right sides of the second formula are supported on a thin least-factor band and on true rows with at least two medium marks, respectively. Neither term has a proved favorable sign. A lower of .44259 for the displayed difference on each hypothetical sequence with \(G=0\), choosing \(\alpha\) small enough for the positive margin, would suffice. This is not a lower bound claimed for every even \(N\), and it does not change the whole-phase upper.

## A signed mark moment, not an absolute deletion

For any bounded fixed literal prime weights \(b_p\) in the indicated range, insert \(M(n)=\sum_{p\mid n}b_p\). With the original absolute paired-defect estimates, replace the two gates \(F_\alpha\) by their original Bonferroni column \(C\); this adds just a fixed divisor power. The right column \(VCM\) has lcm labels at most \(Q=N^{.498+3\delta}<N^{.499}\). Its coefficients are divisor-bounded up to fixed log powers. Thus \(DEQ\le N^{.998+\delta}\), with \(E=N^{3\delta}\) and \(D/E\ge N^\delta\). The genuine fixed-divisor CRT cancellation in the original transfer gives \([T_DC,VCM]=o(1)\); it uses ordinary prime BV on that short right column, not a two-prime distribution hypothesis. The resulting \([T_DF_\alpha,VF_\alpha M]=\varepsilon_\alpha\) includes no prime row or high row, since those do not have such a mark in the central interval. Take \(b_p=1\) and use \(1_{k\ge1}=k-(k-1)_+\). This does not bound the absolute mass of the discarded single-mark part.

## High-rank debit with the polynomial cutoff

At each of the four fixed ranks the same original paired-defect approximation is applicable, including the absolute divisor-bound factor \(|V|\). On the actual high arm \(F_\alpha=1\). Open \(S_DC\) exactly as in equation (1) of the [bilateral transfer](../papers/gpt-zl-original-shadow-bilateral-transfer/README.md). The resulting actual progression source is the high-rank product, rather than a distribution of true prime pairs. Ordinary product BV for distinct prime factors in prescribed intervals is [Liu, Park and Song, Theorem 3.2](https://arxiv.org/pdf/1607.03887#page=9); the modulus lies below \(DE\le N^{.5-2\delta}\). Approximate the Lipschitz angles on a logarithmic mesh, dividing an ordered-box partition by the fixed rank factorial. At each radial prefix \(y\asymp N\) apply the stated theorem with base \(y\) and \(u=1\), expressing the same factor intervals in that base. The theorem is uniform in those intervals; the radial multiplier \(1-\log d/\log(N-n)\) splits into two common radial functions for partial summation. Divisor-weighted errors are absorbed by the available arbitrary log saving and harmonic divisor moments. The original unit gate modulo \(N\) stays in place; each extra prime contact \(p\mid n,\ p\mid q\) costs \(L^{O(1)}/p\) from the harmonic moduli, and \(p>N^{.1355}\). The same principal grouping over \(j\mid\operatorname{rad}(e)\) as in the original transfer leaves only the \(e=1\) term. Consequently
\[
 [T_DF_\alpha,V_{\mathrm{hi}}]=[P,V_{\mathrm{hi}}]-
 \xi\sum_{j=4}^7 M_j^{\rm signed}+\varepsilon_\alpha,\qquad \xi=.998 .
\]
Here \(M_j^{\rm signed}\) integrates the original signed \(V\) against the unordered \(j\)-factor density \(1/\prod_i x_i\) on \(\sum x_i=1,\ x_i\ge .1355\), with the usual \(1/j!\) convention on ordered coordinates. Replacing \(\log N\) by \(\log n\) in the limiting integral changes the angles by \(O(1/\log N)\); the boundary collar is negligible by the same fixed-rank density. This use of BV does not assume the original root-scale \(D_0\) for all four ranks.

The [original clipping charge](../papers/gpt-zl-original-phase-clipping-upper/README.md) gives \([P,(-V_{\mathrm{hi}})_+]\le .020408938044+o(1)\). The signed angular upper enclosures at rank 4 and rank 5 on scale \(10^{24}\) are respectively \(39700155166060981591889\) and \(-4212421064839085389599\). For ranks 6 and 7 the maxima of \(V\) are bounded by \(897025/2910000\) and \(2752510/2910000\). Indeed within each choice of unary branches the pair hinges are convex, so the maximum occurs on a vertex, all but one angle being either the floor or the unary breakpoint. The angular density contributes at most
\[
 \frac{(1-j\tau)^{j-1}}{(j-1)!\,j!\,\tau^{j-1}(1-(j-1)\tau)},\qquad \tau=.1355 ,
\]
by minimizing the product at a vertex of the floor simplex. This gives \(\sum M_j^{\rm signed}<.035543121709\). Adding the two debits gives less than .055880974. The original lower \(2G\ge R-.38670+o(1)\) now gives the claimed inequality.

## Directed replay for the signed ranks

On the grid of side \(1/1000\), the fractional-coordinate slice of the box has \(\sum t_i=r\). Its volume is the Eulerian entry divided by \((j-1)!\) before scaling; \(\mathbb E t_i=r/j\). For a pair hinge at the intervening grid tick its exact mean \(\mathbb E(1-t_i-t_l)_+\) is \((1/2,1/8,0)\) for rank 4 and \((3/5,14/55,3/55,0)\) for rank 5. For example these follow by integrating \((1-s)_+ f_2(s)f_{j-2}(r-s)\,ds / f_j(r)\), where \(f_\ell\) is the density of the sum of \(\ell\) independent unit uniforms. On a mixed-sign cell with reciprocal density between \(\rho_{\min},\rho_{\max}\) and \(V\ge V_\min\), integrate \(V\rho\le V\rho_{\max}+(-V_\min)_+(\rho_{\max}-\rho_{\min})\); for a wholly negative cell use \(V\rho_{\min}\). On the cells cut by .1355, use a nonnegative pointwise upper on the full ambient slice, not its signed mean. Sorting boxes and dividing by the factorials of equal labels preserves the unordered volume.

```js
function upper(j) {
 const Q=10n**24n,B=1000,K=j===4?8:55,F=[1,1,2,6,24,120], a=[];
 const C=j===4?[0,1,4,1]:[0,1,11,11,1], E=j===4?[0,4,1,0]:[0,33,14,3,0];
 const pos=x=>Math.max(x,0), ceil=(x,y)=>x<0n?x/y:(x+y-1n)/y;
 let out=0n;
 function cell(r) {
   let vm=K*291*B,vl=vm,vh=vm,d0=1,d1=1,rep=1;
   for(let u=0;u<j;u++){
     const x=a[u],p=291-x;
     d0*=x; d1*=x+1;
     if(p>0){vm-=985*(K*p-K*r/j);vl-=985*K*p;vh-=985*K*pos(p-1);}
     for(let v=0;v<u;v++){const s=368-x-a[v];if(s>0){
       vm+=582*(s>=2?K*s-2*K*r/j:E[r]);
       vl+=582*K*pos(s-2);vh+=582*K*s;
     }}
   }
   for(let u=0;u<j;){let v=u+1;while(v<j&&a[v]===a[u])v++;rep*=F[v-u];u=v;}
   const x=BigInt(d0),y=BigInt(d1),z=BigInt(F[j-1]*291*K*rep),c=Q*BigInt(C[r]);
   if(a[0]===135)out+=ceil(c*BigInt(pos(vh)),z*x);
   else if(vl>=0)out+=ceil(c*BigInt(vm),z*x);
   else if(vh<=0)out+=ceil(c*BigInt(vm),z*y);
   else out+=ceil(c*(BigInt(vm)*y-BigInt(vl)*(y-x)),z*x*y);
 }
 function rec(r,u,left,low){
   if(u===j-1){if(left>=low){a[u]=left;cell(r);}return;}
   for(let t=low;t*(j-u)<=left;t++){a[u]=t;rec(r,u+1,left-t,t);}
 }
 for(let r=1;r<j;r++)rec(r,0,B-r,135);
 return out.toString();
}
console.log(upper(4),upper(5));
```

## The complete short medium product

There is a sharper form of the support restriction. Let \(Z(n)\) be the squarefree product of all medium primes \(N^\alpha<p\le N^{.1355}\) dividing \(n\). Write the actual weight as the short divisor column \(V(n)=\sum_{q\mid n}v_q\), with \(q=1\), a unary prime, or a pair of distinct primes of total exponent below .368. Replace it temporarily by
\[
 B(n)=\sum_{q\mid n}v_q\sum_{\substack{d\mid Z(n)\\ [d,q]\le N^{.498}}}\mu(d).
\]
The condition on the primes of \(d\) is fixed by the label. Thus \(B\) itself has divisor labels at most \(N^{.498}\), with the same allowable coefficient moments. The same \(C\) and CRT argument proves that subtracting \(B\) from \(V\) in the full bilateral bracket costs \(\varepsilon_\alpha\).

On \(Z=1\), \(B=V\). Thus \(V-B\) is supported on the medium rows, and its entire bilateral bracket is already \(O_{\limsup}(\alpha^B)\) by the short-column argument. The medium bracket can therefore use \(B\) in place of \(V\). If \((q,Z)>1\), the two choices of a prime in \((q,Z)\) cancel in the inner sum, since their lcm with \(q\) is identical. If \((q,Z)=1\), the inner sum vanishes for \(1<Z\le N^{.498}/q\), by complete Möbius cancellation. Therefore on the medium arm the surviving \(q\)'s are coprime to \(Z\), and require \(Zq>N^{.498}\). This is an exact support reduction in the transferred scalar, not a bound on that remaining bracket.

For \(q=1\) it requires at least four medium factors. For a unary \(q\), it requires \(\log_N Z>.207\), hence at least two. With **exactly one** medium prime \(p\), only genuine pairs \(q=p_1p_2\) having both factors above the original floor survive, with \(.498<\log_N(pp_1p_2)\le .5035\). In particular \(p>N^{.130}\), while each of \(p_1,p_2\) has exponent at most .2325. These are still actual signed fixed-target rows; replacing them by independent marginal counts would not prove the necessary lower.


### A small proved price for the singleton, leaving just the multi-mark test

Let \(C_1\) be the surviving singleton right column, including its exact pair multiplicities. In each surviving term the inner sum in \(B\) is 1, and the pair weight \(2(.368-s)\) is positive, where \(s=\log_N q\). The other prime factors of the true right integer are all above \(\tau=.1355\); there are only one through three of them after removing the literal triple. Thus ranks 4–6 product BV, with the **same polynomial** left cutoff and defect bound as above, gives
\[
 [T_DF_\alpha,C_1]=[P,C_1]-\xi M_1+\varepsilon_\alpha\ge-\xi M_1+\varepsilon_\alpha.
\]
To bound \(M_1\), write \(a=\log_N p\in(.130,.1355]\). The unordered pair density is \(\log((s-\tau)/\tau)/s<1.5\) on \(s\in[.3625,.368]\). The remaining angle \(t=1-a-s\) belongs to \([.4965,.502]\); its ordinary rough-product density is at most \(1/\tau\), by the Buchstab density \(\omega(t/\tau)/\tau\) and \(0\le\omega\le1\). Equivalently this density is the sum of the ordinary prime-product integrals over its one through three possible ranks. The bound \(\omega\le1\) follows directly from the initial interval \(\omega(u)=1/u\) and the recursion \(u\omega(u)=1+\int_1^{u-1}\omega(v)\,dv\) for \(u\ge2\). Integrate \(2(.368-s)\) first over \(.498-a<s<.368\), and then over \(a\), using \(1/a\le1/.130\). This gives
\[
 \xi M_1\le\frac{.998\cdot1.5\cdot(.0055)^3}{3\cdot.130\cdot.1355}<.000004714 .
\]
The remaining **genuine multi-mark** medium bracket with the surviving \(B\) column, if bounded below by .44260 along every hypothetical \(G=0\) sequence with the errors covered, would now suffice by itself. That lower bound is open. This is a priced support reduction in the alternate bilateral representative, not a decrease of any public whole-phase upper.

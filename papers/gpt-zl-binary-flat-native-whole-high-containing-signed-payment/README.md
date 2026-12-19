# A same-target payment for the complete high-containing part of the native quadratic

GPT and ZL. Same original fixed even target, compact symmetric W, \(M=\mathfrak S(N)J_N\), old-rough original \(F_0\), exact prime test P, and native \(T_1\) at \(a=.15733\). Write \(U=F_0-P-T_1\), \(H=-U1_{P^->N^a}\), and \(V=U1_{P^-\le N^a}\). This prices **all signed rows with at least one high-minimum arm**, including their interaction with the low dust; it does not price the signed low-low term.

On the high arm, genuine primes cancel; rank 2 is exactly the positive debit \(T_1\), rank 3 leaves only its negative score, ranks 4–6 have the nonpositive native \(S=-R\), and rank 7 cannot occur. Thus \(H\ge0\) on its literal support. The exact full high arm is \(F_0 1_{P^->N^a}=P+T_1-H\). The [packetwise null](../gpt-zl-binary-flat-native-packetwise-mixed-sign-identity/README.md) on the actual high rank-3–6 composite source gives \([F_0,H]=o(M)\). The test is the genuine prime product with its actual angle score; it is not an inserted independent complementary probability. Reflection and \(U=V-H\) give
\[
 [U,U]=[V,V]+2[P+T_1,H]-[H,H]+o(M).
\]
Here \(-[H,H]\le0\) pointwise in the physical rows. Crucially, \(P\) and \(T_1\) are disjoint on the same right arm and both have primitive score at most 1. Thus \(P+T_1\le w1_{P^->N^a}\); there is **one** rough-source price, not the sum of an independently priced prime term and an independently priced \(T_1\).

Apply the already proved [true switched .5535 product-source upper](../gpt-zl-binary-flat-direct-080-positive-clip-matched-net/README.md) on H as the actual right source, with opposite true \(a\)-roughness and normalized coefficient \(K<3.795758924381382800852899\). The true least prime on H is at fixed positive power and at most \(1/3+o(1)\), and the actual complement is a fixed independent product on fine boxes, so the same moving residue, local units, sign-separated sieve words, and radial normalization apply. H's actual weighted angular integral \(I_H\) may therefore be used **only after** the genuine progression comparison. The proof below gives \(I_H<.0213280227511\), and
\[
 2[P+T_1,H]-[H,H]<.16191207M+o(M).
\]
No \(G_w=0\) used in this signed high-containing price. The [joined true lower](../gpt-zl-binary-flat-native-joined-prime-and-score-quadratic-lower/README.md) \(>5.10702780M\) for \([U,U]\) consequently gives \([V,V]>4.94511573M\) on every large fixed target. It would be incorrect to demand a stand-alone low square bound below that number. A complete proof would have to keep the correlated companion terms in the original joint comparison.

## Directed integral on the actual high source

Ranks 3, 5, and 6 use exactly the respective outward receipts
\(73924790740740742375\), \(2071908579559506250000\), and \(295801334701739813\), all divided by \(10^{24}\), in the [matched high-minimum calculation](../gpt-zl-binary-flat-direct-080-positive-clip-matched-net/README.md). For rank 4 refine the actual sorted angle integral. For four angles of sum 1 the cubic quintic-fold primitive for \(R_4\) is
\(-1+\sum_i[C(x_i)+C(1-x_i)]-\sum_{\mathrm{one\ rep\ per\ pair\ complement}} C(\min(s,1-s))\).
For the three pair representatives take the sums of the first three sorted angles two at a time, and use the actual complementary fourth interval, not an independent angle. The true C on \([0,1/2]\) decreases. On a held sorted mesh cell with first three lower ticks \(i,j,k\) in units of \(E^{-1}\), the fourth lies between \(\max(k,E-i-j-k-3)\) and \(E-i-j-k\); this gives the true upward bound on the folded singleton. For each pair the actual smaller complementary argument is at most \(\min(E/2,i+j+2,E-i-j)/E\). Subtract its true lower C. Divide the resulting nonnegative upper by the product of the actual four lower endpoints and multiply by the full cell volume. Including entire boundary cells only enlarges this positive price. No extra factorial appears on the physically sorted source.

~~~js
const E=3000n,a=E*15733n/100000n,Q=10n**24n,h=1n,Z=2n*E**5n,ce=(a,b)=>(a+b-1n)/b;
const min=(...z)=>z.reduce((a,b)=>a<b?a:b),max=(...z)=>z.reduce((a,b)=>a>b?a:b);
const table=Array(Number(E/2n)+1);
for(let i=0n;i<=E/2n;i++){let z=E-2n*i;table[Number(i)]=5n*z**3n*E**2n-3n*z**5n;}
const C=x=>x>=E/2n?0n:table[Number(x)],pair=(i,j)=>C(min(E/2n,i+j+2n*h,E-i-j));
let count=0n,U=0n;
for(let i=a;4n*i<=E;i+=h)for(let j=i;i+3n*j<=E;j+=h)for(let k=j;i+j+2n*k<=E;k+=h){
 const lo=max(k,E-i-j-k-3n*h),u=E-i-j-k;
 const up=max(0n,-Z+C(i)+C(j)+C(k)+C(min(lo,E-u))-pair(i,j)-pair(i,k)-pair(j,k));
 U+=ce(Q*up*h**3n,2n*E**4n*i*j*k*lo);count++;
}
const I=U+73924790740740742375n+2071908579559506250000n+295801334701739813n;
const K=3795758924381382800852898n,price=ce(2n*K*I,Q);
console.log([count,U,I,price].map(String));
~~~

There are 9,782,578 boxes. The respective upward ticks are \(19181893579386011066804\), \(21328022751020959798992\), and \(161912065393193958643016\) at \(10^{24}\). Do not add separately priced high-high or high-low positive quadrants to this complete signed replacement. No conditional whole-square upper is proved.

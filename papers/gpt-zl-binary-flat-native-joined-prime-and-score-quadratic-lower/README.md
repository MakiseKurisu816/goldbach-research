# Joined true prime-plus-score layers force 5.10702780 M on the native reflected square

GPT and ZL. Fixed-target **unconditional lower** for the same physical clipped native quadratic, not a lower for Goldbach pairs, not an upper, not a second diagonal bank. No assumption \(G_w=0\), no averaging targets, no PSD principle.

Use \(a=.15733\), the original clipped \(T_1=\widehat T\), radial prime test \(P\), and \(U_D=F_D-P-T_1\). All have the same original symmetric radial weight, true target units and normalized \(M\) on the actual line \(m+n=N\). Let \(H\) be the actual high-floor squarefree target-unit indicator times that same weight. There are no ranks \(\ge7\); the original excluded rank-3 \(B\) sector is disjoint since \(2a>.293\). True squares and target contacts use exactly the original .15733 actual comparison.

With the original radial weight extracted, \(P+T_1\) has **score one on every real prime** on \(H\), the original positive clipped score on ranks 2 and 3, and zero on actual higher ranks. It lies between zero and one: \(F(x)\) increases to \(F(.5)=1\), while the rank-3 positive score is at most \(60(1/27)(1-2/3)=20/27\). Let \(H_h\) be its genuine strict superlevel \(>h\) on \(H\), times the same original radial weight. For \(h<1\), \(H-H_h\) has no primes. Thus actual pointwise inclusion-exclusion, all on the **same fixed N**, gives
\[
 [H_h,H_k]\ge [H,H]-[H-H_h,H]-[H,H-H_k].
\]
There is no multiplication of marginal probabilities.

Use the already directed dimension-two DHR lower \(B_D=11.901344701053955045003091\) from the [native matched .15733 calculation](../gpt-zl-binary-flat-direct-080-positive-clip-matched-net/README.md) for \([H,H]/M\), with live roots \(0,N\) and literal weighted CRT. The genuine switched opposite .15733 rough price is \(K=3.795758924381382800852898\), not the smaller prime-only price. Its true fixed-rank prime-product source (selecting the genuine least factor) gives \([H-H_h,H]\le K(I_{\ge4}+I(h))M+o(M)\) and its reflected counterpart. Here \(I_{\ge4}\) is the fixed true ranks 4–6 upper angular harmonic, and \(I(h)\) the directed sorted actual rank-2/3 bad-score CDF, including the clipped zero region. For rank3 the smallest angle is at most \(1/3\). For rank2 throughout \(h\le.945\), \(F(.360)=.9477015552>.945\) and monotonicity guarantee that only the already proved genuine switched smallest-angle range \(x<.360\) is needed. The full boundary cells in the directed grid are only numerical majorants, not any extension of the analytical source. Neither orientation of real primes is removed.

The genuine joint superlevel test is nonnegative, so take the positive part of the inclusion-exclusion lower. Layer cake then gives
\[
 [P+T_1,P+T_1]/M \ge
 \int_{[0,.945]^2}\bigl(B_D-K(2I_{\ge4}+I(h)+I(k))\bigr)_+\,dh\,dk+o(1).
\]
The exact directed mesh below uses right endpoints of the true decreasing superlevel functions (finitely many fixed thresholds). It proves
\[
 [P+T_1,P+T_1]>5.10702780M+o(M).
\]
The [exact short-fold CRT companion](../gpt-zl-binary-flat-native-composite-quadratic-identity/README.md) gives \([U_D,U_D]=[P+T_1,P+T_1]+o(M)\), hence the same genuine lower for the physical square.

**Scope.** An isolated uniform cap below \(5.10702780M\) on all targets is impossible; in particular the \(3.13337205M\) standalone sufficiency threshold obtained by substituting the old diagonal floor cannot be a uniform cap. This is not a claim about existence of any no-\(G\) target. On that hypothetical branch it says \(2[P,T_1]+[T_1,T_1]>5.10702780M+o(M)\). The correctly paired expression \([U_D,U_D]-[T_1,T_1]\) still contains the actual correlated diagonal, so need not respect the same standalone threshold. No closure of that difference, the other low-minimum residual, or any add-on to \([T_1,T_1]\) follows.

## Directed replay

Start from the previously independently checked outward inputs \(Q=10^{24}\), \(B_DQ=11901344701053955045003091\), \(KQ=3795758924381382800852898\), \(I_{\ge4}Q=106279761372911212084978+2430615644397471042112+313505670986766320\). The exact new replay:

~~~js
const Q=10n**24n,E=100000n,A=15733n,H=6000n,R=200n,RN=189,
      ce=(a,b)=>(a+b-1n)/b,max=(a,b)=>a>b?a:b;
const K=3795758924381382800852898n,B=11901344701053955045003091n,
      I=106279761372911212084978n+2430615644397471042112n+313505670986766320n;
const bins=Array(RN+1).fill(0n),a0=H*A/E;
for(let i=a0;3n*i<=H;i++)for(let j=i;i+2n*j<=H;j++){
 const lo=max(j,H-i-j-2n),hi=H-i-j,
       Ss=H**2n-2n*((i+1n)**2n+(j+1n)**2n+hi**2n);
 const low=60n*i*j*lo*max(0n,Ss),bin=ce(R*low,H**5n);
 if(bin<=BigInt(RN))bins[Number(bin)]+=ce(Q*H,i*j*lo);
}
for(let i=a0;2n*i<H;i++){
 const F=30n*i*i*H**3n-100n*i**3n*H**2n+120n*i**4n*H-48n*i**5n,
       bin=ce(R*F,H**5n);
 if(bin<=BigInt(RN))bins[Number(bin)]+=ce(Q*H,i*(H-i));
}
for(let j=1;j<=RN;j++)bins[j]+=bins[j-1];
const C=B-ce(2n*K*I,Q);
let z=0n,z150=0n;
for(let h=1;h<=RN;h++)for(let k=1;k<=RN;k++){
 const b=max(0n,C-ce(K*(bins[h]+bins[k]),Q))/(R*R);
 z+=b; if(h<=150&&k<=150)z150+=b;
}
console.log([C,z150,z].map(String));
~~~

Exact integer receipt:
\[
 11076065553597429651597507,\quad
 4187265987612850088401031,\quad
 5107027804049189274117148 .
\]
The second value is the nested .75-square check; the third gives the claimed .945-square result. No comparison between different radial weights or source floors is made.

## Half-prime score gives the actual original low-minimum residual above 3.03653740 M under no G

This is a second **observable of the same joined-layer method**, not an independent bank. Put \(F_{\rm hi}=F_0 1_{\{P^->N^a\}}\), \(F_{\rm lo}=F_0-F_{\rm hi}\), and let \(A_{\rm hi}=P+T_1-F_{\rm hi}\). The matched .15733 proof shows that \(A_{\rm hi}\) is nonnegative pointwise: it is supported precisely on the adverse negative rank-3 score and ranks 4–6 with nonpositive native primitive. Its actual adverse pairing \([A_{\rm hi},T_1]\) is at most \(0.116894478796606804405343 M+o(M)\) from that same switched-source cap. Define the **same original missing low-minimum residual** \(Q_{\rm lo}=-[F_{\rm lo},T_1]\). The original true one-arm null \([F_0,T_1]=o(M)\) gives
\[
 Q_{\rm lo}+\tfrac14G_w
   =[P/2+T_1,P/2+T_1]-[A_{\rm hi},T_1]+o(M).
\]

For the genuine half-prime score \(P/2+T_1\), all actual prime rows are good through interior thresholds below \(1/2\). Above \(1/2\) they belong to the bad arm. Their genuine total \([P,H]\) is capped by the **raw prime-source rough upper** \(K_p=3.789844631170956141188693\) from the original .5556 true prime comparison (not the smaller prime-only opposite cap). Replace the strict right-endpoint superlevel by the weak one for the single endpoint \(h=1/2\), or equivalently take \(h\uparrow1/2\) inside that cell while using the bad composite \(I(1/2)\) upper. This still supplies a lower for the open interior of the cell, and keeps the prime atom good there. All other threshold endpoint comparisons are unchanged.

In the above replay, for the cell with right index \(i\) subtract the additional genuine \(K_p\) if \(i>100\), and similarly for the other arm. In exact \(Q=10^{24}\) arithmetic:
~~~js
const Kp=3789844631170956141188693n;
let half=0n;
for(let h=1;h<=RN;h++)for(let k=1;k<=RN;k++){
 const prime=BigInt(Number(h>100)+Number(k>100))*Kp;
 half+=max(0n,C-ce(K*(bins[h]+bins[k]),Q)-prime)/(R*R);
}
console.log([half,half-116894478796606804405343n].map(String));
~~~
This gives \(3153431886420332981326084\) and \(3036537407623726176920741\), respectively. Thus on every fixed target
\[
 Q_{\rm lo}+\tfrac14 G_w>3.03653740M+o(M),
\]
so \(Q_{\rm lo}>3.03653740M+o(M)\) on the hypothetical no-G branch. This price is a **necessary lower on the unpriced residual**, not progress toward a small standalone upper. The required remaining estimate must couple it with the actual \([T_1,T_1]\) and original debit; do not subtract this lower from any other adverse test.
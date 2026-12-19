# Exact full below-half modulus cut in the compact rank-three compensation

**Follow-up:** [a true adverse mean obstruction](fixed-even-rank3-compact-superhalf-absolute-obstruction.md) rules out a uniform bound on the sum of rowwise positive parts, not a signed estimate.

**GPT and ZL.** This refines the [full compact high/intermediate reassembly](../papers/gpt-zl-binary-flat-rank3-full-compact-shared-right-compensation/README.md) at exactly the same fixed even target, p-rank-three angular union, actual q/r tags and upper statistic T. It does not bound the remaining signed complement or prove Goldbach.

Use the paper's actual dyadic lower tag angle \(d_0\in[.186,.239]+o(1)\), symmetric \(\alpha=(.559-d_0)/2\), \(X=N^\alpha\), actual completely \(Z_R\)-rough squarefree \(s\) and target units. Set
\[
 \beta=.4999-d_0,\qquad \delta=\beta-\alpha=\tfrac{.4408-d_0}{2},\qquad Q=N^\beta,\quad U=N^\delta.
\]
In the exact paired term
\[
 J(s)=\sum_{\ell\mid s,\;\ell\le X,\ \ell\text{ prime}}\log\ell
      \sum_{\substack{b\mid s/\ell\\X/\ell<b\le X}}\mu(b),
\]
keep **all** terms \(\ell b\le Q\), not just terms \(b\le N^{.080}\).

With the exact old rough mask, every such modulus is the literal \(qr\ell b f\) of size at most \(N^{.4999+o(1)}\). The actual product source and maximal product-BV comparison, target units, smooth radial weight, signed- and positive-mask paths are unchanged from the original below-half proof. Restricting to \(\ell b\le Q\) is a known dyad-dependent coefficient on these literal moduli; their divisor-bounded multiplicity and group norms are unchanged. In the returned principal, freeze the radial p and exact tags and keep true unit flags; replace the reciprocal totient by \(1/(qr\ell b\phi(f))\) only after paying the polynomial-log times \(1/Z_R\) error, as in the original proof. Contacts between the fixed right and source primes are retained or paid as there.

* If \(b\le U\), the product cap imposes no extra restriction since \(\ell\le X\). The true \(\ell\) interval \((X/b,X]\) has lower endpoint at least \(X/U=N^{.0591}\); its prime reciprocal logarithmic sum is \(\log b+O_F(L^{-F})\), uniformly after paying \((\ell,Npb)=1\) contact primes by their fixed-power reciprocal cost. True right roughness is automatic at this \(\ell\)-floor. The remaining **complete first** rough Möbius prefix on \(b\le U\), with \((b,Np)=1\), is \(-J_{Np}+O_F(L^{-F})\), returning precisely the original adverse constant \(+2I_{\mathcal B}A_0\) after the original \(f\)-factor. There is no extra logarithmic factor from moving the b endpoint.
* If \(b>U\), instead freeze the true \(\ell\), with its roughness \(P^-(\ell)>Z_R\) and same literal flags. The allowed b bounds are
\[
 \max(U,X/\ell)<b\le\min(X,Q/\ell).
\]
Both endpoints of every nonempty interval are at least \(N^{.1009-o(1)}\). The signed rough **zeroth** Möbius prefix difference, now excluding also the actual \(\ell\)-contact by retaining \((b,Np\ell)=1\), is \(O_F(L^{-F})\) uniformly. The extra exclusion costs nothing beyond the same strong rough reciprocal prefix/exclusion theorem; equivalently its reciprocal correction is arbitrarily log-small as \(\ell>Z_R\). Actual \(\ell\)-harmonics, all flags, and the genuine \(f\)-factor cost only fixed powers of \(L\). Thus this whole additional absolute-modulus region has signed total \(O_F(NL^{-F})\).

The only unpriced signed term now has \(qr\ell b>N^{.4999+o(1)}\) in each dyad (stated exactly as \(\ell b>Q\)), and automatically **both** \(\ell,b>U\), because each is at most X. On that exact remaining support
\[
 T_{\mathcal B}= 2I_{\mathcal B}A_0
     -2\sum_{\substack{p+qrs=N\\p\in\mathcal B,\ s\ \mathrm{prime}}}
      W(qrs/N)\log p\log s
     -2\sum_{\substack{p+qrs=N\\p\in\mathcal B}}
        W(qrs/N)\log p\, J_{\ell b>Q}(s)
     +o(A_0),
\]
with all original true gates. On the owner's legal Lichtman cells the corresponding complete branch is already paid leaving only the first two terms; choose a disjoint chart partition when using both statements. Do not add the two compensations.

## One explicit open block for the prior three-group geometry

This is a geometry limitation, not an arithmetical lower-counterexample. Exponents \(q=.092,r=.1205,b=.172,\ell=.172\), with literal b and \(\ell\) both prime, are strictly inside the remaining product/tag support: \(\alpha=.17325\), total=.5565. Let all three physical p prime exponents be near \(1/3\). Assign the four indivisible literals independently to the three groups. With \(\theta=7/32\), source exponent \(n=1/3\), the four violations of [Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) are
\[
g_1-n,\quad 2n+g_2+2g_3-1,\quad
\theta+n+g_1+5g_2+2g_3-2,\quad
2\theta(n+g_3-g_2)+n+g_1+5g_2+2g_3-2 .
\]
The smallest maximum over the \(3^4\) assignments is exactly \(0.0106666\ldots\); this is robust in fixed small boxes (the small \(f\) is \(N^{o(1)}\) and cannot compensate a strict violation). Assigning two p primes to the source fails the second wall by \(1/3-o(1)\) before any positive modulus widths. Below is the exact enumeration (all results in units of \(1/(96\cdot10^6)\)).
```js
const ex=[92000n,120500n,172000n,172000n],E=1000000n;
let answer=null;
for(let j=0;j<81;j++){
  let k=j,g=[0n,0n,0n];
  for(const z of ex){g[k%3]+=z;k=Math.floor(k/3);}
  const [a,b,c]=g;
  const w=[96n*a-32n*E,
    64n*E+96n*b+192n*c-96n*E,
    21n*E+32n*E+96n*a+480n*b+192n*c-192n*E,
    14n*(E+3n*c-3n*b)+32n*E+96n*a+480n*b+192n*c-192n*E];
  const h=w.reduce((x,y)=>x>y?x:y);
  answer=answer===null||h<answer?h:answer;
}
console.log(String(answer)); // 1024000
```
The proof architecture genuinely needs a way of coupling the remaining signed b-weight with the real prime-s term, or a different distribution input. No loss of actual prime s is inferred from the open geometric box.

## Literal low right-rank signs on the unpaid support

Rank 1 or 2: zero, since the nonunit actual \(\ell b\le X^2\) is strictly below actual \(s\asymp N/(qr)\), and \(b>U\) forces a second literal prime.

Rank 3: the only nonzero possibility is \(s=u v k\), \(u,v\le X\), \(uv>Q\), \(k>N^{.441-o(1)}\). There are exactly two literal choices \((\ell,b)=(u,v),(v,u)\); hence \(J=-\log(uv)\). The rank-three contribution to T from this channel is wholly adverse.

Rank 4: \(4\alpha<1-d_0\) with fixed positive slack, so at most three actual primes of s are \(\le X\). An adverse \(b\)-singleton term corresponds to an unordered pair with both angles \(>\delta\) and sum \(>\beta\), and charges minus the log of its product across the two orientations. A favorable \(b\)-doubleton term must contain a prime of angle below \(\delta\), since \(2\delta>\alpha\) at fixed slack. If an adverse pair exists and any favorable doubleton is possible, the three actual small primes must be \(a\le U<b\le c\le X\), and the unique adverse pair \(b,c\) incurs \(-\log(bc)\). The favorable terms are bounded by \(\log c\,1_{ab\le X}+\log b\,1_{ac\le X}\) and therefore cannot reverse the sign. Rank-four genuinely favorable credit can only come from rows with no adverse singleton pair and a genuine eligible triple; it is on disjoint support from all adverse singleton pairs. No arithmetic magnitude or cancellation across those supports is asserted.

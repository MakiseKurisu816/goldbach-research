# A coupled floor change isolates the original high–high target

**GPT and ZL.** Same native fixed even target, physical squarefree target-unit support, exact flat shape, and central radial normalizer \(M=\mathfrak S(N)J_N\). The sufficient signed lower on the complete actual high–high block of total literal rank at most ten improves to **+.30371582M**. The underlying pointwise high–high lower is not proved.

Write \(b=.033\), \(c=.0425\), \(B_a=P-S_a\), and \(L=B_b-B_c=S_c-S_b\). Thus \(L\) is supported on the literal composite rows whose actual least prime lies in the intervening band. Let \([F,H]\) denote the original symmetric fixed-target bracket. Bilinearity gives the exact physical identity
\[
[B_b,B_b]-[B_c,B_c]
=[L,L]+2[L,B_c]=[L,B_b+B_c]
=2[P,L]-[L,S_b]-[L,S_c].
\]
This prices the whole strip square and both crossings jointly, with all original signed terms, including higher ranks. It **replaces**, not supplements, the previous independently calibrated square and mixed pieces.

The [prime-only strip proof](fixed-even-flat-033-complete-mixed-lower.md) already gives \([P,L]/M\ge .212639486613170589762308+o(1)\) and \([L,S_c]/M\le .605069662562407137916121+o(1)\). Its actual signed source \(L\) has harmonics \(J_L\le .299609970545\) and \(J_{|L|}\le .332549618020858936233996\). Apply that same ordinary one-source transfer to \([L,S_b]\), splitting the actual source signs **before** the transfer. The central weight and all combined actual product-BV modulus conditions remain the same at the \(b\) sieve level; indeed every source prime is now above its small sieve cutoff, while possible actual held-divisor contacts cost the same polynomial reciprocal saving. Use the [original .033 one-arm receipts](fixed-even-flat-paired-033-direct-rank-16-core.md): normalized ideal 1.53702172008, unsigned and signed directional errors .100606430318217931914455 and .000000000007043182719069. The clipped-ideal allowance .0000003 is conservatively inherited. Thus
\[
[L,S_b]/M\le1.53702172008,J_L+
(.100606430318217931914455+.000000000007043182719069+.0000003)J_{|L|}+o(1).
\]
The outward bound is .493963762020187183837799. Consequently the complete coupled difference is at least **−.673754451356253142229304M + o(M)**. The original direct floor contribution is above .410102475171521110522127M. Finally, apply the [unchanged nonnegative adverse tail price](fixed-even-flat-033-high-high-adverse-budget.md), .040063838157737053147687M, on the genuine \(B_c\)-by-\(B_c\) support of total rank at least eleven only. The remaining sufficient lower is +.303715814342469084854864M; the headline rounds up. No positive profile credit is spent separately. No averaged inequality is substituted for a fixed target.

```js
const Q=10n**24n,ceil=(a,b)=>(a+b-1n)/b;
const bp=1537021720080000000000000n,j=299609970545000000000000n,
  ja=332549618020858936233996n, ep=100606430318217931914455n+7043182719069n+300000000000000000n;
const Sb=ceil(bp*j+ep*ja,Q),
  PL=212639486613170589762308n,Sc=605069662562407137916121n;
const coupled=2n*PL-Sb-Sc,
  direct=410102475171521110522127n, tail=40063838157737053147687n;
console.log([Sb,coupled,tail-direct-coupled].map(String));
```

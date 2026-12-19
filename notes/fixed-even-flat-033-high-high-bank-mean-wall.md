# A mean obstruction to independently crediting the main high–high positive bank

**GPT and ZL.**

Use the exact real fixed-even flat shape and normalization M of [fixed-even-flat-033-complete-mixed-lower.md](fixed-even-flat-033-complete-mixed-lower.md) and [fixed-even-flat-033-high-high-adverse-budget.md](fixed-even-flat-033-high-high-adverse-budget.md). Let Y(N) be the signed high–high bracket with both actual least widths >.0425 and total rank at most 10. The current sufficient headline is Y(N)≥.38920030M pointwise for all sufficiently large even N. We do not prove this bound.

Let A(N) be the genuine positive union in [fixed-even-flat-033-enlarged-160-profile.md](fixed-even-flat-033-enlarged-160-profile.md), with ranks in {2,3}, rank3 restricted to Σx²≤.5 on each applicable arm, both minima >b=.1355 and at least one >c=.160. These regions use physically compatible widths and the same original radial weights; it is a literal disjoint union of the primary orientation and the published reflected part. In particular A⊂Y and the known pointwise lower is .43633514M. Never add any earlier overlapping reserve.

Use the published even-dyadic average two-variable transfer of [fixed-even-flat-033-rank10-mixed-split-average-wall.md](fixed-even-flat-033-rank10-mixed-split-average-wall.md): sum first over actual even dyad N∈[X,2X], then use actual two independent literal prime-product variables in this **average only**, with the same central radial weight. Objective normalized by Σ_N M_N. Fixed exponents are all >.1355 here, so squares and shared prime-factor exclusions cost power savings and angular boundaries have zero limiting harmonic measure. The true absolute rank-two score integral is J2(a)=∫_a^.5 (1−C(x))dx/[x(1−x)]; rank3 absolute negative score with exactly this gate is J3(a)=5/16+20∫_a^(1/6)(2x−3x²)^(3/2)dx for a≤1/6. For the latter, use sorted x≤y≤z, t=z−y∈[0,1−3x]. Dividing the exact gate score 60xyz(1−2Σx²) by xyz and accounting dy=−dt/2 leaves 30(2x−3x²−t²)dt dx, positive to min(1−3x, √(2x−3x²)). For x≥1/6 the interval is entirely allowed and direct polynomial integration contributes 5/16. Sorting cancels the 3! label multiplicity.

Write J=J2+J3. The actual normalized dyadic limit of A is exactly J(b)^2−(J(b)−J(c))^2, by inclusion–exclusion on these two literal endpoints after averaging. Directed E=100000 gives [3.214340104654997586162276, 3.214732746945514890196893]. The parent HH dyadic limit is ≤.666802987194917939919611 (published mean enclosure, rounded outward). Hence the signed true Y−A has actual mean ≤−2.547537117460079646242665. A uniform lower on this complement by itself can never meet the needed −.04713484M (= .38920030−.43633514). Indeed in this separated strategy the actual A pointwise lower would first need to be at least 2.936737417460079646M to escape the arithmetic mean obstruction when using the +.38920030 headline, and such a lower is not known. Coupling the terms before estimating, or proving a different complement lower only on hypothetical G=0 sequences, is not ruled out. The calculation is not an arithmetic counterexample or a threshold claim for those sequences.

Directed exact JS:
```js
const Q=10n**24n,E=100000n,ceil=(a,b)=>(a+b-1n)/b;
function j2(H){
 let lo=0n,hi=0n;for(let i=H;i<E/2n;i++){const j=i+1n, F=i=>30n*i*i*E**3n-100n*i**3n*E**2n+120n*i**4n*E-48n*i**5n;
 lo+=Q*E*F(i)/(E**5n*j*(E-j));hi+=ceil(Q*E*F(j),E**5n*i*(E-i));}
 return [lo,hi];
}
const P=10n**15n;
function sqrtFloor(x){let l=0n,h=P;while(h-l>1n){const k=(l+h)/2n;if(k*k<=x)l=k;else h=k}return l}
function j3(H){let lo=Q*5n/16n,hi=lo;const Z=E/6n,C=i=>2n*i*E-3n*i*i;
 for(let i=H;i<=Z;i++){const j=i+1n,X=C(i),Y=C(j);const x=sqrtFloor(X*P*P/E**2n),y=sqrtFloor(Y*P*P/E**2n)+1n;
  if(i<Z)lo+=20n*Q*X*x/(E**3n*P);hi+=ceil(20n*Q*Y*y,E**3n*P);}
 return [lo,hi]}
const a=j2(13550n).map((x,i)=>x+j3(13550n)[i]),b=j2(16000n).map((x,i)=>x+j3(16000n)[i]);
const lo=(a[0]**2n-(a[1]-b[0])**2n)/Q,hi=ceil(a[1]**2n-(a[0]-b[1])**2n,Q);
const hh=666802987194917939919611n,target=389200300000000000000000n;
console.log([lo,hi,hh-lo,target+lo-hh].map(String));
```
For J2 unsigned monotonic numerator and denominator separately give the shown endpoint enclosures. For J3 the inner sqrt comparison is integer-exact; 2x−3x² increases on [0,1/3], lower omits cut cell at 1/6 and upper pays it whole. Total coefficients in ticks: 3214340104654997586162276, 3214732746945514890196893, -2547537117460079646242665, 2936737417460079646242665.
Fractional form: spend any fraction θ of the independent .43633514M bank certificate by requiring a uniform lower on Y−θA of .38920030M−θ·.43633514M. Then the same realized dyadic mean forces θ≤(.666802987194918−.38920030)/(3.2143401046549975−.43633514)<.099928795. In particular spending even 10% of this known positive-bank certificate fails by more than .00019780927M on the actual dyadic mean. This is for that independent-uniform proof architecture, not a prohibition on partly splitting with new sharper estimates or estimates only on G=0.
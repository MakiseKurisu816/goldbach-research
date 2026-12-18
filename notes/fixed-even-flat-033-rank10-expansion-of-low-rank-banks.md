# A broader signed native rank-10 exterior ledger

**GPT and ZL.** Same fixed even target (N), exact native .033 weights, central radial normalization and physical squarefree target-unit support. The earlier high-rank charges and the complete .033–.0425 square are unchanged. The adaptive selected bank is unchanged. Three further positive credits are disjoint on the actual reflected row support:

1. [Expanded .160/.1355 real rank-2/3 profile and its disjoint low-least reflection](fixed-even-flat-033-enlarged-160-profile.md): **>.43633514M**, replacing the old two .183 profile credits whose previous sum was .24364885M.
2. [Separate true rank-2/3 band with a least exponent above .110 and at most .1355](fixed-even-flat-033-disjoint-lower-least-profile.md): **>.01639278M** counting both orientations, using the ordinary reverse upper fallback.
3. [Complete signed .033–.055 least band against the actual weighted high source](fixed-even-flat-033-signed-disjoint-055-band.md): **>.05959646M** counting both orientations. Both sides retain their exact physical gates. In the lower-least endpoint keep every rank and sign; do not use its bound after silently truncating that endpoint. First remove the whole signed band, then apply all previously certified nonnegative adverse prices on its true complement.

The first two do not overlap (the first needs both least exponents above .1355). Their least exponents are both above .055, so they are disjoint from the third. Each of these supports is also disjoint from the unchanged complete small square and the adaptive bank by the physical angular gates in its own proof.

The [previous directed reserve](fixed-even-flat-033-rank10-whole-high-update.md) was .606129430667409254691335M. Replace .24364885M with .43633514M and add .01639278M and .05959646M, giving **.874804960667409254691335M**. It suffices to prove the remaining actual unselected total-rank-at-most-10 signed lower **−.87480496M**. That bound is open; no Goldbach proof is claimed.


## What the even-target average permits

For the ordinary exterior before these extra selections, the [exact dyadic rank-at-most-10 average](fixed-even-flat-033-rank10-reduction-and-average-wall.md) is between .064955804 and .137111724, in units of the sum of \(M_N\) over even targets. The enlarged symmetric .160 profile contains the exact semiprime-by-semiprime region with both minima above .1355 and at least one above .160. Its even-target average alone is
\[
 J_2(.1355)^2-(J_2(.1355)-J_2(.160))^2>1.99565928,\qquad
 J_2(b)=\int_b^{.5}\frac{1-C(x)}{x(1-x)}\,dx .
\]
Here symmetry and the unit-normalized average are the same true literal prime-product PNT calculation as in the prior average note. Every other row of that profile is pointwise nonnegative. The lower-least profile is also nonnegative, as is the adaptive intersection with total rank at most ten. The .055 signed band has a possible negative intersection with this rank window, so it is **not** permissible to subtract its full positive lower from this average. In that window the possible negative target ranks of this band are just two and three (source ranks are at least three, and ranks four, five and six are nonnegative). Their band harmonic masses sum to <.225: the rank-two directed integral on [.033,.055] is <.026105, and the negative rank-three contribution has coefficient \(R_3^-/\prod x_i\le20\), on sorted area at most \(.022(.5-1.5\cdot.033)\). The source mass is <1.82: use the prior complete positive rank 4/5/6 upper sum <1.344526 and, on the positive rank-three source, \(x\ge.055,\,y\ge.155,\,z>.5,\,x<1/6\). Its score after removing \(\prod x_i\) is at most \(60[(.89)^2-4(.155)(.790)]\), attained as a bound at the lowest x and y; its sorted area is at most \(\int_{.055}^{1/6}(.345-x)\,dx\). Hence the signed band intersection has mean at least \(-2(1.82)(.225)=-.819\), by the same dyadic prime-product average (not at a fixed \(N\)). The fully unselected rank-at-most-10 mean is therefore less than **−1.03954**. This excludes a universal bound of −.87480496 on precisely that selected residual. It says nothing about an infinite sequence of hypothetical counterexamples.

There is a cleaner alternative for the uniform proof: **retain the complete signed rank-at-most-10 exterior**, apart from the original full .033–.0425 square, and do not take *any* of the extra profile, signed-band or adaptive credits. All charged adverse pairs of higher ranks in the preceding ledger already have valid upper bounds on the full exterior of the square; no paid selection is needed for those bounds. Subtracting the old .24364885 and .03541361 credits from the previously recorded .606129430667409254691335 reserve leaves \(.327066970667409254691335M\). It would suffice to prove a uniform lower **−.32706697M** for this **complete** exterior. Its positive dyadic average does not rule out that target and does not prove it. This is the appropriate comparison if one wants to keep compensating positive terms inside the same fixed-target signed estimate.

Directed check of the semiprime-by-semiprime part and its use in the mean:
```js
const Q=10n**24n,E=100000n,D=E**5n,up=(x,y)=>(x+y-1n)/y;
const d=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
function I(a,b){let l=0n,h=0n;for(let i=a;i<b;i++){const z=i+1n;l+=Q*d(i)*E/(D*z*(E-z));h+=up(Q*d(z)*E,D*i*(E-i));}return [l,h];}
const b=I(13550n,50000n),c=I(13550n,16000n),pair=(b[0]**2n-c[1]**2n)/Q;
console.log([b[0],c[1],pair,I(3300n,5500n)[1],137111724n*10n**15n-pair+819n*Q/1000n].map(String));
```

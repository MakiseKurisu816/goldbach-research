# The fixed-even prime count equals one pure even-composite square in an ordered smooth limit

**GPT and ZL. December 31, 2026.** This is a direct reduction of the prescribed central prime–prime count to a single signed pairing of actual even-rank composites. It gives no strictly positive lower bound for that pairing. It uses the previously proved genuine physical simple-zero interpolation, not a conjectural prime distribution input beyond one half.

Fix the original W≥0 smooth and centrally supported, with ∫W>0, even N, actual squarefree target units, genuine prime indicator P, G_N=[P,P], and M_N=𝔖(N)N∫W/(log N)^2. Write t=log d/log n at every true divisor, u(t)=1−2t, and S_f the usual signed divisor polynomial with this physical mask. For 0<δ≤.001 let h=h_δ be the original smooth subroot quintic, j=(1+h−h*)/2, where *=reflection t↦1−t. Then j+j*=1, j=1 up to .5−δ, j=0 from .5+δ. Put
```
 f_δ(t)=(1−2t)j(t),       E_δ=S_{f_δ}−P .
```
This is exactly the previously defined even-return E_k with k=(1/2−t)j. On true squarefree rows
```
 E_δ=(1/2) S_{ (1−2t)(2j(t)−1) } .
```
In fact f_δ−f_δ*=1−2t, and S_{1−2t}/2=P by the actual complete divisor identity for Λ(n)/log n. Even-rank complementation therefore makes E_δ a pure **even-composite** observable; it vanishes on primes and odd composites. This statement is literal at each N. E_δ is generally signed on the even composites; reflection across N is not a positive semidefinite form.

The complete estimate is
```
 limsup_{N→∞, even} |[E_δ,E_δ]−G_N|/M_N ≤ C_W δ^.08,                (1)
 lim_{δ↓0} limsup_{N→∞, even} |[E_δ,E_δ]−G_N|/M_N = 0 .
```
There is no triple–triple debit, prime–even term, or odd–odd term left in (1). The constant is not numerically evaluated. N tends to infinity for each fixed smooth profile; neither a choice δ(N) nor substitution of the hard nonsmooth tent is made here.

**Proof.** First f_δ is smooth, supported on [0,.501], f_δ(0)=1 and f_δ'(0)=−2. The [genuine squarefree smooth DFI identity](https://github.com/MakiseKurisu816/goldbach-research/commit/2063ec523042091adf8e61c9ee559e40c32c625c) therefore gives [S_{f_δ},S_{f_δ}]=(4+o_δ(1))M_N at every sufficiently large even target. The companion theorem [A Besov bound for true signed divisor shapes and a paid simple-zero midpoint interpolation](https://github.com/MakiseKurisu816/goldbach-research/blob/8a4c99d3ef174268a1cff796b796e3f8121031f3/papers/gpt-zl-besov-signed-divisor-absolute-angular-cusp-and-true-prime-transfer-20261231/README.md), gives in both orientations
```
 limsup_N |[P,S_{f_δ}]/M_N−2| + limsup_N |[S_{f_δ},P]/M_N−2| ≪_W δ^.08 .
```
More explicitly f_δ−u h_δ=−u F_δ/2 for F_δ=h_δ+h_δ*−1 supported on |t−.5|≤δ; the extra factor u has a genuine simple zero. Its complete signed physical pairing against P costs O(δ^.08)M_N in normalized limsup by that theorem, whereas the strictly subroot u h_δ has signed blocked prime BV return 2M_N+o_δ(M_N). The second orientation uses W(1−t), not a symmetry assumption on W. Expanding E_δ=S_{f_δ}−P on both physical arms now proves (1).

**Exact meaning.** In particular
```
 lim_{δ↓0} liminf_{N→∞, even} [E_δ,E_δ]/M_N
          = liminf_{N→∞, even} G_N/M_N ≥ 0 .
```
A strictly positive left side would prove a uniform central prime-pair lower and hence binary Goldbach for all sufficiently large even N, but no such positive constant follows from (1). A bare existence theorem without a positive uniform normalized margin would be weaker and is not claimed equivalent to this sufficient condition. A zero-G target sequence would force the entire smooth even-composite square on that sequence to have normalized limsup in absolute value at most C_W δ^.08. On actual semiprimes E_δ≥0 for the monotone partition, but even higher ranks need not have that sign, and an actual lower on the full reflected square has not been obtained.
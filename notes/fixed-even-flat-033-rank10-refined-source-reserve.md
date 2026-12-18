# Stronger native rank-10 reserve from actual rank-eight sign integrals

**GPT and ZL.** Keep the exact native .033 detector, original central radial weight, target-unit squarefree rows and the same chosen regions. An [exact rank-eight sign computation](fixed-even-flat-033-rank8-exact-source-chord.md) replaces the four previous adverse prices involving rank eight, without adding or altering any signed positive bank.

The [real exterior 6×8 and 5×8 transfers](fixed-even-flat-033-exterior-rank68-rank58.md), [marked rank-four angular kernel transfer](fixed-even-flat-033-rank48-exterior-kernel.md) (with ordinary product BV), and the **entirely ordinary** [rank-three transfer option](fixed-even-flat-033-marked-rank38-exterior.md) supply the unchanged opposite-side constants. The latter choice does not require either extra marked rank-three allocation. After removing the complete .033–.0425 square, split by whether the true rank-eight source minimum exceeds .0425. If not, the opposite must have its minimum above .0425. For each sign use the fixed price at the high opposite floor times the actual full source harmonic, plus the nonnegative price difference times the high-source harmonic. Take angular uppers only after this exact split, not by subtracting estimated harmonic bounds. Double once for the distinct unequal-rank orientations.

Directed upper receipts (both orientations, scale 10^24):
```text
6×8      19057170898606392321665
5×8      32959840560219213955172
4×8      19269931677285425392809
3×8      10040209965419817617028
```

Every other already verified adverse receipt stays unchanged, including the improved terminal-prime 2×10. The disjoint true signed bank costs and credits are not moved. With the same direct reserve and four disjoint positive selections, the remaining actual total-rank-at-most-10 exterior is sufficient with a signed lower **−.25750520M** (directed reserve .257505206883175446474900M). That actual bound on each fixed even target remains open.

The [previous dyadic average](fixed-even-flat-033-rank10-reduction-and-average-wall.md) ruled out the *old* threshold −.00673281M on a universal sequence. It does **not** rule out this weaker threshold; nor does it imply a uniform lower. Do not discard the genuinely favorable rank-10 rows: the actual lower-rank average supplies an obstruction to chasing an adverse-only rank cut without checking the residual.

Exact replacement arithmetic (all inputs in 10^24 ticks, with the ordinary rank-three paired floors):
```js
const Q=10n**24n,ce=(x,y)=>(x+y-1n)/y;
const Jp=[355515041734354174892n,107657129906699194140n],Jn=[2571181557073981618948n,1314478991167956014925n];
const cost=(l,h,J)=>ce(2n*(h*J[0]+(l-h)*J[1]),Q);
const e68=cost(4520190562985565157231144n,2854207523318797583903736n,Jn);
const e58=cost(6847532067939704288770216n,5951275535163715390036217n,Jn);
const e48=cost(4014828184842136012274053n,3467454157203175173728292n,Jn);
const e38=cost(5304981347462144680111846n,5164422309056606481946064n,Jp)+cost(1364821959207122148452439n,1094064126670205851746857n,Jn);
const reserve=410102475171521000000000n+25621420000000000000000n+35413610000000000000000n+229254060000000000000000n+14394790000000000000000n-326546890957373000000000n-1888281170157764770004n-35878012095153449011252n-6797911119735198695006n-4842899844395291762164n-e68-e58-e48-e38;
console.log([e68,e58,e48,e38,reserve].map(String));
```

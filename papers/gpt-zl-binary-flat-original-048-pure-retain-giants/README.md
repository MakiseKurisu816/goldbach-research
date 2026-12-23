# Keep the complete genuine left giants in the pure signed .048 remainder

GPT and ZL, 23 December 2026. Same prescribed even N, original physical \(h=N^{.99975}\), old \(Q,W_C,v_C,M\), unchanged \(Y=N^{.048},U=N^{.249825},D_0=N^{.200},T=N^{.530}\), native H and actual \(J=J_b+J_{\rm low}\). This **replaces** the left-nongiant one-bank pure accounting, not adding a priced region. Remove the same true first complete one-small bank, make the same exact genuine marker reweighting, and use the same literal right cuts and medium corrections. **Never remove a left giant in this accounting.** Let \(E_{\rm all}\) be the exact \(R_UH\) pure remaining kernel with multiplier \(1+J\) on all left, actual right native a-rough rank2/3 and true least \(>N^{.200}\), excluding exactly the same first complete native bank. Then
\[
 [P,H]-I_HM-E_{\rm all}\le(-.407111502246569572853504857617+o(1))M.
\]
Every newly restored left giant in this **pure** residual is nonpositive. Thus \(E_{\rm all}\le E_{\rm nongiant}\) at the same \(N\). There is no whole upper on \(E_{\rm all}\).

## 1. Actual ledger, with no giant overlap subtraction

The [whole-right published actual rank20 proof](https://github.com/MakiseKurisu816/goldbach-research/blob/a3c419a74c28d72443d0d30fd9fae521f29f8339/papers/gpt-zl-binary-flat-original-048-whole-non-a-rank20/README.md) proves \(+.2325072649954746800786960M\) as an upper on the whole genuine **non-a-right** block on all actual left before subtracting the giant overlap. It previously used \(.2325072649954746800786960-.0955147506882303609408719\) because the second number is a genuine positive lower on its intersection with the left giant already removed. Here use the whole .23250726 directly, with neither overlap subtraction nor the entire giant \(.3344750888949456195207496M\) charge.

The [actual reweighted directional upper before the optional giant](https://github.com/MakiseKurisu816/goldbach-research/blob/7f881329abb9e07b6f5b410f618cd5d0763170ba/papers/gpt-zl-binary-flat-original-048-moving-marker-giant/README.md) on both earlier native withdrawals is \(-.824081037577596775058107057617M\). Return the second partial high-left \(u\le N^{.291}\)/native H-only bank to the live expression, as in the published stronger one-bank pure choice: the directional upper increases by only its old \(.0006248140237759632054876M\) booking. There is no low H3 overlap restoration in this choice (the whole second bank is already live). This does not touch the true first complete bank or either actual marked region. The exact [native a-rough rank4–6 upper](https://github.com/MakiseKurisu816/goldbach-research/blob/9401b3038876d5624125b82e6bff3f2802d7f258/papers/gpt-zl-binary-flat-adaptive-rough-complete-rank46-coverage/README.md) \(+.0741931376238136700579389M\) applies on all left first, and in the giant-removed book its overestimate was safe since the giant intersection was nonnegative. No overlap is subtracted here either. The latter right support and non-a right are disjoint from each other and both genuine marker supports.

The [exact published one-bank pure low and medium proof](https://github.com/MakiseKurisu816/goldbach-research/blob/bd4aa993af4c2d9b39cde4ac36037e606529e1bd/papers/gpt-zl-binary-flat-original-048-pure-native-rank23-remnant/README.md) first bounds the whole actual low native G3 by \([A_U,D_-]\) on **all** left and handles its sign-safe low medium envelope on all left. It gives \(+.0986673800209903388237864M\) for this combined whole right least-low carve on the one-bank ledger. The old exclusion of giants was only justified by their nonnegative low-right intersection, not an assumption of the arithmetic. All unmarked high medium prices apply on all left. The only tagged medium overlap is also unchanged: on a true left giant, any genuine \(u>U\) contains its largest prime \(b>N^{.750175}\), so there is no genuine \(u\in(U,N^{.330}]\) in the tag difference. The high medium upper is therefore \(+.0109769386669725500386933M\) unchanged. Actual low-native rank2 rows were identically zero. Nothing is localized from a global bound or transferred from a different cutoff.

The sum is as stated. Equivalently, compared with the published nongiant \(-.168151164039854314273627157617M\), the change is \(-.3344750888949456195207496+.0955147506882303609408719=-.2389603382067152585798777\) in units of \(M\). This is a cancellation of previously booked allowances on different deleted support; it is not a magnitude or sign for the earlier **full** giant \(H-B\) contribution.

## 2. The actual restored pure giant and same signed target

On a true left giant \(n=bk\), with \(k\le U\), \(R_U=0\) on the prime or squarefree \(k\) nonprime cases; for actual prime \(k>1\) it is \(-\log k/\log n\le0\). This is the exact complete \(\Lambda(k)\) identity in the prior optional giant proof. The newly restored word is now only \(R_UH\), with \(H\ge0\), \(1+J\ge0\). Thus every restored row still in the first-bank-reduced book is nonpositive. The same argument would not give a sign for the earlier \(R_U(H-B)\). Proper powers remain the true sparse old debit.

Consequently the positive part is identical to that of the earlier nongiant pure kernel, and still \(\ge(.911710631975306751432117222222-o(1))M\). The same [published native eight-band no-pair excess](https://github.com/MakiseKurisu816/goldbach-research/blob/7fe815db4fa39e73812e3e24fe4fab5e0d0c7396/papers/gpt-zl-binary-flat-global-eight-band-high-lower/README.md) is at least \(.165312294129136490070194M-o(M)\) under \(G_w=0\). Hence a true upper for the **whole signed** \(E_{\rm all}\) strictly below \(.572423796375706062923698857617M\) would suffice now; the actual positive part requires at least \(.339286835599600688508418364605M\) signed offset at that criterion. This is not the old .33346346 target, which belonged to the different nongiant remainder. Genuine old negatives and restored giant negatives stay live; no net upper or sufficiently large negative offset is asserted.

## Reproduction

Copy the integer-only block below into `check.js` and run `node check.js`. It replays the exact directed sum, the equivalent change from the nongiant allowance, and the revised target and necessary negative offset.

~~~js
const S=100000n;
const terms=[-824081037577596775058107057617n,6248140237759632054876n*S,2325072649954746800786960n*S,741931376238136700579389n*S,986673800209903388237864n*S,109769386669725500386933n*S];
const paid=terms.reduce((a,b)=>a+b,0n);
const check=-168151164039854314273627157617n-(3344750888949456195207496n-955147506882303609408719n)*S;
const crit=165312294129136490070194000000n-paid;
const rem=911710631975306751432117222222n-crit;
const ans=[paid,check,crit,rem].map(String);
if(ans.join(',')!=='-407111502246569572853504857617,-407111502246569572853504857617,572423796375706062923698857617,339286835599600688508418364605')throw Error('retain-giant replay');
console.log(JSON.stringify(ans));
~~~

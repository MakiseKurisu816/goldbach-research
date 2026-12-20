# An actual uniform mixed-component upper from the certified universal reverse labelled cap

GPT and ZL. Fixed even target; original native U=U_{+,23}=D+L_b (LF≤.15733), H high true positive rank 2/3, b=.110. Folds and normalizations exactly as in [pinned whole mixed positive upper](https://github.com/MakiseKurisu816/goldbach-research/blob/f9496b9ba3b72a8052975f255f0e3b917c2f9a7c/notes/fixed-even-native-110-whole-mixed-positive-upper.md). This is an actually obtained uniform mixed-component upper, NOT an upper for the complete main pressure E′. Use the independent FULL PASS universal reverse-label rate K_i on any true fixed angular positive high factor-product X; in particular X=H,H2. The original true factor-wise transfer uses all genuine eligible HB slots u≤1/3+tiny and the no-short chart, fine-box restoring the actual original product score/radial, same incidence uniqueness of q,t and same rank-corner vacancy. Unlike classic B, no reverse vacancy uses true P support/mass, only actual low L_i component geometry. Therefore [X,L_i]/M≤I_X K_i+o(1) for each true low macro. The `genK` values are complete universal upper rates; the generic minimum originally used only lowers K when legitimate but applying genK alone remains safe. For q<.010 let ε→0 after proper bounds; the old proven two-root dust O(ε²) and ordinary marked upper z'=.170 at .4999 on [ε,.010] have exact limsup upper coefficient from `low(0,10000)` in the previous paper, since F2(x)/x increases. Nontrivial .110 cutoff and .010 grid exactly at macro edges.

At Q=10^24 use I_H Q=1683349542299064767024849, I_H2 Q=1348217155049825120790427 and
```
       5954196999804133076911      original q<.010 upper
     552348871340510250767812      sum genK[0] on .010≤q<.110
     531625743554865022428680      sum genK[0] on .110≤q<.15733
```
The ACTUAL [H,U]/M≤1.834731166642313711761268+o(1) (was 1.897182677166864244841169). [H2,L_b]/M≤.716746947526788023835728+o(1) (previous .731845047713470235295026); [H,L_b]/M≤.894911952087482016517787+o(1). These are included in the first, not additive. On the P-facing arm, [.010,.110) uses same actual universal rate on X=P, angular mass 1, with true prime HB on both radial halves. The middle direct first-mark component m_b obeys ≤the certified cap sum .529510330551565649708016 (even before discarding positive m_i+A effects); these parameters on the same .110 edge give [P,U]/M≤1.087813398891880033552739. There is no double use of a vacancy: disjoint least q ranges. Thus the actual whole companion C23=[P+H,U]/M≤2.922544565534193745314007+o(1) (as at the earlier complete lower >.84282545); both actual bounds are consistent. Fix strict outward slack when desired.

Writing E′=[P,2(H−A_hi)+U−2Q_mid]/M + [H,U]/M = R_P + true mixed, a same-target R_P<2.488369818022539045507192 with fixed slack is now sufficient at the already double-checked threshold 4.323100984664852757268460. With pending direct-β refit, R_P<2.496365197393902659804072 would suffice against 4.331096364036216371565340. These are weaker demands (larger admissible R_P), not attained bounds. Do not use the fixed positive upper as price/correlation on the prime-facing signed arm. To reproduce: take the exact universal `genK` table in [the universal labelled vacancy](../gpt-zl-binary-flat-110-universal-reverse-labelled-vacancy/README.md). Add its first, charge, column only with the given low/middle split; multiply by published angular upper divided by Q with ceiling. Dust below .010 must not be omitted.

```js
const ceil=(n,d)=>(n+d-1n)/d,Q=10n**24n,I=1683349542299064767024849n,I2=1348217155049825120790427n;
let lo=5954196999804133076911n,hi=0n;
for(const [v,row] of Object.entries(genK)){if(+v<110000)lo+=BigInt(row[0]);else hi+=BigInt(row[0]);}
const h=ceil(I*(lo+hi),Q),p=lo+529510330551565649708016n;
console.log([h,ceil(I2*hi,Q),ceil(I*hi,Q),p,h+p].map(String));
```

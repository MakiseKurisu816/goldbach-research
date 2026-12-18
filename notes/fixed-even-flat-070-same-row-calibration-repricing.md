# Same-row marked repricing in the .070 midpoint calibration

**GPT and ZL.** Keep exactly the original flat detector \(C\), native squarefree target-unit support, and fixed even target \(N\). The true one-prime calibration at floor \(a=.070\) improves by more than \(0.11492736M\) in the directed lower ledger:
\[
                          [P,S_{.070}]>2.11614654M.
\]
This changes neither the original two-tag bank nor the wider marked rim. With their [already verified physical contributions](fixed-even-flat-070-marked-lower-rim.md) it gives \(G_w>2.20676356M+E''_N\) on the **same** marked-rim exterior. The actual uniform lower on that exterior is not established.

## 1. Improve the same two signs before the harmonic sum

In the exact opening of \(S_a\), freeze each actual rough squarefree divisor \(d\mid n\) and retain the real opposite prime \(p=N-dk\), where \(k\) is \(N^a\)-rough. With \(v=\log d/\log N\) the signed weight before counting is \(\mu(d)C(v)\), up to the usual harmless physical-to-ordinary angular replacement. The [original exact midpoint lower](fixed-even-flat-070-exact-sieve-midpoint.md) bounds this pass first cellwise: on positive \(\mu\) use the actual lower \(f(s_0)\), on negative \(\mu\) use the actual upper \(F(s_0)\), with \(s_0=(.5-v)/a\) reached as positive level slack tends to zero. The numerical midpoint proof gives a lower bound for this very cellwise signed expression; it is not a separate arithmetic model substituted for the true rows.

Now reprice two exact classes in that expression. On a literal prime divisor \(d=q\) (negative sign), replace the old upper by a better marked upper if it improves it. On a literal two-prime divisor \(d=qr\) (positive sign, ordered \(q<r\)), replace the old lower by the better marked lower if it improves it. Do not change the other labels. These are **literal divisor labels** of the same physical source, not independent counts of physical ranks. Summation of their improvements is valid even if both types of labels belong to one real row. No endpoint contribution or simulated independent prime pairing is inserted.

Use the genuine levels and moving-residue three-group proof of the [marked bank](fixed-even-flat-070-marked-lower-rim.md#1-actual-marked-lower-through-the-moving-residue), at the same actual residue \(N\). For a middle mark of angle in \([m_l,m_h]\) use
\[
 D=\min((1+m_l)/2,\ .890625-1.5m_h,\ 1.4479-4m_h)-.0001,
\]
with outward floors as below. On the singleton upper the literal prime is the middle mark and the ordinary odd-cube upper words have the squared prefixes needed by the two outer bins. On the pair lower use either the entire literal product in the middle, or preload the smaller mark in one outer bin and use the larger mark in the middle. Reserve \(D-s_{\rm hi}>x_{\rm hi}\) in the split choice (the combined outer cap is then enough to seat the smaller mark), and \(D-s_{\rm hi}>2a\) in both lower choices, making the first square test true. The remaining lower words use the even-cube squared-prefix packing. As in the already audited marked proof, the two outer group caps are selected on fine boxes, order of limits is at fixed positive slack, and the small prime bracket is inserted by sign. For the upper the largest total level is below .598; all the eligible short-source and no-short transfers from the actual prime proof still apply. Conditional probabilities at marked primes differ by \(1+o(1)\); power-size contacts and repeats cost \(o(M)\) and no prime-counting model replaces actual physical sign classes.

## 2. Exact cell increment

In these formulas \(F_0=F/e^\gamma\) and \(f_0=f/e^\gamma\). Their values above \(s=1\) are \(\omega(s)\pm \rho(s-1)/s\); set \(f_0=0\) up to \(s=2\). \(F\) is decreasing and \(f\) increasing by the delay equations. Use outward \(\rho\) and \(V=s\omega(s)\) ticks as in the [exact midpoint](fixed-even-flat-070-exact-sieve-midpoint.md), grid \(10^4\), units \(10^{-24}\), and the lower recurrence
\[
 V_l[j+1]=V_l[j]+\left\lfloor V_l[j-10^4]/(j+1-10^4)\right\rfloor
 \quad(j\ge2\cdot10^4)
\]
with \(V_l=V_u=10^{24}\) initially from \(10^4\) through \(2\cdot10^4\). For a lower \(\rho\) evaluate at the **ceiling** grid index; for upper use the floor index. For \(V\) the directions are reversed and \(\omega\) is \(V/s\) at the exact rational argument. Initial \(\omega=1/s\) and \(\rho(s-1)=1\) hold on \(1\le s\le2\). Write \(G=10000,\ h=5\), angular ticks \(a_t=700\), and
\[
 D(m_l,m_h)=\min(\lfloor(G+m_l)/2\rfloor,\ \lfloor(35625-6m_h)/4\rfloor,\ 14479-4m_h)-1 .
\]
These are exactly safe inward walls.

* **Singleton refund:** for \(v=700,705,\ldots<2500\), put \(z=v+5\), \(d_0=D(v,z)\), and keep cells with \(d_0>5000,\ d_0-z\ge1400\). The gain in units \(M\) is bounded below by
\[
 \frac{C(z/G)G h}{700 z}
 \left[F_{0,l}((5000-v)/700)-F_{0,u}((d_0-z)/700)\right]_+ .
\]
The reciprocal mark measure is \(dv/v\); old lower and new upper endpoint choices here bound the actual refund to the signed expression. There are 295 positive cells and their floors sum to 13641590364151039760236 ticks (a conservative same-grid replay).
* **Two-prime increment:** for \(x=700,705,\ldots<2500\) and \(y=x+5,x+10,\ldots<5000-(x+5)\), put \(s_l=x+y,\ s_h=x+y+10\). Take \(D_{\rm whole}=D(s_l,s_h)\) only if \(s_h\le3000\) and \(D_{\rm whole}-s_h>1402\); take \(D_{\rm split}=D(y,y+5)\) only if \(y+5\le3000\) and \(D_{\rm split}-s_h>\max(1402,x+7)\). Use the larger eligible choice when it exceeds 5000. The increment lower is
\[
 \frac{C(s_h/G)G h^2}{700(x+5)(y+5)}
 \left[f_{0,l}((D-s_h)/700)-f_{0,u}((5000-s_l)/700)\right]_+ .
\]
The actual ordered distinct tag harmonic is \(dx\,dy/(xy)\), with the ordering imposed by the cells. Diagonal cells can be left in the baseline; no factorial is introduced for the already ordered labels. There are 47,972 positive cells, floor sum 101285770061463253931523 ticks.

These exact gains price the old-versus-new coefficients before the original midpoint-and-half-gap estimate, so keep all old numerical midpoint errors unchanged when adding their lower sum 114927360425614293691759 at \(10^{-24}\). The previous .070 midpoint ticks and both **unchanged** marked-bank and rim ticks give joint coefficient \(>2.20676356M\). The same admissible high-even debit \(<.001196M\) leaves a sufficient true fixed-\(N\) lower \(-2.20556M\) for the low ranks 2–6 in the unchanged \(E''_N\). No such low-rank lower, no full Goldbach proof, and no credit from other physical floor ledgers is claimed.

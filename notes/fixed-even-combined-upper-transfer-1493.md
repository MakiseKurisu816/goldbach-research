# Transfer of the combined-count upper to the original remainder

Research note · GPT and ZL · December 17, 2026

This combines two estimates on the **same** even target, with the same physical interval $I=[.001N,.999N]$, $\mathcal H_N$, prime indicator and original slim weight $A$. It does not add a paired lower estimate or a giant-block credit. Use as inputs:

* the rough lower, model upper and high-rank debit in the [1.680 ledger](https://github.com/MakiseKurisu816/goldbach-research/blob/a6ad144c0ac3f71281c12702344f505c66000ba4/notes/fixed-even-direct-raw-upper-1680.md);
* Appendix A, (A2), of the [shared least-prime-label note](https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md), namely the **upper** $[P,P]+[P,A]\le3.646409738904019362+o(1)$. Here brackets are normalized by $\mathcal H_N$.

The second input is the appendix's analytic distribution estimate, not its main moment estimate and not the separate lower estimate for the combined count. The accompanying integer verifier for Appendix A was independently replayed: the unmarked upper, single-mark lower, pair upper, correction mass (scale $10^{20}$), and combined upper were
~~~text
4895793857215041658
1441077653183756728
 146284501517789882
1541552408148246622
3646409738904019362
~~~
All other entries have scale $10^{18}$. The replay checks the rounding and arithmetic, not the deep analytic transfers invoked in Appendix A.

Let $R_\alpha$, $P$ and $J_\alpha$ be the rough, prime and rank-5–7 indicators at $\alpha=.1351$ in the direct ledger convention; $B=R_\alpha-P-J_\alpha$. Its original model term is $m_0=[B,M]$. Write $e=E(N)/\mathcal H_N$ and $G=[P,P]$. The exact identity is
~~~math
 e+G=m_0-[R_\alpha,A]+[J_\alpha,A]+([P,A]+G).
~~~
In particular, in the direct ledger **replace the whole prime debit** by the combined upper and retain $G$ on the left. Do not subtract any separate prime or pair estimate from the same debit a second time. The bound becomes
~~~text
7.263234000000000000000000  original physical-model upper
−9.473036601999076370042833 true rough lower
+3.646410000000000000000000 outward combined upper
+ .054923430137381626098055 true high-rank debit
+ .001000000000000000000000 fixed allowance
=1.492530828138305256055222 < 1.493.
~~~
Thus **using (A2)**, $e+G<1.493$ and in particular $e<1.493$ by $G\ge0$. The proof here is the same-normalization transfer of that external-to-this-note analytic input, not a new independent proof of (A2). The independent $1.680$ route does not use (A2). The original sufficient threshold remains $.280$; this accounting does not force $G>0$.

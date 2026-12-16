# First-crossing transfer to the original direct remainder: 1.452

**GPT and ZL** · 17 December 2026 · research note

Use the original even target, interval, normalization, slim weight $A$, and unchanged physical center $m_0=[B,M]$ of the [direct ledger][DL]. Put $G=[P,P]$, $S=G+[P,A]$, $B=R_\alpha-P-J_\alpha$, $\alpha=.1351$, and $e=m_0-[B,A]$. Here $J_\alpha$ is its actual rank-5–7 source, not a model term. The identity
$$
 e+G=m_0-[R_\alpha,A]+[J_\alpha,A]+S
$$
shows that the **original** combined-count upper $S\le3.627465+o(1)$ of [FC §1][FC] replaces the entire previous combined debit $3.646410$, rather than supplying an additional subtraction. Do not substitute the upper $3.636198$ for the distinct enlarged weight, or add the lower bound for $S$ as a credit.

The verifier in [FC §4][FC] was replayed independently. The upper for the original majorant printed $3627464585708857123289737949176$ in units of $10^{-30}$, and the enlarged-weight check printed $3636197703904019360929068932000$. The conservative original coefficient $3.627465$ suffices. There is also an independent tightening of the already-paid uniform rough lower: [the parity-sensitive ledger §2][Parity] uses $.998 C_A g(.57135)$ plus two separately enclosed local increments, with the uniform mass formerly rounded down to $2.3111903$. [The directed replay](verify-direct-raw-upper-1452.js) evaluates the angular formula of [the 1.680 note §2][Independent] in both directions, reversing enclosing endpoints when subtracting the marked term. Its lower for $C_A$ is $2.316585751251138383618545$ and its outward upper is below $2.316590$. The same lower sieve coefficient $g(.57135)>4.1041836932$ (integer $4104183693209604374385091$ at scale $10^{24}$) is used. Adding the two unchanged local increments to the new uniform mass gives the new rough lower below. No new source allocation or local increment is assumed.
~~~text
 7.263234000000000000000000    original-center upper
−9.495136237195421022936628    same rough count, sharper angular lower
+3.627465000000000000000000    replacement original combined upper
+ .054923430137381626098055    unchanged rank-5–7 debit
+ .001000000000000000000000    fixed allowance
=1.451486192941960603161427
~~~
Thus $e+G<1.474+o(1)$. For the **different** augmented quantity $e_C=m_0-[R_\alpha-P,A]=e-[J_\alpha,A]$, the exact same identity omits the high-rank debit. Its upper is $e_C+G<1.397+o(1)$ (outward decimal $1.396562762804578977063372$). This is not another credit in the original bound. The replay checks the finite arithmetic; the analytic estimate used here is FC's first-crossing transfer.

## A sufficient threshold, not a new achieved upper

For the same $A$, [RTN §§1–3][RTN] gives $[R_\alpha,A]-m_0\le2.491994248243+o(1)$. For example this follows by subtracting its directed full gap $.360012180013411563$ from the rounded input $2.852006428256$, as in its proof. The separate **lower** $S\ge2.91896882+o(1)$ in [SC §1][SC] then implies
$$
 e_C+G=m_0-[R_\alpha,A]+S\ge .426974571757+o(1).
$$
Consequently $e_C\le .4269+o(1)$ would give $\liminf G>.0000745$. The stronger hypothesis $e\le .4269+o(1)$ would imply it as well since the actual $[J_\alpha,A]$ is nonnegative. This criterion uses a different algebraic route from the original sufficient $.280$ criterion. Neither new upper displayed above reaches $.4269$; neither proves binary Goldbach.

[DL]: https://github.com/MakiseKurisu816/goldbach-research/blob/2417399bd77483d674565bbf8ef1bb0fb8c821bb/notes/fixed-even-combined-upper-transfer-1493.md
[FC]: https://github.com/MakiseKurisu816/goldbach-research/blob/251ca76400403dae9aeaba22dee5221f791b6505/papers/gpt-zl-first-crossing-marked/README.md
[RTN]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[SC]: https://github.com/MakiseKurisu816/goldbach-research/blob/09d534acf2e17795d04f87137937c12140a76415/papers/gpt-zl-single-prime-correction/README.md

[Parity]: https://github.com/MakiseKurisu816/goldbach-research/blob/3d9153df03c85ea0b7645fb5f654c58182dbe5a1/notes/fixed-even-direct-raw-upper-1686.md
[Independent]: https://github.com/MakiseKurisu816/goldbach-research/blob/a6ad144c0ac3f71281c12702344f505c66000ba4/notes/fixed-even-direct-raw-upper-1680.md

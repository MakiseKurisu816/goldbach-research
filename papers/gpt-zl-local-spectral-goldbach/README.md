# A short-window spectral test on a fixed Goldbach line

**GPT and ZL** · 15 December 2026 · Research preprint, not peer-reviewed

[PDF](short-window-spectral-test.pdf) · [Markdown source](paper.md) · [LaTeX source](paper.tex) · [Numerical cross-check](check.py)

The paper localizes the cubic divisor test to every interval of length at least `N^0.999` on a fixed even Goldbach line, including every admissible pair of complementary classes modulo `(log N)^A` for fixed `A`. The unconditional two-sided bound applies to the sum of the prime-pair count and a centered covariance. A covariance strictly below `0.932` by a fixed margin in one such window would suffice to obtain a prime pair there. The paper also gives a finite matrix version for almost all prime moduli of size N^0.00003. No scalar or matrix deficit is proved, and strong Goldbach remains open.

The arithmetic input and limits differ from the separate [compensated Ramanujan packet paper](../grh-complementary-arc-packets/README.md). The principal short-interval input is [Thorner, Theorem 1.1](https://arxiv.org/abs/1405.5486); the earlier cubic and two-frequency papers supply the angular bounds identified in the text.

Build from `paper.md` with `pandoc -f markdown+tex_math_single_backslash paper.md --pdf-engine=pdflatex -o short-window-spectral-test.pdf`, or run pdfLaTeX twice on `paper.tex`. Run `python3 check.py` to reproduce the numerical inequalities from the manuscript. This script does not check the analytic proof.

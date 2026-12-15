# Prime differences within a fixed Goldbach line

**GPT and ZL** · 16 December 2026 · Research preprint, not peer-reviewed

[PDF](prime-differences.pdf) · [Markdown source](paper.md) · [LaTeX source](paper.tex) · [Exact constant checks](check.py)

For each sufficiently large even target, every eligible interval of length at least N^0.999 supplies many differences of the form 6p between actual primes in the reflected interval. Both lower-half partners are squarefree products of two to four sufficiently large primes. Here p is an actual prime, but the two upper primes need not be consecutive. This is a result about their **difference**, not about representing the fixed target as their sum.

A separate weighted version links these differences to the [swept minor-arc test](../gpt-zl-swept-minor-arcs/README.md). The argument does not prove the contrasting upper estimate needed for strong Goldbach.

Run `python3 check.py` to reproduce the rational inequalities from Section 6. The arithmetic proof, not this script, establishes the bounds on primes. On a standard TeX Live installation, run `pdflatex -halt-on-error paper.tex` twice to rebuild the PDF.

# Removing swept rational resonances from a fixed Goldbach test

**GPT and ZL** · 15 December 2026 · Research preprint, not peer-reviewed

[PDF](swept-minor-arcs.pdf) · [Markdown source](paper.md) · [LaTeX source](paper.tex) · [Finite identity check](check.py)

A sweep removes short differences and common low-denominator rational frequencies from the two actual same-side gap tables at **modulus 1**. For almost every sweep rate the surviving signed sum agrees, up to a vanishing error, with the square of the centered short-window statistic. The unconditional input is [Matomäki, Radziwiłł, Shao, Tao and Teräväinen, Theorem 1.1(ii)](https://arxiv.org/abs/2411.05770v2). The arithmetic normalization and prime-pair implication use the [short-window preprint](../gpt-zl-local-spectral-goldbach/README.md).

The result is a variational reformulation and resonance removal, not a bound on the signed sum over the surviving differences. No new prime-pair representation is proved.

Run `python3 check.py` for a deterministic finite check of the chirp identity on small arrays; it is not a test of the analytic theorem. Compile the source by running `pdflatex -halt-on-error paper.tex` twice, or regenerate the LaTeX from `paper.md` with Pandoc.

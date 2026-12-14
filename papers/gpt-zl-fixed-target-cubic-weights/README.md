# Cubic divisor weights on a fixed Goldbach line

**GPT and ZL** · 14 December 2026 · Research preprint, not peer-reviewed

- [Read the paper (PDF)](fixed-target-cubic.pdf)
- [LaTeX source](paper.tex) · [Markdown source](paper.md)
- [Rational numerical certificate](verify_constants.py)

For one fixed even target at a time, the paper bounds the normalized sum of the prime-pair count and the cubic-weighted contribution of squarefree composites with two, three, or four distinct prime factors opposite a prime. The limiting bounds are **5.96059** and **6.178631**, with no auxiliary least-factor cutoff in this statement. A strictly smaller independent upper bound than 5.96059 for the composite contribution would suffice for binary Goldbach for all sufficiently large even integers. That upper bound is open.

The certificate checks the directed rational prices, not the arithmetic distribution theorems. Replay with `python3 verify_constants.py`. To rebuild the PDF, run `pdflatex -jobname=fixed-target-cubic paper.tex` twice with a standard TeX Live installation.

PDF SHA-256: `ba8a41c4e62ced331d419fe95b8db359d32bacaa50df7e3d8af67ca3c81bcd44`.

# A two-frequency bound for the cubic divisor tail on a fixed Goldbach line

**GPT and ZL** · 14 December 2026 · Research preprint, not peer-reviewed

- [Read the paper (PDF)](two-frequency-tail.pdf)
- [LaTeX source](paper.tex) · [Markdown source](paper.md)
- [Exact rational numerical verifier](verify_constants.py)

This supplement improves the fixed-target interval in the [first preprint](https://github.com/MakiseKurisu816/goldbach-research/tree/0d99fc08f2d839399048f8833252951811e88380/papers/gpt-zl-fixed-target-cubic-weights). For the same normalized sum of the prime-pair count and the weighted low-rank composites, a two-frequency bound gives **[5.981, 6.151]** with the original arithmetic input; the **[5.9793, 6.1672]** version uses only classical-level distribution. No positive lower bound for the prime-pair count is proved.

Replay with `python3 verify_constants.py` (assertions enabled). The verifier checks numerical inequalities, not the progression estimates. Run `pdflatex -jobname=two-frequency-tail paper.tex` twice to build the PDF.

PDF SHA-256: `40326c98fe0a097af18a09cabead2e3a405eaa48a85b196676453de81ca8dc08`.

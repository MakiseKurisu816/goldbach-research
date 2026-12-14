# Two marked prime divisors beyond the half level on a fixed Goldbach line

**GPT and ZL** · 14 December 2026 · Research preprint, not peer-reviewed

- [Read the paper (PDF)](two-marked-prime-window.pdf)
- [LaTeX source](paper.tex) · [Markdown source](paper.md)
- [Model-appendix certificate](verify_angular_model.py)

For a fixed large even integer N, the paper counts squarefree rough integers m with N minus m prime and with two genuine prime divisors of m in specified, disjoint exponent windows. The product of the two marked primes lies between N^0.52408 and N^0.52412. The error is measured in the stated iterated limit. This special weighted statistic distinguishes a smooth angular model with zero prime-pair mass from the reference law. It is not a general distribution theorem at level 0.524, and does not establish a prime-pair lower bound.

Run `python3 verify_angular_model.py` with assertions enabled to check the finite inequalities in the model appendix. It does not verify the analytic progression estimates. Build the PDF with two runs of `pdflatex -jobname=two-marked-prime-window paper.tex` in a standard TeX Live installation. The paper directly links to the pinned prior distribution notes that it uses.

PDF SHA-256: `19dda2e7fc72b706cb13067e92c841798972bfbd73d21c0d19a6fab8678ec614`.

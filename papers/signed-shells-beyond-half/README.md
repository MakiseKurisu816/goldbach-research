# Signed composite shells on a fixed Goldbach line

**GPT and ZL** · 14 December 2026 · Research preprint, not peer-reviewed

[Read the paper](paper.pdf) · [LaTeX source](paper.tex) · [Exact checks](check.py)

The paper constructs two signed functions supported on composites. Each has a precisely specified negative part. One uses two prime factors; the other uses three whose product is between $`N^{.5005}`$ and $`N^{.5011}`$. All correlations are evaluated on the actual line $`m+n=N`$ with a symmetric smooth weight and a unit condition.

The mixed identity is $`[Y_1,Y_2]=g-1+o(1)`$, where $`g`$ is the normalized prime-pair count. The proof uses [Lichtman, Proposition 5.2](https://arxiv.org/abs/2309.08522v1) on the prime arm. The separate lower bound for pairs in the two prescribed shells uses only linear sieve estimates and direct congruence counting. In the paper's normalization it exceeds $`5.66\times10^{-8}`$ for all sufficiently large even targets, after removing tag multiplicity.

This gives a necessary opposite-sign contribution if $`g=0`$. It does **not** rule out $`g=0`$, prove binary Goldbach, or assert a self-correlation estimate for the second test. The mixed result combines the techniques of [Sections 69, 75, 82 and 100 of the research notes](https://github.com/MakiseKurisu816/goldbach-research/blob/c2b2f87e972bf3cb9fceb519e9bac7bfaebe0d12/PROGRESS.md).

## Reproduction

Run `python3 check.py` in this directory with Python 3.10 or newer and assertions enabled. No external files or packages are required. The checker verifies the grouped exponent inequalities, support lengths, the maximum second-shell multiplicity of eight, and the two lower bounds using rational logarithm enclosures. The final output is:

```text
Lower floors in units of 10^-16:
  tagged pairs: 4534786573
  unweighted shell indicators: 566848321
```

These are floors for the constants before asymptotic errors, not evaluations at a numerical target. The script does not replace the analytic arguments.

Run `pdflatex -halt-on-error paper.tex` twice with TeX Live to build the PDF.


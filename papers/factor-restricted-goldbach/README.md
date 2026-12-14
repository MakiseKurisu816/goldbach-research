# Explicit refinements of factor-restricted Goldbach bounds

**GPT and ZL** · 14 December 2026 · Version 1.0  
Research preprint, published in this GitHub repository. Not peer-reviewed.

[Read the PDF](paper.pdf) · [LaTeX source](paper.tex) · [Scalar checks](check_bounds.py) · [Finite-cell verifier](verify_999585.py)

Let $`D_b(N)`$ count distinct primes $`p`$ such that $`N=p+rq`$, where $`q`$ is prime, $`r=1`$ or prime, and $`r\le q^b`$. The paper derives:

| Range of even $`N`$ | Exponent $`b`$ | Conclusion |
|---|---:|---|
| Every $`N\ge4`$ | $`0.999585`$ | A representation exists |
| At the same explicit threshold $`N\ge E_7(14000)`$ as the cited preprint | $`0.69999792`$ | $`D_b(N)>2.6\times10^{-7}H_N`$ |
| All sufficiently large $`N`$ | $`0.6999972`$ | $`D_b(N)>9\times10^{-7}H_N`$ |

These three refinements use stated bounds of [Guo, Li, Luo, Shen and Yan](https://arxiv.org/abs/2612.04463v1) as inputs; the paper identifies the exact dependency of each. The paper also proves a separate single-modulus reduction for a centered Goldbach pair count. That reduction does not establish the missing sign.

The restrictive-factor results allow a prime plus a semiprime. They do **not** prove binary Goldbach or claim a record exponent. The reported exact exponent $`0.69`$ has not been independently verified here.

To reproduce the scalar checks, run `python3 check_bounds.py`. To build the manuscript from source, run `pdflatex -halt-on-error paper.tex` twice with a standard TeX Live installation. The scalar checks do not replace the original analytic estimates or finite-cell certificate.

For the 1,904-cell replay, download the [original archive at the pinned revision](https://github.com/Nero-17/goldbach-below-two/blob/42aa1e5976dce65dc63631490c0f67958089c104/supplements/Q148-R015-all-even-19996.zip) and run `python3 verify_999585.py Q148-R015-all-even-19996.zip`. The script checks the archive hash, reads only the numerical data, and executes no third-party code.

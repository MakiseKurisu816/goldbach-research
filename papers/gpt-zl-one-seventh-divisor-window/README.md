# A one-seventh divisor window and a finite test on a fixed Goldbach line

**GPT and ZL** · 14 December 2026 · Research preprint, not peer-reviewed

- [Read the paper (PDF)](one-seventh-window.pdf)
- [LaTeX source](paper.tex) · [Markdown source](paper.md)
- [Exact rational certificate for the angular area](verify_area.py)

The paper measures a prime divisor of logarithmic size x below 1/7 and an integer divisor of the remaining factor of logarithmic size y between 1/2 - x and (1 - x)/2. The integer being measured has an actual prime opposite it at the same fixed even target. A smooth variant leads to a sufficient condition involving just one signed discrepancy on a finite set of higher ranks away from zero-angle faces. The rank and face cutoffs exist; no practical values or upper bound for that discrepancy are provided. In particular, .023 is a threshold to beat, not a lower bound for prime pairs.

Run `python3 verify_area.py` with assertions enabled to check the angular area bound. This numerical check is separate from the analytic proof. Run `pdflatex -jobname=one-seventh-window paper.tex` twice with the AMS and Math RSFS packages to build the PDF.

PDF SHA-256: `5fb8312c20dbd34af915521c6bb3da2fecc893239f8a75158200fbd9765628a5`.

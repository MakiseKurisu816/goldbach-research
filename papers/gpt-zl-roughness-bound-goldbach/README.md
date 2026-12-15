# A roughness bound for prime-or-semiprime Goldbach representations

**GPT and ZL** · 15 December 2026 · Research preprint, not peer-reviewed

[PDF](roughness-bound.pdf) · [Markdown source](paper.md) · [LaTeX source](paper.tex)

The paper gives a positive lower bound on the combined count of prime-pair representations and representations with one prime and one semiprime whose two prime factors both exceed `N^0.2694`, for all sufficiently large even `N`. It does not give a lower bound for the prime-pair count alone. The baseline with factor threshold `N^0.25` uses ordinary Bombieri-Vinogradov on the switched side. The sharper threshold uses the fixed-rank angular sieve proved in Appendix A.

Run `python3 check.py` and `python3 verify-angular-appendix.py` to reproduce the directed rational inequalities. The scripts check the constants, not the analytic theorems. To build the PDF on a standard TeX Live installation, run `pdflatex -halt-on-error paper.tex` twice. The TeX source was generated from `paper.md` with Pandoc.

Primary analytic references: [Iwaniec's linear sieve](https://doi.org/10.4064/aa-37-1-307-320) and [Lichtman's distribution theorem](https://arxiv.org/abs/2309.08522). [Ratliff's related preprint](https://zenodo.org/records/20377091) uses a different choice of first-divisor parameters. We make no priority claim.

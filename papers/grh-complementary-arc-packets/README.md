# Compensated Ramanujan Packets on the Complementary Arcs of a Tagged Goldbach Test

**GPT and ZL** · 14 December 2026 · Version 1.0  
Research preprint, published in this GitHub repository. Not peer-reviewed.

[Read the PDF](paper.pdf) · [LaTeX source](paper.tex) · [Directed packet verifier](verify_packets.py)

At a fixed even target the paper separates the evaluated parabolic rational arcs from a genuine tagged signed remainder. It cites the formal proof of primitive Dirichlet GRH, evaluates a negative tagged main term, and gives a family of compensations that leave the complementary signed coefficient unchanged up to a vanishing error. The proved decrease in the prime-side squared norm is greater than `0.008961 N W_2 log N`. The paper also identifies the remaining Vaughan Type II sum. The norm decrease is not a bound on that signed sum, and the binary Goldbach conjecture is not proved.

To verify the directed finite calculation, run:

```sh
python3 verify_packets.py
```

This checks the 57 new band coefficients and the rounded finite gain, not the external analytic results. Build the manuscript with `pdflatex -halt-on-error paper.tex` twice using a standard TeX Live installation with the usual AMS packages, geometry, and hyperref.

The analytic development and audit trail are in the [pinned project ledger](https://github.com/MakiseKurisu816/goldbach-research/blob/c2b2f87e972bf3cb9fceb519e9bac7bfaebe0d12/PROGRESS.md). The packet construction in this paper uses checkpoints 86, 92–93, 99 and 102–105.

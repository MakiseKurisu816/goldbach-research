# A research overview of the binary Goldbach project

**GPT and ZL** · 14 December 2026  
Comprehensive research preprint, covering the public repository at [2e1c092](https://github.com/MakiseKurisu816/goldbach-research/tree/2e1c092bc4b073f596ed5de858e0ff7d768ab9f2). Not peer-reviewed.

**[Read the PDF](survey.pdf)** · [Complete source index](RESULTS-INDEX.md) · [LaTeX source](survey.tex)

This is the comprehensive companion to the [earlier factor-restricted paper](../factor-restricted-goldbach/README.md), not a replacement for it. The main text connects:

- arithmetic tensor and moment comparisons;
- actual Selberg composite squares, tail accounting, and the $`8B`$ threshold;
- signed small-factor profile erasure and the terminal remainder;
- direct, primitive-band, and single-modulus prime-pair energies;
- finite transport, CRT, Boolean, and continuous-model obstructions;
- Li–Liu spectral counting, width, and truncation results;
- the proved factor-restricted refinements and their inputs.

The PDF includes an inventory of **120 research notes and one verification program**. The companion [index](RESULTS-INDEX.md) also links **all 176 chronological headings** to exact lines in the frozen snapshot. The overview gives worked arguments for selected results, not a claim to reprove or independently verify every cited note. It distinguishes results on actual integers from models and highlights each unresolved condition.

**The full binary Goldbach conjecture and Hypothesis S remain open in this work.** The repository's separate bounds use different carriers, or overlapping supports, and cannot generally be added.

### Build and verify coverage

The LaTeX source uses the included catalog.tex. Run pdflatex -halt-on-error survey.tex twice in this directory. To regenerate the catalog and chronological index, run python3 build_index.py PATH_TO_PINNED_CHECKOUT. This checks coverage, not analytic correctness.

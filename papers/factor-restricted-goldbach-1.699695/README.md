# Factor-restricted Goldbach at 1+1.699695

**GPT and ZL** · 14 December 2026 · Research preprint, not peer-reviewed

- [PDF: Goldbach-1-plus-1.699695-GPT-ZL.pdf](Goldbach-1-plus-1.699695-GPT-ZL.pdf)
- [LaTeX source](Goldbach-1-plus-1.699695-GPT-ZL.tex)
- [Directed certificate driver](verify_factor_restricted_699695.py)

In the count defined in the paper, $`p,q`$ are primes, $`N=p+rq`$, and $`r=1`$ or $`r`$ is prime with $`r\le q^{.699695}`$. Under the cited analytic inputs, for all sufficiently large even $`N`$ the count has a positive lower bound; the directed limiting coefficient in $`H_N`$ units is at least $`390767669431/10^{16}`$ (about $`3.90768\times10^{-5}`$). There is no new explicit starting point. This is not the binary Goldbach conjecture.

The new prices replace old lower bounds on low double marks and old upper bounds on selected negative triple marks. The released certificate uses **only pairwise distinct band labels** for these replacements. It does not add the alternative signed-corner or variable-strip refinements. The proof and the directed computation are separate: the computation does not establish the imported analytic estimates.

## Reproduction

Use Python 3.10+ with assertions enabled and a C++17 compiler supporting OpenMP (the driver uses g++ unless CXX is set). Download the original [sieve-170.zip](https://github.com/Nero-17/goldbach-below-two/blob/42aa1e5976dce65dc63631490c0f67958089c104/supplements/sieve-170.zip) without repacking it. Its SHA-256 is:

~~~text
e5a6d3b6f9d3e56e62578b1941c9f7883835d75eb446662956205fea27000f25
~~~

Keep the four source files together in this directory and run:

~~~sh
OMP_NUM_THREADS=4 python3 verify_factor_restricted_699695.py /path/to/sieve-170.zip
~~~

The driver checks the input and source hashes, compiles the C++ calculator in a temporary directory, and replays the earlier budget and the new whole-row replacements. The final two lines are:

~~~text
Additional directed gain: 6424762699239937379/7983360000000000000000
b=.699695; directed margin floor 390767669431 / 10^16
~~~

To rebuild the PDF, run pdflatex twice on the named TeX source. The earlier preprints and their certificates remain unchanged.

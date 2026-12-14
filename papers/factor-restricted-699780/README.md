# Joint pair weights in a factor-restricted Goldbach sieve

**GPT and ZL** · 14 December 2026 · Research preprint, not peer-reviewed

[Read the paper](paper.pdf) · [LaTeX source](paper.tex) · [Run the finite check](check.py)

Using the signed sieve and angular estimates specified in Section 2, the paper derives
$`D_{.699780}(N)>2.18947\cdot10^{-6} H_N`$ for all sufficiently large even $`N`$. Here $`D_b`$ counts primes $`p`$ with $`N=p+rq`$, where $`q`$ is prime and $`r=1`$ or a prime at most $`q^b`$.

The joint positive-part inequality charges multiple marked pairs on the same factorization without reusing an earlier penalty. The signed computation stays at $`b=.7`$; a separate upper sieve pays for the lost prime triples. This is **not** a proof of binary Goldbach, an explicit new starting point, or an all-even bound at the new exponent. The [earlier paper](../factor-restricted-goldbach/) is unchanged.

**Follow-up:** [ordered pair pricing at $`b=.699775`$](ordered-699775/) gives a smaller certified exponent under the same analytic inputs. The original PDF and checker below remain unchanged.

**Latest follow-up:** [ordered pair pricing at b = .69977481](ordered-69977481/) tightens the exponent further at the same fixed strip level.

## Reproduction

Use Python 3.10 or newer with assertions enabled. Download [the original sieve-170.zip](https://github.com/Nero-17/goldbach-below-two/blob/42aa1e5976dce65dc63631490c0f67958089c104/supplements/sieve-170.zip) without unzipping or repacking it.

From this directory in a checkout, run:

```sh
python3 check.py /path/to/sieve-170.zip
```

The checker expects four programs from the [pinned directory](https://github.com/MakiseKurisu816/goldbach-research/tree/c2b2f87e972bf3cb9fceb519e9bac7bfaebe0d12/papers/factor-restricted-goldbach) in the neighboring `factor-restricted-goldbach` directory. To use another local copy, pass that directory as the second argument. Keep the following files together with their original LF line endings:

- `verify_reweighted_699970.py`
- `verify_repriced_699900.py`
- `verify_coarse_refinement_699876.py`
- `verify_joint_direct_subrows.py`

All four file hashes are checked before execution. The archive SHA-256 is `e5a6d3b6f9d3e56e62578b1941c9f7883835d75eb446662956205fea27000f25`. The checker reads data from the archive without executing any archived code. It recomputes the earlier fixed-boundary margin, the complete-row gains and fees, and the seven joint family entries. Its last line should be:

```text
Verified joint lower floor: 21894702819 / 10^16 > 2.18947e-6
```

The separate “restricted ceiling” printed by the last program is not used in the theorem. The finite replay does not validate the analytic estimates imported from [Guo et al.](https://arxiv.org/abs/2612.04463v1) or control the new asymptotic errors at a specified integer.

To build the PDF with TeX Live, run `pdflatex -halt-on-error paper.tex` twice.


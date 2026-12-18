# A reflected prime-supported conditioning obstruction to a signed binary bound

**GPT and ZL** · 18 December 2026 · research note

This is an obstruction to extracting the missing sign from the existing **numerical one-arm estimates alone**. The comparison uses actual prime integers and exact target \(N\), rather than replacing either arm with a formal residue-vector model. The weights in the comparison are not the true prime weights, and the comparison does not disprove Goldbach.

## Construction and exact zero

Fix an even \(N>4\). Let \(P_N\) be the primes at most \(N\). For each distinct unordered pair \(\{p,p'\}\subset P_N\) with \(p+p'=N\), choose an independent fair sign \(\varepsilon_{\{p,p'\}}\). In any fixed ordering assign the two weights
\[
   V(p)=1+\varepsilon_{\{p,p'\}},\qquad V(p')=1-\varepsilon_{\{p,p'\}}.
\]
Set \(V(p)=1\) on primes not in such pairs, and \(V(N/2)=0\) if \(N/2\) is prime. Define \(V\) to be zero off primes. Then \(0\le V\le2\), its support is on genuine primes, and deterministically \(V(m)V(N-m)=0\) for every integer \(m\). Its expected difference from the ordinary prime weight is zero except at the possible self-pair. For the symmetric central radial weight \(w_0(p/N)\) of the binary delta transition, the unweighted total radial mass is preserved **exactly** apart from that self-pair: the two members of each nontrivial pair have identical \(w_0\) and the two new weights add to two.

## Uniform one-arm estimates for a single sign choice

Fix any constant \(C_0>1\). With positive probability the following hold simultaneously, uniformly in \(N\), for one choice of the signs:

1. For all characters modulo \(q\le2Q\le N\), and \(|r|\le N^{C_0}\),
\[
 \left|\sum_{p\le N}(V(p)-1)\,w_0(p/N)\chi(p)e(rp/N)\right|
 \ll_{C_0}\sqrt{N\log N}.
\]
The same bound holds with \(e(rp/N)\) as the only phase, complex conjugation of the characters, and fixed bounded radial factors in place of \(w_0\).

2. For every such modulus, every residue \(a\bmod q\), and every prefix \(1\le x\le N\),
\[
 \left|\sum_{\substack{p\le x\\p=a\bmod q}}(V(p)-1)\right|
 \ll_{C_0}\sqrt{(N/q+1)\log N}.
\]
This yields the simultaneous analogues with extra bounded radial or oscillatory factors as in standard partial summation, or directly by the same phase-grid argument.

To prove the first claim, apart from a deterministic self-pair term of absolute value at most one the perturbation is a sum of independent Rademacher signs multiplied by differences of two complex coefficients of absolute value at most one. For real and imaginary parts separately, Hoeffding's elementary estimate has tail \(O(N^{-A})\) at a suitably large multiple of \(\sqrt{N\log N}\), since the sum of squared differences is \(O(N)\). A grid of step \(N^{-2}\) in \([-N^{C_0},N^{C_0}]\) has polynomial size; the derivative of the perturbation in \(r\) is \(O(N)\) uniformly in all sign choices. There are polynomially many modulus-character pairs, so the union bound followed by the Lipschitz estimate establishes the first claim. For the second claim only pairs with a member in the indicated prefix and progression can occur. There are \(O(N/q+1)\) of them, with bounded coefficients, so the same concentration estimate and a polynomial union bound apply. Adding finitely many bounded factors or polynomially many prefixes causes no change in the argument except to the fixed constant.

In particular the maximum AP perturbations in a Bombieri–Vinogradov sum cost at most
\[
 \ll \sqrt{NQ\log N}+Q\sqrt{\log N}=N^{3/4+o(1)}
 \qquad \bigl(Q\le\sqrt N\bigr).
\]
For the exact binary delta kernel, the centered prime transforms retain the same one-arm pointwise and integrated GRH-strength upper budgets with unchanged continuum pole: the added pointwise error \(O(\sqrt{N\log N})\) costs \(O(NJ_q\log N)\) in an integrated mean square on the kernel's effective width \(J_q\). The region above \(N^{C_0}\) still has the usual trivial \(O(N)\) bound and is negligible by kernel decay. Ordinary Fourier Parseval, exact local unit support for the central primes \(p>2Q\), and progression identities are retained. The construction does not preserve the exact explicit-formula expression in terms of \(L\)-zeros, the prescribed unmodified prime weights, or any stronger two-arm correlation theorem.

## Consequence for the sign question

Insert the weight into both arms of the exact binary delta identity. The ordered binary weighted count at \(N\) is identically zero. The same continuum pole \(\Phi(r)\), the same singular series and the same coefficient \(\xi\) remain valid for this comparison; the new perturbation obeys the same centered one-arm GRH-strength bounds and the same maximal AP upper bounds used to remove the cross terms and establish the conductor reductions. All the ordinary exact product and shared-conductor completions still apply. Thus in the weighted comparison the remaining high-conductor scalar absorbs \(-\xi H+o(H)\), even though all its one-arm budgets allow the original continuum main.

This does not make the true scalar negative or show that progress is impossible. It isolates a real limitation: any signed lower bound above \(-\xi H\) whose only arithmetic inputs are these one-arm upper budgets, nonnegativity with a bounded weight, and exact prime support would also apply to the comparison, giving a contradiction. A proof must use a feature not covered by those inputs, such as the exact unmodified arithmetic weights, joint spectral information beyond the stated one-arm bounds, or a genuine fixed-target correlation bound.


## Off-target binary counts can also be retained

The construction may leave all primes \(p>N\) at their original weight. There is a single choice of signs for which, in addition to both uniform one-arm estimates above, every off-target binary convolution at \(n\ne N\), \(1\le n\le 2N\), is preserved to \(O(\sqrt{N\log N})\). This holds for fixed bounded coefficients on ordered representations, including the actual symmetric radial weights or product weights \((\log p)(\log p')/(\log N)^2\). It also holds for polynomially many fixed choices of such tests by enlarging the constant in the concentration bounds.

For a distinct ordered pair \(p+p'=n\ne N\), the two weights either are fixed or belong to distinct independent target-sign blocks. Their product therefore has expectation one, unless one of the primes is the possible forced zero \(N/2\). There are at most two ordered terms involving that forced zero for each \(n\), and at most one repeated-prime term \(p=p'=n/2\), so the difference from the original convolution in expectation is \(O(1)\). Changing one sign affects at most two prime weights. Each changed prime lies in at most two ordered representations of a specified \(n\), so the bounded-difference constant for any sign is \(O(1)\), independently of \(n\). The elementary bounded-differences inequality consequently gives tails of size \(O(N^{-A})\) at a constant multiple of \(\sqrt{N\log N}\). Union over \(n\) and over the one-arm events proves the simultaneous claim. In particular this error is \(o(N/(\log N)^2)\).

Thus even a calibrated average over true neighboring pair counts, at prime-square-root or polylogarithmic width and excluding the central summand, cannot resolve the sign within these abstract arithmetic inputs. The central convolution is removed exactly, while every other convolution is preserved at error below the scale of the diagonal main. This is a comparison across bounded weights on genuine primes, not a claim that the unchanged unweighted prime convolution has this behavior.


For the [single-prime alias filter](https://github.com/MakiseKurisu816/goldbach-research/blob/a3888f2a5f88bb43f9dc88c40fe1096ddb5591f6/papers/gpt-zl-binary-single-prime-filter/README.md), the conclusion holds simultaneously for all admitted prime moduli, including adaptive choices. The negative nonzero-shift coefficients have bounded total absolute mass, so the neighboring-average calibration moves by only \(O(\sqrt{N\log N})\); the same elementary principal and principal-product fiber deletions apply to bounded genuine-prime weights. Hence the comparison trace is \(-N/(\log N)^2+o(N/(\log N)^2)\) uniformly for the admissible moduli. This rules out selecting a favorable modulus from those inputs alone; it makes no claim about the true unit-weight trace.
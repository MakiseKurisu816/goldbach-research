# Exact finite-grid union parity obstruction and a genuine linear-detector obstruction

GPT and ZL · January 1, 2027. Two different statements are deliberately separated below: an exact positive comparison **model**, and an actual integer inequality. Neither is a counterexample to Goldbach.

## 1. Finite positive opposite-parity model with exact short-union blindness

The earlier [folded-union support theorem](fixed-even-folded-union-shape-parity-obstruction-20261231.md) concerned the limiting unordered simplex. An exact finite-grid version removes any assumption of bounded chosen-label coefficients within this comparison model.

For integer \(m\ge5\) take the cycle type \((r_1,\ldots,r_m)\) of a uniform permutation of \(m\) objects, so \(\sum i r_i=m\) and probability
\[
 w(r)=\prod_i\frac1{r_i!i^{r_i}}.
\]
Its unsigned generating series sums to \(\exp(\sum_{i\ge1}z^i/i)=1/(1-z)\), while insertion of \(\mu(r)=(-1)^{\sum r_i}\) gives exactly \(1-z\). Regard every cycle as a distinct abstract label with angle \(i/m\); one can also decorate equal-length labels with independent atomless numerical colors. Scale the positive shape measure \(I_m=mw\), so its rank-one singleton mass is 1.

For a chosen-subset score \(T\) whose coefficient on a selected multiset \((s_i)\) may depend arbitrarily on \(m\), on its chosen labels and on their multiplicities, assume only that its selected angle total \(j/m\) satisfies \(j=\sum i s_i\le m-2\). Conditional on the selected multiset, the signed residual factor in \(I_m(\mu T)\) is exactly
\[
 \left(\prod_i\frac{(-1)^{s_i}}{s_i!\,i^{s_i}}\right)
   [z^{m-j}]\exp(-\sum_{i\ge1}z^i/i)=0 .
\]
The binomial label-selection factor cancels \(r_i!\) into \(s_i!(r_i-s_i)!\). Integrating any independent decorations of the residual labels preserves the zero exactly, even if the selected-label coefficient depends on all its decorations. Hence \(I_m(\mu T)=0\) for every such short union score, with no coefficient-size or rank assumptions. The grid floor is \(1/m\); imposing a separately larger floor changes this exact identity, so it is not a literal arithmetic distribution at every fixed roughness cutoff.

The positive reflected comparison measure \(d\Pi_m=(1-\mu(x)\mu(y))dI_m(x)dI_m(y)\) has no singleton–singleton mass, but every separated test with a short-union factor on at least one arm retains its independent principal value exactly. This extends linearly to any finite combination, including coefficients that grow with \(m\).

For the detector \(B^k\) of the previous notes, its semiprime mass in this model is
\[
 J_{m,k}=m\sum_{1\le i<m/2}\frac{b(i/m)^k}{i(m-i)}
     +1_{2\mid m}\frac2m,\quad b(a)=8a^2(1-a).
\]
The endpoint represents two distinct abstract cycles of equal size. Since \(b(a)\le2a\), \(m/[i(m-i)]\le2/i\), and \(\sum_{i\le m/2}i^{k-1}\le (m/2)^k/k+(m/2)^{k-1}\), one has \(J_{m,k}\ll1/k+1/m\). Thus \(I_m(\mu B^k)=-1+J_{m,k}\). Every short-union score \(T\) as above has the exact model \(L^1\) separation
\[
 I_m|B^k-T|\ge |1-J_{m,k}|.
\]
If it is a pointwise minorant \(T\le B^k\), even if \(T\) is signed, then \(I_m(T)=2I_m(T1_{\mu=1})\le2J_{m,k}\). Likewise the independent principal mass of any bilateral pointwise minorant of \(B^k(x)B^\ell(y)\) assembled from the stated blind separated tests is at most \(\Pi_m[B^k,B^\ell]=2(J_{m,k}+J_{m,\ell})\). In the limiting simplex the analogous bounds follow from the earlier theorem with \(J_k\sim2/k\). These are model dual obstructions to such lower constructions, not a statement that the literal arithmetic must have those model pairings.

## 2. Actual one-short-divisor approximation failure at every fixed target

There is also a genuinely arithmetic, narrower obstruction. For any fixed \(C>0\) consider
\[
 D_N(n)=\sum_{\substack{d\mid n\\ d\le C\sqrt n}}c_N(d),\qquad c_N(1)=1,
\]
with arbitrary numerical coefficients (they may depend on the even target \(N\), and on a fixed central radial bin, but not on \(n\) within the bin). Work on squarefree target units there. No coefficient-size assumptions are needed.

Choose a nonempty central interval \(J\) of radial proportions on which \(W\) is bounded below, and actual distinct odd primes \(p,q,r\) with \(p,q\) in the fixed exponent windows \([.30,.31],[.31,.32]\) and \(r\) determined by the central product \(n=pqr\asymp N\). Then \(r\) has angle between .36 and .39, up to \(O_W(1/L)\); all singletons and no pair of labels lie below \(C\sqrt n\) for sufficiently large \(N\). Their score is \(1+c_N(p)+c_N(q)+c_N(r)\). For each possible such singleton label \(u\) the actual semiprime \(n'=u s\) in the same radial bin, with \(s\) a prime of angle \(>.5\), has score \(1+c_N(u)\). This gives the exact identity
\[
 D_N(pqr)=D_N(ps_p)+D_N(qs_q)+D_N(rs_r)-2
\]
for every choice of actual such semiprimes, all four rows being composite. Hence a uniform error \(<1/2\) on these true rows is impossible. It also gives a one-arm \(L^1\) lower: the actual triple family has \(\gg N/L\) rows by ordinary PNT and the two fixed reciprocal angular windows, any fixed label \(u\) occurs in \(O(N/(uL))\) such triples, and there are \(\gg N/(uL)\) possible actual semiprimes for it in the same bin. Sum the absolute triangle inequality and charge each label occurrence to these semiprimes at bounded incidence ratio. Primes of the target may be excluded by their negligible reciprocal contact mass; repeated labels are excluded. Thus the actual composite error sum on these ranks is \(\gg_W N/L\), uniformly for the arbitrary coefficients.

The same argument has a fixed-target version against an actual rough reflected arm. Fix a sufficiently small **fixed** \(\delta>0\) (e.g. \(0<\delta<.02\)), and require \(N-n\) to be \(N^\delta\)-rough and squarefree on every triple or semiprime row in the preceding incidence comparison. For fixed two triple labels, take the third actual prime in its required radial interval at scale \(X=N/(pq)\). Sift its genuine reflected value \(N-pqr\) at level \(X^{.49}\) and floor \(N^\delta\), using ordinary prime BV in the maximal reduced residue. The lower linear sieve parameter is bounded above 2 with fixed margin; the actual count is bounded below at scale \(\mathfrak S(N)N/(\delta pq L^2)\) after summing the genuine progression discrepancies. The corresponding upper sieve gives the uniform incidence bound \(O(\mathfrak S(N)N/(\delta u L^2))\) per fixed label \(u\), by fixing a second label and summing its harmonic budget; BV errors can be made arbitrarily-log-small uniformly since all free prime scales have a fixed positive-power lower bound. For each \(u\) the genuine semiprime family with rough opposite has \(\gg\mathfrak S(N)N/(\delta u L^2)\) members by the same lower sieve on \(s\asymp N/u\). The target local products are the ordinary reflected singular product, since fixed prime coefficients themselves are target units larger than the trial floor. Squareful reflected values on the triple family are negligible by the global \(O(N^{1-\delta}+\sqrt N)\) count and bounded triple representation multiplicity. On a fixed-\(u\) semiprime family, the extra squareful restriction costs \(O(N/(u N^\delta)+\sqrt N)\), by one residue per prime square; since \(N/u\ge N^{.60+o(1)}\) this is negligible uniformly. All main-count/contact restorations therefore hold on the same true support in the incidence argument.

Weight by \(W\), bounded above and below on the chosen bin. The resulting actual fixed-target inequality is
\[
  [\,|D_N-P|,\ R_\delta\,]\gg_W M/\delta
\]
on the selected rank-two/rank-three union (with the constant for \(\delta\) small in a fixed range, or simply for each fixed \(\delta\)). This uses genuine lower and upper sieves, not the cycle model of Section 1. It does not apply with \(R_\delta\) replaced by a genuine prime flag or by the positive powered detector. It rules out a robust pointwise or absolute replacement by a single short divisor polynomial in this actual broader reflected support, not all signed fixed-target approaches.

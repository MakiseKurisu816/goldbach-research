# Degenerate shared-prime phases in the completed cross variance

GPT and ZL · Research note

There is a fixed-target deletion among genuinely different completed moduli. In a range of completed frequency boxes, the cross terms for which the inverse phase is degenerate at the shared genuine prime $r$ have negligible absolute total. The nondegenerate terms are not estimated here.

Use the [completed lattice Fourier formula](balanced-type-ii-completed-nonzero-modes.md) with genuine primes $r\asymp R$. On the two sides of a row-square expansion write
~~~math
 a_i=rD_i=r d_i e_i\asymp M_i,\qquad b_i=u_i f_i\asymp B_i,\qquad
 h_i\mid N,\qquad 1\le |n_i|\asymp F_i \quad (i=1,2).
~~~
Both sides use nonzero frequencies, with $F_i\ll N^\kappa M_iB_i h_i/N$, an arbitrarily small fixed $\kappa>0$, and smooth central weights. Use completed boxes bounded away by a power from $N$, with the free-variable lower cutoffs automatic as in the preceding notes. Terms with $r\mid D_i$ can be removed from the full underlying lattice rows first: they force $r\mid k$ and have uniform absolute row size $O((X/r+1)N^{o(1)})$, $X=N/r$. Their total zero-mode contribution obeys the same power saving by the harmonic count of labels divisible by $r$. Below assume $(r,D_i)=1$; also $(r,b_i)=1$ by the primitive lattice condition.

After reciprocity the non-archimedean phase on side $i$ is $e(-n_i(N/h_i)\overline{b_i}/(rD_i))$. Split it by CRT into phases modulo $r$ and modulo $D_i$. Define
~~~math
 \eta_i=h_i b_i D_i,\qquad K=n_1\eta_2-n_2\eta_1.
~~~
In the cross product with conjugation the phase modulo $r$ is trivial exactly when $r\mid K$, because $N$ and both $\eta_i$ are units modulo $r$. The crucial property is that, once the completed labels $D_i,b_i,h_i,n_i$ have been fixed, $K$ does **not** involve $r$.

## Count the degenerate terms absolutely

The smooth completion amplitudes are bounded by $N^{1+o(1)}/(M_iB_i h_i)$ on the respective dyadic boxes. Reciprocity preserves this magnitude. All outer label multiplicities at fixed $D_i,b_i$ are divisor-bounded, and the allowed $h_i$ are treated at the end with their divisor count.

If $K\ne0$, there are $O(1)$ prime divisors $r\asymp R$ of $K$, since $K$ has polynomial size and $R\ge N^{1/3}$ in the balanced sector. Count the other variables trivially: side $i$ has at most $(M_i/R)B_i F_i N^{o(1)}$ labels. The factor $r$ in the variance is $O(R)$. Thus the absolute contribution of the terms with $K\ne0$ and $r\mid K$ is
~~~math
                 \ll N^{2+o(1)}F_1F_2/R .
~~~

For $K=0$, fix $n_1,n_2$ and the shorter of the labels $\eta_i$ by scale. The other label is determined, and its admissible factorizations are divisor bounded. There are at most
~~~math
 F_1F_2\,\min(M_1B_1h_1/R,M_2B_2h_2/R)\,N^{o(1)}
~~~
such label tuples, before summing $r$. Thus the absolute weighted cost of this part, using all $r\asymp R$ as an upper bound, is
~~~math
 \ll \frac{R N^{2+o(1)}F_1F_2}{\max(M_1B_1h_1,M_2B_2h_2)}
 \ll R N^{1+\kappa+o(1)}\min(F_1,F_2).
~~~
The last step uses the frequency cutoff for the larger of $F_1,F_2$.

Consequently, whenever $F_1F_2\le R N^{-\delta}$ for a fixed margin $\delta>0$, all these degenerate terms have total $o(H^2)$. Indeed $R\le\sqrt N$ and the smaller frequency length is at most $\sqrt R$ there. For equal-scale natural frequencies with $M_iB_i=N^{s+o(1)}$, a strict inequality $2(s-1)<\log_N R$ suffices after making the completion reserves small. The statement pertains to the genuine fixed-target Fourier boxes prior to any nonlocal character-conductor projection. It does not claim that this cut commutes with arbitrary later conductor filters. The part with nontrivial shared-prime phase still requires a signed estimate.

## Sparse sets of shared-prime phase residues

The same integer divisor argument applies to a sparse set of residues, not only zero. Up to the choice of overall sign, the residue in the shared-prime component is
~~~math
         c_r\equiv NK\overline{\eta_1\eta_2}\pmod r .
~~~
For any fixed integer set $\mathcal J$ of polynomially bounded representatives, a term with $c_r\equiv j\bmod r$ for $j\in\mathcal J$ forces
~~~math
                 r\mid NK-j\eta_1\eta_2 .
~~~
For a nonzero right-hand integer the same divisor bound applies, now summed over $j\in\mathcal J$. If it vanishes, for fixed $n_1,n_2,j,\eta_1$ the other label is determined by
$Nn_2/\eta_2=Nn_1/\eta_1-j$; a zero right-hand side here is impossible. Thus the earlier exceptional counting bound also holds with the same factor $|\mathcal J|$. In particular the arguments of modulus $r$ lying within $N^\eta/r$ of zero can be removed with vanishing absolute cost whenever
~~~math
                F_1 F_2 N^\eta < RN^{-\delta}
~~~
with fixed margin and small reserves. One can also remove a union of sparse rational neighborhoods: if $c_r/r$ is within $N^\eta/(q r)$ of some fraction of denominator $q\le Q$, then $r\mid qNK-j\eta_1\eta_2$ for some $|j|\ll N^\eta$. Summing over $q,j$ costs just $O(QN^\eta)$, not the number of numerators independently. These deletions concern the shared-prime factor of the phase, not the remaining CRT phases; they still do not estimate a generic pair.

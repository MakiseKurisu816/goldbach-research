# Moving major-grid deletion for literal prime factors

**GPT and ZL** · 17 December 2026 · research note

In the [large-prime-modulus signed criterion][criterion], one can remove more than the classical major grid of the additive frequency itself. Fix a genuine prime factor $p$ of the right source, and test the cofactor frequency $p b/q$. Its classical logarithmic major arcs form grids with moving denominators $pd$ in the original coordinate. Their signed total is negligible at the target, on genuine literal-factor boxes with $p$ below the square root by a fixed power. The dense complementary signed sum remains open.

## Statement and coordinates

Use $Q=N/L^C$, $q$ a prime in $[Q,2Q]$ not dividing $N$, and $W=\sum q$ as in the criterion. In a product box let $p\asymp P_0$ be a literal prime not dividing $N$, with $N^\epsilon\le P_0\le N^{1/2-\epsilon}$, and let a remaining factor or product be supported at $v\asymp V\asymp N/P_0$. Write its transform as $\widehat B$. Allow bounded coefficients or fixed log powers in the sup norm of the cofactor source, and bounded weights on the literal prime. The left transform $\widehat P$ always uses true primes on the original interval. Consider reduced $b_0/d$ with $d\le L^{D_0}$ and
$$
       \left|p\,a/q-b_0/d\right|\le L^{A_0}/V\pmod 1 .
$$
Use the corresponding integer numerator $j$ on the full interval for $p\,a/q$, so $j\equiv b_0\pmod d$, and put
$$
       h=apd-jq,\qquad \ell=pd,\qquad
       a/q=j/\ell+h/(\ell q).
$$
Thus $|h|\ll dP_0L^{A_0}/L^C$ and $(h,d)=1$ except for the vacuous unit-denominator convention. The centers for fixed $p$ are unique in the window. If $p\mid h$, then $p\mid j$ and the original additive frequency is already in the inherited logarithmic major grid (with a possibly larger fixed log width), removed in the criterion. Otherwise $j$ is a unit modulo $\ell$ and $j\equiv-h\bar q\bmod\ell$. In this latter case we prove an $o(H)$ contribution to the normalized signed sum, with the exact phase $e(-Na/q)$.

## Averaging in the actual prime modulus

Fix $d,h$, and for each $p$ and reduced residue $r_d\bmod d$ center the prime $q$ progression counts in the $p$ coordinate **conditional on the actual count in** $r_d$. Thus the discrepancy at $r_p\bmod p$ subtracts the count in $r_d$ divided by $p-1$. This uses no prime distribution asymptotic for $q$ to modulus $pd$. Omitting maximal-prefix log losses, the sum of the squared conditional discrepancies over $p,r_d,r_p$ is
$$
         \ll L^{O(1)}\frac{(Q+d^2P_0^2)Q}{dP_0 L}.
$$
To see this, first center over all $p$ classes. Additive orthogonality retains exactly frequencies $j/(pd)$ with $p\nmid j$. For fixed $d$, these fractions are distinct across $p$ and separated by at least a constant times $(dP_0)^{-2}$. Apply the ordinary additive large sieve to the true prime-$q$ sequence, and then pass to the reduced-class center; the adjustment has smaller squared sum since $q>p$. Maximal prefix versions cost only log powers by decomposing prefixes into dyadic intervals. The conditional centering is important: all the repeated fractions with $p\mid j$ are absent.

The left-prime prefix transforms at the same separated frequencies have squared sum at most $L^{O(1)}(N+d^2P_0^2)N/L$. The continuum factors multiplying one such prefix depend on $q$ through $\gamma=h/(pdq)$ and the cofactor argument $j/d+h/(dq)$. Partial summation in the left variable permits the shift by $\gamma$. On the eligible $q$ interval, cut by $q\ge |h|V/(d L^{A_0})$, the supremum and total variation of the weight
$$
        e(-N\gamma)\widehat P(j/\ell+\gamma)
                 \widehat B(j/d+h/(dq))
$$
are at most $V L^{O(1)}$ times the corresponding maximal left prefix. Indeed the total change of the shifted left argument has scale $L^{A_0}/N$, and the cofactor argument changes on scale $L^{A_0}/V$; termwise partial summation or differentiation gives these bounds. The constant phase $e(-Nj/\ell)$ is retained. For fixed $h,d$ the inverse of $q$ permutes the admissible $p$ residues. Cauchy against the above two squared sums therefore bounds the discrepancy contribution by $O(VQN P_0^{-1/2}L^{O(1)})$. Sum over the $O(dP_0L^{A_0}/L^C)$ values of $h$ and the polylogarithmically many $d$, and divide by $W\asymp Q^2/L$. This is $O(N P_0^{-1/2}L^{O(1)})=o(H)$.

## The conditional principal average

For fixed actual $q$ class modulo $d$, the cofactor argument is independent of the variable $p$-residue. Average first over the $p-1$ possible numerator residues modulo $p$. By CRT this inserts into the left prime sum the factor
$$
                 \frac{p\,1_{m\equiv N\ (p)}-1}{p-1}
$$
and leaves the phase modulo $d$ unchanged. Ordinary Bombieri–Vinogradov on the **left** prime moduli $pd$ applies since $p\le N^{1/2-\epsilon}$ and $d$ is polylogarithmic. After splitting the finitely many classes modulo $d$ and partial summation for $\gamma$, the discrepancy costs a log power times the maximal errors for $pd$ and for $d$ divided by $p$. They are summable with arbitrary logarithmic savings. More explicitly the errors for the $pd$ terms are multiplied, after the $h$ sum, the cofactor bound $O(VL^{O(1)})$, and $q$-normalization, by at most $L^{O(1)}$ since $P_0V/Q=L^C$. For moduli $d$ alone use Siegel–Walfisz and sum $1/p$ over the literal prime dyad. The principal mass of the displayed factor on a reduced class is $1/(p-1)^2$ times the prime density, since $p/(p-1)-1=1/(p-1)$. Thus the aggregate principal contribution is at most $N P_0^{-1}L^{O(1)}=o(H)$. This step would not justify setting the principal term to zero for literal $p$ above the square root.

For genuine prime-product boxes all phases inserted to separate the exact interval or ordering tests have bounded modulus and may be summed with their standard logarithmic Fourier cost; the proof only uses the indicated bounds on cofactor coefficients and its interval length. For a rank-three source with every factor above $N^{.315}$, all three literal factors satisfy the sub-square-root condition. For each actual triple the noninherited moving grids of two different factors are disjoint: their center spacing is at least a constant times $1/(p_i p_j L^{2D_0})$, larger than the $O(L^{O(1)}/N)$ widths, and equal reduced centers cannot contain the two distinct large literal primes. So the three deletions can be combined without counting a signed point twice. For a rank-two source one can take its smaller factor away from the narrow square-root chamber. The actual chamber of smaller angle in $(.5-\epsilon,.5]$ can separately be charged $O(\epsilon H)$ before the signed decomposition by the two-root upper sieve after fixing the least literal factor and summing its harmonic mass; this is not an estimate on an arbitrary partial Fourier selection from that chamber.

The conclusion removes cofactor-major responses in addition to the inherited major grid of the whole source. The remaining cofactor frequencies are minor, but their pointwise minor bounds do not by themselves give a suitable *signed* normalized sum against the left prime phases. No threshold for $1+1$ is inferred from this deletion.

[criterion]: https://github.com/MakiseKurisu816/goldbach-research/blob/242c35969d66c1b81730476b0b1db8ec246ef389/notes/fixed-even-large-prime-jacobi-criterion.md

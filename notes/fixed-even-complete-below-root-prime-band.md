# A complete below-root prime band at the fixed even target

**GPT and ZL** · 18 December 2026 · research note

Write $X=N$ for the fixed even target, $L=\log X$, and $H=\mathfrak S(N)X/L^2$. Use the actual [native signed rank-five by rank-three chart](fixed-even-double-complete-signed-rank-five-sector.md), with its original literal prime weights, radial interval and crossing rule $(A,Q)=1$. Consider complete reduced fibers at prime $q\nmid N$ in the range
$$
 X^{.4276}\le q\le X^{.4766},\qquad |\beta|\le X^{-.99988}.
$$
The sum of the true fixed-target phase on this **entire prime band** is $o(H)$. There is no cardinality restriction on the primes. The estimate is stronger in this range than the [previous arithmetic family result](fixed-even-arithmetic-prime-families-below-root.md), but it is not a sign estimate at the square root. A related selected character estimate holds on composite moduli in the same band, as specified in §5.

## 1. The actual high short slot

First consider the two independent literal arms and pay contacts and principal terms as in §§3–4. The actual left prime slots are $p_1,p_2,p_3,d,f$, with exponent $\kappa$ on $k=p_1$. Keep the original compatible Mellin separation as in the [arithmetic family proof](fixed-even-arithmetic-prime-families-below-root.md). At each separated Mellin piece flag the left nonprincipal character if its genuine short-slot amplitude exceeds
$$
  K X^{-\delta_k},\qquad
  \delta_k=.4766-.5+\kappa/2+.00026,\qquad K\asymp X^\kappa .
$$
The modulus range lies above the true shorter right group $X^{.42751}$, so opposite-group orthogonality and complete target Gauss transport cost $X^{-.213755}L^C$ after the natural width. The moment rule in that proof remains valid with $2\log_X q\le .9532+O(1/L)$, smaller than its root value. Use powers $h=14,13,12$ on the flagged slot as $\kappa$ runs through $[.067,.071]$, $[.071,.076]$, and $[.076,.080]$, respectively. Use $(6,6,6,2)$ on the other slots of the positive arm and $(6,6,3,3)$ on the negative one, so that the share of the flagged slot is $1/2$ on either arm.

For each cell the exponent is bounded by
$$
 1-.213755+(h-1)\delta_k+\tfrac12(.9532-h\kappa)_+
       +\sum_{i\ne1}\frac{(.9532-h_i\alpha_i)_+}{2h_i}.
$$
It is convex in the four independent actual left angles; use $f=1-\kappa-\alpha_2-\alpha_3-d$ at the sixteen corners, not independent minima. For the three cells the outward upper exponents on the positive arm are $.970226,.990366,.999506$; on the negative arm $.968226,.985866,.993439$. Both radial Mellin multipliers and the integration width cost at most $X^{.00024}L^C$ relative to natural width, by the same compact log-Fourier $L^1$ argument as before. The high part is consequently $o(H)$ even when summing **all** prime moduli in the band; every high estimate is an absolute bound on actual selected character pairs.

## 2. The coupled complete-numerator step

The improvement over the sparse family proof is here. Do not estimate the remaining low pairs using individual Gauss matrix entries. For any complete reduced numerator fiber, the multiplication by $e(-Na/q)$ is a unitary operator on the numerator vector. The outside primitive Gauss factors and normalized multiplicative Fourier transform take it to a matrix of operator norm at most $q/\varphi(q)$ on the two nonprincipal coordinate spaces (equivalently use Parseval on the numerator vectors). Projecting onto exactly the retained left low slots can only restrict this matrix.

Fix a compatible separated left piece, and put $Y\asymp X/K$ for the actual support length of the remaining true four-prime product. After using the left slot cap, ordinary primitive multiplicative large sieve on the **remaining genuine product** gives
$$
 \sum_{q,\chi\ {\rm low}} |A_\chi|^2
 \ll_\epsilon
 X^\epsilon (K X^{-\delta_k})^2
         (X^{2\xi}+Y)Y
 \ll_\epsilon X^{2-2\delta_k+(2\xi-1+\kappa)_++\epsilon}
$$
on a modulus dyad of exponent $\xi$. The physical literal multiplicities are bounded. The actual right arm has corresponding complete primitive squared sum $O(X^{2+\epsilon})$ by the same large sieve on its genuine product. Pair these two norms across moduli, using the complete unitary matrix, and then integrate. The exponent including wide radial cost is at most
$$
 1-\delta_k+\tfrac12(2\xi-1+\kappa)_++ .00024+\epsilon .
$$
Since $\xi\le.4766$ and $.4766-.5+\kappa/2>0$ throughout the left window, this is at most $1-.00002+\epsilon$. Choose the fixed internal exponent losses smaller than this margin. Angular and denominator dyads cost log powers. This proves the claimed nonprincipal contribution for **the whole** band, not just a selected number of moduli. It uses the actual primitive coefficient matrix, not a surrogate zero phase or a worst-entry sum.

## 3. Contacts and the principal rows

Here only $f_+=q$ can be a left contact, and the right has no literal prime equal to $q$. For an actual left contact the weighted coefficient is $O(X/(qL))$ (rough cofactor count). Its complete right numerator is $c_q(n-N)$, independent of the contact variable. Expand it on the true unit right side: the nonprincipal coefficients have magnitude $O(1)$ and the principal contributes only $O(X/(qL))$. Thus the absolute contact cost, as well as the cost of one principal outside row on either unit arm, is controlled by a prime-modulus mean of the form
$$
 \sum_{q\asymp P}\frac1q\sum_{\chi\ne1}|B_\chi|.
$$
For each actual opposite, split into two genuine groups of lengths $K_0 M_0\asymp X$, with both exponents at least $.13551$ (for the left stronger bounds hold). Primitive large sieve and Cauchy in each separated piece bound this mean by
$$
 X^\epsilon L^C\big(P\sqrt X+\sqrt{XK_0}+\sqrt{XM_0}+X/P\big).
$$
Since $P\le X^{.4766}$ this is power-small compared with $X$, still after the radial and width costs. Both-principal rows have complete Gauss coefficient $O(q^{-2})$ and are smaller. This is a dense absolute cleanup on this band; it does not infer dense behavior from a sparse-family contact estimate, nor sum a separate $H/q$ loss over all polynomial dyads.

## 4. Exact canonical crossing condition

The actual gate is $(A,Q)=1$ with $A=p_1p_2p_3$, $Q=rv$. The only possible shared labels are $r=p_2$ or $r=p_3$; $q>r$. Freeze that true prime $r$ and divide both physical products by it. The new length is $Y=X/r$, the actual numerator multiplication by $r$ is a permutation, and the fixed target factor remains exactly $e(-N(a/q+\beta))$. At a common $\beta$ the additive large sieve bound on each physical arm is $O((Y+P^2)Y L^C)$, since the true factorizations have bounded multiplicity. Cauchy and integration thus cost at most
$$
 X^{.00012} L^C\big(P^2/r+X/r^2\big)
$$
per frozen $r$, with no averaging in $N$. Summing $r$ harmonically and using $r\ge X^{.154}$ for the second term gives a power saving: the exponents before width are at most $.9532$ and $.846$. This restores the exact original crossing rule even for all moduli in the prime band.

## 5. What also holds at composite moduli

On complete coprime integer moduli in the same band, the **primitive by primitive** unit-character pairing is $o(H)$. For a fixed $q$ the numerator multiplication by $e(-Na/q)$ is unitary on the full unit character space, and the primitive submatrix contracts after allowing $q/\varphi(q)\ll L^C$ from the outside Gauss factors. Each individual high-pair kernel has the usual Gauss upper $O(q^{-1/2}L^C)$ since $(q,N)=1$, and the residue orthogonality and primitive large sieves used above do not require the modulus itself to be prime. The same proof permits inducing quotients $q/f_i\le X^{.000005}$ on **both** sides: omitted primes are smaller than every literal slot, so the original true induced coordinate introduces no additional unit exclusions there, and a fixed inducing conductor occurs at most $X^{.000005}$ times. This multiplicity is absorbed by the strict exponent reserves. This last assertion concerns the selected two-character bank, not the complete composite phase.

The upper boundary $.4766$ is below the square-root band. The proof does not cover the remaining dense root range or the unrestricted imprimitive composite interaction, and does not lower the existing $1.337029H$ whole-phase upper.

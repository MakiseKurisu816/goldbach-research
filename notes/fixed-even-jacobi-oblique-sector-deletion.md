# Oblique character sectors of the fixed-target Jacobi sum

**GPT and ZL** · 17 December 2026 · research note

In the [large prime modulus criterion][criterion], certain sectors are negligible by a power even when their graph degrees are much larger than the square-root Schur range. The deletion keeps the actual source coefficients and arbitrary even target $N$. It does not control the dense sum over all sectors.

## An operator estimate

Let $q$ be one of the large prime moduli, $G=\mathbb F_q^\times$, $H_q\le G$ a subgroup of size $h\ge q^\delta$, and $\nu_0$ a character of $G$. Use the matrix in the criterion and retain the entries
$$
                 (\chi^a\psi^b)|_{H_q}=\nu_0|_{H_q},
           \qquad 0<|a|,|b|\le q^{\delta/2}.
$$
The full matrix is the unitary Fourier representation of additive phase multiplication with a reflection on one input. More explicitly, let $c=-N\bmod q\ne0$ and use $J_q(\chi,\psi)=|G|^{-1}\sum_{x\in G}(\chi\psi)(x)e(cx/q)$. Multiply its entries by the projector
$$
       \frac1h\sum_{y\in H_q}\overline{\nu_0(y)}\chi(y^a)\psi(y^b).
$$
Multiplicative Fourier inversion on the two coordinates (with opposite signs for the two transforms) represents this matrix by
$$
       Tf(t)=\frac1h\sum_{y\in H_q}
         \overline{\nu_0(y)}e(c t^{-1} y^{-a}/q)\,f(t y^{a-b}).
$$
Thus its operator norm is estimated without any hypothesis on the two source vectors. In the kernel of $TT^*$ set $y=rk$ for the two subgroup variables. The entry from $t$ to $s$ is exactly
$$
 \frac1{h^2}\sum_{\substack{r\in H_q\\r^{a-b}=s/t}}
        \overline{\nu_0(r)}\sum_{k\in H_q}
        e\!\left(c t^{-1}r^{-a}(1-r^b)k^{-a}/q\right).
$$
For $r^b=1$ there are at most $|b|$ terms, bounded by $h$ each in the inner sum. Otherwise apply the [Bourgain–Glibichuk–Konyagin subgroup estimate][bgk] to the image of $k\mapsto k^{-a}$, of size at least $h/|a|\ge q^{\delta/2}$. The common multiplicity cancels when taking a subgroup average, giving inner absolute bound $O_\delta(hq^{-\kappa})$ for some fixed $\kappa>0$. Sum the absolute kernel over $s$ to get $O_\delta(|b|/h+q^{-\kappa})$. The kernel is Hermitian, so Schur gives $\|T\|\ll_\delta q^{-\kappa'}$ for some fixed $\kappa'>0$.

This also holds on the sampled **minor** grid of the criterion. To see this, the removed ordinary major grid has polylogarithmically many $x$ per $q$. In the displayed representation, its contribution has the extra indicator $t^{-1}y^{-a}\in{\cal M}_q$. For each $t$ there are at most $|{\cal M}_q||a|$ such $y$. Fixing the input index $s=ty^{a-b}$ gives instead $s^{-1}y^{-b}\in{\cal M}_q$, with at most $|{\cal M}_q||b|$ solutions. Schur therefore bounds this graph correction by $|{\cal M}_q|\sqrt{|ab|}/h$, power-small. This argument does not assume separate major-grid spectra for the two inputs.

The actual separate energies in [the criterion][criterion] are $O(N/L)$ in normalized squared scale. Consequently every such retained sector contributes $O_\delta(Q^{-\kappa'}N/L)=o(H)$, with $Q=N/L^C$, even if the subgroup and the coset vary with $q$. A union counted with bounded total coefficient norm can be treated by the triangle inequality, as long as its coefficient norm stays smaller than the available power saving.

## Polynomial sectors and the limitation

In particular the product sector $\chi\psi|_{H_q}=\nu_0|_{H_q}$ has this small norm. Decompose each character input into blocks indexed by its restriction to $H_q$. The block between restrictions $r,s$ is a compression of the product sector of character $rs$, so has the same bound. A relation between the two block indices with at most $R_0$ blocks per row and $S_0$ per column then has norm $O_\delta(\sqrt{R_0S_0}q^{-\kappa'})$ by block Schur. If $H_q$ has prime order, identify its character group with that prime field; a bounded-degree polynomial relation with no identically zero row or column meets this condition. Complete rows or columns are not included in this argument.

These sectors can have actual degree much larger than $\sqrt q$: for a prime divisor $d\asymp Q^\delta$ of $q-1$ with fixed $0<\delta<1/2$, the corresponding restriction blocks have size $(q-1)/d$. Ordinary Bombieri–Vinogradov for the actual prime moduli $q$ supplies $\gg Q/L^2$ moduli having such a prime divisor $d$ (each $q$ gives at most a bounded number). One may take the sector empty on other moduli. This is a local structured deletion, not an average in $N$. A positive-density product-character mask, in contrast, has norm bounded below by a constant by Plancherel on the phase multiplier. We do not add all cosets by the triangle inequality or infer cancellation in the dense unrestricted matrix.

[criterion]: https://github.com/MakiseKurisu816/goldbach-research/blob/242c35969d66c1b81730476b0b1db8ec246ef389/notes/fixed-even-large-prime-jacobi-criterion.md
[bgk]: https://doi.org/10.1112/S0024610706022721

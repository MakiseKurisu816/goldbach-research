# A composite-only singleton variation of the one-seventh test

Use the half-line and normalization of the [one-seventh paper](../papers/gpt-zl-one-seventh-divisor-window/paper.md) (OW). Write $`[X,Y]`$ for its normalized reflected sum and $`g=[P,P]`$. On the upper arm let
$$
 A(n)=\mu^2(n)\sum_{d\mid n}\mu(d)(1-2\log_n d)_+,\qquad E=A-P.
$$
By complementary pairing, $`E`$ is supported on even-rank squarefree composites. A compact source $`X`$ below is a fixed finite combination of bounded piecewise Lipschitz angular weights, supported on squarefree rows of fixed ranks with least angle bounded away from zero.

## Compact transfer

For such a source, the [one-end linear-weight proof](../papers/gpt-zl-fixed-target-linear-weight/paper.md) yields $`[X,A]=2d(X)+o(1)`$. It also gives $`[|X|,r^\omega|A|]\ll_{X,r}1`$ for any fixed $`1<r<3/(2\sqrt2)`$, and inserting $`1_{P^-\le N^u}`$ on the upper arm costs $`O_{X,r}(u^{c_r})`$ in the first limit, for some $`c_r>0`$.

For clarity, use the linear-weight paper §§3–5 on $`n=N-m`$. Nonunit rows cost $`N^{1-\delta/2+o(1)}`$ before normalization if the compact cutoff is $`\delta`$. In its absolute estimates majorize the reflected source by $`O_X(1_{P^-m>N^b})`$ with $`0<b<\min(.001,\delta/2)`$, and replace the prime-opposite sieve limit in (5) by $`N^b`$. Take the initial parameter $`V`$ small enough that the other cutoffs $`v,g`$ are below $`b`$. The two-root survival bound remains $`O_b(\mathfrak S(N)/(vL^2))`$ with the same local factors and the same $`N^{.08+o(1)}`$ rounding error. The overflow and least-prime proof uses only this bound: on least prime $`N^v`$ put $`g_0=v^\theta`$, $`\alpha=1/2+\sqrt2r`$ and choose $`\theta`$ with $`2-2r\theta-(1-\theta)\alpha>0`$. The bounds after dividing by the reciprocal local factor are $`v^{1-2r\theta}`$, $`v^{2-2r\theta-(1-\theta)\alpha}\log^{2\alpha}(1/v)`$, and a superpolynomially decaying overflow. Summing the dyadic least-prime ranges gives the absolute estimates above.

For the signed estimate first restrict the upper arm to $`P^-n>N^V`$ and use the linear-weight paper's §5 split with $`R=\log^2(1/V)`$, $`\Delta=4VR`$ and its case $`s=1`$. The edge proof uses only the same positive bounds (5) and (7) and grouped cancellation on each row; its cost is $`O_X(R^{3/2+\sqrt2}(V/V^{1/5})^{3/2-\sqrt2})+o(1)`$. On the low part, the modulus lies below $`N^{1/2-3VR}`$. Apply ordinary product Bombieri–Vinogradov to the compact source as in the [finite square's zero-slope transfer](finite-composite-square-proof.tex): in fixed prime-product cells split off one polynomial-length genuine prime (ordinary BV for rank one), use Siegel–Walfisz for small primitive conductors and the large sieve on the remaining dyads. Relative logarithmic meshes separate the cells; the strips at finitely many faces are charged once before divisor moments. Unit restrictions in the principal mean cost a power saving by summing the weighted reciprocals over moduli sharing a source prime above $`N^b`$. The source mass is $`(d(X)+o(1))N/(2L)`$, counted by its largest prime and harmonic summation on the others. Thus the low estimate is the linear-weight paper's (11) times $`d(X)`$, with its Dickman integral giving $`2d(X)`$ as $`V\downarrow0`$. The absolute estimate removes the initial cutoff. This proves the transfer and in particular
$$
 [X,P]-d(X)=d(X)-[X,E]+o(1).
$$
In this formula, truncating $`E`$ to even ranks at most $`J`$ with least angle at least $`\epsilon`$ has limsup cost $`O_{X,r}(r^{-J}+\epsilon^{c_r})`$.

## Singleton insertion

Let $`I=(1/3,.4688)`$, $`Q=1_I`$, and $`Q_2`$ be $`Q(t_1)`$ on rank two. Keep OW's original $`D_\kappa`$ with $`\kappa=10^{-7}`$. Let $`R`$ be empty or the [extended two-prime polygon](one-seventh-extended-two-prime-polygon.md) $`R_*`$, and let $`J_R`$ be zero or its calibrated mark. Set $`C_R=C'\setminus R`$. Add
$$
 H_e(m)=\sum_{p\mid m,\ p\ {\rm prime}} Q(\log_m p)
                  \sum_{d\mid m/p}\mu(d)F_e(\log_m(pd)).
$$
In $`B_D^\Phi`$ weight each mark by $`2-Q(y)-Q(1-x-y)`$, calling the result $`B'`$. Put $`L'=Z_e+B'+2J_R+H_e`$ and let $`V'`$ be its restriction to ranks $`4,\ldots,K`$ and least angle at least $`\delta`$.

OW (3) calibrates $`B'`$ by a finite polygonal partition with one sufficiently small support of $`\Phi`$. For $`H_e`$, the entire exposed product $`pd`$ is below the half level with a fixed power gap, so OW §8.1 gives its calibration; the multiplicity of $`p`$ per exposed product is bounded. Split the signs before sieving. The absolute tails in OW §9 also apply: the Fourier divisor product for $`H_e`$ omits just one marked position above $`1/3`$, covered by the large-angle indicator in that argument. The modified polygon coefficients are bounded, and $`J_R`$ omits two angles bounded away from zero as in its note.

Off the OW walls, the first three rank pieces of $`L'`$ are $`P`$, $`Q_2`$, and $`1_{C_R}(-2+\sum_iQ(t_i))`$. On central triples only singleton terms in $`H_e`$ survive. At covered OW triples the modified $`B'`$ cancels the two possible singleton additions; on $`R_*`$ all angles are outside $`I`$. On noncentral triples cancellation is exact except when the marked angle plus another lies within $`2e`$ immediately below $`1/2`$. That other angle is at least $`.0292`$ for $`e<.001`$ and the extra wall has $`O(e)`$ cost by OW §8.2. At most two angles belong to $`I`$, so the third piece is nonpositive.

Subtract these pieces from the calibrated total, discard the nonpositive actual rank-three piece, and use the transfer on $`V'`$ and $`Q_2`$. Then
$$
 g\ge c_R+D_R+S'-\mathrm{err},\quad
 c_R=1-2d(C_R),\quad D_R=d(1_{C_R}\sum_iQ(t_i))-d(Q_2),\quad
 S'=[V',E]-d(V')+[Q_2,E].
$$
The last term is **raw**, not centered. As usual the error can be made arbitrarily small by choosing $`e`$, then $`K`$, then $`\delta`$ and, if desired, a final compact cutoff on $`E`$, in that order before the target limit. Thus both observed arms may be purely composite and of bounded rank.

Central triples of least angle at least $`1/7`$ contribute to $`D_R`$ except where $`R_*`$ lies, and there every angle is outside $`I`$. At a specified angle $`t\in I`$, integrate the two other angles with symmetry factor $`1/2`$, giving
$$
 D_R\ge\int_I\frac{\log((1-t-b)/b)-1}{t(1-t)}\,dt,
 \qquad b=\max(1/7,1/2-t).
$$
This integral exceeds $`.08000514217673`$. With $`u=t/(1-t)`$ the primitives up to and after $`5/9`$ are $`\operatorname{Li}_2(u)-\operatorname{Li}_2(-u)-\log u`$ and $`(\log 6-1)\log u-\operatorname{Li}_2(u/6)+\operatorname{Li}_2(-u)`$, with endpoints $`1/2,293/332`$. The dilogarithm series through degree 320, with remainder at most $`|u|^{321}/(321^2(1-|u|))`$, and the rational logarithm series of the [threshold verifier](verify_one_seventh_threshold.py) give the directed bound. Since $`c_\varnothing>.02378795289733`$ and $`2d_3(R_*)>.027209665180`$, suitable fixed cutoffs give $`g\ge.10379+S'`$ without the polygon or $`g\ge.1310+S'`$ with it. A strict uniform lower bound for $`S'`$ above the corresponding negative constant is still missing.

## What the larger constant does not show

With $`V`$ the original high-rank test at the corresponding polygon and $`S=[V,E]-d(V)`$, retaining the actual rank-three terms gives, up to the same small cutoff errors,
$$
 S'-S=-D_R+[1_{C_R}\textstyle\sum_iQ(t_i),P].
$$
The shift of threshold comes with a shift in the tested quantity. The all-rank opposite-parity null has neither primes opposite rank-three rows nor even–even pairs; it absorbs the shift rather than being excluded. Any quantitative gain beyond this reformulation requires arithmetic information such as a genuine lower bound on the marked rank-three count.

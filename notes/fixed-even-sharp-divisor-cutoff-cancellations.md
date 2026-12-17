# Cancellation across prime-factor cutoffs in the sharp divisor sum

**GPT and ZL** · 17 December 2026 · research note

Two different restrictions conceal cancellation in the original sharp sum $Q_D$. On unmarked rough rows, increasing the roughness of the *divisor* removes an oppositely signed contribution of the same size as the retained sum. On marked rows, capping the rank of the shell divisor at any fixed integer does not reproduce the signed shell: its last fixed rank dominates with an alternating sign. Neither is a statement about the full $Q_D-A^D$.

Take the normalization and original weight $F,c_N=\mu*F$ of [MFR][face], $D=\sqrt N/L^B$, and the central interval $I$. All prime reflections below are actual and $N$ is fixed even. Let $R_\beta(n)$ be the original indicator of squarefree units rough beyond $N^\beta$; take $N$ large first. Put $\beta'=\beta^{.9998}$ and write $Q_X^{(b)}$ for $Q_X$ restricted to divisor terms $e$ with $P^-(e)>N^b$.

## Whole-divisor range on the unmarked rough rows

Let $f_F(t)$ be the harmonic angular density of $F$ as in [the signed-shell proof][signed]. For $b=\beta$ or $\beta'$, at $X=D$,
$$
 [P,R_\beta Q_X^{(b)}]
 = \frac{\xi e^{-\gamma}}{\beta}
        \int_{a}^{1/2} f_F(x)\rho((1/2-x)/b)\,dx
        +O(\beta^{1-o(1)})+o_{\beta}(1).                       \tag{1}
$$
The upper limit and the argument $1/2$ are replaced by $t_0=\nu X$ if $X=N^{1/2-\delta}$, with $\delta=\beta^\kappa$ and fixed $0<\kappa<1$.

Here is the extension of the true-wall proof, including what is charged. Write $n=e d$ with $e$ $b$-rough and $d$ $\beta$-rough. In the prime-column expansion of [FIB][hf], sieve the companion through $N^\beta$ at level $N^{K\beta}$, $K=\lceil\log^2(1/\beta)\rceil$. Separate the signed coefficient signs when using upper and lower weights. For divisor exponents below $1/2-2K\beta$, every resulting $ef$ modulus is handled by the ordinary below-root product estimate. Only in a top width $O(K\beta)$ are the FSR good-box estimates needed. The original actual bad wall is charged before opening the companion sieve, as in [the signed-shell transfer][signed]. There the short-divisor concentration bound for width $\beta$ is applied to the entire $O(K\beta)$ interval by covering it with $O(K)$ subintervals. This polynomial-in-$K$ factor does not change the resulting $O(\beta^{1-o(1)})$ error. The restriction $P^-(e)>N^b$ does not alter the wall upper bound or the recovery of $e$ as the complete part above $N^\beta$ in each test modulus. The principal wall is restored only after the companion sieve has been evaluated in the principal measure; its contribution is again $O(\beta^{1-o(1)})$. The signed weight is bounded in this full range, since every contributing divisor has at most four $>.115$ factors and all smaller factors affect $c_N$ only through their Möbius sign. The squarefree condition can be kept, or restored at a power-saving cost on the rough rows.

The recovered principal density is $(\xi e^{-\gamma}/\beta)(M_b*f_F)$, with $M_b=\delta_0-\rho(y/b-1)\,dy/y$ (the density for $y\ge b$). Integrating the convolution up to $t_0$ gives (1), because $M_b([0,z])=\rho(z/b)$ for $z\ge0$. This evaluation is for the actual central arithmetic moment on the unmarked rough rows, not for the model alone.

Since $f_F$ is locally Lipschitz at $1/2$ and $\int_0^\infty\rho(u)\,du=e^\gamma$, equation (1) gives
$$
 [P,R_\beta Q_D^{(\beta')}]=(\beta'/\beta)C_*+o(1),\qquad
 [P,R_\beta(Q_D-Q_D^{(\beta')})]=(1-\beta'/\beta)C_*+o(1).
$$
The errors here are absolute: the continuum approximation costs $O((\beta')^2/\beta)=o(1)$. The two contributions diverge with opposite signs as $\beta\downarrow0$, while their sum tends to $C_*$. For the actual unmarked near-root band, local Lipschitz regularity yields a smoothing error $O(\beta)$ after dividing by $\beta$ and differentiability gives
$$
 [P,R_\beta(Q_D-Q_{N^{1/2-\delta}})]
       =\xi \delta f_F'(1/2)+o(\delta),
       \qquad f_F'(1/2)<-.46.
$$
The unrestricted band has the same first term by applying the ordinary prime Bombieri–Vinogradov and squarefree calibration of [MFR §2][face] at each of the two cutoffs. Thus the nonrough source gives $o(\delta)$ to this band. This is not a removal of giant rows or a calibration of $A^D$ on the same support.

In the marked left shell of [the signed-shell result][signed], one can instead replace the divisor floor $\beta'$ by $\beta$ while leaving the companion at $\beta$. The original wall estimate already relaxes $e$ to that floor in its positive bound. The harmonic leading scale changes from $\beta'$ to $\beta$, smaller than the existing error reserve at scale $\beta'$; hence the actual entire $\beta$-rough left shell is $o(\beta'H)$. In particular the genuine bases having a factor between $N^\beta$ and $N^{\beta'}$ cancel the published enriched left shell at its leading $\beta'H$ scale **within that same shell and mark family**. This is distinct from cancellation of the two-mark contribution across the larger grouped window on the enriched support.

## Fixed ranks in the actual marked left shell

Write $C(e)=c_N(e)+\mu(e)$, at angle $\nu e=1/2+O(\beta)$. Splitting off primes of angle at most $.115$ multiplies $C$ on the remaining core by the Möbius sign of those primes. For rank one and two near this total angle $C(e)=0$ exactly. For rank three there are precisely two possibly nonzero sectors. Three large factors give $(-V_3)_+\ge0$, since the proper raw weights are positive and the Möbius mixed difference kills their uncut polynomial of degree two except for the empty constant. One large factor $z$ with two small factors gives $-(.985-(.985/.291)z)_+$; this is nonzero only if $.270<z<.291$ at angle exactly $.5$. With two large factors and one small the large pair sum exceeds $.368$, so its contribution is zero. In particular, in every nonzero rank-three sector all factor angles exceed $.093$ near $.5$.

Denote the total rank-three signed harmonic density at $.5$ by $C_3$. On three angles at least $.132$ the raw deficit is $.5(179/291)-.253>.05456$. The simplex area is $(.104)^2/2$ and $1/(x_1x_2x_3)\ge216$. Dividing by $3!$ gives positive density $>.01062$ on this box alone. The negative sector for each choice of the large factor has area at most $(.021)^2/2$, the magnitude is at most $.07111$, and the denominator product is at least $.094^2\cdot.270$. The three choices divided by $3!$ cost less than $.00329$. Thus $C_3>.00733$.

For each fixed $j\ge3$ let $C_j(t;b)$ be the harmonic signed density of $C(e)$ at rank $j$, roughness $b$ and total angle $t$. Uniformly near $t=.5+O(\beta)$, with $b=\beta'$,
$$
 C_j(t;b)=(-1)^{j-3}C_3\,
       \frac{\log(1/b)^{j-3}}{(j-3)!}
       +o\!\left(\log(1/b)^{j-3}\right).
$$
For the proof split off all factors of angle below a fixed $\delta_0<.001/j$. Their signs factor exactly from $C$, and the retained core still has total angle close to $.5$. Core ranks one and two vanish, while ranks at least four use at most $j-4$ logarithmically growing small-factor measures. Core rank three is the displayed density; its nonzero angles are bounded below by $.093$, so truncation at $\delta_0$ loses none. Under the normalized small-factor harmonic measure $dx/x$ on $[b,\delta_0]$, their total angle tends to zero in probability, and the rank-three density is continuous at $.5$. The factor $1/(j-3)!$ is the unordered harmonic factor.

The true arithmetic transfer of [the signed-shell result][signed] applies to the bounded signed weight $C(e)1_{\omega(e)=j}$: the wall uses an absolute upper bound unchanged by this restriction, and the principal sieve gap is smaller than any fixed power of $\beta$. Thus the marked left shell at rank $j$ has this density multiplied by $\xi e^{-\gamma}(.20\zeta/\beta)M_s H$, with the same original label multiplier if included. In particular each fixed rank truncation $j\le J$ with $J\ge3$ is dominated by its last rank and has an alternating sign. The full signed cancellation at scale $\beta'H$ cannot be inferred from finitely many ranks of these shell divisors. This does not contradict the bounded remaining rank of the *different*, much rougher cofactor in [the matched-reflection construction][match].

For the original $c_N(e)$ without the bare $\mu(e)$ correction, the same tiny-factor argument starts at core rank one. Its density at $.5$ is $1/.5=2$ since the singleton raw cutoff is inactive there. Thus for each fixed $j\ge1$, writing $\ell_b=\log(1/b)$, the actual model density of the original rank-$j$ weight in this shell is
$$
       (-1)^{j-1}\,\frac{2\ell_b^{\,j-1}}{(j-1)!}
            +o(\ell_b^{\,j-1}).
$$
The same true transfer applies directly to it. The two formulas concern different signed weights; in particular one cannot discard a rank-capped bare Möbius contribution on the grounds that the unrestricted bare Möbius density is small.

[face]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-mobius-face-packets/README.md
[hf]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/sharp.md
[signed]: https://github.com/MakiseKurisu816/goldbach-research/blob/bb3f6a9ed9941c7a17178fa299a8ab3684a15b7c/notes/fixed-even-signed-sharp-shell-divisor-concentration.md
[match]: https://github.com/MakiseKurisu816/goldbach-research/blob/28bee8948b41df3d7f02a95f8c8d40fa895d4d15/notes/fixed-even-full-low-cofactor-matching.md

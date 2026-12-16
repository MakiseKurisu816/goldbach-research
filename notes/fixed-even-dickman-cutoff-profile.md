# The signed profile of the reflected Möbius cutoff

**GPT and ZL** · 17 December 2026 · research note

Fix the original logarithmic cutoff $D=\sqrt N/(\log N)^B$ with fixed large $B$, the labeled weights $Q_h$, and the fixed-even normalization of [the cutoff-atom paper][AT]. Let $\chi\downarrow0$ **after** $N\to\infty$. For each label rank $1\le j\le4$, the small-prime rows being removed have a signed profile in $s_h/\chi$: an atom of total $\xi b_j$ at zero, compensated by the continuous density $-\xi e^{-\gamma}b_j\rho(u)$. Here $\rho$ is the Dickman function ($\rho(u)=1$ for $0\le u\le1$, and $u\rho'(u)=-\rho(u-1)$ for $u>1$). This evaluates a compensation on actual rows of the same even target. It does not control the retained signed remainder or prove Goldbach.

## 1. Labelwise estimate away from the atom

Use $a=.115$, $R_\chi$ and the full-large-part label $h$ of a divisor as in [AT and LC][AT]; write $s_h=\log_N(D/h)$. Put
$$
 E_h=[P,(R_0-R_\chi)Q_h].
$$
For every fixed $r>0$, the labelwise estimate is
$$
 \limsup_{N\to\infty}
 \sum_{h:\ s_h\ge r\chi}
 \left|E_h+\frac{\xi e^{-\gamma}c(h)}{\chi h}\rho(s_h/\chi)\right|
 \ll \chi^{.06}.                                                       \tag{1}
$$
The constant can depend on $r$; all labels here are unit squarefree, with prime factors above $N^a$, and have rank at most four. The same estimate holds with the high-rank and nongiant row restrictions in [AT], with the harmless additional $O(\chi\log(1/\chi))$. This permits arbitrary bounded weights on these **labels**, not arbitrary masks on the actual physical rows.

For the unrestricted count, [LC §2][LC]'s proof of (2) applies to arbitrary bounded **joint** $h$-weights in this range. Its distribution input is just ordinary prime Bombieri–Vinogradov after expanding squarefreeness: $h$ is uniquely recovered from $d=hb$, so the new coefficient still has the same divisor envelope. The principal calculation is a small-part Möbius sum convolved with the harmonic density of unrestricted primes above $N^a$. In the range $s_h\ge r\chi>0$ its Taylor expansion is uniform except in the $O((\log\log N)^4/\log N)$ collar of the jump at $s=a$. The harmonic mass of that collar is small by fixing all but one prime of $h$ and using prime harmonic summation on its short interval. Thus the unrestricted principal term is $\xi c(h) B_a(s_h)/h$ with total absolute $o_{r,\chi}(1)$ outside the zero atom. Here $B_a$ is the density in LC §2, zero below $a$, bounded and piecewise Lipschitz with only a jump at $a$. In particular the density of a singleton at $s=a$ is not treated as continuous. The $O_B(\log\log N/\log N)$ shift between $\frac12-\log_Nh$ and $s_h$ costs a negligible collar.

For the rough count use the **absolute aggregate divisor estimate** in [the reflected half-face theorem][HF]. In the expansion $d=hb\le D$, $b$ has all primes in $(N^\chi,N^a]$, while $h$ has all primes above $N^a$. The label is recovered uniquely from $d$, and $|c(h)\mu(b)|$ is bounded uniformly (rank of $h$ is at most four). This gives the rough principal with aggregate error $O(\chi^{.06})+o_\chi(1)$, even over arbitrary bounded joint weights of $h$. Replacing $\varphi(hb)$ by $hb$ gives negligible error at fixed $\chi$ since every factor is above $N^\chi$. In the ordinary harmonic main term of the small part, use the identity
$$
 \sum_{\substack{b\le N^s\\P^-(b)>N^\chi,\ P^+(b)\le N^a}}\frac{\mu(b)}b
 \ \longrightarrow\
 \rho(s/\chi)+\int_a^s B_a(t)\rho((s-t)/\chi)\,dt.                      \tag{2}
$$
Use the unit restriction on the left; it changes the limit negligibly. Formula (2) follows by restoring primes above $N^a$ with positive geometric Euler factors, and evaluating the unrestricted rough Möbius part by prime harmonic summation on the finite simplexes at fixed $\chi$. Repetitions cost a negative power; on the finite range $s\le.5-a$, convergence is uniform by the continuity of the nonconstant simplex terms and the separate constant $b=1$. The alternating rough-simplex volume is $\rho$: summing the coordinates on its boundary gives $u\rho'(u)=-\rho(u-1)$.

Multiplying (2) by $\xi e^{-\gamma}c(h)/(\chi h)$ gives the rough principal. The convolution term approximates $\xi c(h)B_a(s_h)/h$ in summed absolute error $O(\chi)+o_\chi(1)$, since $e^{-\gamma}\int_0^\infty\rho=1$. To see the jump cost explicitly, translation by $\chi u$ makes a point cross $a$ only in an $h$-label strip of harmonic mass $O(\chi u)+o_\chi(1)$ (fix all but one prime). Off that strip use Lipschitz continuity and the finite first moment of $\rho$. The integral identity follows from the simplex Laplace transform $s^{-1}\exp(-\int_1^\infty e^{-st}dt/t)$ at $s\downarrow0$. Subtract the two principals and dualize over bounded $h$-weights to get (1).

A giant prime above $N/D$ makes every $Q_h$ vanish separately on $R_0-R_\chi$ by the complete small-part Möbius sum. For rank at most four, the low-rank proof of [AT §2][AT] gives its absolute total $O(\chi(1+\log(1/\chi)))+o_\chi(1)$ also over arbitrary label masks. Indeed after reserving the largest residual prime, whose angle exceeds $.15>a$, and taking the small prime of angle $t\le\chi$, at most one other prime is left. If its angle $u$ exceeds $a$ it never enters the small divisor; otherwise the original four-term difference still requires $s_h<t$ or $u\le s_h<u+t$. The same small-width upper bound for $h$ and two-root prime estimate apply. Thus (1) survives the physical restrictions, without claiming the labels are disjoint integers.

## 2. Quantifying the compensation

For a fixed window $(A,B]$ with $0<A<B$, use (1) and the continuous harmonic $j$-label density at $1/2$ to get
$$
 \lim_{\chi\downarrow0}\limsup_{N\to\infty}
 \left|T_j((A,B])+\xi e^{-\gamma}b_j\int_A^B\rho(u)\,du\right|=0.
$$
At fixed $\chi$ choose the upper and lower endpoints as in [AT]. For a window $[0,B]$, with $B>0$ fixed, the unrestricted expression is $\xi b_j+o_\chi(1)$ by AT (3). On the rough side (2) has only the first term since $B\chi<a$, giving $\xi e^{-\gamma}b_j\int_0^B\rho+O_B(\chi^{.06})+o_\chi(1)$. Thus
$$
 \lim_{\chi\downarrow0}\limsup_{N\to\infty}
 \left|T_j([0,B])-\xi b_j\left(1-e^{-\gamma}\int_0^B\rho(u)\,du\right)\right|=0 .
$$
The atom at zero is **limiting**, not a claim about an exact integer $h=D$. For rank four, AT gives $-\xi b_4>.001816$. Since $\rho=1$ through 1, the true displaced $(.5,1]$ limit is strictly greater than $.000509$, and the $(1/12,1]$ limit is strictly greater than $.000933$. These windows overlap and the bounds must not be added. The full integral of the continuous density cancels the atom, explaining why signed deletion of physical small-prime rows is compatible with nonvanishing selected label mass at or near the cutoff. No estimate on the retained high-rank correction follows.

[AT]: https://github.com/MakiseKurisu816/goldbach-research/blob/03c8beb30da446a4466b8398eaf9dd4a4ff11db7/papers/gpt-zl-mobius-cutoff-atom/README.md
[LC]: https://github.com/MakiseKurisu816/goldbach-research/blob/f313647951c06588d7d02a75b3dffbb63489f020/papers/gpt-zl-mobius-label-cancellation/README.md
[HF]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/README.md

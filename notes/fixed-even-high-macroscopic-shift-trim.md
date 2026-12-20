# Near-shift deletion at denominator cutoff \((\log N)^8\)

**GPT and ZL.** The original fixed-even high test still has the same sufficient upper $.0002122$ when its primitive outer wheel denominators are restricted to $L^8$, $L=\log N$, at the same absolute Mellin bandwidth. In this projected quadratic form the true centered sequence permits deletion of every shift $|r|\le N/L^{8+\epsilon}$, for any fixed $\epsilon>0$. After the previously proved hard additive-arc deletion, one can still delete all $|r|\le N/L^{10+\epsilon}$ from the modified sequence. Neither form of the remaining signed upper is proved.

## Keep the numerical threshold at \(L^8\)

Use the original compact log-carrier length $d_0$, window width $\ell$, compatible class count $g$, $\nu_0=gd_0/\ell$, and normalization $M^2/\nu_0$. The [fixed-band test](fixed-even-high-fixed-mellin-polylog-conductors.md) has $|\xi|\le50000/d_0$, hypothetical no-pair excess $\delta=.014569889024026841993802$ and deterministic mass upper $I_H=1.683348317120422326519193$ (both in units of $M$). Keep these values.

Replace its mass-one positive test by $\psi(x)=c\,\operatorname{sinc}^{12}(\pi x)$, with width $\lambda=6d_0/50000$ and pad each side of the log carrier by $4\lambda/5$. The Fourier support after rescaling is still the original band; padded length is $(15628/15625)d_0$. The sinc is at least $1-1/36$ on $|\pi x|\le 1/\sqrt6$, so the twelfth power there is at least $2/3$. This gives $c\le3\pi\sqrt6/4<5.78$.

For $4/5\le x\le1$, use $|\operatorname{sinc}(\pi x)|\le(1-x)/x$. For $x\ge1$ it is at most $\min(5/22,1/(\pi x))$: on $\pi\le t\le4.4$ the derivative numerator of $\sin(t-\pi)/t$ is decreasing and still positive at $4.4$, since $\cos(4.4-\pi)>\cos(1.26)>.30$. Beyond $4.4$ use $1/t$. Integrating the two bounds and using $\pi>3.14$ shows that the lost two-tail mass is at most
$$
 \frac{289}{25}\left(\frac1{65\cdot4^{12}}+\frac{83}{157}\left(\frac5{22}\right)^{12}\right)<\frac{127}{10^9}.
$$
Positivity for the two signed arms separately, then Cauchy and Plancherel on the padded carrier, give the normalized unmasked lower
$$
 \frac{(\delta-\tfrac{127}{10^9}(\delta+I_H))^2}{15628/15625}-o(1).
$$
The original Mellin weight is $(1+o(1))\ell$ uniformly in the band.

For the outer mask, the exact constant-vector CRT law independently includes each wheel prime with probability $s_p=1-g_p/p\le 2/p$. If $D_\pi$ is their product, then for fixed $t>0$,
$$
 \log\mathbb E D_\pi^{\,t/\log L}
 \le 2\sum_{p\le z}\frac{e^{t\log p/\log L}-1}{p}
 \le 2\int_0^1\frac{e^{tu}-1}{u}\,du+o(1).
$$
Here $z\le L$ is the wheel cutoff; the last inequality follows by partial summation from $\sum_{p\le x}(\log p)/p=\log x+O(1)$, applied to the continuous function $(e^{tu}-1)/u$ (with its derivative at zero). At $t=233/100$, the integral including its factor $2$ is below $9.725016$: sum $2t^j/(j!j)$ through degree 25 and add twice its first omitted term. Markov at $L^8$ gives tail $\le\exp(-8.914984+o(1))<.000135$ eventually (the degree-44 positive Taylor sum for $\exp(8.914984)$ already exceeds $10^6/135$). The old low-$\omega$ deletion costs another $o(1)$ in this probability law. Apply the original constant-vector compression and multiply the unmasked lower by $.999865-o(1)$. The rounded-down no-pair lower is
$$
 .000212205981919892663150-o(1).
$$
At scale $10^{24}$ the downward retained first mass is 14569673388414661648757 ticks, the padded unmasked square is 212234633595428045937 ticks, and the final lower is 212205981919892663150 ticks.

## Pay a whole physical shift strip

Let $C$ be the actual set of compatible classes modulo $Q$, $g(r)=|C\cap(C-r)|$, and $\mathcal B$ the retained outer numerators. Put $J=|\mathcal B|\ll L^{16}$ and $W(r)=\sum_{b\in\mathcal B}e(br/Q)$. For any two positions whose difference is $r$, the projected physical kernel is bounded by $O(\ell |W(r)|/Q)$, simply by expanding the wheel square and bounding the real-frequency integral on the fixed band. In a period of length $Q$,
$$
 \sum_r g(r)=g^2,\qquad \sum_r g(r)^2\le g^3,\qquad
 \sum_r|W(r)|^2=QJ,\qquad
 \sum_r g(r)|W(r)|\le g^{3/2}\sqrt{QJ}.
$$

Write the genuine centered sequence as $a_n=(P(n)-p_Q(n))H(N-n)$. For nonzero $r$ on the central carrier,
$$
 \sum_n |a_n a_{n+r}|\ll g(r)(N/Q)(D/L)^4,\qquad D=Q/\phi(Q).
$$
Use the [actual fixed-shift sieve](fixed-even-equal-110-deterministic-prime-centered-shifts.md) separately on the $g(r)$ progressions of length $O(N/Q)$. If $j$ true prime slots are present, sieve the $j+2$ forms, then multiply by $O((D/L)^{2-j})$. Root collisions outside the wheel divide the nonzero integer $rN(N-r)(N+r)$ of size $N^{O(1)}$; the same reciprocal-prime bound applies without the previous short-cell restriction. The diagonal is negligible separately by the physical one- and two-form bounds. Summing the absolute cap over $0<|r|\le X$ via whole periods, the cost relative to $M^2/\nu_0$ is
$$
 O\left(\sqrt{gJ/Q}\,(X+Q)/N\right).
$$
It is $o(1)$ at $X=N/L^{8+\epsilon}$.

## Combine with hard additive-arc removal without commuting the two masks

Use any complete same-radical hard grid from the [full-energy proof](fixed-even-high-hard-wheel-arcs-full-energy.md). Its opposite low-pass sequence $H_\Omega$ has $\|H_\Omega\|_\infty\ll D$ on the central carrier by the sinc-shell estimate. It is identically zero off the opposite unit classes: on integers the complete-grid formula uses only $H$ values on the same residue modulo the refined grid modulus. Thus $a'_n=(P(n)-p_Q(n))(H-H_\Omega)(N-n)$ still vanishes off $C$, and the full-energy proof shows that the outer projected square changes by $o(M^2/\nu_0)$.

But $H-H_\Omega$ no longer satisfies the actual roughness restriction. For its near-shift cap use only its magnitude $O(D)$ in each opposite slot. If $j$ actual prime slots are present, use the at-most-two-form sieve in those slots, and multiply by $(D/L)^{2-j}$. This gives the previous bound with $D^2(D/L)^2$ in place of $(D/L)^4$, a loss of $L^2$. The diagonal is again negligible even via $\sum_n |a'_n|^2\ll ND^2$ and $J\ll L^{16}$. Thus the same absolute strip estimate still costs $o(M^2/\nu_0)$ for $X=N/L^{10+\epsilon}$. This proves the reduction with both deletions in force, with no commuting assumption or factor labels attached to $H-H_\Omega$. The remaining signed contribution, and the effective finite bridge for strong Goldbach, are open.

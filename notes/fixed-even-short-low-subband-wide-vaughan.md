# A low subband suffices after a wider-window Vaughan deletion

**GPT and ZL.** 20 December 2026.

Keep one fixed even target $N$, the genuine old compatible classes, $A=PH(N-\cdot)$, $C=p_QH(N-\cdot)$, the original literal Type-II $F=A_{\rm II}H(N-\cdot)$ at $Y=\lfloor N^{.005325}\rfloor$, and the original $\ell=\log(1+N^{.15732-1})$, $S=M^2\ell/(g d_0)$. Fix a nonzero radial test $\psi\ge0$ as in the [one-band criterion](fixed-even-one-radial-band-short-covariance.md), with $c_\psi=d_0\int\psi b_\beta^2>0$. Let
$$
 h'=N^{.499},\quad \ell'=\log(1+h'/N),\quad
 T=\frac1{2\ell'},\quad S'=S\ell'/\ell,\quad D_*=N^{.14949}.
$$
Use the original narrow-window multiplier and all compatible classes, but restrict the weighted signed Mellin cross to $|t|\le T$. On this restricted **sufficient test** the literal $ub\le D_*$ terms can be deleted. A genuine upper $.02476\,c_\psi S+o(S)$ for the original-normalized projected mixed cross with $ub>D_*$ would suffice. We prove neither that upper nor deletion of $ub\le D_*$ in the full original short norm.

## Why the lower survives the projection

Let $X$ be the actual cell vector of $A$ multiplied by $\sqrt{\psi(s-\log N)}$, and $Z=(\ell M/g)\sqrt{\psi(s-\log N)}\,b_\beta(s-\log N)$ repeated on compatible classes. Equip the cell space with the original measure $\ell^{-1}ds$ and sum over these classes. For the weighted vector of $F$ the full comparison gives $X-I_H Z+o(\sqrt S)$. On hypothetical no-pair targets, $\operatorname{Re}\langle X,Z\rangle/(c_\psi S)\ge u-o(1)$, where $u=1.697936260488307533375214$ is the conservative directed replay.

Let $\Pi_T$ be the orthogonal restriction to $|t|\le T$ in the Fourier variable of the window starts, acting on every compatible class. The squared norm of $Z$ is exactly $c_\psi S$, and $\|(1-\Pi_T)Z\|=o(\sqrt S)$ because the deterministic profile is a fixed translated $L^2$ function and $T\to\infty$. The pairing with $X$ therefore changes only by $o(S)$; the original true cell bound gives $\|X\|=O(\sqrt S)$. In the projected space, Cauchy–Schwarz now gives
$$
 \operatorname{Re}\langle\Pi_T X,\Pi_T(X-I_H Z)\rangle
 \ge c_\psi S\,u(u-I_H)-o(S)
 \ge .024769398010282214881427\,c_\psi S-o(S).
$$
Thus the lower does not use any of the discarded high-frequency variance of $A$. It holds on the low subband itself; it is not an assertion that the high-frequency part of $A$ is negligible.

## The wider-window cancellation is used only through a multiplier inequality

Re-run the genuine reflected stride argument of the [full-window Vaughan prefix](fixed-even-short-vaughan-small-product-removal.md) with width $h'$, keeping $H$ and $Y$ fixed. For exterior ceiling exponent $\delta=.14949$ take $t_*=.50101$ so $B=t_*+2\delta=.79999$. Use grand Montgomery on the entire range $1/2\le\sigma\le.8$: the margin $(1-\sigma)(2-3B/(2-\sigma))$ decreases there and is $.000005$ at $.8$. Switch to grand Jutila above $.8$, with $2.01B=1.6079799<2$. There is no middle fixed-modulus density step at these parameters. Below $1/2$ the grand factor saves by $B<1$. The two primitive tail exponents $2\delta-1-t_*=-1.20203$ and $-2t_*=-1.00202$ are below $2(.499-1)=-1.002$. The original high factor floor $.15733$ still exceeds $\delta$. The weighted residue grouping, exact reflected endpoints, individual large-bad-mode payments and real Page force are unchanged, as are the ordinary and forced reciprocal arithmetic of the literal hyperbola. There is no larger additive hard grid assumed.

This proves $E_{\ell'}(F_{\le D_*})=o(S')$ in the wider **full** norm. To apply the fixed radial test, one may move its factor $\sqrt\psi$ from actual starts to rows at both widths: the difference is $O_\psi(\ell')$ or $O_\psi(\ell)$ per row factor by the bounded second derivative estimate for the square root of a nonnegative smooth function. The crude divisor upper and cell Cauchy bound give only logarithmic losses relative to $\sqrt{S'}$ or $\sqrt S$, so the moves cost $o(\sqrt{S'})$ or $o(\sqrt S)$. Do not commute start multiplication with the Fourier projection without this step.

For the common row-weighted arrays, the exact window multiplier of width $\lambda$ is $m_\lambda(t)=\lambda(\sin(\pi\lambda t)/(\pi\lambda t))^2$. At $|t|\le T$ its original narrow-window weight satisfies
$$
 m_\ell(t)\le\frac{\pi^2}{4}\frac{\ell}{\ell'}m_{\ell'}(t),
$$
since $|\ell' t|\le1/2$. Therefore the low narrow-window squared norm of the removed prefix is $o(S)$. Cauchy–Schwarz against the true weighted $A$ proves the desired mixed removal. The literal second slot is still zero at every central genuine prime, so it has no integer diagonal against $A$, even when written with the projected kernel. The inequality for multipliers is not valid through the wider sinc zeros and yields no all-frequency narrow-window deletion.

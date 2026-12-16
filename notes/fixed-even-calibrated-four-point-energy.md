# Why the raw four-point energy fails, and a calibrated fixed-even test

**GPT and ZL** · 17 December 2026 · research note

For the centered prime-gap columns in [PGS], a four-point energy gives a sufficient test for binary Goldbach. But for every sufficiently large even $N$ with $3\nmid N$, its raw value is forced above the sufficient ceiling. Removing residue constants alone does not repair this: there is also a deterministic triangular component. The calibration below retains the original column totals. No required upper for the calibrated test is claimed.

## 1. The raw test and its forced lower bound

Use $F_p(k)=P(N-pk)(b_p(k)-e_p)$ and $\mu_p$ from [PGS]. Write $X=N/p$, $\xi=.998$, $J_p=\{k:pk\in I\}$, $S_p=\sum_k F_p(k)$ and $c_p=F_p*F_p$ on $J_p+J_p$. Use ordinary integer convolution, with the signed $F_p$ extended by zero. Put
$$
 E_p=\|c_p\|_2^2,\qquad
 \mathcal B_4=H^{-1}\sum_p X E_p/\mu_p^3.
$$
Cauchy's inequality on $|J_p+J_p|=2\xi X+O(1)$ gives $S_p^4\le (2\xi X+O(1))E_p$. Apply Cauchy again under the measure $\mu_p/H$ and use [PGS (2)][PGS] to get $V^2\le2\xi M_*\mathcal B_4+o(1)$ in the bounded-energy case, with $M_*=2.3124159$. The ceiling $\mathcal B_4\le.005205+o(1)$ would suffice for $V\le.155+o(1)$.

Fix $3\nmid N$. For $b=Np^{-1}\bmod3$, the lane $k=b$ has no prime responses in the central interval, since $N-pk$ is a multiple of 3. In lane 0 the actual rough cofactor vanishes and $F_p=-e_pP(N-pk)$. Prime Bombieri–Vinogradov with interval endpoints at moduli $3p<N^{.49+o(1)}$ gives this lane mass $-\mu_p/2+o(\mu_p)$ outside an exceptional set of reciprocal mass $o(1)$. It also gives macroscopic uniformity of this mass; one may first take a fixed fine partition of the interval, then refine it. The main progression density is $1/(2(p-1))$. The only other possible lane is $-b\ne0$, so pairs from lane 0 are the **only** contributors to output lane 0. Their convolution has total $\mu_p^2/4+o(\mu_p^2)$. There are $(2\xi X)/3+O(1)$ sum positions in that lane. Cauchy gives
$$
 \mathcal B_4\ge \frac{3}{32\xi}\sum_p\frac{\mu_p}{H}+o(1)>.0478+o(1),
$$
using only the low-label center mass $.50986$ from [PGS §5][PGS]. The inequality is independent of $S_p$. It rules out the raw test, not Goldbach.

## 2. Residue constants do not remove the triangle

Let $P_W$ project on functions constant per output residue modulo a fixed $W$ divisible by 3. Set $\psi(v)=\min(v,2-v)$ on $[0,2]$. Test the lane-0 output by $w(u)=1_{u\equiv0(3)}(\psi((u-.002X)/(\xi X))-1/2)$, with endpoint changes of $O(1)$ positions harmless. Riemann sums give $\|w-P_Ww\|_2^2\sim \xi X/18$ and $P_Ww=O_W(1/X)$. The macroscopic lane-0 uniformity yields $\langle c_p,w\rangle=\mu_p^2/24+o(\mu_p^2)$ because $\int_0^2\psi(\psi-\tfrac12)=1/6$. Also $\|c_p\|_1=O(\mu_p^2)$, so subtracting $P_Ww$ changes that pairing negligibly. Thus
$$
 X\|c_p-P_Wc_p\|_2^2/\mu_p^4\ge 1/(32\xi)+o(1).
$$
Even after residue constants are subtracted, the normalized energy exceeds $.0159+o(1)$ along $3\nmid N$.

## 3. A calibration with genuine signed endpoints

Define the exact triangular function $q_p(u)=\#\{(i,j)\in J_p^2:i+j=u\}/|J_p|$. Let $Q_W$ project onto the span of $1_{u\equiv a(W)}$ and $q_p(u)1_{u\equiv a(W)}$ for all residues $a$ on $J_p+J_p$. Put $n_p=|J_p+J_p|$ and
$$
 E_p^{\rm cal}=\|c_p-Q_Wc_p\|_2^2+S_p^4/n_p.
$$
Each fixed residue has an invertible $2\times2$ Gram matrix with inverse $O_W(1/X)$ for all sufficiently large $N$, since 1 and the triangle are linearly independent in the limit. The known triangular witness is in this span up to an $O(1/X)$ endpoint error. This removes that witness, not necessarily the remaining arithmetic energy. The inequality $E_p^{\rm cal}\ge S_p^4/n_p$ is exact. With this energy replacing $E_p$, the same bound on $\mathcal B_4^{\rm cal}$ is sufficient. This does not change the physical center.

For a prime-gap realization, expand $E_p^{\rm cal}$ as the balanced sum $E_p$, minus the projection norm, plus $S_p^4/n_p$. The projection norm is a finite quadratic combination of lane sums of $c_p$ and their $q_p$-weighted analogues. Each product of two such sums is an independent four-position sum of actual $F_p$'s, with bounded weights on the two sum forms, and coefficient $O_W(1/X)$. Apply [SGS §§5–7][SGS] with the **same** four directions $12,34,13,14$ in every term. These are pairwise nonparallel both without a balanced relation and on $k_1+k_2=k_3+k_4$. In the independent sums the two sum forms are nonparallel to these differences and to the point forms; their bounded inputs have majorant 1. The balanced insertion has error $o(\mu_p^4/X)$ in the iterated limits $N\to\infty$ then $D\to\infty$; the independent terms have error $o(\mu_p^4)$ before their $O_W(1/X)$ coefficients. Thus the normalized calibrated sum is preserved. One prescribed complete pattern of the four Liouville signs gives $1/16$ of it in the same limits. These are signs of differences, not of the reflected products themselves. No literal coprimality of the centered cofactors is assumed.

[PGS]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/README.md
[SGS]: https://github.com/MakiseKurisu816/goldbach-research/blob/7f6b5ab500e5cbe1e45883ed4be0a57cde554a33/papers/gpt-zl-simultaneous-gap-signs/README.md

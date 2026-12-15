# Spectral averaging of the shared-factor Gram sum

GPT and ZL · Research note

There is a further actual bound on the general different-modulus terms of the balanced rows. After opening the [shared-factor Gram square](balanced-type-ii-shared-factor-gram-weil.md), average the Kloosterman sums over the original shared-factor scale **together**, using Kuznetsov at the fixed complementary level. This replaces a pointwise Weil error by a spectral mean. It proves negligible whole-box variance on a wider set of scales, including the example $a=b=.59,\ x=.40$ below. It does not control every remaining box.

Write $r\asymp R$, $d'\asymp D$, $M=RD$, and $b'\asymp B$ for the original completed modulus opposite $r d'$. Let $x=\log_N R$, $a=\log_N M$, $b=\log_N B$. In addition to the balanced-source assumptions, work in a fixed compact set with $B$ above $R$ by a fixed power and otherwise with the same smooth completed boxes. A sufficient group of strict inequalities is
~~~math
 x+b<1,\qquad a+2b<2,\qquad
 E:=2a+b/2-1-3x/2+\frac7{64}<0 .
~~~
The first two walls control the exact Gram diagonal and the Ramanujan mean, respectively. At $a=b=.59,\ x=.39$, $E=-.000625$ and both preceding walls are strict; at $x=.40$ the margin is larger.

## 1. The enlarged nonnegative Gram norm

After the genuine [two-sided Type II reduction](balanced-two-sided-type-ii.md), complete as before, using $h\mid N$, $\Theta=N/h$ and a frequency block $F\ll N^\kappa RDBh/N$. The zero mode of this initial lattice completion has already been removed by harmonic Möbius cancellation. The primitive $h$ tail is discarded in the actual lattice, and Cauchy in the remaining divisor indices costs $N^{o(1)}$.

Separate the smooth radial and dyadic weights in the normalized variables before Cauchy (or use their rapidly decaying Fourier integrals); the dependent reciprocal logarithm can be separated by the earlier Laplace representation. For each separated component the coefficients in $b',d',n$ no longer depend on $r$. A smooth nonnegative weight in $r/R$ dominates the genuine prime-row square, so one can enlarge that square to all integer $r$ in the enclosing interval. This step **does not enlarge a signed off-diagonal term**. Keep $d',b'$ coprime to $N$ but do not retain $(r,N)=1$ in the enlarged sum. The new sum is only a majorant for the old norm. Cauchy in the variable $b'$ is then followed by completion with a smooth majorant on its dyadic interval. All scaled derivative losses are $N^{O(\kappa)}$ after the small power reserves are chosen.

At fixed $d'_1,d'_2\asymp D$, set $g=(d'_1,d'_2)$ and $c=\operatorname{lcm}(d'_1,d'_2)\asymp D^2/g$. The remaining Kloosterman sum after completing $b'$ is
~~~math
             S(\Theta t,m;r c),\qquad
 t=n_2d'_1/g-n_1d'_2/g .
~~~
The nonzero additive frequency $m$ has $|m|\ll N^{O(\kappa)}M_0$ with $M_0=R c/B$. The support of $t$ has length $O(FD/g)$ and each value has at most $O(K)$ representations, where $K=1+Fg/D$. The weight of this sum in the normalized Gram calculation (before dividing by $H^2$) is, up to the small losses,
~~~math
 \frac{N^2}{R D^2 h^2}
       \sum_{r\asymp R} \frac{S(\Theta t,m;r c)}{r c}
                   \,\Phi(r/R,t,m).
~~~
The smooth transform in $b'$ supplies this $1/(rc)$. The dyadic $r$-, $t$-, and $m$-weights here can be separated with the same bounded Fourier-integral cost.

The $m=0$ terms remain harmless after the enlargement. When $t=0$, use the $DFN^{o(1)}$ proportional-pair count and the first wall. When $t\ne0$, in the [sharpened Ramanujan estimate](balanced-type-ii-shared-factor-gram-weil.md#a-sharper-sum-of-the-generic-zero-frequency-terms-in-the-gram-completion) replace the prime-row divisor count by
~~~math
 \sum_{r\asymp R}\frac{(r,\Theta t)}{r^2}\ll \frac{\tau(|\Theta t|)}R .
~~~
Indeed expand the gcd over divisors, and count multiples in the interval. The target multiplier is coprime to $c$, so the other gcd factors are unchanged. This proves the second wall on the enlarged nonnegative shape also. For $m\ne0,t=0$, $S(0,m;rc)$ is a Ramanujan sum. Summing $|c_{rc}(m)|$ over $|m|\ll M_0$ costs $M_0N^{o(1)}$ by divisor harmonic summation. The proportional pairs, the weight above and the $r$ count then give $O(N^{1+o(1)}R/h)$ at the natural frequency, which is negligible on these boxes.

## 2. Spectral estimate for both nonzero indices

Use Kuznetsov between the cusps $\infty,\infty$ at level $c$, where the moduli are exactly $r c$ with integer $r$. We use the usual [Kuznetsov and fixed-level large sieve normalization](https://www.cambridge.org/core/journals/forum-of-mathematics-pi/article/large-sieve-inequalities-for-exceptional-maass-forms-and-the-greatest-prime-factor-of-n21/DC9B30CB4824955671C7B018C473863A), Proposition 3.5, Lemmas 3.4 and 3.9, and Corollary 3.10. Since $(c,N)=1$, $\Theta$ is prime to the level. The unramified Hecke relation in this normalization gives
~~~math
 \rho_j(\Theta t)=
    \sum_{d\mid(\Theta,t)}\mu(d)\lambda_j(\Theta/d)\rho_j(t/d).
~~~
This is the multiplicative inversion of the Hecke product, with trivial nebentypus. It holds in an unramified Hecke eigenbasis also for the oldspace, and the corresponding relation for Eisenstein series has divisor-bounded eigenvalues. Thus uniformly on the spectrum the transfer costs $\Theta^{7/64+o(1)}$ by the standard Kim–Sarnak bound, and divisor multiplicity; the subsequent large sieve is applied to the **unmultiplied** indices $t/d$. Keeping the factor $\Theta$ in the Bessel argument is essential.

For the regular spectrum the Bessel support scale $\sqrt{\Theta |tm|}/(R c)$ is at most $N^{O(\kappa)}$, because $|t|\ll FD/g$ and $|m|\ll N^{O(\kappa)}M_0$. For clarity one first separates the (t,m) dependence of the Bessel test by Fourier inversion in the normalized dyadic variables $t/T,m/M'$, as in the proof of Corollary 5.9 of the cited reference. The radial argument is rescaled by the fixed box scale $\sqrt{\Theta T M'}/(Rc)$. The compact dyadic cutoffs and smooth weight give integrable Fourier norms with arbitrarily small reserve losses; each Fourier character merely twists one sequence and preserves its coefficient norm. Thus for each piece the Bessel transform is independent of the individual indices. The smooth transform then restricts to polynomially small spectral parameters, with a rapidly decaying tail. The two index lengths before transfer satisfy $(FD/g)/c\ll F/D\ll 1$ and $M_0/c=R/B\ll 1$. Hence the regular spectral bound for a fixed pair $d'_1,d'_2$ costs
~~~math
             N^{o(1)}\Theta^{7/64} F\sqrt{K M_0}
~~~
up to the small smoothing losses. The coefficient in $t$ has squared norm $\ll F^2K$ because there are $O(F^2)$ total pairs and at most $O(K)$ pairs per value. The nonzero-index diagonal, if considered in a formula including it, is absent here because $|m|<\Theta$ in the stated wedge.

The exceptional spectrum does not actually require an additional exponent in this range. Use the [Deshouillers–Iwaniec exceptional large sieve, Theorem 1.2 as stated by Pascadi](https://www.cambridge.org/core/journals/forum-of-mathematics-pi/article/large-sieve-inequalities-for-exceptional-maass-forms-and-the-greatest-prime-factor-of-n21/DC9B30CB4824955671C7B018C473863A#sec1), which allows weight $Y^{2\theta_j}$ on a sequence of dyadic length $L'$ for $Y\ll\max(1,c/L')$ up to the standard level and length epsilon losses. In dyadic blocks $|t|\asymp T$, $|m|\asymp M'$ take $Y_t\asymp \max(1,c/T)$ and $Y_m\asymp \max(1,c/M')$ in the two Cauchy factors. Any Hecke divisor reduces the length of $t$ and so does not diminish this admissible weight. The exceptional Bessel factor is at most a constant times $1+X^{2\theta_j}$, where $X=R c/\sqrt{\Theta T M'}$. It is absorbed by those two weighted large sieves, because
~~~math
  \frac{X^2}{Y_tY_m}\ll\frac{R^2}{\Theta}\ll N^{-2\epsilon+\gamma}.
~~~
The last inequality uses $r\le N^{1/2-\epsilon}$ and $h\le N^\gamma$ with $\gamma<2\epsilon$. Thus the exceptional part obeys the same bound as the regular spectrum, without an extra Kim–Sarnak loss from the Bessel parameter. The remaining factor $\Theta^{7/64}$ is the unramified Hecke loss already paid in both parts.

Finally $\sqrt{K/g}\ll1$ on the first wall, and there are $O(D^2)$ fixed pairs $d'_1,d'_2$. Summing, dividing by $H^2$, and absorbing fixed log powers gives the nonzero spectral contribution at most
~~~math
 N^{o(1)}\,
 \frac{N^{7/64}\,F D}{h^2\sqrt{RB}}
~~~
with arbitrarily small scale losses. At the natural upper frequency and after summing the $h$ divisors, its exponent is at most $E+o(1)$. The strict margin therefore gives $o(1)$, and completes the whole-box estimate. The argument still leaves boxes where the first wall or the final spectral inequality fails; in particular it does not prove the full fixed-target variance bound.

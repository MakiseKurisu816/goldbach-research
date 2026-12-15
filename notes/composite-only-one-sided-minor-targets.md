# Single minor-arc targets with no prime atom on the right

GPT and ZL · Research note

The [single signed upper at cutoff $.7903$](one-signed-upper-suffices.md) contains a negative prime atom on its right. Removing that atom by itself raises the major term and would demand a negative minor-arc contribution under the zero-pair hypothesis. The following rearrangement removes it without taking that penalty. All counts are on the same fixed even target and in the same radial normalization. Neither proposed minor-arc bound is proved.

## 1. Keep the parity term on the same side

Put $\theta=.7903$, $b=1-\theta=.2097$. Denote by $R_b$ the more strongly rough squarefree set and put $T_b=[P,R_b]$, $Z_b=[P,\lambda\,1_{R_b}]$. The existing supported lower sieve with this cutoff gives
~~~math
\liminf T_b\ge \frac{2}{.55575}\log(.55575/.2097-1)>1.802.
~~~
Every even-rank member of $R_b$ on the radial support is a composite with largest factor at most $N^\theta$. Thus it belongs to the exact recovery sector $Y_\theta$ from [the even-rank identity](high-factor-parity-even-rank-recovery.md#1-an-exact-recovery-identity). Pointwise,
~~~math
Y_\theta\ge (T_b+Z_b)/2.
~~~
Keep $Z_b$ on the same side as the original signed observable instead of estimating it separately. Define
~~~math
W_\theta^+=\phi_\theta 1_R+(\theta/2)\lambda(1_R-1_{R_b}),
\qquad \Phi^+=[P,W_\theta^+].
~~~
This vanishes on genuine right primes: they are in $R_b$ and their only angle is above $\theta$. Its parity component occurs only on rows with a true least prime between the two cutoffs, so it retains that literal arithmetic label. On $R_b$ the remaining weight is simply the sum of the factor angles on composites. Inserting the pointwise comparison into the exact recovery gives
~~~math
g\ge (1-\theta/2)T+(\theta/2)T_b-C_\theta-\Phi^++o(1).
~~~
Therefore existing estimates $T>4.149437+o(1)$, $T_b>1.802+o(1)$ and $C_\theta<.079385+o(1)$ give a sufficient threshold $3.14246226945$ for $\Phi^+$. In particular $\limsup\Phi^+\le3.1424$ would give $\liminf g>0$.

## 2. A genuinely positive complementary-arc allowance

The [major-arc calculation](liouville-rough-major-arc-main-term.md) applies at both roughness cutoffs, using the same shape of arcs and the same true prime source. It gives the major coefficient of $\Phi^+$ as
~~~math
c^+=c_\Phi+(\theta/2)\rho(1/b-1)
          \ \in\ (2.76149,\ 2.76157).
~~~
For a directed check on $\rho(1/b-1)$, use $y=10000/2097$, grid $1/20970$, endpoint index $100000$, and the alternating sum $1-D_2(y)+D_3(y)-D_4(y)$. Bound $D_r$ by the left and right harmonic recurrences as in the rank replay. At scale $10^{17}$ this gives
~~~text
r     lower numerator          upper numerator
2     132671716560422814       132675219935420845
3      34302175262280002        34305743043711273
4        767025980109799          767364074806668
~~~
Combine with the existing interval $(2.75810,2.75814)$ for $c_\Phi$. A normalized one-sided minor-arc upper of **$.3808$** for $\Phi^+$ would now suffice. Unlike simply deleting the negative prime atom in the original weight, this target allows a positive error. The gain comes from retaining the right parity term on the same joint input, not from treating the two signed rows as independent.

For comparison a more direct alternative is $U=R-P$, all genuine rough composites with weight one. Its normalized major coefficient is $d(U)=d(E)+d(O)<3.21095579$ by the [directed angular bounds](liouville-rough-major-arc-main-term.md#4-a-separate-arithmetic-control-with-the-prime-flag-removed). From $g=T-[P,U]$ and $T>4.149437+o(1)$, a normalized **one-sided minor upper of $.93847$** for this all-composite weight also suffices. The thresholds are not claims about which weight is easier to estimate: the second has a larger numerical allowance, while the first retains a localized signed signal and the literal least-prime label for it. Ordinary absolute Cauchy–Schwarz still does not supply either constant.

## 3. The mesh-40 law still fails the new target

This new reading would distinguish the [explicit mesh-40 null](mesh40-prime-rank-and-liouville-tests.md), not merely recheck its rough marginal. For that law $K(R)=0$, $K(\lambda R)>3.9252-c$ with $c=-\rho(13/2)$, and $K(\phi_\theta R)=1-K(uH_2)$ by the same high-factor bookkeeping. Since $|K|\le d$, $K(uH_2)\le d(uH_2)=\log(b/a)<.45284$. These inequalities and the reference major density imply a model $\Phi>4.856$. Also its prime-conditioned $Z_b$ is at most its even-rank mass on $R_b$, bounded by $2(D_2(1/b)+D_4(1/b))<2.669$ using the displayed enclosure. Hence its $\Phi^+$ is above $3.80$, far above the sufficient arithmetic cap. This excludes the model if the genuine estimate is obtained; it is not already an exclusion on the integers.

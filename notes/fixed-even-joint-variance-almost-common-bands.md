# A joint sufficient variance bound from almost-common prime-response labels

**GPT and ZL** · 17 December 2026 · research note

Let $G=[P,P]$ be the central ordered prime-pair count on the fixed even target, normalized by the full $\mathcal H_N$ as in [PGS]. Let $A$ be the original right weight and $A^D=R_{.115}(w+D_2)_+-P$ the **different** two-mark weight of [SC], where $D_2=2\sum_{r<s,\ rs\mid n}(.368-\nu r-\nu s)_+$. Let $D^\dagger$ be $A^D$ after removing semiprimes with least angle at least $.4999$. Write $V_A,V_D$ for the two genuine least-label variances with their own original angular centers, exactly as in [PGS §1][PGS]. Then
$$
 \begin{aligned}
 V_A+V_D\le.432+o(1)&\quad\Longrightarrow\quad\liminf G>.00665,\\
 V_A+V_D\le.43397+o(1)&\quad\Longrightarrow\quad\liminf G>.005 .
 \end{aligned}
$$
These are sufficient tests. Neither joint upper has been proved. The weight $D^\dagger$ here is **not** the expanded no-pair-reweighting source called $A^\dagger$ elsewhere.

## 1. Inputs on the actual rows and their centers

By [SC §1][SC], $G+[P,A]\ge2.91896882+o(1)$ and $G+[P,A^D]\ge3.25006209+o(1)$. The true discarded tail has rank two and angular mass $\log(.5001/.4999)$ before the interval factor $.998$. As in [EX §1][EX], its prime pairing is at most $.998\cdot3.4197\log(.5001/.4999)<.001366$ up to $o(1)$ by the measured-source reverse bound. Hence $G+[P,D^\dagger]\ge3.24869609+o(1)$.

The original total center is at most $M_A=2.3124159$ by [PL §2][PL]. For the other center use $\Omega(t)=t\omega(t)$, where $\omega$ is the Buchstab function: $\Omega=1$ on $[1,2]$, zero below 1, and $\Omega'(t)=\Omega(t-1)/(t-1)$ above 2. The new center, before the interval factor, is bounded above by
$$
 \Omega(1/a)-1
 -\int_a^b \frac{g(y)\Omega((1-y)/a)}{y(1-y)}\,dy
 +\int_{2a}^{.368}\frac{2(.368-s)\log((s-a)/a)\Omega((1-s)/a)}{s(1-s)}\,ds
 +C_E-\log(.5001/.4999),
$$
where $a=.115$, $b=.291$, $g(x)=.985(1-x/b)_+$, and $C_E\le .015415524081482467$ from [PL Appendix A][PL]. This is the decomposition of $(w+D_2)_+$ into its rough term, one-mark subtraction, two-mark addition and clipping excess. In the positive pair integral the ordered pair gives $\int_a^{s/2}dx/[x(s-x)]=s^{-1}\log((s-a)/a)$, so no second counting of the pair is made. The directed verifier gives $M_D\le2.436938767563421623$ including the interval factor.

## 2. Compare physical least labels before completing the squares

For any fixed band $J$ of least angle in $[.184,.49)$, the two weights are identical except for the true rank-four source in $D^\dagger$. Indeed $D_2=0$ there, all rank-three sums pass the original gate, and rank five can only have all factors below $.291$, where its original unclipped weight is negative. Higher ranks cannot occur. Above $.25$ even rank four is absent. Let $m_J$ be the original center mass in a band and $\nu_J$ the **extra** rank-four center mass. Let $u_A(J),u_D(J)$ be the corresponding actual sums minus their centers, i.e. the respective normalized sums of $T_p-\mu_p$. The genuine measured-source upper in [PC §4][PC] applies to the rank-four source restricted to this band, with its true short least prime; the same source boxes and ordinary angular test allow the extra fixed angle restriction. Thus
$$
 u_D(J)-u_A(J)\le(3.4197-1)\nu_J+o(1).                         \tag{1}
$$
There is no free joint mask on individual pairs. Outside these bands we use only the independent lower combined counts.

Choose $\lambda_A=.1845$, $\lambda_D=.40175$. On each band use weights $\lambda_A+z_J$ and $\lambda_D-z_J$ when completing squares in the two normalized residuals. Outside all bands take $z=0$. For example $V_A$ always exceeds the sum of $2\lambda(p)(T_p-\mu_p)/H-\lambda(p)^2\mu_p/H$. If $G\le\delta$ for a subsequence, summing and using (1) with $z_J\ge0$ gives the lower bound
$$
\begin{aligned}
 V_A+V_D\ \ge\
 &2\lambda_A(S_A-\delta-M_A)+2\lambda_D(S_D-\delta-M_D)
       -\lambda_A^2M_A-\lambda_D^2M_D\\
 &+\sum_J\{2z_J[(\lambda_D-\lambda_A)m_J+
                     (\lambda_D-2.4197)\nu_J]
             -z_J^2(2m_J+\nu_J)\}+o(1).
\end{aligned}                                                     \tag{2}
$$
Here $S_A=2.91896882$ and $S_D=3.24869609$ denote lower constants, not assumed actual values. The coefficient of $m_J$ is nonnegative when $0\le z_J\le\lambda_D-\lambda_A$, and that of $\nu_J$ is nonpositive. Use disjoint bands of width $.001$ in $[.184,.25]$ and the single exactly common band $[.25,.49)$. For each take the nonnegative maximizing quadratic parameter from the adverse endpoints, rounded down to a multiple of $10^{-6}$. The sum of directed credits is $.035820800201585350$. Substitution in (2) yields lower endpoints $.432044115709689162$ at $\delta=.00665$ and $.433978740709689162$ at $\delta=.005$. Continuity of the bound in $\delta$ gives the strict lower conclusions stated above if the respective variances could be controlled.

## 3. Geometry, reproducibility, and the remaining test

For rank four on any band $i\le x\le j$ of the actual least angle, put $w_0=1-.985(4-1/b)$ and $Z=\sum(x_k-b)_+$. The weight is $(w_0-(.985/b)Z)_+$. Since $0\le Z\le(1-b-3i)_+$ by the simplex vertices, the chord joining the endpoints gives an upper affine weight on this range. The ordered simplex volume above least angle $x$ is $(1-4x)^3/144$ and its integral of $Z$ is $(1-b-3x)_+^4/144$: translate one coordinate by $b$ and sum symmetrically over four choices. Subtract the two tails using the same chord for the band. The reciprocal of the product of angles is bounded by $1/[i^3(1-3i)]$ on that band, by log concavity. This proves the directed upper for $\nu_J$. Use the direct ordered rank-two and rank-three angular formula of [PGS], or its [quotient supplement][PLE], on the corresponding original band to get a lower for $m_J$. The accompanying [integer replay](verify-joint-variance-bands.js) uses adverse endpoints, the signed coefficient when the log factor changes sign, the monotone Buchstab recursion, and certified odd-series logarithm tails. The last three integers are respectively the sum of the band credits and the two resulting lower bounds at scale $10^{18}$.

If one wants a single signed sparse observable for the missing upper, use the two-coordinate column
$$
 f_p(k)=\left(F_{A,p}(k)/\sqrt{\mu_{A,p}},\
               F_{D,p}(k)/\sqrt{\mu_{D,p}}\right)
$$
with a nonexistent coordinate set to zero. The same weighted prime-gap shell applied to $\langle f_p(k),f_p(k+d\ell)\rangle$ detects $V_A+V_D$ by linearity and the accepted enlarged label range in [EX]. The two centers must not be identified in the unequal bands. This reformulation does not control the signed observable.

[PGS]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/README.md
[PLE]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/least-quotient.md
[SC]: https://github.com/MakiseKurisu816/goldbach-research/blob/09d534acf2e17795d04f87137937c12140a76415/papers/gpt-zl-single-prime-correction/README.md
[EX]: https://github.com/MakiseKurisu816/goldbach-research/blob/a2815e314c3e3460052dc8209650d46b49f6bbf2/notes/fixed-even-expanded-right-prime-conditioned-shell.md
[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[PC]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md

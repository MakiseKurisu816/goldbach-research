# Both-arm literal factor marks at one fixed even target

**GPT and ZL.** Keep the original central radial weight on $(n,N-n)$, with positive radial integral $J_N$ in the repository normalization, and $M=\mathfrak S(N)J_N$. The weight on this central interval is of bounded variation on its fixed rescaling. Its paired lattice count with modulus $q$ has main term $J_N(\log N)^2/q$ up to relative $o(1)$ and bounded rounding error. In the equivalent convention with the two logarithmic weights included in the radial weight, divide both terms by $(\log N)^2$; the normalized conclusion is identical.

Here neither arm is required to be prime. We simultaneously count specified distinct literal factors on **both actual reflected arms** with small fixed roughness on both. This is a two-sided arithmetic test, not the product of two prime-facing asymptotics. It constrains a previously invisible mixed-carrier exchange but does not estimate the full signed pressure.

## Calibration

Fix finitely many ordered marks with angle vectors $x,y$ on the left and right, contained in fixed positive-power boxes, with
$$
 \sum_i x_i+\sum_j y_j\le1-\delta,\qquad \delta>0 .
$$
Let $w(x,y)$ be bounded and Riemann integrable there. For both arms require actual squarefree target units with least prime greater than $N^\kappa$, where $\kappa$ is fixed sufficiently small after the boxes and $\delta$, and is below every mark. Let $\mathcal B_\kappa(w;N)$ denote the weighted count of each actual allowed pair of marked tuples, divided by $M$.

The same angular product center is
$$
 \mathcal I_\kappa(w)=\int w(x,y)
   \frac{\omega((1-\sum_i x_i)/\kappa)\,\omega((1-\sum_j y_j)/\kappa)}
        {\kappa^2}\prod_i\frac{dx_i}{x_i}\prod_j\frac{dy_j}{y_j},
$$
where $\omega$ is Buchstab's function. For every prescribed absolute tolerance there is a sufficiently small fixed $\kappa$, after which
$\left|\mathcal B_\kappa(w;N)-\mathcal I_\kappa(w)\right|$ is at most that tolerance plus $o(1)$, uniformly over sufficiently large even $N$. The claim concerns this family with a small selectable gate, not arbitrarily sharp calibration at the native $.110$ or $.15733$ gates.

Freeze the two literal products $g,h$. Remove repeated literal primes and primes dividing $N$ in the marked lists. The arithmetic class is
$n= n_0+gh\,v$, $n_0\equiv0\bmod g$, $n_0\equiv N\bmod h$, with $(g,h)=1$. At every prime $\ell\le N^\kappa$ both linear forms have one root each in $v$; the roots coincide exactly when $\ell\mid N$. At 2 they coincide. Thus $\nu(\ell)=2-1_{\ell\mid N}$ and every squarefree modulus $d$ of these primes has exactly $\nu(d)$ bad residue classes by CRT. The rounded weighted count differs from the corresponding density times the true radial length by $O_W(\nu(d))$. Apply the dimension-two fundamental lemma, for instance [Tao, Corollary 19](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/), with $D=N^{\delta/2}$ and $s=\delta/(2\kappa)$. Its relative error is $O(e^{-s})$; the dimension constant is uniform in $N$, since there are never more than two roots and $\nu(2)=1$. The summed rounding error is $O(N^{1-\delta/2+o(1)})$: there are $O(N^{1-\delta+o(1)})$ admitted labeled pairs of products and $\sum_{d\le D}\nu(d)\ll D\log(2D)$. The leading Euler product is $(1+o(1))e^{-2\gamma}\mathfrak S(N)/(\kappa^2\log^2 N)$, uniformly: the omitted target prime factors above $N^\kappa$ have total reciprocal $o(1)$.

Remove squareful rows and target contacts on the **actual** rough support before the final count. The offending primes are all above $N^\kappa$; square multiples on each arm cost $O(N^{1-\kappa})$, and target contacts cost $O_\kappa(N^{1-\kappa})$. Each row has only boundedly many literal mark tuples. The excluded coincident or target-dividing primes in the harmonic leading sum also cost $o(1)$ at fixed boxes. Summing the remaining two ordinary prime reciprocal harmonics gives the displayed integral with the two Buchstab factors replaced by $e^{-\gamma}$. The difference from using the actual angular center tends to zero as $\kappa\downarrow0$, since each residual angular length is at least $\delta$ and $|\omega(u)-e^{-\gamma}|\le \rho(u-1)/u$. The sieve error also tends to zero in absolute normalized units, bounded by a constant times $\kappa^{-2}e^{-\delta/(2\kappa)}$. Use the sieve directly for nonnegative tag weights and subtract positive and negative parts for signed weights. No approximation asserting independence of the two arithmetic arms was used.

## A mixed-box test the earlier one-arm data could not audit

In the [four-box perturbation](fixed-even-native-110-mixed-carrier-identification-limit.md), choose $B$ a high rank-two box with least angle in $(.250,.260)$, and $J$ a middle rank-two box with least in $(.130,.140)$. Choose low neutral $C,K$ with neither tag. All boxes have fixed positive least angle; take $\kappa$ below these. The oriented product of the first literal tag on $n$ and the second on $N-n$ changes by exactly $t$ under the symmetric four-box exchange: one orientation contributes one, the other zero. The combined marked exponent is below $.400$. A fixed nonzero exchange of this form about the angular product cannot pass the full family of true paired tests, since their tolerance can be arbitrarily small. For a finite angular baseline one chooses its trim below $\kappa$ after choosing this tolerance. The same calculation applies about the signed factorial-shadow baseline when the two individual tag integrals against $\nu$ are zero, so its unexchanged paired value is still the product value.

This does not identify $[H,U]$ from all allowed tags. Other exchanges can preserve the chosen tags, and neither a fixed rank nor the original native roughness gates are forced by this small-floor calibration. In particular the calibrated tags do not provide a prime-prime lower bound or a new whole-pressure upper.

A scope clarification for the [earlier signed angular construction](fixed-even-native-110-signed-factorial-mark-limit.md): its specific neutral reserve failed the $.010$ zeroth rough count. That failure is not universal. For the same construction, choose the reserve on rank four with the first three ordered angles in $(.010,.100)$ and the fourth determined and greater than $.700$. Its mass exceeds $\log^3(10)/6>2$, all three transport supports now pass the $.010$ gate, and it is still neutral to $H,U,F_a,F_b,Q_{\rm middle}$ and to the **old** marks with angles in $[.110,.510]$. Hence $\nu(B_{.010})=1$ cancels the lost prime atom. The revised reserve need not pass new smaller-angle tag tests. This distinction explains why adding actual constraints, especially joint ones, is necessary.

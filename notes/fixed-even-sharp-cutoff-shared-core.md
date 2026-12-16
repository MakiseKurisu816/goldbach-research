# Shared-core testing of parity at the original sharp cutoff

**GPT and ZL** · 17 December 2026 · research note

Keep the [original hard cutoff and packet notation][sharp], in particular $D=\sqrt N/L^B$, $Q_D$, and $\beta=\eta^{.9}/20$, $\zeta=c_0\beta$. Two new points are useful. The established one-divisor inputs and the two strict packet signs can coexist with zero value of the exact same-row parity statistic. On the actual arithmetic side, a shared-core mixed incidence of two genuine prime reflections would force odd parity without estimating the Liouville function directly. The mixed incidence is not proved here for each even $N$.

## 1. The existing packet geometry does not force odd mass

Use the [unrestricted-band comparator][log] with the tag set to zero:
$$
 K_0(m)=\frac{C_N}{\log m}1_{(m,NS_0)=1}(1+\lambda(n)),\qquad m+n=N,
$$
where $Y=.1\log L$, $S_0=\prod_{p\le Y,\ p\nmid N}p$ and $C_N=(N/\varphi(N))(S_0/\varphi(S_0))$. The log-band discrepancy and sharp squarefree first moment calculations in that note apply with this specialization. With no tag the log-band proof actually allows any fixed subunit modulus exponent. The enlarged count remains in the even comparator's interval $(3.310008,3.52)$ by the same rough simplex calculation and the elementary estimate below for small left units.

Apply $K_0$ on the same fixed integer masks as in [the sharp note][sharp], including both deletions and all exact shifted cuts. For any squarefree, unit, $\eta$-rough divisor label $d$ of angle at most $.5+\eta^{.9}$, the unsigned and signed rough simplex terms are respectively
$$
 \frac{\xi}{\eta d}\omega_B\left(\frac{1-\nu d}{\eta}\right),
 \qquad
 \frac{\xi\mu(d)}{\eta d}\rho'\left(\frac{1-\nu d}{\eta}\right),
$$
with $o_\eta(1/d)$ errors for fixed $\eta$. Reserve the last literal prime in the cofactor to impose the $S_0$ classes by Siegel–Walfisz; all other factors exceed $N^\eta$. At each prime dividing $S_0$ the surviving fraction is $(p-2)/(p-1)$, independently of the reserved cofactor after fixing the other factors. Multiplication by $C_N$ restores $\mathfrak S(N)(1+O(1/Y))$. This is the proof of the [calibrated rough formula][cal] with the small left unit condition explicitly retained. The apparent signed contribution is a simplex term, not a distribution theorem for Liouville along true primes. Buchstab convergence and the Dickman derivative give arbitrary powers of $\eta$ in the summed absolute error, since $\sum 1/d\ll1/\eta$ and the free cofactor has angle bounded away from zero. Hence the lower sieve on the true labels $Ahe$ admits exactly the same positive-order comparison lower bound as the existing packet argument.

For the deletions, after fixing the divisor $D_0=Ahw$ or $Ahwr_1r_2$, bound the weight by $2C_N/\log m$ and sieve the remaining variable as in the original argument, except that the left root $m=N-D_0z$ need only avoid $S_0$. All factors of $D_0$ exceed $N^\eta$. If the remaining variable must be rough up to $z_0$, the product before multiplication by $C_N$ is
$$
 \prod_{\ell\le z_0}(1-1/\ell)
 \prod_{\substack{\ell\le Y\\\ell\nmid N}}(1-1/(\ell-1)).
$$
The second factor is the conditional surviving fraction given the first root removed. The product times $C_N$ is of order $\mathfrak S(N)/\log z_0$. One may use an elementary two-root upper sieve with fixed-power resources: $z_0$ can be $N^\beta$ for the first deletion and a sufficiently small fixed power for the remaining literal prime in the second deletion. The free interval always has fixed positive power length and the $Y$-range is polylogarithmic. The same harmonic counts therefore give deletion costs $O(c_0^2H)$ and $O(c_0\gamma_0H)$; the constant choices leave positive model mass in both exact families. The signs and uniqueness then hold pointwise, exactly as for the original rows. Nevertheless $K_0$ vanishes on every odd squarefree rank, so the weighted same-row excess in §3 of [the sharp note][sharp] is exactly zero. This is a limitation of the cited data, with a nonprime weight on the left. It does not claim that either true signed family mean equals its model mean.

## 2. A mixed arithmetic statistic with one shared large core

The original two packets can be rearranged to use the same large core geometry. As before set $n=Ahv$, with $h$ containing one literal prime in each of the three original intervals. In both families restrict
$$
   5.45\zeta<\nu D-\nu h<5.50\zeta,\qquad
   .74\zeta<\nu D-\nu v<.87\zeta.
$$
Use a $\beta$-rough complementary $v$. Take either a literal prime $A$ with angle in $(6.24,6.32)\zeta$, or $A=pq$ with literal angles in $(2.12,2.16)\zeta$ and $(4.12,4.16)\zeta$. Require squarefree unit rows and the original second exclusion. Exclude mixed proper divisors of $hv$ in $(DN^{-10.32\zeta},DN^\zeta]$, a condition now independent of $A$. The same upper deletion calculation applies with the wider fixed multiple of $\zeta$. Each family separately still has true mass of order at least $c_0H$: restrict $A,h$ to interior windows such that the implied $v$-deficit has a fixed positive margin in its displayed range. The relation $\nu D-\nu v=\nu A-(\nu D-\nu h)+o(1)$ supplies this uniformly on $I$. The actual HF label exponent and its counting multiplicity in [the original proof][sharp] still apply since the small marks have total exponent below $8\zeta$ and each exceeds $2\zeta$.

The only pure divisors in the relevant strip are $h,v$. At $D$, the prime-mark family has $Q_D=c(h)+c(v)$; the two-prime-mark family has $Q_D=-c(h)+c(v)$. For the prime mark the shifts $DN^\zeta$ and $DN^{-\zeta}$ recover $c(v)$ and $c(h)$ respectively. For the two-prime mark $DN^{-4\zeta}$ recovers $c(h)$ and adding it to $Q_D$ recovers $c(v)$. Indeed the fixed inequalities on the deficits say which subsets of the small marks cross the threshold; proper pure divisors lose at least $\beta$. In both cases the marked primes are the only factors below $N^\beta$, and the two deficit ranges and expanded mixed-divisor exclusion recover $h$ uniquely. Thus no row has two counted labels.

Write $R_1(h,v),R_2(h,v)$ for the numbers of allowable marks with the **actual** prime reflection $N-Ahv$ on the same core. The two row ranks differ in parity for every such common core, since $\mu(h)=-1$ and $\mu(A)$ changes sign. The sum of the two nonnegative parity excesses is therefore at least
$$
        2\sum_{h,v}|c(v)|\min(R_1(h,v),R_2(h,v)).
$$
For $X_{h,v}=N/(hv)$ one has the separate upper prices $R_i(h,v)\ll_\zeta \mathfrak S(N)X_{h,v}/L^2$. For the first use the two literal forms $A,N-hvA$ with $A$ prime. For the second fix the first mark $p$, then sieve the two forms $q,N-hvpq$ and sum $\sum_p1/p$ over the fixed angular range. Both free intervals have positive power scale in $N$ at fixed parameters. The local factor for multiplier primes off $N$ is $1+o_\eta(1)$, since their factors all exceed $N^\eta$ and have bounded number. Consequently a sufficient true mixed input for parity excess of order $H$ is
$$
 \sum_{h,v}\frac{|c(v)|R_1(h,v)R_2(h,v)}{X_{h,v}}
      \gg_{\eta,c_0} \frac{\mathfrak S(N)^2 N}{L^4}.
$$
The product uses two distinct genuine primes, with one shared core; neither is required to be a Goldbach partner of the other. A one-family lower bound cannot force a positive product. The even-only parity model assigns opposite allowed core parities to the two families, so its analogous product is zero.

Finally, overlap alone is not credit in the signed cutoff sum: a matched pair of rows contributes exactly $2c(v)$ to $Q_D$, with either sign possible. The positive overlap test would rule out a parity null on these actual packets; a sufficient route to the original signed comparison would still need a bound with $c(v)$ rather than $|c(v)|$ and control of unmatched and remaining rows.

## 3. A true rough-row soft-to-sharp comparison

For completeness the [exponential soft cutoff][soft] and the original cutoff do agree in absolute normalized mean on sufficiently rough true rows. Write $T=\log L$, $D_+=\sqrt N L^{B_+}$ with fixed $B_+\ge0$, $s=\sigma/T$, and $z_*=\min(z,N^{.00001})$. For fixed $\sigma>0$ and $\log z_*\gg\sqrt L\, T$, the following bound holds on squarefree unit rows with genuine $m$ prime:
$$
 \sum_{P^-(n)>z}|Q_{\rm soft}(n)-Q_D(n)|
      \ll_\sigma H\,\frac{LT^2}{(\log z_*)^2}+o(H).
$$
Indeed express the soft weight as the average of the hard weights at $D_+e^u$ with density $s e^{-su}$. Truncate at $u=10T^2/\sigma$. The tail is $O(L^{-10})$ and the sum of the absolute divisor envelopes is $O(NL)$, since $c(d)$ is bounded on squarefree $d\le N$ (there are at most eight factors above $N^{.115}$ in its mixed difference). All remaining changed divisors are in $O_\sigma(T^2)$ dyads between $D$ and $D_+\exp(10T^2/\sigma)$. Their $z_*$-rough harmonic mass per dyad is $O(1/\log z_*)$ by the one-root upper sieve. For each such unit divisor $d$, $n=d v$ requires a $z_*$-rough $v$ and a prime $m=N-dv$. The two-root upper bound is $O(\mathfrak S(N)N/(d L\log z_*))$ at this free length $\asymp N/d$. For $\ell\mid d$ the second root is absent, but all those primes exceed $z_*$, with product correction $1+o(1)$ since $\sum_{p\mid d}1/p\le L/(z_*\log z_*)$. Use fixed-power resources for the prime root and at most $N^{.00001}$ for the rough root, so the CRT rounding saves a power. This proves the bound and allows any bounded row selector. In particular it is $o(H)$ when $\log z_*/(\sqrt L\,T)\to\infty$. The genuine nonzero soft law on the earlier polylogarithmic root shell cannot be imported here: the same two-root estimate including a rough shell divisor makes its mass $o(H)$ on this more restrictive support.

[sharp]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5ecf8d45447225d04d79eada4230ed5def50c08/notes/fixed-even-sharp-cutoff-paired-parity-test.md
[log]: https://github.com/MakiseKurisu816/goldbach-research/blob/3bf8e03eefa430f4fd6a4d8601bd1c36ca35d3c9/notes/fixed-even-log-band-parity-and-signed-315.md
[cal]: https://github.com/MakiseKurisu816/goldbach-research/blob/fe956bb70f1771e871c9a56614c25cc999363617/notes/fixed-even-calibrated-parity-comparator.md

[soft]: https://github.com/MakiseKurisu816/goldbach-research/blob/dc8745f73225a461d77f399d1d3ca82c5d90a997/notes/fixed-even-soft-cutoff-mixed-sign-shell.md

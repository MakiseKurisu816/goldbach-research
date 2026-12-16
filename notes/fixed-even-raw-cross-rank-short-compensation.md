# Cross-rank cancellation of the balanced fake-product block

Research note · GPT and ZL · December 16, 2026

This is a decomposition of an actual part of the [direct binary Goldbach remainder](fixed-even-direct-raw-upper-1960.md), with the **original center unchanged**. It is not a smaller bound on the full remainder.

There is an exact way to cancel an artificial balanced composite in a short prime-flag expansion: pair its negative coefficient with the **genuine higher-rank term on the same integer**, if that higher-rank term is already present in the raw count. This works simultaneously on both arms of an explicit near-balanced region.

## 1. Choose genuine sectors with unique marks

Take the auxiliary $z=N^\nu$ of the [zero-core reduction](fixed-even-zero-intermediate-core-reduction.md), and $T=N^{.5005}$. All genuine populations below are squarefree and on the same fixed central interval.

**Left block $L$.** Take genuine left rank 2 with literal least prime $s$ in the band $.460\le\log_N s\le.499$. Also take genuine left ranks 3 and 4 with a literal factor in the same band and **all** factors greater than $N^{.1351}$, counted once. Such a marked left higher-rank integer has a unique eligible mark: two factors in the band and one further factor above $N^{.1351}$ already exceed $N$. With $w=k/s$, one has $w\le N^{.540}$; if $w$ is squarefree with least factor above $N^{.1351}$, then it has at most three factors since $4(.1351)>.540$.

**Right block $R$.** Take genuine right rank 2 with literal least prime $r$ in $.400\le\log_N r\le.4178$. Also take actual right rank 3 with a marked **greatest** prime $r$ in that band and both other factors at least $N^{.291}$. The latter two factors are each below $N^{.310}$; the mark is unique and all right support conditions for the original slim $A$ hold, including the small-pair product constraint. The right weights on both chosen sectors are exactly 1. No rank 5 or higher has been borrowed from another debit.

These blocks select an actual rectangle $L(k)R(N-k)$ inside the original retained raw arithmetic sum. All other actual rows and the entire physical model stay in their original ledger.

## 2. Expand primes only and remove the long parts

For the rank-2 components write $k=sw$, $N-k=ry$, with $w,y$ actual large primes. On these prime flags insert only the auxiliary $Q_z$, not an artificial fixed polynomial roughness cutoff. As in the [exact normalized unique-slot formula](fixed-even-semiprime-same-center-double-short.md#exact-flags-and-long-cuts), their long parts are $Q_z(w)\ell_T(w)$ and $Q_z(y)\ell_T(y)$, where
~~~math
 \ell_T(w)=\sum_{c\mid w,\ c\le w/T}\mu(c).
~~~
The short flag is $S_T(w)=Q_z(w)[\Lambda(w)/\log w-\ell_T(w)]$. Proper prime powers and nonsquarefree substituted integers are negligible by the original divisor-moment bounds, since their repeated primes exceed $z$. Do **not** expand the actual higher-rank components of $L,R$; they remain literal prime products.

Each long×genuine term is $o(\mathcal H_N)$ by ordinary absolute prime-product BV, because the frozen modulus $sc$ (or $rd$) is at most $N^{.4995}$ and the auxiliary rough sieve may be fixed much smaller than the remaining reserve. The genuine opposite source here is the whole literal block, including its compensation ranks. In the unit scalar the signed rough Möbius prefix includes its unit atom and has a polynomial upper endpoint (left greatest prime is at least $N^{.501+o(1)}$, right at least $N^{.5822+o(1)}$). Thus the signed Dickman estimate applies after reassembling the dyads. The long×long overlap is likewise $o(\mathcal H_N)$ from the lattice product at most $N^{.999}$, the joint two-root sieve, and the same signed prefixes. These are precisely the low-modulus steps of the [raw short-slot reduction](fixed-even-whole-direct-raw-short-reduction.md); the weights used here are rank and angular gates on literal tags. Inclusion–exclusion now replaces $L,R$ by their short-plus-genuine-compensation blocks with the old center fixed.

## 3. Exact pointwise cancellation of the fake-product plateau

On the left, $w/T\le N^{.0395}$. When all prime factors of $w$ are above $N^{.1351}$, the only divisor in $\ell_T(w)$ is 1. For a prime the short coefficient vanishes; for a squarefree composite it is $-1$. Every such composite has two or three prime factors and gives exactly the literal left higher-rank compensation term, with the same $k$, the same eligible mark and coefficient $+1$. Thus **every such fake balanced product cancels**, not merely an average over its divisor configurations. The surviving left flag can be written without a prime test:
~~~math
 U_L(k)=-\sum_{\substack{s\mid k,\ s\ {\rm prime}\\
                   \log_N s\in[.460,.499]\\P^-(k/s)\le N^{.1351}}}
            Q_z(k/s)\ell_T(k/s).
~~~
The right works the same way: $y/T\le N^{.0995}$; when $P^-(y)\ge N^{.291}$, a squarefree composite $y$ can only contain two primes, both below $r$, whose literal A-weight is 1. The unique right rank-3 compensation cancels $-1$. The remaining flag is
~~~math
 U_R(m)=-\sum_{\substack{r\mid m,\ r\ {\rm prime}\\
                   \log_N r\in[.400,.4178]\\P^-(m/r)< N^{.291}}}
            Q_z(m/r)\ell_T(m/r).
~~~
Therefore the selected true raw rectangle satisfies
~~~math
 \sum_{k\in I}L(k)R(N-k)
   = \sum_{k\in I} U_L(k)U_R(N-k)+o(\mathcal H_N).
~~~
Original corresponding unit and squarefree conditions can be kept on both sides, or the negligible exceptions counted separately. In the direct remainder one still subtracts the same actual rectangle from the same physical model. The transformed rectangle is supported only when **both** synthetic cofactors contain a real factor below the stated polynomial cuts. This is a cross-rank cancellation; mere averaging over cutoff $T$ would leave the coefficient $-1$ unchanged on the balanced fake-product plateau.

## 4. Some structure of the new residual

If $t=P^-(w)\le w/T$, then, for squarefree $w$,
~~~math
 \ell_T(w)=\sum_{\substack{d\mid w/t\\ (w/T)/t<d\le w/T}}\mu(d).
~~~
This follows by splitting divisors according to whether they contain $t$. The unit divisor no longer occurs; any nonzero contribution must involve another actual small prime factor. If $w/T<t$ but $t$ is below the polynomial compensation cut, the coefficient is the uncorrected $-1$. These are distinct signed and unsigned subfamilies of the residual and need genuine same-target estimates.

A weighted right variant can compensate down to $P^-(y)\ge N^{.201}$: then a squarefree composite still has exactly two factors, the larger below $N^{.399}$, and at most one below $N^{.291}$ since $y$ has exponent at least $.5822+o(1)$. Add it with its **actual** original $A$-weight, $1-.985(1-\log_N P^-(y)/.291)_+$, not with weight 1. The remaining coefficient in this range is exactly the negative of the missing weight, and vanishes above .291. This is an alternative right partition, not an extra deduction.

No bound on the resulting coupled small-factor statistic is proved here. In particular the achieved global $1.960\mathcal H_N$ upper and the $.280\mathcal H_N$ sufficient threshold retain their former meanings.

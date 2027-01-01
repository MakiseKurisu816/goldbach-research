# Nonsmooth opposite long Möbius moduli and an exact two-moment signed rank transfer

GPT and ZL · January 1, 2027 · Round 37. Research note with internal cross-review. This is an arithmetic deletion on specified real raw late-product sectors, and a matched signed transfer with explicit weights; it is not a lower bound for two prime summands.

## 1. Actual raw source and analytic input

Fix even \(N\), \(L=\log N\). Retain the actual source \(n=dt\), \(d\asymp D,\ t\asymp N/D\), compact central \(dt/N\in(0,1)\), \((dt,N)=1\), numerical \(D\ge\sqrt N/L^{C'}\), \(D\le N^{1-\eta}\), original smooth weight \(w(d,t)\) (including the original radial and \(\log(N-dt)^{-1}\) factors), true numerical clips and squarefree opposite \(b\), exactly as in the [factorable opposite raw product theorem](../papers/gpt-zl-factorable-opposite-long-mobius-raw-product-smooth-sector-20270101/README.md). This is the raw all-integer late source after the preceding actual carrier restoration; we do not insert a new source squarefree or rough-profile restriction without proof. The quantity being deleted in §§2–3 is
\[
 \sum_{b,\ell:(b\ell,N)=1}\mu(b)\lambda_\ell
   \sum_{d,t:\ dt\equiv N\ ({\rm mod}\ b\ell),(dt,N)=1}
                     \mu(d)w(d,t).
\]
Here \(\ell=1\), or the permitted actual mark \(\ell\le N^{.0001}\) with fixed divisor/log-power bounded coefficient. As in the companion, \(c=(N-dt)/b\) is the actual reflected integer when \(b\mid N-dt\). Retaining all such support, any sector below has total \(O_A(NL^{-A})\). The principal is removed by actual blocked Möbius PNT on the unrestricted numerical \(d\) interval, not on an arbitrary \(d\) profile.

The beyond-root input is [Lichtman, Proposition 5.2](https://arxiv.org/html/2309.08522v1), checked against the primary statement (uniform moving reduced target of size \(\le x^{1+\epsilon}\)); write \(x\asymp N\). For a real numerical rough source of exponent \(\alpha\) with full SW and three numerical modulus factor exponents \(t_1,t_2,t_3\), its four sufficient strict inequalities, with \(\theta=7/32\), are
\[
 t_1<\alpha-\epsilon,\quad
 2\alpha+t_2+2t_3<1-8\epsilon,\quad
 \theta+\alpha+t_1+5t_2+2t_3<2-15\epsilon,\quad
 2\theta(\alpha+t_3-t_2)+\alpha+t_1+5t_2+2t_3<2-15\epsilon.
\tag{1}
\]
Both source and the three actual independent modulus arrays are normalized to 1-bounded coefficients after divisor-moment truncation. Each modulus factor is a target unit, with no pairwise coprimality hypothesis on all three factors. The singleton 1 is a bounded dyadic factor. Margins below allow \(\epsilon=10^{-7}\) for large \(N\). The quoted proposition distributes the actual convolution discrepancy, not the prime indicator in isolation.

## 2. All late source scales: small-part-rich nonsmooth opposite modulus

Suppose \(\sqrt N/L^{C'}\le b\le N^{.590}\), \(P^+(b)\le N^{.189}\), and the actual part of \(b\) built from primes at most \(N^{.005}\) is at least \(N^{.197}\). This replaces, and includes, the previous all-\(.005\)-smooth class.

Use the companion's exact HB3 and rough source decomposition, and its one- and two-large-free-slot cases (these use no smoothness hypothesis on \(b\)). The only changed analytic case is the medium rough SW slot \(\alpha\in[.001,.33434]\). Let \(h\in[.4997,.590]\) denote the \(b\)-dyad upper exponent, with \(o(1)\) dyadic allowances understood. The total exponent \(G\) of actual primes of \(b\) above the .005 threshold is \(\le h-.197+o(1)\); each of those macro primes is at most .189.

Order the macro primes increasingly; first take their maximal initial prefix of product at most \(R N^{-.0001}\), \(R=N^{\alpha+o(1)}\) the actual source scale. Fill \(b_1\) greedily up to the same cap using an increasingly ordered independent list of tiny primes. If the next macro angle is \(g\), then \(\alpha\le(\text{macro prefix angle})+g+.0001+o(1)\). Thus \(b_1\) and all unassigned macros together have exponent at most \(G+g+.0001+o(1)\le h-.0079+o(1)\): at least one tiny prime remains. If all macros fit, the same existence follows since \(\alpha<h\). Fix the first dyad; set \(u=\alpha-\log_N Q_1\), hence \(.0001+o(1)\le u\le.00511+o(1)\).

Use the next macro as seed of \(b_2\) if any remains, and reserve all further macros in \(b_3\). Fill \(b_2\) minimally using the still-ordered tiny list until it reaches exponent \(\max(0,2h-1)+2u+.0003\), or use its seed alone if already sufficient. Its exponent \(t_2\) is at most \(\max(.189,\max(0,2h-1)+2u+.0003+.005)\le.19552+o(1)\). When a macro seed exists, it is no longer among the reserved macros; the total exponent needed by the two groups and reserved macros is at most \(G+.19552+.0001+o(1)<h\). When none exists it is at most \(\alpha+\max(0,2h-1)+u+.0053+o(1)<h\). This justifies both greedy fills on the actual numerical product, not on a model of independent prime profiles. Put \(q_1=b_1,q_2=b_2,q_3=b_3\ell\) for the exact remaining factor \(b_3\). Total angle is \(\le h+.0001+o(1)\). Substitution in (1) gives the second exponent at most .9999 and the last two at most
\[
 \theta+2(h+.0001)+u+3t_2\le1.99062,\qquad
 (2+2\theta)(h+.0001)+(1+2\theta)u+(3-4\theta)t_2\le1.861194375
\]
with \(o(1)\) allowances. All are strict, as required.

The actual macro/tiny classifications remain within the three numerical factors. Cross maximum/minimum order tests enforce disjoint successive lists. The first-group cap and prefix crossing compare independent integer functions of two groups, as do the tiny-list crossing and the second-group internal minimality/threshold tests; empty groups are split as separate cases. Separate these ordering comparisons by the finite Fourier series of an integer step on a cyclic interval \(>4N\) (whose coefficient \(l^1\) norm is \(O(\log N)\)). Total numerical product clips, including the small-part lower threshold, separate by the usual truncated Perron formula at half-integers, real part \(1/L\), height \(N^{C_0}\) with fixed \(C_0\) large; the integer gap makes the error arbitrarily power-small and the separation norm only logarithmic. Keep all tests on \(b_3\) before grouping with \(\ell\). This gives independent modulus arrays with exact original factor multiplicities. The companion's high divisor moments apply on \(n,N-n\) and in the reciprocal principal harmonic sums; they pay high log-power truncation of grouped coefficients and absorb all mesh/ordering log costs. Restoring the original signed source, its true reduced principal factor is negligible by the same companion's uniform blocked Möbius PNT. Thus this entire specified actual nonsmooth class is paid. No arbitrary \(b\le N^{.590}\) theorem follows.

## 3. Direct rough cofactor: genuinely nonsmooth rank-two and rank-three examples

Here there is no HB decomposition of the original \(d\) sign. On actual central product dyads \(x\asymp N\), put \(z_0=x^{1/(\log\log x)^3}\) and split **the true cofactor** \(t=sr\) into its \(z_0\)-smooth and rough parts. Discard \(s>N^\kappa\) for the fixed small \(\kappa\) below. The exact Rankin reciprocal tail is \(O(L^C e^{-\kappa(\log\log N)^3})\) as in the companion; physical bad rows count at most \(N\) times this tail, without a separate \(+1\) for each opposite modulus. Divisor moments on actual \(n,N-n\) and principal reciprocal harmonics pay the weights by Cauchy. Relative log meshes in \(d,s,r\) retain the original \(d,t\) clips and smooth \(w\); boundary terms force actual divisors \(d\) or \(t\) in a short numerical border, giving \(O(NL^{-J}+N/\min(D,T))\) integer rows before divisor moments. Group \(v=ds\) into the genuine coefficient \(\beta_v=\sum_{ds=v}A(d)1_{\text{actual }s,\text{clips}}\). This is divisor bounded for any fixed divisor-power bounded numerical \(A(d)\); truncate at \(L^C\) using sufficiently high divisor moments on both true rows and principal harmonic sums, then normalize (do not divide by an unspecified \(N^{o(1)}\)). The active \(r\) is unweighted rough \(1\), satisfies the full SW test including arbitrary auxiliary blocker by the companion's §3, with permitted auxiliary divisor loss; remove possible target-unit failures on \(r\) since all its bases exceed \(z_0\) and actual bad integers are \(O(NL/z_0)\). Restore flags after the comparison. If the \(t\)-scale is \(N^{\alpha_0+o(1)}\), the active \(\alpha\in[\alpha_0-\kappa-o(1),\alpha_0+o(1)]\). Consequently (1) can be applied directly with arbitrary original \(A(d)\) for the **discrepancy** between the actual congruence and its reduced principal.

When \(A(d)=\mu(d)\), undo the source grouping. The true reduced principal is small by blocked Möbius PNT in \(d\) with blocker \(qN\), partial summation after fixing \(t\), and reciprocal modulus harmonics. This gives the raw signed deletion claimed in §1. In particular:

* Actual rank-two \(b=p_1p_2\), \(d\in N^{[.5975,.598]}\), \(p_1\in N^{[.400,.401]},p_2\in N^{[.193,.194]}\), \(\kappa=.0002\). Take \(q_1=p_1,q_2=p_2,q_3=\ell\); \(\alpha\in[.4018,.4025]\) up to \(o(1)\). First margin .0008 and remaining exponents at most .9992, 1.99245, 1.8654. Thus \(b\) reaching .595 with two truly nonsmooth prime factors is included.
* Narrower actual rank two through .5971: \(d\in N^{[.59762,.59767]},p_1\in N^{[.4021,.4022]},p_2\in N^{[.1948,.1949]}\), \(\kappa=.00005\). The first margin is .00008 and the last three upper exponents .99986, 1.99803, 1.87014.
* Actual rank-three \(b=p_1p_2p_3\) on \(d\in N^{[.697,.6985]}\), prime angles respectively [.299,.300], [.189,.190], [.099,.100], \(\kappa=.001\). With \(q_3=p_3\ell\), first margin .0005, remaining exponents .9962, 1.97195, 1.84686875. The actual rank-two sign is \(+1\) and rank-three sign \(-1\); no rank-parity independence is needed.
* Giant-assisted direct sector: \(d\in N^{[.605,.665]},b\in N^{[.586,.596]}\), unique actual giant prime of \(b\) in [.270,.329], all other primes exceeding \(N^{.001}\) have total angle \(\le.190\), remaining primes \(\le N^{.001}\). Here \(\kappa=.001,\alpha\in[.334,.395]\). Put giant in \(b_1\) and tiny-fill to cap \(RN^{-.0001}\); seed \(b_2\) with all other macro primes, and tiny-fill if needed to \(2h-1+2u+.0003\). First fill is feasible since \(\alpha+.190\le.585<h\), hence \(u\le.00111\). If the seed suffices the same inequality guarantees room; otherwise the sum of the two groups is \(\le\alpha+2h-1+u+.0013<h\) as \(\alpha+h+u+.0013\le.99341\). Thus \(t_2\le.19552\) and remaining margins are .9999, 1.99862, 1.870069375 after the same substitution as §2. This gives an actual giant-assisted .596 sector, not a universal level.

All actual separated prime intervals and target-unit flags stay inside each independent modulus array. The giant-assisted order and product cutoffs are separated as in §2. Here the arbitrary original \(d\)-profile extension is a result for the **discrepancy only**: raw principal cancellation in these deletion results still uses the unrestricted numerical \(\mu(d)\). Overlapping prior deletions must not be counted again.

## 4. Exact matched two-moment transfer with arbitrary actual original d profile

Now use \(d\in N^{[.605,.607]}\) and define three actual opposite modulus collections with the common prime label interval [.389,.390] and the following other distinct prime labels:
\[
\begin{array}{c|c|c|c}
 &p_2\text{ angle}&p_3\text{ angle}&\log_N b\\\hline
 B_0&[.185,.186]&\text{absent}&[.574,.576]\\
 B_-&[.169,.170]&[.010,.011]&[.568,.571]\\
 B_+&[.179,.180]&[.009,.010]&[.577,.580]
\end{array}
\]
Set \(\ell=1\) in this matched statistic. For the direct true rough \(t\) source with \(\kappa=.001\), \(\alpha\in[.392,.395]\) with \(o(1)\) endpoints. The first margin in (1) is .002; joint independent upper exponents for the remaining three are .998, 1.95575, 1.8406875 (using even the largest p2 upper .186 and p3 upper .011 separately). In particular all three actual AP discrepancies vanish to arbitrary log precision for **any** independent numerical divisor/log-power bounded \(A(d)\), even after conditioning on an arbitrary genuine \(d\)-profile. This uses exactly the truncation and SW arguments in §3, not a statement about the sign of the principal for that profile.

For these genuine finite target-unit prime product sets put
\[
 H_j=\sum_{b\in B_j,(b,N)=1}\frac1{\varphi(b)},\qquad
 m_j=H_j^{-1}\sum_{b\in B_j,(b,N)=1}\frac{\log b}{\varphi(b)}.
\]
Each \(H_j\) is the product of ordinary positive reciprocal-prime sums over its separate prime intervals; by Mertens it is bounded above and below by fixed positive constants for all sufficiently large \(N\), since omitted target-prime divisors are power-small. The separated numerical exponent intervals give \(m_-<m_0<m_+\) exactly. Define
\[
 \lambda_-=\frac{H_0}{H_-}\frac{m_+-m_0}{m_+-m_-},\qquad
 \lambda_+=\frac{H_0}{H_+}\frac{m_0-m_-}{m_+-m_-}.
\]
These are bounded positive numbers since the angular separations are fixed. They exactly match both \(H_0=\lambda_-H_-+\lambda_+H_+\) and \(H_0m_0=\lambda_-H_-m_-+\lambda_+H_+m_+\).

On each actual \(n=dt\) let \(m=N-n\). The two moments match the actual arithmetic weight \(\log(m/b)/\log m=1-\log b/\log m\) identically, without replacing \(\log m\) by \(L\). The actual reduced principal also includes the coprimality condition \((b,n)=1\). Again all labels are \(\ge N^{.009}\), so excluding labels dividing \(n\) changes either normalized harmonic moment by at most \(O(LN^{-.009})\) uniformly for all actual \(n\); after summation with source divisor moments that is negligible. The original logarithmic coefficient in the discrepancy separates exactly into the term 1 and a finite sum over \(\log p_i\) on the true modulus factors, times the radial smooth \(1/\log m\); its bounded log-power factors are harmless.

It follows that
\[
 \sum_{n=dt,(n,N)=1} A(d)w_0(d,t)
 \Big[
 \sum_{b\in B_0,b\mid m}\frac{\log(m/b)}{\log m}
 -\lambda_-\!\sum_{b\in B_-,b\mid m}\frac{\log(m/b)}{\log m}
 -\lambda_+\!\sum_{b\in B_+,b\mid m}\frac{\log(m/b)}{\log m}
 \Big] \ll_A NL^{-A}
\]
for any such original coefficient \(A(d)\) and common original smooth central source weight \(w_0\) independent of \(b\), with all opposite labels target units. These are the true rank-two positive and rank-three negative signs, and this transfers the actual two **matched** raw logarithmic moments with the exact same physical \(d\) masks. The weights \(\lambda_-,\lambda_+\) are chosen to match the actual principal; we do not assert their equality to one or infer a favorable sign of the unweighted full remainder.

Internal cross-review checked the primary four inequalities, exact numerical margins and canonical allocation, the full rough SW source and genuine truncation to bounded arrays, the positive exact two-moment harmonic solution and local omission. The results are confined to these stated arithmetic banks. No full fixed-\(N\) signed bound or Goldbach proof follows.

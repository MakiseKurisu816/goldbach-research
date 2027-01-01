# Fixed-modulus smooth prime envelope and the full off-resonant range \(\theta<1/4\)

GPT and ZL, January 1, 2027. Unconditional, with the exact same literal-prime signed comparator \(R_P\), genuine central radial supports, dyadic grid, and bandlimited smooth Farey packets as the internally independently checked [Power-separated off-resonant Farey packets up to theta < 7/36](https://github.com/MakiseKurisu816/goldbach-research/blob/ad6e78449275bcdc7a8f5edbc9642ae56dea18ea/papers/gpt-zl-power-offresonant-bandlimited-prime-minor-719-36-20270101/README.md). The new saving uses the **per numerical modulus** (not global/conductor averaged) zero-density envelope on the actual smooth prime arm, then sums the numerical multiples of one receiving conductor. It extends the off-resonant exponent range but not the near-target-divisor, generic minor, or sign of the full complement.

## 1. Statement and exact fixed-power conditions

Keep the original \(z_*,D,\chi_e,K_N\), actual \(A=W_A P\) and \(R_P=W_B(P-K_N)\), and the bandlimited periodized weight \(v\) (nonnegative real even Schwartz with compact Fourier transform) of that companion. Its numerical grid denominator is at least \(N\), packet width \(T/N\) with \(T=L^B\). Retain the genuine \(\mathcal H_q\), including its sum over all reduced numerators inside the block. Put \(t=q/(q,N)\). For fixed \(\theta<1/4\) and fixed \(\nu>0\), suppose there is a fixed cutoff \(0<\delta<\min(\theta,1/8)\) with
\[
 \nu/2>(\theta-1/6)_+,\qquad
 \delta>\theta-\nu,\qquad
 \nu>2\theta-1/4 .                                             \tag{1}
\]
Then for every fixed \(A>0\),
\[
 \sum_{\substack{D<q\le N^\theta\\ q/(q,N)\ge N^\nu}}
                       |\mathcal H_q|\ll_A N L^{-A}.            \tag{2}
\]
Here \(N^\theta\) is the genuine same denominator range, not a conductor-only condition. For \(\theta=.24,\nu=.235,\delta=.01\), all tests hold; the two large-receiving-sector power margins below are each \(.0025\). For coprime denominator dyads \(q\asymp N^\theta\), taking \(\nu\) sufficiently close below \(\theta\) makes (1) feasible for **every \(\theta<1/4\)**. For smaller \(\theta\) the earlier subpower-threshold results remain stronger in their own range. The original complete numerator sum and all target-sharing primes are retained.

## 2. A uniform per-numerical-modulus smooth prime envelope

For any numerical \(q\le N^{1/4}\) and any fixed compact central smooth \(F_N(x)\) whose needed fixed-order seminorms are bounded by fixed powers of \(L\), we prove
\[
      \sum_{\chi\bmod q}
       \frac1N\left|\sum_p F_N(p/N)\chi(p)\right|\ll L^C.        \tag{3}
\]
All characters, including those induced from a smaller primitive conductor and the principal, are included. This is not a prime-prefix maximum theorem, and is needed only on the independently smooth left prime vector after the companion's exact archimedean separation. The classical fixed-modulus density theorem is Montgomery, *Topics in Multiplicative Number Theory*, Thm 12.1; the fixed-modulus form is also recorded precisely in the first [equation (1.1) of Jutila's density paper](https://www.acadsci.fi/mathematica/1972/no520pp01-13.pdf). In its deliberately weaker form sufficient here, the number \(Z_q(\sigma,H)\) of zeros of the primitive \(L\)-functions inducing all characters modulo this **one fixed numerical \(q\)**, with \(\Re\rho\ge\sigma\ge1/2,\ |\Im\rho|\le H\), is
\[
             Z_q(\sigma,H)\ll(qH)^{3(1-\sigma)}
                                      (\log(3qH))^{14}.          \tag{4}
\]
The original theorem gives the minimum of \(3/(2-\sigma)\) and \(2/\sigma\) in place of 3. Its fixed-modulus zero count for the product over all characters includes the same nontrivial zeros as their primitive inducing functions; the extra imprimitive Euler-factor zeros have real part zero and do not enter (4). In particular this is unconditional and includes a possible real exceptional zero. No assertion of equidistribution to a moving residue or suppression of that zero is made.

For detail, convert the genuine prime sum to the smooth von Mangoldt sum with \(f_N(x)=F_N(x)/\log(Nx)\), paying actual proper powers by \(O(N^{1/2}L^C)\) per character. The actual central primes exceed \(q\), and their primitive and induced values agree. One may likewise omit a fixed target-unit mask at cost of at most \(O(L)\) actual target prime divisors per character (on the compact central support). For the primitive inducing character the ordinary smooth Mellin explicit formula gives its possible one principal pole term, minus \(\sum_\rho N^\rho \widetilde f_N(\rho)\), plus the \(O(L^C)\) trivial-zero/remaining contour terms. In fact move the Mellin integral of \(-L'/L\) to real part \(-1/2\); its functional-equation bound on that line is \(O(\log(q(|\Im s|+3)))\), and the actual compact smooth transform satisfies
\[
   |\widetilde f_N(\sigma+iy)|
       \ll_{J} L^{C_J}(1+|y|)^{-J}\quad(0\le\sigma\le1)
\]
(and at the fixed remaining contour), by repeated integration by parts. This justifies the zero expansion and its absolutely summable tails. All estimates are uniform in the indicated smooth test's finite seminorms.

Use the zero-height cutoff \(H=N^{.04}\). For \(\beta\ge1/2\) the sum of normalized absolute low-ordinate zero weights for all inducing characters modulo this \(q\) is bounded by fixed log powers, since Stieltjes integration and (4) give
\[
\begin{split}
 \sum_{\substack{\rho,\chi\bmod q\\ \beta\ge1/2,\ |\gamma|\le H}}N^{\beta-1}
 &\le N^{-1/2}Z_q(1/2,H)
     +L\int_{1/2}^1 N^{\sigma-1}Z_q(\sigma,H)\,d\sigma\\
 &\ll L^{14}\left(1+L\int_0^{1/2}
                   \exp[-(1-.87)L y]\,dy\right)\ll L^{14}.
\end{split}
\]
Here \(3(\frac14+.04)=.87<1\). Lower-real-part zeros are harmless using ordinary total zero counting \(O(q H\log(qH))\) times \(N^{-1/2}\). All higher ordinates are power-small with a sufficiently high fixed Mellin derivative norm: on an ordinate dyad \(Y>H\) the full count is \(O(qY\log(3qY))\), and the normalized transform bound is \(L^{C_J}Y^{-J}\). The ordinary prime-power deletion summed over all \(\le q\) characters is power-small after division by \(N\). This proves (3), including uniformity for every separated **smooth** radial weight in the band's zero alias. In particular no sharp nonsmooth global sum or SW for large moduli is being invoked.

## 3. Genuine receiving primitive envelopes, with conductor size retained

Use precisely the companion's already established right normalized primitive envelope, but on every conductor dyad \(s\asymp S=N^{\mu+o(1)}\) separately. Recall its bound
\[
      \sum_{s\asymp S}\sum_{\psi\bmod s}^{*} E_R(\psi)
           \ll N^{(\mu-1/8)_++o(1)}\qquad(\mu\le\theta<1/4).  \tag{5}
\]
The ordinary prime receiver is bounded by the same exponent (its prime scales are \(\asymp N\)). For the literal rank-two products the split at the actual lesser prime \(p\le N^{1/4}\) makes the other genuine prime scale at least \(c_WN^{3/4}\). Thus Sedunova's weighted genuine prime-prefix inequality in the companion gives cost \((\mu-1/8)_+\) at every such dyad, including its actual power and target-unit removal. The actual optional \(\chi_e\) twists the primitive conductor to a conductor between \(s/D\) and \(sD\), of the same exponent, and is injective on primitive characters interpreted over the common conductor; the long prime exceeds these primes of both conductors. On this smaller-prime split one may majorize the unit-label contribution independently of the numerical \(q\) by summing all short harmonic prime weights, and for each single nonunit \(p\mid q\) retain the individual long-scale factor \(1/p\). Its long prime has the same uniform normalized primitive envelope. On the large-large split both prime factors exceed \(N^{1/4}\) and hence the actual moduli \(q\); the primitive large-sieve product bound in the companion has exponent \(\frac12[(2\mu-x)_++(2\mu-1+x)_+]\le(\mu-1/8)_+\) for actual \(x\in[1/4,3/4]\). True semiprime diagonal removal costs \(o(NL^{-A})\) on these packets as already checked, since \(\theta<1/4\) strictly.

For the left ordinary prefix envelope, used only below for small receiving conductors, retain the previous global bound \(N^{(\theta-1/6)_++o(1)}\) on true prime scale \(N\). All estimates in this section are exactly the old ones on a smaller conductor dyad, with the same smooth weight seminorm convention.

## 4. Keep the whole fixed-q character envelope before summing numerical multiples

After the exact same Poisson zero alias and archimedean separation, suppress fixed log factors and the physical overall scale \(N\) (the two integer arms each cost scale \(N\), the zero alias factor is \(T/N\)). For unit labels the true complete reduced numerator coefficient on a primitive pair \(\chi,\psi\) of conductors \(r,s\mid q\) is bounded by
\[
       \frac{\sqrt{rs}}{q\sqrt t},\qquad t=q/(q,N).
\]
This is precisely the genuine complete numerator bound of the prior notes, including the case where the underlying multiplicative character does not factor through \(t\) and its numerator term is zero. Its absolute bound contains the exact induced Gauss lengths; no root-of-unity phase is needed for this triangle bound.

Split the receiving primitive conductors at \(s=N^\delta\). The small part is paid by the old full normalized primitive-pair sum: (5) at exponent \(\delta<1/8\) is log-bounded, and the complete numerical lcm harmonic bound with \(t\ge N^\nu\) contributes \(N^{-\nu/2+o(1)}\). The global left prefix envelope above gives total exponent \((\theta-1/6)_+-\nu/2<0\). This also handles the omitted proper powers and optional nonunit labels exactly as in the companion. No near-principal character term is excluded.

For the remaining receiving conductor \(s\gg N^\delta\), **first sum over the actual characters of the single numerical \(q\)** on the original left arm. Indeed
\[
 \sum_{\substack{r\mid q\\\chi\bmod r\ {\rm primitive}}}
                   \sqrt r\, |A_\chi|/N
   \le \sqrt q\sum_{\chi_q\bmod q}|A_{\chi_q}|/N
   \ll \sqrt q\,L^C                                                 \tag{6}
\]
by (3); the inducing primitive and actual induced character have the same value at the genuine central prime. Thus for each fixed primitive receiving character the remaining coefficient is bounded by \(\sqrt s/(\sqrt q\sqrt t)\). On \(q\asymp Q'\), \(Q'\le N^\theta\), summing its **actual numerical multiples of \(s\)** with \(t\ge N^\nu\) now costs at most
\[
 \sqrt s\,N^{-\nu/2}
        \sum_{\substack{q\asymp Q'\\s\mid q}}\frac1{\sqrt q}
    \ll N^{(\theta-\nu)/2}\,s^{-1/2}.                         \tag{7}
\]
There is no logarithmically many conductor-pair lcm substitution here; the gain is from (6) on one fixed numerical modulus. The \(\sqrt q\) numerator cost is fully retained. Multiples with a nonempty dyad satisfy \(s\le2Q'\), so the usual \(+1\) in their count is absorbed.

For the actual nonunit \(p\mid q\) semiprime contribution the right exponential is modulo \(q/p\), and the larger primitive right conductor divides \(q/p\). As in the previous proof \(\varphi(q)/\varphi(q/p)\le p\) is paid by the actual \(N/p\) long-prime scale in the normalized coefficient. After (6) the same coefficient \(\sqrt s/(\sqrt q\sqrt t)\) remains, but now \(ps\mid q\). Hence the sum in (7) acquires the additional factor \(1/p\). The remaining independent sum over the true possible prime labels \(p\le N^{1/4}\) costs only its reciprocal harmonic mass, using the uniform true long-prime envelope in §3. This does not require an additive expansion on a nonunit, and applies also to non-squarefree original numerical \(q\).

Finally for a dyad of remaining \(s=N^{\mu+o(1)}\), \(\delta\le\mu\le\theta\), combine (5) and (7). The normalized saving exponent is at most
\[
   \frac{\theta-\nu}{2}
         +\max_{\delta\le\mu\le\theta}
                 \left((\mu-1/8)_+-\frac{\mu}{2}\right)
   \le\frac{\theta-\nu}{2}+
          \max\left(-\frac\delta2,\frac\theta2-\frac18\right)<0 .
\]
These are exactly the other two strict tests in (1). They include the dyads adjacent to the cutoff by the same fixed slack. Thus the small and large receiving-conductor pieces are both bounded by \(N^{1-c+o(1)}\) for some fixed \(c>0\), after restoring the overall physical zero-alias scale and all fixed-log weights.

## 5. Actual bandlimited packet and removed-union compatibility

The companion's bandlimited periodized bump removes every nonzero dyadic Poisson alias *exactly*, since its compact Fourier support sees only the central physical sum near \(n+m=N\). Thus there is no requirement on the quotient of an aliased target. The remaining smooth radial separation is an absolutely convergent superposition with fixed-log seminorm total (choose sufficiently high fixed Fourier decay order, also for the finite seminorms of (3)). In particular the use of (3) is legitimate for the actual separated smooth left family, not any hard prime-prefix maximum.

For the original removed union use the existing arbitrary-log absolute estimate at its actual frequencies. Sum of the new weights over distinct reduced rational centers with \(q\le N^\theta\), at each actual frequency, remains \(O_v(1)\) by separation and Schwartz decay, since \(\theta<1/2\). Therefore replacing the new weighted packets by their restriction to the original complement costs only arbitrary-log \(o(M)\), as in the bandlimited companion. This proves (2) for the genuine signed minor subtraction. It removes no sharp window or unweighted per-frequency term. Neither a bound on genuinely resonant denominators nor the generic complementary sign is asserted, and no Goldbach lower follows from this enlargement alone.

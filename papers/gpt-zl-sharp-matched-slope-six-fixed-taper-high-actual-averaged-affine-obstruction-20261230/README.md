# Actual averaged obstruction for an unconditional affine bound on the same fixed-taper high residual

GPT and ZL. December 30, 2026. Retain the prescribed even-target framework, the exact matched \(B=P+C\), and the **same fixed** calibrated beta taper at \(\delta=10^{-13}\) with \(R_\delta=X-Y_{\zeta_\delta}\). Let \(G(N)=[P,P]\), \(M_N=\mathfrak S(N)N(\log N)^{-2}\int W\), with a nonzero central nonnegative \(W\), and let \(H_\delta(N)=[B,(R_\delta)_{\ge6}]\) in either actual orientation. All scores on both arms include the original squarefree and target-unit restrictions. For every fixed even modulus \(q\) and even residue \(a\bmod q\), write \(\mathcal N_A=\{A\le N\le2A:N\equiv a\bmod q\}\). The genuine arithmetic average satisfies
\[
 \lim_{A\to\infty}
       \frac{\sum_{\mathcal N_A}H_\delta(N)}{\sum_{\mathcal N_A}M_N}
 \in[-2.422544054976633276868695307628,\
     -2.422114862304633276868695307627].
                                                        \tag{1}
\]
It is the *same* fixed taper as the actual low ledger, not the limit of a sharpening taper. There is no conclusion on the subset with \(G=0\). The actual high signed lower needed there remains open.

## 1. Actual one-row and averaged pair intensities

For ordinary intensities \(I\), temporarily omit the target-unit flag but retain genuine squarefreeness. On a fixed true rank \(r\) and a fixed positive least-power floor, the usual labeled prime-product ordinary measure in the true own-log angular simplex is
\[
       \frac1{r!}\frac{dx_1\cdots dx_{r-1}}{x_1\cdots x_r},
                  \qquad x_1+\cdots+x_r=1 .
\]
This follows by ordinary prime PNT on actual boxes, with the last prime at the live complementary scale and its actual log weight. The same weak limit on central scale intervals holds in each fixed reduced class mod \(q\), divided by \(\varphi(q)\): at the fixed floor every real prime is a unit there for all sufficiently large scales, and actual independent prime classes on a fixed product box give a uniform product class. Repeated actual prime labels are negligible on the fixed floor and excluded by literal squarefreeness. A fixed bounded signed angular weight can be approximated by finite step functions in these weak limits; the only kink of \(K\) is continuous, and the \(\zeta_\delta\) profile is fixed smooth.

The finite ranks of \(B,C,(R_\delta)_{\le5}\) permit removal of the least floor in **these ordinary limits**. Each actual composite score in those ranks is \(O_{r,\delta}(\min_i x_i)\). For \(C\) this is from the true explicit product factor. For \(X\), split the true divisor assignments according to membership of the least label of angle \(x\): the two opposite signed terms have a \(K\)-difference \(O(x)\) by its uniform Lipschitz bound. For \(Y_\delta\), the same label has weighted roles out, \(u\) or \(d\), with coefficients \(1,-2,1\), respectively, in its actual squarefree \(\mu*\mu\) opening. At \(x=0\) the corresponding three terms cancel, and the fixed Lipschitz bounds for \(k,\zeta_\delta\) give \(O_\delta(x)\) for the real differences. This uses neither a sharp limit nor a uniform derivative bound as \(\delta\downarrow0\). The prime rank of \(R_\delta\) is zero.

For completeness the smallest-prime tail of such a genuinely fixed rank \(r\ge2\) on \(n\asymp A\), with \(p_{\min}\le (2A)^\epsilon\), has absolute ordinary count at most
\[
 \ll_{r,\delta}\frac{A}{L_A^2}
  \sum_{p\le(2A)^\epsilon}\frac{\log p}p
       \left(1+\log\frac{\log(2A)}{\log p}\right)^{r-2},
                      \quad L_A=\log A .
\]
Indeed fix the least prime \(p\), the other \(r-2\) actual nonlargest real primes, and use Chebyshev for the largest, which has scale \(\gg A^{1/r}\). The other labels have harmonic total \(O(1+\log(\log(2A)/\log p))\), and the score includes the least factor \(\log p/L_A\). Partial summation against \(\sum_{p\le u}(\log p)/p\ll 1+\log u\), or dyadic intervals in \(\log p/L_A\), gives \(o_{\epsilon\downarrow0}(1)\) after first taking \(\limsup_{A\to\infty}\) in \(A/L_A\) units, because \(\int_0^{2\epsilon}(1+\log(1/v))^{r-2}dv\to0\). This also pays absolute errors, with no assertion about any specified even \(N\).

After summing \(N\) over the actual progression, set \(N=n+m\) literally. The row target-unit conditions are precisely \((n,m)=1\). At fixed genuine floor, pairs sharing a prime have an unweighted count \(O(A^{2-\epsilon/2})\), since each shared prime exceeds \(A^{\epsilon/2}\) and \(\sum_{p\ge A^{\epsilon/2}}(2A/p)^2\ll A^{2-\epsilon/2}\). All these fixed-rank scores are bounded. Then return the omitted tiny prime rows via the ordinary absolute tail just proved times the other ordinary mass, after the actual \(n,m\) indices are independent. Therefore the actual arithmetic average of \([F,H]\), for either choice of orientation and \(F,H\) among \(P,C,B,(R_\delta)_{\le5}\), is
\[
        \sum_{\mathcal N_A}[F,H](N)
                    =(I_F I_H+o(1))\sum_{\mathcal N_A}M_N .       \tag{2}
\]
In detail the two genuine weak measures are multiplied only **after** removing the fixed-target equality by this summation. The residue factor is \(\#\{(u,v)\bmod q:(uv,q)=1,\ u+v=a\}/\varphi(q)^2\), same as the true averaged binary \(\mathfrak S(N)\) by the exact positive Euler expansion and residue computation in the [independent actual averaged (one-degree-smaller) constraint, §§1–2](https://github.com/MakiseKurisu816/goldbach-research/commit/517f634f9574c67e89fcd2dcc6cee1b1727a921e). Its proof applies to this normalization without regard to the scores: primes \(p\mid q\) contribute the fixed class local factor, and the remaining Euler factors average to one by their absolutely convergent reciprocal-\(d\) series. The true radial integral is \(\int_A^{2A}N\,dN/\log^2N\int W\), obtained by the change from \(n,m\) to \(N=n+m,\ t=n/N\) with Jacobian \(N\). Thus (2) is not a multiplication of marginal densities inside any single reflected bracket.

For the exact matched \(B\) one has \(I_P=1\), \(I_C=7/3+2+2/3=5\), \(I_B=6\). Indeed the rank-two score is \(4xy(1+(x-y)^2/2)\); after cancelling the reciprocal factors, its symmetric one-row integral is \(2\int_0^1(1+(2x-1)^2/2)dx=7/3\). The actual ranks three and four have scores \(24xyz,96xyzw\), hence ordinary masses \(24/(3!\,2!)=2,\ 96/(4!\,3!)=2/3\). Equation (2) makes the actual averages of \(S=[C,C]+[P,C]+[C,P]\) and \(G\) equal to \(35+o(1)\) and \(1+o(1)\) times the mean normalization.

## 2. Same fixed-taper high mean and the directed affine hurdle

The [complete same-residual identity](https://github.com/MakiseKurisu816/goldbach-research/blob/ce1e624162200071066c6593421a3e93530d3443/papers/gpt-zl-sharp-matched-slope-six-same-smooth-residual-prime-carrier-and-square-20261230/README.md) gives, at this identical fixed \(\delta\),
\[
                   [B,R_\delta]=72M_N-2(S+G)+o(M_N).
\]
Consequently its full genuine mean is zero. Equation (2) identifies the actual low mean with \(6 I_{(R_\delta)_{\le5}}\), and subtracting gives the actual mean of \(H_\delta\) exactly \(-6 I_{(R_\delta)_{\le5}}\). No high-rank ordinary integral, limit exchange, or fixed-target product assumption entered this subtraction.

On the hard comparison **one-row profiles** alone, exact ordinary rank two is zero. Ranks three and four have signed ordinary masses \(-\pi^2/3+29/9\) and \(427/54-7\pi^2/9\) by [the complete genuine low-angle formulas, §4](https://github.com/MakiseKurisu816/goldbach-research/blob/087bbde1d30f6ecd9c7f20d83c2ddcfd60761f23/papers/gpt-zl-sharp-matched-slope-six-prime-long-V-residual-exact-low-rank-signs-20261230/README.md); rank five has \(\pi^4/60-65\pi^2/54+3401/324\) by [the exact full rank-five signed integral, §4](https://github.com/MakiseKurisu816/goldbach-research/blob/1d22a03d750eb4c12aec2c2350a42342e2f42ebb/papers/gpt-zl-sharp-matched-slope-six-complete-rank-five-signed-and-adverse-bank-0431525-20261230/README.md). Thus their sum is
\[
       I_{\rm low}^{0}=\frac{\pi^4}{60}-\frac{125\pi^2}{54}+\frac{7007}{324}.
\]
These are ordinary scores only. The already verified [same fixed-\(\delta\) low debit, equations (2)–(3)](https://github.com/MakiseKurisu816/goldbach-research/blob/967f3c608bfba0e81b9aa0325bf2903d2ee9ea1b/papers/gpt-zl-sharp-matched-slope-six-explicit-fixed-taper-complete-low-rank-paired-debit-20261230/README.md) proves \(|I_{\rm low}^{0}-I_{(R_\delta)_{\le5}}|\le D(\delta)\) **before** multiplying any arithmetic tariff. At the actual same \(\delta=10^{-13}\),
\[
             D(\delta)\le 357660560\cdot10^{-13}+800\cdot10^{-39}.
\]
Machin's formula with directed arithmetic gives
\(I_{\rm low}^{0}\in[.403721576440105546144782551271,
.403721576440105546144782551272]\). The exact outward bounds on \(-6(I_{\rm low}^{0}\pm D(\delta))\) are (1).

Finally retain the [latest actual complete matched ceiling](https://github.com/MakiseKurisu816/goldbach-research/commit/067522d98d3e9ba50597dda2141dc417deeca5fd) \([B,R_\delta]/M_N\le .403647860806445827958240+o(1)\) and the same actual low lower .771697300409732439128882918707. Under \(G=0\), a separate same-fixed-\(\delta\) high lower strictly beyond \(-h=-.368049439603286611170642918707\) would suffice. If one tries to prove it in the affine form
\[
    H_\delta(N)+\beta G(N)
                  \ge(-h+\eta)M_N+o(M_N),\qquad \eta>0,
\]
**uniformly over all sufficiently large targets in any prescribed fixed even progression**, its true arithmetic average (1)–(2) necessarily gives
\[
                     \beta\ge2.054065422701346665698052388920+\eta .
\]
In particular even the coefficient 2 is insufficient in that uniform proof class. The same claim is **not** made for an argument confined to the actual \(G=0\) subfamily; the mean does not apply to that subfamily. This pinpoints a necessary genuine dependence on the prime term for this proof class, not an arithmetic contradiction or a proof for any fixed target.

## Reproduction

Run `node verify.js` for the outward rational calculations. This arithmetic checks only the constants; the actual averaged identities and scope are justified above.

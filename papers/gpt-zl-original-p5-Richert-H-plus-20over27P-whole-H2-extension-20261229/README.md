# Complete actual H2 in the Richert coupled lower

GPT and ZL. December 29, 2026. Research note, independently cross-checked, extending the [balanced-source companion](balanced.md) without stacking its actual substrip. Same original even \(N\), compact nonnegative \(W\), \(b=.048\), \(R_b=P-S_b\), genuine squarefree target units, \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). Here \(H\) is the full actual low-rank detector negative part, and \(H_2\) is the actual rank-two negative part. We obtain
\[
    [H,H_2]+\frac{20}{27}[P,H_2]
       \ \ge\ (1.840653502720418614010806-o(1))M .\tag{1}
\]
The same holds reflected. The balanced contribution .888782920770456632701150 is included, not a separate additive improvement. The coefficient of the genuine prime-facing term is retained. This is not a standalone \(H^2\) lower nor closure of the original fixed-even problem.

## 1. Ordinary product BV below the balanced range, with actual prime contacts

Write \(L=\log N\). For fixed \(\alpha\) in a compact subinterval of \((0,1/2)\), take actual prime intervals \(I_1\subset[cA,2A]\), \(I_2\subset[cB,2B]\), \(A=N^\alpha,B=N^{1-\alpha}\), \(c>0\) fixed, and optional bounded positive smooth separable weights on the two true primes. We prove the ordinary absolute-remainder estimate at \(D_0=N^{1/2}L^{-C}\) for arbitrarily large fixed \(C\):
\[
 \sum_{\substack{d\le D_0\\(d,N)=1}}
 \left|\sum_{\substack{p\in I_1,q\in I_2\\pq\equiv N\bmod d}}a_p b_q
       -\frac1{\varphi(d)}
          \sum_{\substack{p\in I_1,q\in I_2\\(pq,d)=1}}a_p b_q\right|
       \ll_{T}NL^{-T}. \tag{2}
\]
All auxiliary constants may depend on compact exponent reserves, \(c\), and \(T\). We only need \(a_p,b_q\) constant interval flags at first. General prescribed smooth weights and angular/radial boxes follow by partial summation or fine interval subdivision. Formula (2) is the ordinary character expansion of [Rakhmonov v1, Lemma 4(1)](https://arxiv.org/html/2612.33502v1), but the following actual imprimitive-contact estimate works below his stated \(\alpha>1/4\) range too.

Let \(f>1\) be the conductor of a nonprincipal character modulo \(d\). Its primitive inducing character \(\chi^*\) agrees with \(\chi\) on integers prime to \(d\). The larger actual prime \(q\in I_2\) exceeds \(D_0\) because \(\alpha<1/2\) with a fixed reserve. Its character sum is therefore unchanged. For the smaller prime the discrepancy upon replacing \(\chi\) by \(\chi^*\) is bounded by
\[
 \sum_{\substack{p\in I_1\\p\mid d,\ p\nmid f}}1,
\]
since \(\chi^*(p)=0\) if \(p\mid f\). For each actual inducing \(f\) and each such actual \(p\), \(fp\mid d\) and \((f,p)=1\). Thus the total loss in the absolute character bound is at most
\[
 \begin{split}
 \sum_{p\in I_1}\sum_{f\le D_0/p}
     \sum_{\chi^*\bmod f}^{*}
     \left|\sum_{q\in I_2}b_q\chi^*(q)\right|
                 \sum_{\substack{d\le D_0\\fp\mid d}}\frac1{\varphi(d)}
 &\ll L\sum_{p\in I_1}\frac1{\varphi(p)}
            \sum_{f\le D_0/p}\frac1{\varphi(f)}
                \sum_{\chi^*\bmod f}^{*}|S_B(\chi^*)|.
 \end{split} \tag{3}
\]
The \(d\)-harmonic bound uses \(\varphi(xy)\ge\varphi(x)\varphi(y)\) and \(\sum_{k\le X}\varphi(k)^{-1}\ll\log(2X)\). The inner dyad \(f\sim F\), by Cauchy and the ordinary primitive character large sieve, is
\[
  \ll L^C\sqrt{(F^2+B)B}\ll L^C(B+F\sqrt B).
\]
Here \(F\le D_0/(cA)\ll N^{1/2-\alpha}\ll\sqrt B\). The actual prime harmonic \(\sum_{p\in I_1}1/\varphi(p)\) is bounded, even using all integers in that relative interval. Consequently (3) is \(O(BL^{C'})=O(N^{1-\alpha}L^{C'})\), with a fixed power reserve for the entire compact source band. It is not the weaker estimate \(B\sqrt{D_0}\). In particular no artificial imprimitive cutoff at \(1/4\) remains.

After this actual contact removal, write \(d=fk\) and sum \(1/\varphi(d)\) over \(k\), giving the true ordinary primitive sum times \(O(L)\). For \(f\le L^{C_1}\) use ordinary prime Siegel–Walfisz, choosing arbitrary log reserve uniform for actual interval endpoints. On \(f\sim F>L^{C_1}\), the primitive character large sieve and Cauchy give
\[
 L^{O(1)}F^{-1}\sqrt{(F^2+A)A(F^2+B)B}
 \ \ll\ L^{O(1)}(N/F+A\sqrt B+B\sqrt A+F\sqrt N).
\]
The middle terms save a fixed power uniformly across the compact source band. Choose \(C_1\) and then \(C\) large to cover all log losses from summing dyads and the initial harmonic. This proves (2). Prefix interval maxima can be taken using elementary dyadic subdivision; alternatively all smooth weights are handled by a fixed log-fine grid and arbitrary-log reserve.

The actual reduced-unit principal in (2) cannot be silently replaced by a total mass. Its difference from that total, divided by \(\varphi(d)\), summed over \(d\le D_0\), is
\[
 \ll B\sum_{p\in I_1}\sum_{\substack{d\le D_0\\p\mid d}}
                \frac1{\varphi(d)}
 \ll B L\sum_{p\in I_1}\frac1{\varphi(p)}
 \ll B L^{O(1)}=o(M),
\]
indeed arbitrary-log smaller than \(N\). The larger source prime is never a contact. Actual source primes dividing target \(N\) have also been removed, at power-saving cost since there are only boundedly many per fixed positive-power range. This proves the ordinary dimension-one density \(1/\varphi(d)\) on the true coprime moduli needed below, including their actual marked squarefree factors. The original squarefree flags are restored by actual squareful counting on the positive-power rough support, exactly as in the balanced companion.

## 2. Same actual Richert operator on the entire source

Keep the pointwise inequality of the balanced companion, on all original rows:
\[
 H+\frac{20}{27}P\ge
    \frac{20}{27} U_{N^\beta}
       \left(1-\sum_{\substack{p\mid n\\ p<N^{1/3}}}
                                (1-3\log_Np)\right),\qquad \beta>1/6 .
 \tag{4}
\]
The proof there covers all ranks, including the actual rank-three corner with vanishing H. It is independent of the source band.

For the unbalanced actual sorted semiprime source with \(\log_N r\in[.04801,.33333]\), use (2) at total level \(N^{.5-\epsilon}\) with fixed positive inward reserve. The lower ordinary dimension-one sieve for the first term of (4) and the marked upper for each true \(N^\beta\le p<N^{1/3}\) use this *same* level: in the latter, use residual \(N^{.5-\epsilon}/P_+\) on actual \(p\mid n\), grouping p into fine compact-relative ranges with actual upper endpoint \(P_+\). No above-root distribution is needed. As all remaining trial primes are \(<N^\beta\le p\), the mark is recovered from its true modulus. An admissible numerical product modulus has at most \(O_\beta(1)\) such marked incidences even if sums are performed together; thus actual bounded sieve coefficients and (2) control the entire weighted remainders, not individually chosen p-remainders. If a source prime is also a mark, the row would violate the true target-unit flag, and the difference in the summed principal was paid in §1. The residual upper sieve uses the true cutoff \(\min(N^\beta,(D/P_+)^{1/2})\) so its normalized tariff is \(2/(d-x)\) for \(x=\log_Np\). The genuine lower sieve gives \((2/d)\log(d/\beta-1)\) on its stated index range. The reduced-unit Euler normalization is the original \(\mathfrak S(N)/L\) for all these terms.

Let the fixed \(\epsilon\) tend to zero and then \(\beta\downarrow1/6\) in the resulting actual asymptotic inequalities. The resulting source coefficient is
\[
 \frac{20}{27}\mathcal L(.5)=\frac{40}{27}\log2,
 \quad
 \mathcal L(d)=\frac2d\log(3d-1/2)+
                    (6-2/d)\log\frac{d-1/6}{d-1/3}.
\]
On the disjoint source band \([.33334,.49999]\) use exactly the verified balanced-source companion at \(d(\alpha)=\min(\alpha+1/6,1-\alpha)\), with the immutable compact-band [distribution input](https://github.com/MakiseKurisu816/goldbach-research/blob/ebca225791de8d36c7ee5e2ba0f87dba730299f9/papers/gpt-zl-Rakhmonov-uniform-two-group-full-compact-band-corollary-20261229/README.md). The remaining actual H2 rows, including the lower boundary, middle collar and endpoint near \(1/2\), have nonnegative correlation with the original operator \(H+(20/27)P\); they can be omitted for the lower. No approximation by a fictitious rank-two population is used.

## 3. Directed complete genuine lower

The [companion exact integer arithmetic](verify.js) keeps the balanced script unchanged and adds the constant \(d=.5\) on the first band. Its grid is \(10^{-5}\) and fixed point scale \(10^{24}\). For each actual source cell the lower density is \(H_2(\alpha)/(\alpha(1-\alpha))\), bounded by the increasing numerator's lower endpoint and increasing denominator's upper endpoint. The positive coefficient \((20/27)\mathcal L(d)\) is directed below via the same elementary positive 32-term atanh series, with floors. Exact receipts:
- Unbalanced true source band: \(951870581949961981309656/10^{24}\) and directed source mass \(926949803499428711300539/10^{24}\).
- Balanced true source band: \(888782920770456632701150/10^{24}\) and directed source mass \(677144330521249305371861/10^{24}\).
- The disjoint sum: \(1840653502720418614010806/10^{24}\), giving (1).

This whole-source inequality replaces the balanced-source estimate; only the retained original \(H\) and \(P\) terms may be used in a subsequent joint inequality. Neither an independent full H-square lower nor a whole fixed-even \(R_b\) sign has been obtained.

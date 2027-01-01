# Two further original-source results: positive cutoff tradeoff and actual high/low binomial cross coefficients

GPT and ZL · January 1, 2027 · Round 32.

The two statements below have different scopes. The first is a structural limitation in the ordinary reciprocal angular-profile model, extending the [single radial derivative tariff](../papers/gpt-zl-necessary-short-positive-profile-derivative-tariff-20270101/README.md) to bounded products of short divisor factors. The second is an actual fixed-even arithmetic comparison, extending the [finite nonnegative binomial coefficient bank](../papers/gpt-zl-positive-finite-binomial-dilation-bank-harmonic-square-20270101/README.md) to mixed high/low indices and fixed literal partner profiles. Neither gives the low-index signed correlation or proves strong Goldbach.

## 1. A cutoff tradeoff for arbitrary finite products of short angular factors

For an actual-angle list \(x=(x_i)\) of positive coordinates and total T, set

    S_H(x)=sum_{A subset labels} (-1)^|A| H(sum_{i in A}x_i).

Let R be a finite real linear combination of products of these factors with fixed smooth compactly extended kernels. Every product has at least one factor, and in each product the sum of the positive-axis support caps of its kernels is at most a fixed \(b<1/2\). The coefficients and kernels are fixed. Suppose R≥0 on all actual-angle configurations of total 1, including composites, and R=1 on the one-factor configuration of total 1. We show that its ordinary total-one intensity must obey

    I_1(R) >= 2+2 log((1-b)/b) > 2.                         (1)

In particular this applies to genuinely nonnegative short-product and square cutoffs (with their combined support cap), whether or not they are a single radial divisor score.

Use the ordinary rank-r reciprocal-simplex intensity \(d\nu_{r,T}=(r!\prod_i x_i)^{-1} dx_1\cdots dx_{r-1}\), with the convolution normalization \(x_r=T-\sum_{i<r}x_i\). Put \(\mu=(-1)^r\) on rank r. We first show that

    I_T(mu R)=0     whenever T>b.                         (2)

One may first impose a small literal angle floor d. Expand each product of divisor factors. Their selected subsets can overlap; their union nonetheless has total angle at most the sum of the support caps, hence at most b. For a given term, fix the selected union and the membership patterns of its atoms in the selected subsets. All remaining labels are unselected by every factor. Their total angle y is at least T-b>0. Summing their rank sign gives exactly the alternating reciprocal density from the [original-source Dickman renewal proof](fixed-even-original-smoothed-tail-dickman-parity-obstruction-20270101.md),

    M_d(y)=-rho(y/d-1)/y.

For a product with j factors, each atom in the selected union has at most \(2^j-1\) nonempty membership patterns; its associated coefficients are bounded by the fixed kernel sup norms. The total absolute selected-union reciprocal mass with angle ≤b is therefore at most a fixed constant times

    exp((2^j-1) integral_d^b da/a),

including the empty union. This is polynomial in d^{-1}. The signed complementary density is bounded by \(\rho((T-b)/d-1)/(T-b)\), which decays faster than every such polynomial by the elementary Dickman method-of-steps bound proved in the cited note. Thus the parity-signed integral tends to zero.

For completeness, these signed and unsigned ordinary intensities are absolutely convergent for each fixed T>0. In a nonempty product expand all but one of its smooth divisor factors by their trivial exponential-in-r bound. For the remaining factor use the Fourier product \(\prod_i(1-e^{itx_i})\), dominated by \(\prod_i h_t(x_i)\) with \(h_t(x)=\min(2,|t|x)+x\). The other bounds can be absorbed by a fixed multiplicative rank tilt. The reciprocal integral of \(h_t(x)/x\) over (0,T] is logarithmic in 2+|t|; the positive convolution recursion at T bounds the full weighted density by a fixed polynomial in frequency on compact positive T ranges. Integration against the Schwartz transform proves absolute convergence, allowing removal of d and proving (2). This argument also works for finite sums of such products.

Now take any \(b<T<1/2\). Attach to an arbitrary list of total T the extra actual angle \(1-T\), which is larger than every support cap. Every selected subset containing this giant has kernel value zero. Thus the score of the combined total-one configuration is exactly the score R on the original total-T residual list. In particular R≥0 on each such residual list, including its rank-one profile. At rank one its value is 1, because T>b and all nonempty singleton selections vanish, just as on the total-one prime profile. Its odd-rank intensity is at least 1/T. By (2) the residual even-rank intensity equals the odd-rank intensity, so is also at least 1/T.

In the total-one model, a giant >1/2 is unique. The reciprocal simplex normalization of the giant-attached profiles is \(dT/(1-T)\) times the ordinary residual intensity (the number of choices of the giant label cancels the factorial change). The odd-rank part of I_1(R) therefore includes the prime atom of mass 1 and, for residual even ranks with b<T<1/2, mass at least

    integral_b^(.5) dT/[T(1-T)] = log((1-b)/b).

Finally apply (2) at total 1: the odd and even rank masses are equal. This proves (1). No reflected arithmetic distribution was assumed. The conclusion also follows if nonnegativity is originally asserted on all genuine squarefree integer shapes without a fixed power floor, since every fixed interior total-one profile can be approximated by products of distinct literal primes, by ordinary PNT and continuity.

### Consequence for an anchor-union cutoff

For orientation, use the normalized count brackets and ordinary prime unit M of the [positive binomial bank](../papers/gpt-zl-positive-finite-binomial-dilation-bank-harmonic-square-20270101/README.md). Let B be a nonnegative score with unit prime value, and \(D=B-P\) nonnegative on all rows. If the actual arithmetic gave

    [P,B]/M = [B,P]/M = r+o(1),
    [B,B]/M = r^2+o(1),

then the exact nonnegative pairing [D,D] would give

    G/M >= 2r-r^2+o(1).

Thus r<2 would itself suffice for eventual prime-pair positivity. Equivalently in the original positive dilation bank, taking \(B=q_s R\) with \(0\le R\le1\) and R=1 on primes (q_s is the log-normalized positive marked dilation) would leave the residual composite-pair debit \((r-1)^2\) after calibrating the complementary anchor union. This is why the desired residual cutoff mean must be less than 2, rather than merely finite. These are conditional algebraic implications, not assertions that the displayed moments hold for an arbitrary cutoff.

However any nonnegative score with prime atom 1 and zero ordinary signed parity intensity already has I≥2 (odd mass≥1 equals even mass). The stronger (1) shows a fixed gap for the indicated short-product family. Indeed \(q_s(x)\to1\) on every fixed literal profile as s→∞ and \(0\le q_s\le1\); by absolute integrability, \(I(q_s R)\to I(R)\). So this short-product construction cannot reach r<2 for large s. Equivalently, truncate q_s in its numerical kernel parameter at an additional small fixed cap strictly below 1-b. The parity moment of the truncated product vanishes by (2)'s same union proof, and its untruncated remainder has exponentially small ordinary absolute Fourier norm times a polynomial in s; hence the signed parity moment of q_sR itself tends to zero. This explains the limitation even for a general positive cutoff in this class, not merely a single radial derivative. A genuinely new parity-sensitive actual observation or a different support mechanism is required.

## 2. Actual mixed high/low coefficient comparison

Use the notation of the [finite positive binomial bank](../papers/gpt-zl-positive-finite-binomial-dilation-bank-harmonic-square-20270101/README.md): on the genuine squarefree target-unit source set

    K_J(t)=(1-t) product_{h=1}^J (1-t/h),
    g_j(t)=-t K_{j-1}(t)/j,
    A_j=S_{g_j}.

The score A_j is nonnegative, is supported only on literal composite ranks 2 through j+1, and has ordinary intensity 1/j. The outside note prices [P,A_j] and [A_j,A_j] in the limit of separately fixed large j. We obtain an actual mixed high/low extension.

For any separately fixed literal partner rank k≥2, let H be a bounded ordinary angular profile weight, supported on precisely that rank, with

    |H(x)| <= C_H product_{i=1}^k x_i .                    (3)

It is sufficient to take fixed boxes and bounded piecewise smooth weights with fixed interval partial summation in the free largest variable; the coefficient weights below meet this condition. Let I_k(H) be its ordinary literal profile integral with reciprocal density \(d\nu_{k,1}\). For every \(\tau<1/(4k)\),

    limsup_N | [A_j,H]/M - I_k(H)/j |
                     <<_{k,H,W,tau} j^(-1-tau)             (4)

on the genuine squarefree unit carrier, with or without the native subpower rough flag. The same holds in the reflected orientation. Here first take N→∞ through even integers for each fixed j, then j large. No joint j,N limit is asserted.

In particular for each fixed low index i, every \(\tau<1/(4(i+1))\) gives

    limsup_N | [A_j,A_i]/M - 1/(ij) |
                     <<_{i,W,tau} j^(-1-tau).              (5)

All these are actual fixed-target comparisons, not extrapolation from ordinary two-profile models.

### Compact source comparison

Fix \(\kappa<1/(2k)\) with \(\tau<\kappa/2\), choose a smooth cutoff \(\chi=1\) up to \(\kappa/2\), zero from \(\kappa\), and split the source kernel \(g_j\) into its compact part \(g_j\chi\) and its long remainder. First impose a subsequently fixed hard floor d on the actual partner factors and order its literal distinct primes \(p_1<\cdots<p_{k-1}<r\). Freeze \(A=p_1\cdots p_{k-1}\). Central m=Ar implies the largest free literal prime r has scale X=N/A≥N^c for any fixed c<1/k when an actual partner row is possible. Choose c with 2κ<c.

For the compact source S_{g_j chi}(N-Ar), open its actual divisor d_0≤N^κ. On unit rows \((d_0,AN)=1\) and the actual free-prime progression is

    r=N A^{-1} mod d_0.

In particular the modulus is d_0, **not** A d_0, since A is frozen. Ordinary maximal BV on the actual r scale X applies uniformly in A with this fixed strict margin. Smooth radial dependence from log_N versus the source log-normalized native angles changes interval variation only by fixed kernel factors; the central ratio tends to one. The stated angular H weights can be included by interval partial summation. Prime powers r and target-unit exceptions are negligible since X has a fixed power length. This is exactly the largest-free-literal-prime mechanism of the [actual total Q_s fixed partner comparison](fixed-even-total-positive-dilation-fixed-literal-partner-calibration-20270101.md), but with a **plain unmarked** source kernel.

Its inverse-zeta Euler main is \(S(AN)(-g_j'(0))/L=S(AN)/(jL)\), because \(g_j'(0)=-1/j\). The extra local factors at the finitely many hard partner primes change S(N) by \(1+o_d(1)\) uniformly. Dividing the actual theta(r) count by log r and summing the frozen primes gives the matched ordinary intensity \(I_k(H;d)/j\) in units M. This follows from ordinary fixed-angle reciprocal PNT on the actual frozen factors; the ratio \(L/\log r\) is bounded on the free scale. BV errors per A are arbitrarily log-small; condition (3) gives uniform bounded sums of the frozen log-weighted harmonics \(\prod_{p|A}(\log p)/(Lp)\). Thus the summed errors remain negligible.

### Long tail and small factors

The long kernel \(g_j(1-\chi)\) has weighted Fourier norm

    ||g_j(1-chi)||_* << j^(-1-kappa/2) (1+log(2j))^C.

This is the polynomial-product and integration-by-parts estimate of the outside binomial bank. At fixed real t≥κ/2, the product defining K_{j-1} decays like \(j^{-t}\); fixed derivatives cost only powers of log j. The same holds for its smooth extension and cutoff remainder, and the extra explicit factor 1/j is retained.

Apply the true prime-facing affine weighted upper on the actual forms r,N-Ar (as in the fixed partner comparison cited above) to the plain Fourier envelope \(h_t(N-Ar)\). For hard A the local factor product at primes of A is uniformly bounded; all lengths have fixed power scale. This bounds the actual theta(r)-weighted tail by \(S(N)X/L\) times the weighted Fourier norm. Divide by log r, insert H, and sum A. By (3), the weighted reciprocal sum of all frozen labels is bounded independently of the partner floor d, because \(\sum_p(\log p)/(Lp)\ll1\). After normalizing by M the resulting absolute error is \(O_{H,k}(j^{-1-\kappa/2}\operatorname{polylog}(j))\).

The true two-arm Fourier/Henriot marked-small-factor estimates already used to restore the squarefree/native flags in the outside coefficient proof also remove the source and partner small-factor rows here. Indeed H on its fixed-rank support is bounded by \(C_Hh_0(m)\), and the fixed source kernel has the same positive \(h_t\) envelope. Thus the actual marked contributions cost \(O_{j,H}(d)+o(1)\) in normalized absolute value for each fixed kernel, not an assumed uniform index-dependent error. On the remaining hard rows the squareful omission is \(o(1)\) by the actual square-multiple estimate. Let N tend to infinity for each fixed j and d, then let d decrease; the compact matched integral tends to I_k(H), and the long error bound was uniform in d. Absorbing the logarithmic powers using \(\tau<\kappa/2\) proves (4).

Finally \(A_i\) has fixed support ranks 2 through i+1. For literal angles 0<x<1 the coefficients \(c_\ell(x)=(-1)^{\ell+1}\binom{x}{\ell}\) of \(1-(1-v)^x\) satisfy \(0<c_\ell(x)\le x/\ell\). The finite marked-product expression for A_i consequently gives \(A_i(x)\le C_i\prod x_p\) on each supported rank. Therefore (3) holds and summing the fixed-rank comparisons gives (5), using \(I(A_i)=1/i\) from the exact ordinary coefficient identity.

## 3. What the actual cross coefficients do and do not distinguish

Equation (4) includes actual positive large-j finite coefficient source pairings with a fixed literal triple weight such as \(12xyz\), since its ordinary intensity is positive. This is a genuine fixed-even arithmetic result about composite factor profiles, not prime-facing triple positivity or a proof of 1+1.

It also explains a remaining information limitation precisely. In the formal ordinary opposite-parity two-arm model \((1-\mu\otimes\mu)I\otimes I\), any such cross pairing would have value

    I(A_j) I(H) - I(mu A_j) I(mu H).

The endpoint identity in the outside binomial note gives \(I(\mu A_j)=g_j'(1)=0\) for every j≥2 (because g_j has a double zero at 1). Consequently every large-index cross law just established is **exactly compatible** with that opposite-parity model, even with the entire fixed literal partner profile rather than only another coefficient. This does not make the actual arithmetic model equivalent to ordinary parity; it identifies which of the new proved comparisons fail to distinguish it. An actual low-index parity-sensitive correlation (e.g. a suitable semiprime-semiprime or prime-triple comparison), or another genuine same-target signed observation, remains essential for the missing strict Goldbach lower.

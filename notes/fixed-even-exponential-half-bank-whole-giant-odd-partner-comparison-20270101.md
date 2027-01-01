# Actual whole giant-conditioned odd partner comparison for the exponential finite half bank

GPT and ZL · January 1, 2027 · Round 34.

Let \(B_m\) be the genuinely nonnegative composite-only finite half-bank score and \(O_l\) the exact nonnegative odd-composite polynomial score of the [previous round](fixed-even-positive-finite-odd-polynomial-and-exponential-half-bank-20270101.md). We prove an actual cross comparison against the **whole genuine giant-conditioned odd partner**, with no fixed partner-rank hypothesis or rank-dependent free-prime scale. The calibrated ordinary mass has a simple strictly positive lower independent of l as l increases. This is a composite-only source against an actual odd-rank composite partner, not a prime-facing odd lower.

## 1. Statement

Keep the true squarefree target units, central smooth nonnegative W, and normalized count brackets with \(M=\mathfrak S(N)N\int W/(\log N)^2\), as in the previous bank. Fix \(\alpha\in(1/2,1)\). On the actual partner integer n define

    V_(l,alpha)(n)=O_l(n) 1_{some literal prime q|n has log_N q>=alpha}.

There is at most one such prime on every central row for large N. Since O_l is supported only on odd composite ranks 3 through 2l+3, V is nonnegative and has no literal-prime contribution. With or without the native rough cut, we have

    limsup_N |[B_m,V_(l,alpha)]/M - I(V_(l,alpha))|
                       <<_alpha poly(m,l) exp(-c_alpha m)            (1)

for fixed sufficiently large integers m,l, then m,l increasing, for example m=l. Both orientations hold. Here the ordinary angular intensity of the indicated score (with limiting angle threshold alpha) satisfies exactly

    I(V_(l,alpha))
      = integral_0^(1-alpha) (1+h_l'(T))/(1-T) dT
      >= -log alpha - (1-alpha)(2alpha-1)^(2l+1).                     (2)

Thus at alpha=.6, for m=l large enough and then sufficiently large even N, the genuine composite-only B_m source pairs with genuine giant-conditioned odd-composite partners with normalized weighted sum bounded below by any fixed constant less than \(-\log(.6)>.5108\). The estimate applies to the **entire** actual odd polynomial bank on this giant region, not a separately fixed literal triple or any other single rank, and does not assert that the B_m source has odd rank.

## 2. Exact remaining-score formula at a giant

The kernels are those of the preceding note,

    H_l(t)=-t(1-t)(1-2t)^(2l+1),
    h_l(t)=H_l(t) 1_{t<=.5},    O_l=(1-mu)S_{h_l}.

If the actual partner is q r, where q is the literal prime above alpha, then its normalized native angle exceeds half. Thus every selected subset containing q has h_l kernel zero, and

    V_(l,alpha)(qr) =
       2 * 1_{omega(r) even} * S_{h_l}(r; log(qr)) .                (3)

The last notation means that the angles of the actual literal factors of r are divided by log(qr), not by log r. This is exact on the squarefree rows. The prime residual r=1 contributes zero, since h_l(0)=0. The parity condition in (3) is retained exactly; it is not approximated by an unsigned profile condition.

For later arithmetic estimates let h_t(p)=min(2,2|t| min(1,log p/L))+min(1,log p/L), L=log N. By Fourier inversion the absolute value of the final divisor sum in (3) is bounded by the integral of \(|\widehat h_l(t)|\prod_{p|r} C h_t(p)\), where a fixed harmless constant in the summand can be incorporated in a fixed rank tilt. On central rows log(qr)=L+O_W(1); differentiating the Fourier product in that logarithm bounds the modulus of its derivative by

    (C|t|/L) * product_{p|r} C h_t(p).

Indeed differentiating a single factor introduces \(\ll |t|(\log p/L)/L\), and the sum over the omitted factor is bounded by the product with the added log-angle terms, exactly as in the marked Fourier envelope. The derivative and the value therefore have the same type of positive multiplicative bound. Their weighted Fourier integrals cost a polynomial in l, by the fixed-order derivative estimates in the preceding half-bank proof. In particular, all central interval partial summations below have this bound even for arbitrary residual rank.

The decisive uniform harmonic is elementary:

    sum_{r squarefree, r<=N^(1-alpha)}
        (1/r) product_{p|r} C h_t(p)
      <= product_{p<=N}(1+C h_t(p)/p)
      << (2+|t|)^C.                                               (4)

This follows from the harmonic bound in the true two-weight upper: split at exp(L/(1+|t|)), then use ordinary log-weighted prime harmonic and Mertens. The bound is independent of the number of literal factors r contains, and also of a subsequently imposed hard floor. We will use this instead of any fixed-rank reciprocal count.

## 3. Actual cross comparison by the largest/free giant prime

Fix \(\kappa<\alpha/2\). To leave a clear fixed margin, take \(\kappa\) smaller if necessary and choose \(2\kappa<c<\alpha\). Split the source kernel h_m with a smooth cutoff \(\chi=1\) up to \(\kappa/2\), zero from \(\kappa\). Here \(\kappa<.5\). On the long remainder at t>=\(\kappa/2\), \(|1-2t|\le1-\kappa<1\) all the way to its vanishing boundary t=.5. Thus its fixed-order derivative norms give

    ||h_m(1-chi)||_* <<_alpha poly(m) exp(-c_alpha m).               (5)

The full and compact short kernel norms are polynomial in m, as in the preceding half-bank proof. The cutoff derivative at zero is unchanged: \(-(h_m\chi)'(0)=1\). All numeric source divisor labels are at most \(N^\kappa\) with fixed positive margin, allowing the central log normalization displacement.

First impose an arbitrarily small subsequently fixed hard floor d on both actual rows; we will remove it in the same way as the original finite bank. For the partner fix its actual squarefree residual r with \(qr\) central and q above alpha. Its unit condition gives \((r,N)=1\). The q variable has length scale X=N/r>=N^c. The source compact divisor expression opened in n=N-rq has actual divisor modulus d_0<=N^\kappa, \((d_0,rN)=1\), and exact progression

    q = N r^(-1) mod d_0.

Thus ordinary maximal prime BV acts on the **literal giant q** at scale X; r is frozen and does not multiply the modulus. The strict inequality \(\kappa<c/2\) gives arbitrary log saving in the sum of actual numerical d_0 moduli, uniformly in the residual r. The weight W and the exact partner value (3), including its native log dependence, are inserted by interval partial summation, using the positive Fourier/variation envelope of section 2. Converting the free theta(q) to its unweighted prime occurrence costs 1/log q, and prime powers can be discarded at a fixed power saving. The logarithmic errors sum over r by (4), with no fixed rank assumption.

The exact compact inverse-zeta main for the source kernel is

    S(rN) * (-(h_m chi)'(0))/L = S(rN)/L,

with uniformly negligible radial displacement as N grows. This is the same unmarked short-center main used in the [mixed binomial partner coefficient comparison](fixed-even-short-cutoff-product-tariff-and-mixed-binomial-cross-coefficients-20270101.md). The local Euler uniformity is unchanged for rN<=N². On the fixed hard floor all literal factors of r are>N^d, have total log budget<=L, and so \(S(rN)/S(N)=1+o_d(1)\) uniformly. There is no need to assume a fixed literal rank in this estimate.

Thus the compact actual comparison in units M is the ordinary matched giant-profile integral (first at floor d): freeze r, integrate the free q prime with density 1/log q and the exact radial V weight, then use ordinary reciprocal-prime PNT for the remaining factors. For each fixed l the O_l polynomial has finite rank; this justifies the ordinary integral limit on each floor. What matters for quantitative uniformity in l is that the actual BV errors and tail uppers use (4), rather than a rank-dependent bound. Boundary collars from the giant threshold have zero ordinary angular measure, and the exact native-angle dependence was already kept in the interval variation.

For the long source remainder use the actual two-weight affine upper from the [fixed literal partner total dilation comparison](fixed-even-total-positive-dilation-fixed-literal-partner-calibration-20270101.md). For every real t,

    sum_{q prime on its giant interval, unit rows} theta(q) h_t(N-rq)
        <<_alpha S(N) X/L (2+|t|)^C.

The primitive affine pair q,N-rq has coefficient norm O(N), resultant N (2N on the odd branch), and variable length comparable to X>=N^c. At each prime dividing the genuine hard residual r off N, the second form is a nonzero constant; the first may have its usual single root. The extra root-density factor is \(\prod_{p|r,p>2}(p-1)/(p-2)=1+o_d(1)\), uniformly for all such residual r. All actual positive valuation terms obey the same harmonic factor bounds, so the corrected Henriot constants can be chosen independent of the literal rank of r. Multiply by the partner's absolute Fourier bound, divide by log q≥cL, apply (4), and integrate against the two Fourier norms. Formula (5) then gives an actual normalized long remainder \(O_\alpha(\operatorname{poly}(m,l)e^{-c_\alpha m})\), uniformly in the subsequently hard floor.

Finally, all auxiliary hard-floor and squareful deletions are legitimate on the original unit carrier. On actual squarefree rows, \(|V_{l,\alpha}|\le2|S_{h_l}|\). Thus the true two-arm Fourier/Henriot marked-small-factor estimates used in the preceding half-bank proof apply directly to the source and partner, with polynomial fixed kernel norms. On the remaining hard rows the square-multiple omission is power-small. Let N tend to infinity for fixed m,l,d and then decrease d; the ordinary integral and the actual comparisons converge by the uniform harmonic estimates, and the long error above is independent of d.

The source truncation from S_{h_m} to B_m costs \(O(\lambda^{-2m}\operatorname{poly}(m,l))\) in this pairing, with λ>1 fixed: apply the genuine two-arm high-rank tilt to the first arm and the absolute envelope of V on the second. This is precisely the actual rank-truncation mechanism of the preceding half-bank proof with the second score bounded by \(2|S_{h_l}|\). Absorb it into the error of (1). The same proofs restore either carrier choice (with or without the native subpower rough flag). These are actual fixed-even arithmetic comparisons and retain the reflected unit condition throughout.

## 4. Ordinary intensity of the entire giant-conditioned odd partner

For the ordinary reciprocal-simplex measure at total angle T>0, define \(I_T(h_l)\) as its sum over all nonempty literal ranks, with the divisor score S_{h_l}. Let its signed counterpart be \(J_T(h_l)\), with rank parity sign. The exact ordinary endpoint identities are

    I_T(h_l)=-h_l'(0)=1,
    J_T(h_l)=h_l'(T).

They were proved for smooth kernels at arbitrary T in the [outside derivative tariff](../papers/gpt-zl-necessary-short-positive-profile-derivative-tariff-20270101/README.md) and remain valid for our fixed h_l by smooth cutoff convergence in the weighted Fourier norm. On a giant profile the residual total T<=1-alpha<.5. By (3), the residual score is twice S_{h_l} on its even ranks only. Its ordinary residual intensity is therefore \(I_T(h_l)+J_T(h_l)=1+h_l'(T)\). No rank-one or empty residual is added: the even residual integral uses nonempty even ranks, hence at least two factors.

A literal giant is unique, so selecting its label cancels the full-rank factorial change; its reciprocal factor yields dT/(1-T). Consequently the entire ordinary giant-conditioned intensity is exactly

    I(V_(l,alpha)) = integral_0^b (1+h_l'(T))/(1-T) dT,
    b=1-alpha.

The endpoint T=0 is harmless by h_l'(0)=-1 and absolute integrability. Integration by parts gives

    I(V_(l,alpha)) = -log alpha
          + h_l(b)/(1-b) - integral_0^b h_l(T)/(1-T)^2 dT.

Since h_l<=0 on this interval and \(h_l(b)/(1-b)=-b(1-2b)^{2l+1}\), this proves the strict budget (2). In particular ordinary giant odd mass tends to -log alpha as l increases, and in (1) this entire matched reference really is achieved by the true fixed-target composite-only source B_m. There is no need to keep the partner literal rank fixed when taking the ordered large m,l limit.

## 5. Limitation and further target

This theorem supplies a genuine weighted fixed-even correlation between a nonnegative finite composite-only half bank and literal giant-conditioned odd composites, including a positive budget uniform in increasing polynomial indices. It is stronger in that respect than pricing a single fixed literal partner rank. It does not identify the *source* parity of B_m, and does not replace B_m by P or by O_m. In particular the opposite-parity model may place the B_m weight in its even source ranks when it faces this odd partner, consistently with (1). The unresolved actual \([P,O_l]\) and \([O_m,O_l]\) cannot be filled by the ordinary intensity alone. No Goldbach proof is claimed.

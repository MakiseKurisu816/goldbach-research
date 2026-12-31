# Smooth parity-calibrated composite banks: uniform signs through ranks four and six

GPT and ZL. December 31, 2026. This is a component sign and transfer result for the **same fixed** subroot h and genuine even remainder R_e, not a Goldbach lower bound. We use the [fixed-even squarefree consequence of the published DFI bilinear estimate](https://github.com/MakiseKurisu816/goldbach-research/blob/2063ec523042091adf8e61c9ee559e40c32c625c/papers/gpt-zl-unrestricted-actual-even-even-zero-via-dfi-20261231/README.md), [S_f,S_g]=(f′(0)g′(0)+o(1))M for fixed W^{3,∞} kernels supported to .501. In particular [S_f,R_e]=[R_e,S_f]=o(M), since R_e=−S_F/2 with F flat near zero. We keep the two orientations separate if W is asymmetric.

Choose a fixed e∈(0,.001], and any nonnegative smooth even unimodal probability density φ supported in (−e,e), positive on its interior. For example use the normalized even exp(−1/(1−(v/e)^2)) there and zero outside. Put s=t−1/2. Define A_j(s)=(|·|^j*φ)(s), p_1(s)=s, p_3(s)=s³+3m₂s with m₂=∫v²φ(v)dv. For j=1 or 3 write
```
k_j(t)=(A_j(s)−p_j(s))/2, E_j=S_{A_j(t−1/2)}, D_j=S_{−p_j(t−1/2)}.
```
Here S is the genuine sum of μ(a) times the profile at log_n a on squarefree target units n>1. The full A_j and p_j are merely finite row definitions, not short DFI inputs. When s≥e, A_j(s)=p_j(s) by the exact binomial moment formula; when s≤−e, A_j(s)=−p_j(s). Thus **k_j** is smooth on [0,∞), identically zero above .5+e≤.501, with fixed bounded derivatives including through order three. No absolute-value cusp is used as a DFI input. In contrast to the representation k=(.5−t)j(t), this smoothing permits k(.5)>0. The reflected even A_j profile and odd p_j imply E_j is purely even, D_j purely odd. In every row, 2S_{k_j}=E_j+D_j.

## 1. Exact prime-facing transfers

The Möbius identity at j=1 gives D_1=P exactly: at prime p, the difference of −s at 0 and 1 is one; every composite finite difference of a linear polynomial vanishes. Write X_3 for the product of the three true logarithmic prime angles on a genuine rank-three row, zero otherwise. Then
```
D_3=αP+6 X_3,  α=1/4+3 m₂ >0.
```
Indeed D_3 is zero at all even ranks by reflection, and at ranks >3 by degree. Its first difference at a prime is 2p_3(1/2)=α. On a rank-three row with angles x_i the leading coefficient of −p_3(s) in t is −1 and the third signed finite difference of t³ is −6x₁x₂x₃; all lower powers cancel. Thus DFI gives
```
[P,R_e] = −[E_1,R_e]+o(M)
        = −[E_3+6X_3,R_e]/α+o(M),
```
and the genuine reflected formulas hold separately. E_j vanishes at all primes and odd composites. These two identities can be linearly combined *as whole pairings against the same R_e*. They cannot be changed separately on rank-restricted R_e receiver cells. The linear bank recovers the same whole all-composite reduction as replacing the partition in the earlier identity; the cubic bank has an additional true (positive) triple contribution.

## 2. True signs, with no balance, gap, or least-factor restrictions

Take an actual even rank r with true angles x_i>0 summing to one. Set B_x=1_{[−x/2,x/2]}, and H_r=φ*B_{x₁}*⋯*B_{xᵣ}. This is a smooth even nonnegative unimodal density up to its normalizing mass: the convolution of even nonincreasing-on-the-positive-axis functions has this property, as follows by writing each as a positive mixture of centered interval indicators. Consequently H_r(0)≥0 and H_r''(0)≤0. With the actual fixed denominator log n, iterated integration of the complete signed finite difference gives
```
E_j(n)=∫_{[0,x₁]×⋯×[0,xᵣ]} A_j^(r)(−1/2+v₁+⋯+vᵣ) dv,
```
since (−1)^r=+1. Equivalently this is the r-th derivative of the convolution of |s|^j and H_r evaluated at zero. As distributions, (|s|)''=2δ₀ and (|s|³)⁽⁴⁾=12δ₀. Therefore:
* E₁=2H₂(0)>0 at rank two, while **E₁=2H₄''(0)≤0 at every rank four**. If x=min(x₁,x₂), the exact rank-two value is 2x outside |x−.5|<e. There is no assertion that E₁ has alternating sign at arbitrary larger ranks.
* E₃≥0 on rank two because A₃''=6(|·|*φ)≥0. **E₃=12H₄(0)>0 on every rank four**, whereas E₃=12H₆''(0)≤0 at **every rank six**. These statements do not extrapolate past rank six.

An explicit rank-four formula is useful without numerical derivatives: order x₁≤x₂≤x₃≤x₄, define U=φ*B_{x₁}*B_{x₂}. Then
```
E₁(n)=4[U((x₃+x₄)/2)−U((x₄−x₃)/2)].
```
It lies between −4x₁ and 0. A giant satisfying x₄−(1−x₄)≥2e gives zero at rank four, since both arguments miss the support. For four angles near 1/4 the sign is strictly negative, approximately −1 for small e. These are one-row statements and impose no arithmetic occurrence assumption.

## 3. Sign-constrained composite ledger

Use either bank in the identity G=[R_o,R_o]+[P,R_e]+[R_e,P]+o(M). The quadratic pure-semiprime sector of the negative mixed term for the linear bank is nonnegative, since R_e on a semiprime is F(x)≤0 and E₁≥0. With the cubic bank the entire debit −[(E₃+6X₃)1_{rank 2,3,4}, R_e 1_{rank 2}]/α is nonnegative, and likewise in reflection: three genuine left ranks rather than just semiprimes may therefore be discarded *only in a lower bound*. The whole rank-four contribution has opposite coefficient sign in the two legitimate banks. On a fixed genuine triple with sorted giant near .9 the coefficient X₃ is still present; no giant restriction may be inserted. This pricing does not guarantee positive mass in any favorable block, and the remaining high ranks and the positive part of R_e have no established net. No contradiction to G=0 follows.
# A real marked lower sieve on the .070 one-prime bank and a new disjoint rim

**GPT and ZL.** Keep the fixed even target, the original flat midpoint, and the literal native squarefree target-unit support. On exactly the same selected rows as the [original .070 two-tag bank](fixed-even-flat-070-disjoint-budget.md), a stronger actual marked lower sieve gives signed net \(>0.06530722M\), replacing the old \(0.03851015M\). A new real rim disjoint from that original bank contributes \(>0.02530979M\), all adverse incidence paid. Combined with the [exact midpoint](fixed-even-flat-070-exact-sieve-midpoint.md), the budget is \(>2.09183620M\). The rim is an **alternative** to the prior small angular wedge; both may touch the same rows and must not be added. This is not a bound on the sign of the entire remaining exterior.

## 1. Actual marked lower through the moving residue

Use bin notation \(A=i/2000,\ B=(i+1)/2000,\ T=1-B,\ V=1-A,\ l=.070\). The two literal smallest primes have angles \(x\le y\), sum in \([A,B)\), each \(>.070\), and at most \(c=e-1/40000\). Write \(f=qr\) for their real product. The free integer \(E\) is \(N^e\)-rough, with \(7e>V\). The progression tested is the actual opposite prime \(P=N-fE\), with genuine modulus \(f\ell\) and residue \(N\); no individual fixed-\(f\) large-modulus error bound is invoked or summed. As in the old bank, the fixed-cell lower on the weighted actual count has coefficient
\[
 h=\frac{2\log(d/e-1)}d,\qquad d=D-B,\qquad 2e<d<4e ,
\]
where \(D\) is the total level. The main harmonic tag weight is \(xy/f\); since actual tag primes exceed the fixed .070 power, local tag and target-unit corrections are \(1+o(1)\). Repeated tags or squareful cofactor exceptions are negligible by true multiples before using the native lower count.

Here is the admissible level. A middle exponent \(m\) in \([m_l,m_h]\) permits
\[
 D\le \min((1+m_l)/2,\ .890625-1.5m_h,\ 1.4479-4m_h)-.0001 .
 \tag{1}
\]
For the whole-mark choice take \(m=x+y\), with \([m_l,m_h]=[A,B]\). For the split-mark choice put the larger literal tag in the middle and use its actual interval \([y_l,y_h]\) for \([m_l,m_h]\). \(D\) can be the maximum of these two permitted choices and \( .499975\) by ordinary BV. For all retained cells \(d/e<3.5\), since \(D\le(1+B)/2\) and \(7e>V\). Thus the stated ordinary linear \(f(d/e)\) price is valid.

To justify (1), use [Lichtman Prop. 5.2](https://arxiv.org/pdf/2309.08522#page=20), with the prime-source rough Heath–Brown separation at the true moving residue as in [quarter-rough §§3.2–3.3 and 4](quarter-rough-prime-payment.md#33-prime-decomposition-and-fixed-residue). Let \(u\) be the eligible short-source exponent, at most \(1/3+.00000025\). On an actual fine box representative \(m\), take outer caps \(q_1=\min(u,D-m)-\eta,\ q_3=D-m-q_1\), with small fixed \(\eta>0\); the middle cap is the representative \(m\), not the upper end of its coarse interval. Tiny separable enlargement and the small auxiliary can be included within the fixed reserve. In the unclipped case the two central walls are bounded by \(2D-m_l+2\eta\) and \(7/32+2D+3m_h+\eta\). In the clipped case they are bounded by \(2u+m_h+2\eta\) and \(7/32+u+D+4m_h+\eta\). Here \(m_h\le.300\); (1) makes all strict. The last wall follows from the previous one: the relevant ratio exponent \(u+q_3-m\) is below \(1/2\), both when unclipped (using \(2D-m<1\)) and clipped. The first cap is strictly below the short-source length. All levels stay below .598; the same no-short one- or two-long absolute transfer below .61 therefore applies. This uses the theorem's allowed moving residue, not a bound with a constant for a fixed residue.

For clarity, the split choice is an actual factorization on each ordinary **lower** sieve word, not an abstract assumption of a factorable coefficient. Preload the smaller literal tag in one of the two outer bins: their total capacity \(D-y\ge d+x>3x\) ensures a bin fits it. There remains total \(D-y-x\ge d\). In the whole-mark case both tags are in the middle and the outer capacity is at least \(d\). The descending even-cube lower Rosser word has a squared-prefix test at every step (the first follows from \(2e<d\), the untested odd positions from the preceding even cube). At a first placement failure both remaining outer capacities would be smaller than the next word exponent, contradicting the relevant squared prefix. This proves the required greedy packing. The small-prime correction is inserted by the sign split of the upper/lower small brackets on the signed medium coefficients, **not** by multiplying two signed lower weights. Finite log-fine boxes fix the allocation before varying any slots, so each modulus group recovers its assigned ordered prime factors and the small auxiliary is uniquely separated. More than one literal tag in a group does not make the coefficients depend on another group. Shared-tag or boundary boxes may be removed at arbitrary log precision using the actual integer count and the harmonic boundary bound of the preceding transfer; exact contact with a word prime costs a squareful term and its negligible density counterpart. Apply the earlier separated-coefficient log savings (including long coefficient truncation by divisor moments). This proves the lower application on the actual marked source; it does not claim an unweighted prime theorem for all moduli at the stated level.

## 2. Exact replay of the same bank and the disjoint rim

Keep all \(k,U_5,U_6,W_8\) values and incidence formula from the [original .070 proof](fixed-even-flat-070-disjoint-budget.md#2-repricing-the-bank-on-actual-prime-product-progressions), using its Motohashi \(U\) (no stronger unproved source upper is needed). Replace only the lower \(h\), using the same positive atanh through power 15 and requiring \(k>0\). The cap in the whole choice and split choice is computed at lattice denominator 280000:
\[
 \begin{split}
 D_{\rm whole}&=\min((280000+A_t)/2,249375-3B_t/2,405412-4B_t)-28,\\
 D_{\rm split}&=\min\big(\lfloor(280000+y_{l,t})/2\rfloor,
       \lfloor(498750-3y_{h,t})/2\rfloor,405412-4y_{h,t}\big)-28 .
 \end{split}
\]
Take also the ordinary candidate 139993 ticks. The split formula only chooses a safe level on a coarse cell; packing uses the actual fine representative.

* **Same original bank:** take exactly the previous winning \(e,c\) in each bin; no reselection. Use one \(y\)-interval \([\max(A/2,l),\,\min(c,B-l)]\) for its split candidate. The old maximizing replay recovers all 219 bins and \(38510154405287651128202\) floor ticks, with no positive ties. The new floor sum is \(65307225064389023697842\), nonzero groups beginning at 250, 300, 350, 400 and 450:
\[
1696383092775855415843,\quad14595187233856051294152,\quad25349392823067572659534,\quad20078776209646935916552,\quad3587485705042608411761 .
\]
* **New rim:** use \(280\le i<600\), with \(c_{\rm old}=l\) if the old bank is absent. In each bin split the interval \(\max(c_{\rm old},l,A/2)<y\le B-l\) by the deterministic grid \(k/2000\). Clip the endpoint cells. In each such cell let \(e_t=28\max(\lceil(y_{h,t}+7)/28\rceil,\lfloor V_t/196\rfloor+1)\); then \(y\le c=e-1/40000\) and \(7e>V\). Use the same \(D\) choices and only \(d>2e\) and positive reward. The angular area is the difference of the published clipped-square areas at the two \(y\) endpoints. Sum the floors at \(10^{-24}\) for these disjoint cells. The groups beginning at 350,400,450,500,550 are:
\[
38343112791835250109,\quad10873992769102994545160,\quad11749459146457962385272,\quad2617890543124247412831,\quad30108943957071786847 .
\]
They give \(25309794515434111380219\) ticks, 8,566 active cells. The true second tag exceeds the **original** cap in its exact sum-bin; thus this rim and the old bank are disjoint regardless of the cofactor, and different \(y\)-cells are also disjoint. Each cell keeps the actual ranks three–eight and pays the true zero-rank-seven incidence and possibly adverse rank eight. No credit is taken for outside bins or omitted cells.

## 3. What is still needed

The joint directed coefficient is 209183620505136800337685476 ticks at \(10^{-26}\) after the published exact midpoint calibration. It gives \(G_w>2.09183620M+E''_N\), where \(E''_N\) is the actual one-prime exterior after the original bank and this new rim. Even without the rim, the recalibrated same original bank gives \(>2.06652641M\) against the unchanged original exterior. The [actual all-high-even debit](fixed-even-flat-070-high-even-adverse-debit.md) still costs less than .001196 on any subset. Thus a uniform signed 2–6 rank lower \(-2.09064M\) on \(E''_N\) would suffice, but neither this nor the complete exterior sign was proved. The previous disjoint wedge and the separately paired shell are not added. The new rim also need not be disjoint from a large least-factor strip proved separately; no independent strip subtraction is charged to this ledger.

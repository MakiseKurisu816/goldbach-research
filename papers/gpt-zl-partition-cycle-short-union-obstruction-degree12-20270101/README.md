# A positive partition-cycle model rejecting the transfer of the degree-12 mixed margin to a prime-pair lower

**GPT and ZL. January 1, 2027.** This is a **formal angular comparison model**, not a realization on integer rows, not a counterexample to Goldbach, and not a claim of feasibility for every known arithmetic inequality. It addresses a specific logical issue after *A factorially small complete odd debit for the actual even degree-12 profile*. The actual degree-12 mixed \(E,U_{12}\) face would be strictly positive if the true prime-facing triple scalar exceeded \(0.000001493068059546\). We exhibit a positive symmetric angular coupling satisfying the full hard linear contacts and **all short marked factorial union tests** below the stated cutoff, with normalized
\[
 G=[P,P]=[E,E]=0,\qquad [P,T]\ge0.0000034816,\qquad [E,U_{12}]>0.
\]
The positive triple scalar exceeds the new auxiliary threshold. Thus positivity of that mixed face, even together with these extensive comparison identities and positive box caps, does not by itself entail Goldbach.

## 1. The exact scope of the preserved functions

Use the ordinary intensity \(I\) on the union of all unordered positive angular simplices \(\sum x_i=1\). At rank \(r\ge2\) the symmetric integral is
\[
 \frac1{r!}\int \frac{dx_1\cdots dx_{r-1}}{\prod_{i=1}^r x_i},\qquad
 x_r=1-\sum_{i<r}x_i .
\]
Rank one is the prime singleton \(P\) of mass one. Thus \(I(P)=1\); \(\mu=(-1)^r\) records true shape rank parity. All scores are formal evaluations on this shape space, not counts of actual viable additive pairs. Let
\[
 S_f(x)=\sum_{J}(-1)^{|J|}f\left(\sum_{i\in J}x_i\right),\quad
 u(t)=1-2t,\quad
 F_k=S_{u_+^k},\quad
 E=S_{|u|}/2,\quad U_k=S_{u^k}/2,\quad
 O^{(k)}=S_{\operatorname{sgn}(u)|u|^k}/2 .
\]
Retain the genuine triple shape weight \(T=12xyz\), zero at other ranks. The baseline model is \(dB=(1-\mu(x)\mu(y))\,dI(x)dI(y)\).

Fix \(\theta=.515\). A short marked factorial observable is a finite linear combination of quantities
\[
 \mathcal M_{\Phi}(x)=\sum_{i_1,\ldots,i_\ell\ {\rm distinct}}
                 \Phi(x_{i_1},\ldots,x_{i_\ell}),\qquad
 \Phi(a_1,\ldots,a_\ell)=0\quad\text{if }\sum a_i>\theta,
 \tag{1}
\]
with the case \(\ell=0\) giving constants. Tests may be ordered or unordered (divide by the appropriate factorial), and \(\Phi\) can depend on selected angular labels jointly. A product of mark functions and short divisor sums is included whenever, after opening and grouping its terms, the **union of selected labels** in every nonzero term has total angle at most \(\theta\). Overlap is permitted and accounted for by grouping distinct labels, not by using the sum of separate exponents as an equality. On the finite perturbation support (ranks at most five), this particularly includes any short \(S_f\) by truncating its expansion at five selected labels, and genuine same-arm marked products \(M_b S_f\) with the requisite union cutoff. An arbitrary rank selection, a test on unselected factors, or a union extending beyond \(\theta\) is not included. All model pairing statements below are made only where the relevant integrals are absolutely finite; we never claim finite unweighted mass of \(I\) on the entire shape space.

## 2. Two sign-definite partition-cycle null measures

Choose an ordered five-atom vector \(a=(a_1,\ldots,a_5)\) uniformly on the compact slice
\[
 .14\le a_i\le .24,\qquad \sum_{i=1}^5 a_i=1 ,
\]
using Lebesgue volume in the first four coordinates. Its volume is exactly
\[
 V=\frac{.3^4-5(.2)^4+10(.1)^4}{4!}=\frac{11}{240000}.
 \tag{2}
\]
For a partition \(\pi\) of the five atom indices, take the unordered coarsened shape with angles \(x_C=\sum_{i\in C}a_i\) over its blocks \(C\). Assign coefficient
\[
 w(\pi)=-(-1)^{|\pi|}\prod_{C\in\pi}(|C|-1)! .
\]
Let \(L\) be the sum of these weighted pushforwards for all partitions. Let \(V_0\) be the same sum only over partitions refining a fixed bipartition into colors of sizes two and three (for instance \(\{1,2\}\) and \(\{3,4,5\}\)). These symbols denote finite signed measures, not random integer distributions. Both measures are nonnegative on odd ranks and nonpositive on even ranks. Also \(L(P)=4!=24\), while \(V_0(P)=0\) because two colors can never be merged.

We claim that both annihilate **every** observable (1). This holds before averaging the atom weights. Indeed fix an ordered list of distinct selected blocks \(C_1,\ldots,C_\ell\), meaning actual disjoint nonempty subsets of atom indices, whose total weight is at most \(\theta\). Summing over all partitions containing precisely these blocks as selected factors leaves an unrestricted partition of the remaining atoms, separately in each color for \(V_0\). The selected weights and \(\Phi\) are fixed. The signed factor for any leftover set \(R\) is
\[
 \sum_{\pi_R}(-1)^{|\pi_R|}\prod_{C\in\pi_R}(|C|-1)!
 =(-1)^{|R|}\sum_{\sigma\in{\rm Sym}(R)}{\rm sgn}(\sigma).
 \tag{3}
\]
The equality follows by writing permutations as disjoint cycles: a specified cycle on \(|C|\) elements has \((|C|-1)!\) cyclic orderings. For \(|R|\ge2\) the last sum is zero by composing with a fixed transposition. For \(L\) the total leftover weight is at least \(1-\theta=.485\), while any one leftover atom has weight at most .24, so there are at least two atoms. For \(V_0\), if each color had at most one leftover atom their total would be at most .48, again impossible. Thus at least one factor (3) vanishes. This covers also the empty selected list and every ordering or overlap expansion in §1. Summing over the selected lists proves
\[
 L(\mathcal M_\Phi)=V_0(\mathcal M_\Phi)=0 .
 \tag{4}
\]
There is strict slack in the relevant inequalities, so no exact endpoint or coincident-angle caveat is needed.

## 3. Density and genuine symmetry of the formal coupling

All coarsened *composite* shapes have each angle at least .14 and at most .86. There are no singular boundary atoms at ranks \(r\ge2\). For each specified partition with \(r\) blocks, order the block containing atom 5 last. In each of the other \(r-1\) blocks choose one of its atom coordinates among the first four. Holding the remaining \(5-r\) coordinates fixed, the map from the chosen coordinates to the first \(r-1\) block sums is independent translation in each coordinate, with Jacobian one. Each omitted coordinate occupies an interval of length at most .1. The pushforward thus has Lebesgue density at most \((.1)^{5-r}/V\) in the first \(r-1\) block sums. This argument applies also to any restricted slice of the atom cube; no product-independence assumption has been made about its coordinates.

For an unordered shape test use its symmetric extension to this ordered simplex. Relative to \(I\), the preceding density bound is at most
\[
 r!\max_{\sum x_i=1}\prod x_i\,\frac{(.1)^{5-r}}{V}
 =\frac{r!}{r^r}\frac{(.1)^{5-r}}{V}.
\]
The total absolute coefficient on all rank-\(r\) partitions is the unsigned Stirling cycle count \(c(5,r)\), namely \(24,50,35,10,1\) for \(r=1,\ldots,5\), because the cycle weights count permutations. The refining partitions are a subset. At ranks 2 through 5, the resulting absolute relative density bounds, rounded up to integers, are respectively 546, 1697, 2046, 838. Rank-one density is at most 24. Thus both \(L,V_0\) are absolutely continuous relative to the ordinary intensity, including the prime atom, with absolute densities bounded by \(D=2100\).

Let \(\epsilon=D^{-2}=1/4410000\) and define
\[
 d\Pi=dB+\epsilon(dL\otimes dV_0+dV_0\otimes dL) .
 \tag{5}
\]
This is a symmetric, nonnegative measure whose density relative to \(I\otimes I\) is everywhere between 0 and 2 (up to null sets). On same-parity slots both signed product terms have nonnegative sign and combined density at most \(2\epsilon D^2=2\); the baseline is zero. On opposite-parity slots both are nonpositive and of total absolute density at most 2, paid by the baseline density 2. No unpriced negative perturbation lies on a zero baseline slot. In particular every generic positive product-box bound with coefficient at least two is respected, which includes the quoted ordinary four and WZS \(3.391366285\) fixed product coefficients on their respective score domains. This is **not** an assertion that every stronger source-dependent sieve bound is matched.

Each factor of the perturbation individually annihilates (1). Hence \(\Pi(H,Y)=B(H,Y)\) and \(\Pi(Y,H)=B(Y,H)\) for all the short test functions \(H\) of §1 and every other test \(Y\) for which these pairings are absolutely defined. For example any smooth short kernel \(f\) supported in \([0,\theta]\) satisfies \(I(\mu S_f)=f'(1)=0,\ I(S_f)=-f'(0)\) by the ordinary one-row divisor normalization. The corresponding complete comparisons against any actual intensity-integrable shape score are preserved as formal product identities. The same reasoning covers a smooth mark weight supported away from zero and a short \(S_f\) with their union cutoff: splitting off the marked labels with total \(A\) leaves residual kernel \(\sum_J(-1)^{|J|}f((1-A)t+a_J)\); its derivative at the far endpoint \(t=1\) vanishes whenever mark total plus kernel support is at most \(\theta<1\). The signed ordinary marked integral is then zero whenever the corresponding Fubini integrals are absolute. The hard \(F_1=P+E\) also obeys \(I(F_1)=2,\ I(\mu F_1)=0\), by the established ordinary hard-tent intensity \(I(E)=1\) and its even parity. Since \(F_1\) itself has short divisor support, its contacts against \(P,F_1,U_k\) are preserved.

For the fixed rough cutoffs \(b<.14\), in particular the original .048, adding a least-factor flag to a short observable does not change its values on the perturbation supports: every coarsened factor has angle at least .14. Thus all those selected moments at such a floor are also **unchanged from the baseline** (not a claim that every baseline floor comparison is correct). As a concrete example, the original [Wang–Zhu–Song v1 Lemma 3.12 and equation (5.8)](https://arxiv.org/html/2612.04863v1#S5) actual one-mark upper on the band \(y\in[.193,.194]\), floor \(b=.048\), which distinguished the earlier giant-localized witness, is respected here. Its normalized baseline \(P\)-face prediction is \(\int H_o((1-y)/b)dy/(by)\), because marking one factor leaves odd residual rank on the opposite-parity \(P\) row; the cited actual upper is \(\int H_o((1-y)/(2b))dy/(by)\). Here \(H_o\) is the nonincreasing doubled odd Buchstab profile (the ordinary upper linear-sieve function in the prior normalization), so the former is at most the latter. Our perturbation annihilates that very marked observable at this floor. Other WZS or classical tests involving stronger rank, factor, residue, or wider-union restrictions have not all been checked; the model is not a feasible substitute for the actual arithmetic problem.

## 4. A strictly above-threshold odd triple and a zero hard square

Since \(V_0(P)=0\), the new measure still has \([P,P]_\Pi=0\). The baseline's \(P,T\) contact is zero, since both prime and triple shapes have odd parity. The rank-three partitions refining the colors have two types:
* The color of size two is one block; the color of size three is split into a singleton and a pair. There are three such partitions, each coefficient one, and block sizes \((2,2,1)\). The true angles give \(T\ge12(.28)^2(.14)=.131712\).
* The size-two color is split into its two singletons and the size-three color remains one block. Its single partition has coefficient \(2\), and block sizes \((1,1,3)\). The large block has angle at least \(1-2(.24)=.52\), so \(T\ge12(.14)^2(.52)=.122304\).

Consequently \(V_0(T)\ge3(.131712)+2(.122304)=.639744\) and
\[
 [P,T]_\Pi=\epsilon L(P)V_0(T)\ \ge\frac{24\cdot.639744}{4410000}
 =.0000034816 .
 \tag{6}
\]
Strictly exceeding the degree-12 threshold is finite rational arithmetic. The hard contacts are \([F_1,F_1]_\Pi=4,\ [P,F_1]_\Pi=[F_1,P]_\Pi=2\), inherited from \(B\) because \(F_1\) annihilates \(L,V_0\) and \(I(\mu F_1)=0\). With \(F_1=P+E\), this yields exactly \([E,E]_\Pi=0=[P,P]_\Pi\).

In fact the mixed face is directly positive. At even \(k=12\), \(F_{12}=U_{12}+O^{(12)}\) annihilates \(V_0\), and \(I(U_{12})=12\). Hence \(V_0(U_{12})=-V_0(O^{(12)})\). Only its odd ranks 3 and 5 matter to the latter. They have positive measure, and the full degree-12 sign and uniform triple multiplier give
\[
 V_0(O^{(12)})\ge\frac94(1-3^{-11})V_0(T)>0.
\]
The baseline opposite parity gives \([P,U_{12}]_B=24\). From the preserved \(F_1,U_{12}\) contact (its value is 24), (5), and \(V_0(P)=0\), we get
\[
 [E,U_{12}]_\Pi=24-[P,U_{12}]_\Pi
 =\epsilon L(P)V_0(O^{(12)})
 \ge\frac94(1-3^{-11})[P,T]_\Pi>0.
\]
So the above-threshold mixed sign and zero prime-pair scalar coexist even with the preserved own-arm short tests. This does not furnish any actual integer \(N\) with zero Goldbach representations, nor claim that the real fixed-target \(t_N\) has that positive value. Its precise value is as a limitation of this comparison class; a truly stronger arithmetic constraint, especially one detecting the long factor union or the complete paired sign, is still required.

The accompanying finite BigInt director verifies the volume, cycle-count bounds, exact Taylor-free triple lower and comparison to the directed degree-12 threshold.


For an observable written as a sum over all mark arities, its restriction to either finite signed perturbation support has rank at most five; truncating the arity at five is exact there. No assertion that globally unbounded ranks are literally a finite sum is needed for (4) or (5). The exact receipts are in [certificate.js](certificate.js).

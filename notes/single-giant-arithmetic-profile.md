# Arithmetic resolution of the true giant-prime profile

We use the full measured columns and small-label inverse of [LW](single-giant-label-two-windows.md) and the polylogarithmic partitions in [PB](single-giant-polylog-bins.md). This note depends on their input proofs, on the local **twisted** switch [TS](single-giant-twisted-switch.md) and, where specified, on [TN](single-giant-twisted-nonunit.md). It does not assert an absolute discrepancy estimate separately at every prime b.

## 1. The two resolutions

Keep \(N,L,H,\eta,Y,Z,\rho,\sigma,K,\xi,\mathcal B,t_b\) and the columns of LW §1. In particular \(s\le N\) is the whole squarefree label on primes of \((Y,Z]\), prime to N, possibly 1. The measured b's are **actual primes**, \(b\nmid N,\ 0\le t_b=\log_Z(D/b)<\log^2(1/\eta)\). Set
\[
 \begin{split}
  \mathcal E_{s,b}
   &=X_{s,b}(G)-c_{G,N}\pi_{s,b},\qquad
     \pi_{s,b}=\frac{1}{e^\gamma\rho s\varphi(b)},\quad
     c_{G,N}=\frac{2L}{N}\sum_r G(r),\\
   X_{s,b}(G)
   &= H^{-1}\sum_{n=N-r}G(r)\mu^2(n)
        1_{P^-n>Y}\,1_{\prod_{p\mid n,\ p\le Z}p=s}\,1_{b\mid n}.
 \end{split}
\]
All constants below are in the iterated limits of LW. Let \(\lambda=\eta^{.99855}\). Fix \(C>0\). For each s allow independently a list \(\mathcal P_s\) of at most \(L^C\) pairwise disjoint intervals in \(0\le t<R=\log^2(1/\eta)\). Write \(\sum_{b\in I}\) for the b's with \(t_b\in I\).

**Character tests.** For any **common** family \(\mathcal F\) of at most \(L^C\) nonprincipal Dirichlet characters to prime moduli \(\ell\le N^\lambda\), possibly varying with N, we have
\[
  \boxed{\displaystyle
   \sum_s\tau(s)\sup_{\mathcal P_s}\sum_{I\in\mathcal P_s}
       \max_{\psi\in\mathcal F\cup\{1\}}
            \left|\sum_{b\in I}\psi(b)\mathcal E_{s,b}\right|
                              \ll_{\rm ls}\eta^{.99}.}                \tag{1}
\]
Here 1 is the constant weight. The character chosen from the family may depend on both the label and the interval. This includes the case of a single character of growing prime conductor, with no averaging of the multiplier N or of that conductor. For even nonprincipal characters with \(N^{\lambda/2}\le\ell\le N^\lambda\) there is a direct variant using TS without TN, given at the end of §3.

**All classes at once for smaller moduli.** With no prescribed family, we have
\[
 \boxed{\displaystyle
 \sum_s\tau(s)\sup_{\mathcal P_s}\sum_{I\in\mathcal P_s}
        \max_{\substack{\ell\ {\rm prime}\\ 2\le\ell\le L^C}}
         \sum_{a\bmod\ell}^{*}
          \left|\sum_{\substack{b\in I\\b\equiv a\bmod\ell}}
                          \mathcal E_{s,b}\right|
                       \ll_{\rm ls}\eta^{.99}.}                       \tag{2}
\]
The star denotes unit residues. A critical point is that summing (1) over small-conductor characters would **not** give (2). The absolute error to be kept small is a price of walls and positive brackets independent of the number of classes. The centre in both statements is a sum over the actual b's, not the expected fraction of primes in a residue class. There is no assumption about the prime sums of the characters.

## 2. Extension on opened integers, not just on primes

We dualize with coefficients of modulus at most one. At each \((s,I)\) in (1) the resulting multiplier \(g_{s,I}(b)\) is a phase times one chosen character or 1. In (2) it equals a chosen function of \(b\bmod\ell\), of modulus at most one on the unit classes. Extend it to the nonunit class by the **mean** of its unit values. The extension has supremum at most one everywhere and is represented on all positive integers by its finite multiplicative Fourier expansion using the constant 1 instead of the principal character; all other characters vanish on the nonunits. This uses primeness of the modulus. Thus in either case there is a common system \(\{\psi_j\}\), including 1, of size \(L^{O_C(1)}\), with
\[
      g_{s,I}(b)=\sum_j z_{s,I,j}\psi_j(b),\qquad
       |z_{s,I,j}|\le1,\quad
       \left|\sum_j z_{s,I,j}\psi_j(b)\right|\le1                  \tag{3}
\]
at **every integer b**. The system for (2) can include all the indicated characters without loss. All actual measured primes are larger than these moduli.

The weighted inverse errors of LW (4),(5) are already absolute before b summation. It suffices to show that
\[
 \left|\sum_{s,b}\tau(s)
       \sum_{I\in\mathcal P_s}1_{t_b\in I}g_{s,I}(b)\,Q_{s,b}\right|
                                  \ll_{\rm ls}\eta^{.99}               \tag{4}
\]
with the signed \(Q_{s,b}\) of LW §2. Use those exact physical h and b ranges, \(\alpha=\sigma/\rho,\ h\le F_0,\ P^+h\le Z\), and put
\[
 U_{h,j}(b)=
   1_{B/(N^\xi h)<b\le D}\,\alpha
     \sum_s\tau(s)\frac{\mu((s,h))}{s/(s,h)}
       \sum_{I\in\mathcal P_s}1_{t_b\in I} z_{s,I,j}.
\]
As in PB extend these envelopes to real b by steps with half-integer endpoints. The product character is not extended by smooth interpolation. For fixed h, with \(M_h=(\rho/\sigma)3^{\omega(h)}\), one has
\[
 \begin{split}
  \sup_{b\in\mathbb N}\left|\sum_j U_{h,j}(b)\psi_j(b)\right|
                 &\ll M_h,\\
  \sum_j (\|U_{h,j}\|_\infty+\operatorname{Var}U_{h,j})
                 &\ll L^{O_C(1)} M_h .                              \tag{5}
 \end{split}
\]
These follow by the divisor calculation of LW (3), using disjoint intervals and (3) before taking suprema in the first line. More strongly, **freezing every envelope at the same representative** \(b_*\) preserves
\[
       \left|\sum_j U_{h,j}(b_*)\psi_j(b)\right|\ll M_h
                                                   \quad(b\in\mathbb N) . \tag{6}
\]
Indeed at the representative each s selects at most one of its systems (3), still bounded at every integer b. The evaluation at an integer outside the measured prime support in (6) is essential.

All initial estimates in [FLSG §§2–3](full-label-small-giant.md) and [GPF §§2–4](giant-prime-fold.md) on the genuine modulus-prime support use the first line of (5) and the PB §2(1) argument, with no new summation over j. In particular the genuine-band harmonic mass, true wall costs, initial small progression estimate, and full through-Y polynomial on the complementary integer have not changed. The coefficient does not depend on the measured r. On the opened side pass from the prime indicator on b to its difference with
\(\Psi_{C'}(b)=\sum_{d v=b,\ \nu v>C'}\mu(d)\)
on the through-Y rough integers of the same physical interval, as in GPF §5. Use the **same** extension (3) for every occurrence of b, independent of its factorization. The threshold \(C'\) depends on the prescribed measured-side box, not on j.

## 3. Keeping the twist inside the switch but outside the positive gap

In \(\Psi_{C'}\) fix d and the nonsmooth coefficients. On the v grid of GPF §5 freeze \(U_{h,j}(dv)\) simultaneously for all j, retaining the factors \(\psi_j(d)\psi_j(v)\) *without freezing*. The error is bounded by the second line of (5) times the relative grid width plus the reciprocal of the v length, summed exactly as in PB §2(2), with the grid exponent increased in advance. There are only logarithmic losses in this operation. In particular the total variation of \(\psi_j(v)\) is **not** used.

We spell out the positive comparison since \(\psi_j(v)\) is an oscillating function of a selected smooth variable. Use the GPF §4 notation abstractly as follows. Let \(T,P\) be the true and principal **nonnegative** weights after the full through-Y c polynomial there has been summed; these subsume the original congruence and unit conditions, not an assertion of independence. Let \(D_0\) be the product of the three selected roughness tests, on the two measured slots and v, and \(U,E_0\) the positive upper and the total upper-minus-lower gap polynomial of those three tests. Thus
\[
               0\le U-D_0\le E_0,\qquad E_0\ge0 .
\]
Take all untouched weights and smooth partitions in nonnegative absolute majorants when bounding the error. For the frozen multiplier \(Z(v)=\sum_j U_{h,j}(b_*)\psi_j(d)\psi_j(v)\), the cost of replacing \(D_0\) by U in \(\sum Z(v)D_0(T-P)\) is bounded by a constant times \(M_h\) times
\[
       \sum E_0(T+P)
             \ \le\ \left|\sum E_0(T-P)\right|+2\sum E_0P.           \tag{7}
\]
This is a consequence of (6), not an estimate after expanding the j sum. In (7) one may take absolute values of fixed complementary coefficients before the inner smooth summations; the complementary pieces and meshes are the ones in GPF. The last term reassembles to the original principal gap of GPF §4 with the h weight \(M_h\), rapid by FLSG (5)–(6) and the factorial estimates. Its cost is independent of the number of chars and bins. The first term expands into the untwisted CHS discrepancies of GPF §5 with the even upper and one-odd-band replacements. Absolute polynomial indices and meshes cost log powers or divisor multiplicities against a power saving there. No character decorates this error term.

It remains to estimate the upper discrepancy \(\sum Z(v)U(T-P)\). Here we may split the j sum, **only against power savings**. For precision call the projected small divisor f, its complement \(w_0\) where \(h=f w_0\), the through-Y divisor \(c_0\), and the two selected measured divisors and one selected v divisor \(j_1,j_2,j_3\), respectively. Extracting these divisors leaves
\[
  r=c_* X_1 X_2,\quad c_*=r_{\rm rest}j_1j_2,\quad
  q=d f c_0 j_3 v',\qquad v=j_3v'.
\]
The selected roughness polynomial on v may omit primes of N as v was a unit there. In particular \((d f c_0j_3,N)=1\). Keep \((c_* X_1,q)=1\) on both sides while v is still a unit at N; it is automatic on the true side. Expand \((v',N)=1\) by divisors \(\gamma\mid N\); \(\gamma>N^\lambda\) has negligible absolute cost as in GPF §5 by divisibility on the true side and reciprocal weights on the principal side. Write \(v'=\gamma v''\), put \(a_*=d f c_0 j_3\gamma\). Both terms vanish if \((a_*,c_*)>1\), and otherwise we have
\[
     a_* c_*\le N^{.5-8000\lambda},\qquad
      (a_*c_*,N)\le\gamma j_1j_2\le N^{2\lambda}.
\]
These are the GPF §5 size inequalities with the FLSG parameters: \(r_{\rm rest}\) was a unit and the divisor indices are \(N^{o(\lambda)}\) in the exponent budget as \(\eta\downarrow0\). The smooth lengths \(X\le T\) for \(X_1,X_2\), the length of \(v''\) and its \(N/(a_*\,\mathrm{length})\) complement all exceed \(N^{.02}\). The r support is in \([N/L^8,N)\), with the same negligible mesh endpoint allowance as in GPF. The two weights being compared are exactly the unit-restricted discrepancy of TN (1), with character \(\psi_j(v'')\) times the known factor \(\psi_j(dj_3\gamma)\); the latter can vanish. In particular no extra unit condition modulo N is imposed on \(v''\).

For a nonprincipal character use TN (1); for the constant term use [CHS §2](collapsed-hecke-switch.md) as in GPF. These power savings are summed with \(1/(a_*c_*)\); each integer index and complementary tuple in these estimates costs at most fixed divisor multiplicities, dyadic and mesh log powers, and the \(1/\varphi(w_0)\) sum at fixed \(\eta\). This proves the requisite negligible error with no limit cost for summing the j's.

For the special case of (1) with only even characters in the TS range, TN is dispensable. Indeed \(\ell>Y,Z\) eventually; if \(\ell\mid a_*\), its factor arises only in \(d\gamma\) and the twist vanishes. Discard \(\ell\mid c_*X_1\) on the individual expanded twisted term at cost \(N^{1+o(1)}/\ell\) **after summation**: on the true side \(\ell\mid r\) and all remaining integral choices have divisor multiplicity in \(r,N-r\), besides bounded reciprocal \(w_0\) sum and mesh losses. On the principal side there are likewise \(O(N/\ell)\) choices for r with divisor multiplicities, and the modulus reciprocals sum to \(N^{o(1)}\). This leaves exactly the TS hypotheses, including \(\ell\nmid X_1\).

## 4. After the switch

The remaining comparison involves \(P(b)-\Psi_{C'}(b)\) with the full unfrozen extension of (3) evaluated on the integer b itself. The restoration of the envelopes uses the same negligible mesh error as above. The pointwise divisor calculation of GPF §6 is unchanged because that extension is common to the entire comparison for the given b. Squares above Y and collisions with the small factors have the original absolute bound by (5).

For the split-modulus uses of CS and ADL fix \(w_0\) as in FLSG §2 and split the j sum against arbitrary logarithmic savings. Fourier separate **only the envelope** \(U_{h,j}\) as in PB §2(3), whose frequency coefficients remain on the unrestricted group determining f and hence h. The character of b factors exactly as the product of its values on the ordered b-primes assigned to each group, also when one of the factors is not a unit. These are bounded modulus coefficients, separated between groups. The short measured Siegel–Walfisz sequence carries no character, in accordance with [CS §1](composite-short-slots.md) and [ADL §1](all-difference-lift.md). The additional \(L^{O_C(1)}\) here is absorbed by the available logarithmic savings, not by any limit in \(\eta\). In unsplit uses return to the original supremum bound (5), including in the positive principal gap on the final three-slot boxes of GPF §8. On these boxes the residual b is a genuine product of two primes, not a free v, and the modulus pair admits bounded joint coefficients. There is no second oscillating smooth release of b.

All prices left outside power- or log-saving estimates are therefore the same as in LW §2. This proves (4) and hence (1),(2). In (2) a consequence for \(G=P1_{J_-}-2F\) as in [PB §3](single-giant-polylog-bins.md) is that outside bins **and residue classes** of total comparison mass \(O_{\rm ls}(\eta^{.99})\), at least .156 of the actual \(1/\varphi(b)\)-mass in each nonempty cell satisfies \(X_{s,b}(G)\ge .1\pi_{s,b}\). Here the partitions and the one modulus per bin may be selected arbitrarily first, and the exception bound is uniform over these choices. Indeed the same .50 lower test and .001 positive-part excess test apply by (2) and [LP (3)](single-giant-label-positive-parts.md) on disjoint cells. This is still not a full absolute-value estimate over individual b or a sign for the fixed-target residual.

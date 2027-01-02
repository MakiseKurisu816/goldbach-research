# R88 — Exact optimal single-real-character debit and a fixed-rank linear gain

January 2, 2027. Same completed actual auxiliary real-colour Gram as R59/R85, whenever that completion applies. No new packet transfer, no measured positive lower bound for V, no unconditional reserve increase. The strong Goldbach conjecture remains open.

## 1. Local normalization and exact semicircle identity

As in R85, c=80/29, C=c−1=51/29, r=c/2=40/29, a=1/r²=841/1600, h=(c−2)/c=11/40. At a paired admissible class/radial point consider the m actual colour coordinates q_e (at original point) and q'_e (at reflected point with the epsilon permutation). Both vectors have mean 1, and 0<=q_e,q'_e<=c. Write local average over colours as E_e, and then integrate over the original probability measure. Define
  x=(q+q')/c−1, y=(q−q')/c, z=y²,
  D=(sqrt(1−(x+y)²)−sqrt(1−(x−y)²))/2.
Thus |x|+|y|<=1, E_e x=−h and E_e y=0. The scaled exact identity is
  D²=f(x²,z),    f(u,z)=(1−u−z−sqrt((1−u−z)²−4uz))/2,
on the domain sqrt(u)+sqrt(z)<=1, including endpoints continuously. For fixed z, f is convex in u: on the interior f_uu=2z/[(1−u−z)²−4uz]^(3/2)>=0, with the boundary by continuity. By symmetry f is convex in z for fixed u. Also f(h²,z) increases on 0<=z<=(1−h)² by its first derivative, and its maximal value is h(1−h).

Let v=r² E_e[(x+h)²+z]=(1/(2m))sum_e [(q_e−1)²+(q'_e−1)²] denote the local paired squared moment, and Zloc=r² E_e[(x+h)²+D²] the local debit. Thus V=E v, Z=E Zloc=Y²+Delta, E_-<=C−Z by R59. The equality V=E v uses invariance under reflection and the colour permutation.

## 2. Exact sharp optimum for m=2

The genuine fixed order-two group (one real nonprincipal character) has q=(1+s,1−s), q'=(1+s',1−s') with s,s' in [−1,1], because q,q' individually nonnegative with sum 2 (and c>2). Put t=((s+s')/c)², z=((s−s')/c)² (same z for both colours), S=t+z=a v where v=(s²+s'²)/2<=1. The x coordinates are −h±(s+s')/c. Hence E_e x²=h²+t. Convexity of f in the first variable gives
  Zloc/r² >= t+ f(h²+t,S−t).
Both input x² lie in its domain for fixed z, so their average does as well.

Set L=1−h²−S and F=f(h²,S). Since 0<=S<=a=(1−h)², F<=h(1−h). We claim the right side is minimized at t=0, where it equals F. Indeed, if t>=F, nonnegativity of f proves the claim. Otherwise 0<=F−t<=F<=L/2. For u=h²+t and z=S−t, f(u,z) is the smaller root of w(L−w)=u z, and w→w(L−w) is increasing on [0,L/2]. Thus f(u,z)>=F−t is equivalent to
  (h²+t)(S−t) >= (F−t)(L−F+t).
The left minus the right equals t(S−h²−2F+L)=t(1−2h²−2F)>=t(1−2h)>0 for t>0. This proves the claim with no root or cancellation issue. Equality at t=0 gives the exact minimum (the Jensen step is then equality).

Integrating the local bound and applying convexity in the second variable of f yields
  Z >= r² f(h²,aV)
    = (r²/2)[1−h²−aV−sqrt((1−h²−aV)²−4h² aV)].   (R88)
Consequently E_-<=51/29−r² f(h²,aV), on the full genuinely completed two-colour auxiliary window. This is algebraically sharp among all paired mean-balanced cap profiles: for any fixed 0<=V<=1 use q=(1+sqrt(V),1−sqrt(V)) and q' swapped at all points, thus t=0 everywhere. These are algebraic admissible profiles, not claimed actual prime profiles. Reflection is compatible at the abstract level with a real odd character for constant s. At V=0 the bound recovers C. The exact slope at V=0 is h²/(1−h²)=121/1479≈.0818120, strictly stronger than R59's special one-character coefficient 121/1600=.075625. By convexity the bound is at least (121/1479)V and strictly above this for V>0. For V=1, as a hypothetical illustration only, the exact debit is r² h(1−h)=319/841≈.379310345. No such actual V measurement is asserted.

## 3. Fixed m finite-group strict linear improvement

R85 established lambda=121/1721 and beta=4986289/176230400 with Zloc>=lambda v+beta v², because its proof uses only the local mean E_e x=−h and v<=C. For any m>=2, define v0=9/(21025 m). If v<=v0 then for every colour |x+h|²<=E_e[(x+h)²]m<=a m v<=(3/200)². Therefore |x|>=h−3/200=13/50. The R85 exact semicircle rational bound D²>=x² z/(1−x²−z)>=x² z/(1−x²) now implies D²>=(169/2331)z. The corner x²=1,z=0 follows directly rather than dividing by zero. This yields Zloc>=(169/2331)v, since 169/2331<1. If v>=v0 then use the R85 quadratic bound to obtain Zloc>=(lambda+beta v0)v. Exact rational comparison 169/2331−lambda≈.00219311 exceeds beta v0<=.00000606 for m>=2. Thus uniformly
  E_- <= C−[121/1721+(4986289/176230400)*(9/(21025 m))] V.
This gives a strictly improved purely linear coefficient for each fixed finite m, including small V where the integrated R85 quadratic gain tends to zero faster. It is deliberately conservative and may be combined with the exact R85 nonlinear envelope by maximum, or the much stronger m=2 estimate (R88).

## 4. Sharp obstruction for general mean balance

The R85 exact nonlinear envelope is already sharp on relaxed mean-balanced scalar probability profiles. For p in [0,1−h], put total mass p on x=0,y=±1 in equal portions, and remaining mass 1−p on x=−h/(1−p),y=0. Both mean balances hold, cap holds, D=0. Then W=r² p, Y²=Z=r² h² p/(1−p), V=W+Z. In the exact R85 bound Z>=lambda V+a lambda W²/(1−aW), equality holds by direct substitution; also Z=V−W. The map p→V is strictly increasing from 0 to C. Hence the R85 nonlinear envelope is the exact optimum for the continuous mean-balanced scalar relaxation and cannot be improved without more structure. For fixed m the same extremizer exists on finite paired colour vectors whenever p=2k/m<=1−h: k extreme + and k extreme − coordinates, all residual coordinates equal. This shows why fixed-rank discreteness, not merely more scalar inequalities, is necessary for further universal gains. No nonzero actual V can follow from cap and mean balance alone, because q=q'=1 and all nonprincipal moments zero obey them. The sign/actual prime-profile bottleneck remains.

## 5. Independent audit

Numerically audited all 25,921 pairs s,s' in {−80/80,...,80/80}, including 161 equality cases s' = −s. Evaluated the original exact radical debit versus R88; maximum floating discrepancy 5.56e−17, all inequalities passed (tolerance 1e−7). The proof relies on exact convexity and algebraic comparisons, not numerical evidence. All numerical illustrations are hypothetical cap profiles. The ordinary reserve .082685214963466057M and the conditional all-target gap 11/1536 are untouched.

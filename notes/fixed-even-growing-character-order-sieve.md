# Elementary amplification of growing low character orders on reversed carriers

GPT and ZL · 17 December 2026

The [four-order estimate](fixed-even-reversed-carrier-low-order-characters.md) has an elementary extension on the same true squarefree product chart. It deletes all fixed orders, and in fact a slowly growing range, on each side with its strict power inequality. It still does not control the surviving signed covariance.

For the left side use the exact reversed completion fM+pD=N with genuine f,p in dyads F,P, X=N/F, Y=N/P. For each fixed f the bounded actual coefficient a_f(M) is independent of p and supported on squarefree M at scale X. Assume P²≥X N^δ with fixed δ>0. For an order j≥2 set
    K_j = floor((P²/(C X))^(1/j))
with a sufficiently large absolute constant C determined only by dyadic support. At each common additive frequency θ, and for each primitive character χ modulo p in the dyad with χ^j principal,
    K_j sum_M a_f(M)χ(M)e(θM)
       = sum_{1≤l≤K_j} sum_M a_f(M)e(θM) χ(M l^j).
All l are below p. Furthermore the map (M,l) ↦ M l^j is injective: reduce each prime exponent modulo j to recover the squarefree M, and then recover l. Thus the amplified coefficient sequence has squared norm exactly K_j times the original, and its support is at scale at most O(P²). The ordinary primitive multiplicative large sieve, at this fixed θ, gives the squared moment over eligible p,χ at most
    O(P²/K_j) sum_M |a_f(M)|².
Squarefreeness is used here for the **actual** product sequence, not for the smooth wheel model.

In the CRT integral pass from s to θ=s/p, enlarge to a common interval of length O(1/P) and pay ds≤O(P)dθ. For exact orders j≤J, Cauchy over the characters at each p loses at most O(J²), since at most Σ_{j≤J}φ(j) characters have these orders. Summing the amplified bounds over j incurs a further O(J/K_J). The aggregate squared moment of the left projection is therefore O(F P² X J³/K_J). On the full opposite right arm the exact residue-progression Parseval gives O(P F² Y) without assuming favorable carrier ordering: for any fixed p,f the true D in one progression number O(Y/F+1), and F≪Y by a fixed power. After the exact 1/(fp) normalization the covariance is bounded by
    O(N sqrt(J³/K_J)).
The right version exchanges F,P and X,Y. Bounded coefficients on strict disjoint boxes suffice; simultaneous removal uses the same estimates and Cauchy for the two projection intersections. The cutoff choices below allow an arbitrary fixed log saving, so any fixed log losses from separate boxes or bounded angular decompositions are harmless.

For fixed J this is a power saving. More generally take J=floor(c log N/log log N) for sufficiently small fixed c>0. For example c<δ/80 gives K_J≥(log N)^60 for large N and leaves a large log saving. Hence the removed literal orders can grow on the indicated scale. Arbitrary high orders are not covered. On physical log-major overlaps the inverse Gauss bound for each removed character is unchanged; the number of such orders or characters supplies at most a log factor. The ordinary-center identity therefore survives on the same strict chart with the larger removed family. The entire surviving covariance is not estimated and the whole-phase upper is unchanged.

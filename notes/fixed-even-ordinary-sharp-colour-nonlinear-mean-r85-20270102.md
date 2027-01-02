# R85 — Sharp pointwise real-colour coefficient and nonlinear mean-balanced debit

January 2, 2027. Ordinary R59 prime-only negative reflection energy on the same genuine completed auxiliary real-colour Gram (available under the target/family hypotheses of R59–R82). No new packet transfer, no claim that a nonzero measured real-colour profile occurs uniformly, no unconditional reserve increase or Goldbach proof.

## 1. Exact earlier setup and normalization

Keep c=80/29, C=c−1=51/29 and the original probability measure Hnorm on admissible B-classes and radial variables. Let H be a fixed finite genuine elementary abelian 2-group of real target-aligned characters, with m=|H|, disjoint from the B-induced class group. Use original R59 actual measured real central moments s_chi for chi in H, s_1=1; let epsilon(chi)=chi(−1), and let e range over the m abstract group characters. Define the genuine colour profiles

 q=q_e(a,t)=sum_{chi in H} e(chi)s_chi(a,t),
 q'=q_{e epsilon}(sigma a,t),       sigma a=N−a.

R59's genuine positive Gram implies 0<=q,q'<=c a.e. Crucially for each admissible class/radial point, averaging in e gives mean(q)=mean(q')=1. Let E denote Hnorm times uniform e. Put A(q)=c q−q². The exact definitions from R59 are

 X²=(1/4)E(q−q')²=sum_{chi!=1} ||s_chi^-||²,
 Y²=(1/4)E(q+q'−2)²=sum_{chi!=1} ||s_chi^+||²,
 Delta=(1/4) E( sqrt(A(q))−sqrt(A(q')) )².

Here s_chi^±=(s_chi ± epsilon(chi) sigma s_chi)/2 under the original reflection. Thus V=X²+Y²=sum_{chi!=1}||s_chi||² is the measured total squared real-colour profile, and original R59's actual prime-only negative reflection energy is at most

 E_-<= C−Y²−Delta.

Only this upper bound is strengthened below. Parseval plus the genuine cap q²<=c q gives 0<=V=E q²−1<=C. More precisely at any point, the maximum of sum_e q_e² under sum_e q_e=m and 0<=q_e<=c is j c²+(m−jc)², where j=floor(m/c), because moving mass from two interior coordinates to an endpoint cannot decrease a convex sum of squares. Hence V<= [j c²+(m−jc)²]/m−1; for a fixed power-of-two m this is strictly below C (m/c=29m/80 is not integer). The general C bound suffices here.

## 2. Sharp pointwise scalar inequality

Normalize with

 h=(c−2)/c=11/40,  x=(q+q')/c−1,  y=(q−q')/c,  z=y²,
 D=(sqrt(1−(x+y)²)−sqrt(1−(x−y)²))/2.

The cap on q,q' is equivalent to |x|+|y|<=1. E x=−h, even pointwise in the colour average. The above exact norms become

 X²=(c²/4) E z,
 Y²=(c²/4) E (x+h)²,
 Delta=(c²/4) E D².

For z<1, the difference-of-squares identity and concavity (or Cauchy) give

 D² = 4x² z /(sqrt(1−(x+y)²)+sqrt(1−(x−y)²))²
    >= x² z/(1−x²−z) >= x² z/(1−z).

At simultaneous zero denominators use the continuous/original value D=0; if z=1, x=0 and D=0, handled separately below.

Set lambda=h²/(1+h²)=121/1721, approximately .07030796049. For z<1,

 (1+h²)[(1−lambda)(x+h)² + D²−lambda z]
 >= (x+h)²+(1+h²)x² z/(1−z)−h² z
 = ((1+h²z)/(1−z)) (x+h(1−z)/(1+h²z))²
   + h⁴ z(1−z)/(1+h²z)
 >= 0.

This is an exact square completion. The endpoints z=1 satisfy equality directly, with x=0. For z=0, equality holds only x=−h. In particular the best possible local coefficient for the scalar ratio

 ((x+h)²+D²)/((x+h)²+z)

on the full cap domain is lambda: equality for the nonzero ratio at x=0,y=±1 corresponds to (q,q')=(0,c) or (c,0), and q=q'=1 is the zero-energy case. For z strictly between zero and one the last positive term shows strict inequality. These are algebraic cap configurations, not claims that actual prime profiles attain them. Averaging gives

 E_- <= C−lambda V.

This nearly doubles the earlier clean R59 group coefficient 121/3321 (also exceeds its optional algebraic ~.0371). The previous special one-real-odd result 121/1600 remains slightly stronger than this linear coefficient for m=2 at very small V; one may take the stronger actual estimate.

## 3. Mean-balanced weighted nonlinear improvement

The pointwise equality configurations above are incompatible with a nonzero mean-balanced profile saturating the linear inequality globally: the extreme pairs have x=0, while the only zero-energy equality pairs have x=−h. Since E x=−h, equality in the linear bound with nonzero V cannot occur. We can quantify this observation.

For z<1 let alpha=(1+h²z)/(1−z), so alpha^-1 =1−(1+h²) z/(1+h²z). Extend alpha^-1=0 at z=1. At those points x=0 and define the nonnegative square alpha(x+h/alpha)^2 to be zero, which agrees with the scalar lower bound there. Apply weighted Cauchy to the square on the domain z<1:

 E[alpha(x+h/alpha)^2] >= (E[x+h/alpha])² / E[1/alpha].

There is no issue when the denominator vanishes: E z=1 would imply x=0 a.e., contradicting E x=−h. The endpoint points z=1 contribute zero to both the numerator and denominator sums. Since E x=−h,

 E[x+h/alpha] = −h(1+h²) E[z/(1+h²z)],
 absolute value >= h E z;
 E[1/alpha] <= 1−E z.

Indeed z/(1+h²z)>=z/(1+h²), and (1−z)/(1+h²z)<=1−z. The preceding exact square completion therefore gives

 Y²+Delta−lambda V >= (c²/4) lambda (E z)^2/(1−E z).

Equivalently let a0=4/c²=841/1600, k0=a0 lambda, W=X², Z=Y²+Delta. Then

 Z >= lambda V + k0 W²/(1−a0 W),      Z >= V−W.          (1)

The denominator is strictly positive; indeed |x|+|y|<=1 implies z<=1−|x|, so E z<=1−h, or W<=c/2. This is a true stronger complete-colour debit on every allowed actual measured V, obtained using only exact mean constraints and the earlier genuine Gram.

A closed formula follows by minimizing the maximum of the two right sides of (1) in W on [0,V]. Because V<=C<c²/4, the second term V−W decreases continuously while the first term lambda V+k0 W²/(1−a0 W) increases continuously. The unique intersection W_* in [0,V] (for V>0) solves

 (1−lambda)V=W_*+k0 W_*²/(1−a0 W_*).

Writing mu=1−lambda, the smaller quadratic root is

 W_*=[1+a0 mu V−sqrt((1+a0 mu V)²−4a0 mu² V)]/(2 a0 mu).

Therefore the new debit is

 E_- <= C−V+W_*.

Set W_*=0 when V=0. This nonlinear improvement is strict over the linear lambda V for every V>0, and it is valid regardless of the distribution of actual colour moments. It is not a claim about their occurrence. For an illustration only, hypothetical measured V=1 produces Z>=.1230335914, and V=C would give Z>=.3793103448 (the fixed m cap disallows exact V=C for elementary abelian 2-groups). No such measurements are asserted here.

For a convenient completely rational version, discard the denominator in (1), giving Z>=lambda V+k0 W². If W>=7V/8, this yields Z>=lambda V+(49lambda/(16c²)) V². Otherwise Z>=V/8, which implies the same bound using V<=C and the exact rational check

 1/8−lambda−[49lambda/(16c²)] C=869409/176230400>0.

Thus

 E_- <= 51/29−(121/1721)V−(4986289/176230400)V².

This is weaker than the exact nonlinear envelope but easier to use in future directed certificates. All three improvements recover the old C bound at V=0. None gives a positive physical reserve unless a genuine measured profile has an independently proved positive lower bound of adequate size; none is a literal prime-pair lower bound. The prior reserve .082685214963466057M is not changed.

## 4. Exact arithmetic audit

An independent finite rational audit used q,q' in {0,1/29,...,80/29}, checking the pointwise inequality using the rational lower bound D²>=x²z/(1−z), with the endpoint convention. All 6,561 pairs passed. A second audit independently generated 800 mean-balanced pairs of integer colour vectors for m=2,4,8,16,32 (each sum 29m, each coordinate 0..80, scaled by 1/29). Exact rational arithmetic checked (1) and the rational quadratic debit on those vectors, using the same weaker rational lower bound for D². All passed. The theorem is proved by the exact square and weighted Cauchy identities; these checks are not actual prime profile data.

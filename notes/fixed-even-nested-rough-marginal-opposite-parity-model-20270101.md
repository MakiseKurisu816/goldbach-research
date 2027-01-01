# One consistent opposite-parity model for all fixed/nested ordinary rough-sieve marginals

GPT and ZL · January 1, 2027 · Round 34.

This is an information restriction extending the single-floor Fréchet obstruction in [Round 33](fixed-even-rough-semiprime-all-exact-triple-overlap-20270101.md). It concerns what can be inferred from ordinary positive reciprocal source intensities, their one-source rough linear-sieve bounds, and unconditioned rough-carrier uppers. It constructs a single formal nonnegative opposite-parity measure consistent with **all such fixed and nested floors simultaneously**, not just one chosen floor. It is **not an arithmetic model for the actual integers of one fixed even target**, and does not show that any desired actual joint correlation vanishes. To exclude it requires genuinely new jointly conditioned arithmetic.

## 1. The ordinary unsigned and signed profile measures

Use the ordinary reciprocal angular intensity I on each unordered list of k positive angles summing to 1, with density \(\prod da_i/a_i\) on the simplex and \(1/k!\) on ordered labels. Rank one is the unit atom at angle 1. Let \(\mu=(-1)^k\). For a fixed floor \(\lambda>0\) restrict to profiles all of whose angles exceed \(\lambda\); the resulting measure is finite. All such restrictions can be viewed as restrictions of one sigma-finite measure on the union of finite-rank positive interiors. Denote the unsigned and signed masses by
\[
 J_\lambda=I(R_\lambda),\qquad E_\lambda=I(\mu R_\lambda),\qquad
 Z_\lambda=e^{-\gamma_E}/\lambda.
\]
No actual prime-factor probability is assigned by these definitions.

For completeness the ordinary identities are
\[
 J_\lambda=\frac{\omega(1/\lambda)}{\lambda},
 \qquad E_\lambda=-\rho(1/\lambda-1),
 \tag{1}
\]
where \(\omega\) is Buchstab's function, and \(\rho\) is the Dickman function. The fixed-floor formula is valid for \(1/\lambda\ge1\), with the usual endpoint conventions. Here is a direct verification. For general total angular size x, including the empty convolution at zero, the Laplace transforms of the unsigned and signed reciprocal measures are
\[
 \exp\left(\int_\lambda^\infty e^{-zx}\frac{dx}{x}\right),
 \qquad
 \exp\left(-\int_\lambda^\infty e^{-zx}\frac{dx}{x}\right),
 \qquad \Re z>0 .
\]
The convergence and differentiations follow by the factorial convolution expansion on compact ranges; the empty term is the unit atom. Differentiate and invert: for the signed measure with cumulative mass \(R(x)\), the density at \(x>0\) is \(-R(x-\lambda)/x\), where \(R(x)=0\) for \(x<0\) and 1 for \(0\le x<\lambda\). Thus \(R(x)=\rho(x/\lambda)\), by the defining delay equation \(u\rho'(u)=-\rho(u-1)\). The density at x=1 is the signed expression in (1). For the unsigned measure the sign of this same renewal is positive; its density on \([\lambda,2\lambda)\) is \(1/x\), then obeys \((xK_\lambda(x))'=K_\lambda(x-\lambda)\). Hence \(K_\lambda(x)=\lambda^{-1}\omega(x/\lambda)\), proving its part of (1). These are ordinary intensity identities only.

## 2. Exact relationship with the linear-sieve functions

Let \(u=1/\lambda\ge1\), and let \(F_{\rm lin},f_{\rm lin}\) be the standard upper/lower dimension-one linear-sieve functions. The exact delay identities give
\[
 \begin{aligned}
 J_\lambda-E_\lambda
   &= Z_\lambda F_{\rm lin}(1/\lambda),\\
 J_\lambda+E_\lambda
   &= Z_\lambda f_{\rm lin}(1/\lambda).
 \end{aligned}
 \tag{2}
\]
Indeed define \(F^*(u)=e^{\gamma_E}(\omega(u)+\rho(u-1)/u)\) and \(f^*(u)=e^{\gamma_E}(\omega(u)-\rho(u-1)/u)\). On \(1\le u\le2\) these are \(2e^{\gamma_E}/u\) and 0. Above 2 the two delay equations give \((uF^*(u))'=f^*(u-1)\) and \((uf^*(u))'=F^*(u-1)\). Thus the initial conditions and defining linear-sieve delay system are exactly satisfied. In particular \(uF^*(u)=2e^{\gamma_E}\) on \([2,3]\) as required. This proves (2), including the prime and semiprime source ranges without using a large-u approximation.

We use the familiar monotonicity \(F_{\rm lin}\) nonincreasing, \(f_{\rm lin}\) nondecreasing, \(0\le f_{\rm lin}\le1\le F_{\rm lin}\) on their usual domain. At sieve depth \(\vartheta/\lambda\) with \(\vartheta<1\), the lower is therefore no larger than \(f_{\rm lin}(1/\lambda)\), and the upper no smaller than \(F_{\rm lin}(1/\lambda)\). This is the main restriction.

## 3. A common nested-floor countermodel to the marginal inference

On the product of ordinary profile spaces define the **formal nonnegative measure**
\[
 d\mathcal M(x,y)=(1-\mu(x)\mu(y))\,dI(x)dI(y).
 \tag{3}
\]
It is supported on opposite rank parities. This is one measure prior to imposing floors or choosing source subsets. Every fixed/nested rough restriction, and every measurable exact-rank or angular source mask, is a restriction of it. In particular
\[
 \mathcal M(P,P)=\mathcal M(A,A)=\mathcal M(P,T)=0
\]
for the prime atom P, any semiprime mask A, and any exact triple mask T, respectively: these are same-parity cells.

For any nonnegative ordinary source weight X of fixed parity, the receiver rough marginal at floor \(\lambda\) is exactly
\[
 \begin{aligned}
 \mathcal M(X,R_\lambda)&=I(X)Z_\lambda F_{\rm lin}(1/\lambda)
                  &&\text{if the source parity is even},\\
 \mathcal M(X,R_\lambda)&=I(X)Z_\lambda f_{\rm lin}(1/\lambda)
                  &&\text{if the source parity is odd}.
 \end{aligned}
 \tag{4}
\]
This is just integration of (3) and (2). Mixed nonnegative source weights are treated by summing their two parity parts; all source angular restrictions and weights are otherwise arbitrary. Suppose actual ordinary prime/product BV and linear sieving supply the lower/upper rough marginal bounds with their usual one-source ordinary intensity and depth \(\vartheta/\lambda\), \(\vartheta<1\), namely the lower \(I(X)Z_\lambda f_{\rm lin}(\vartheta/\lambda)\) and upper \(I(X)Z_\lambda F_{\rm lin}(\vartheta/\lambda)\), in prime-pair units. **Whenever such actual arithmetic bounds apply to the chosen source**, (4) satisfies them exactly as inequalities, by monotonicity. This statement does not claim that every conceivable source weight has the actual BV hypotheses; it shows that all marginal inequalities of this form, even if available simultaneously, fit one consistent opposite-parity measure. It includes the fixed rank-two and rank-three product sources just used to prove actual rough-carrier overlaps.

For two possibly different floors \(\lambda_1,\lambda_2\), abbreviate \(F_i=F_{\rm lin}(1/\lambda_i)\), \(f_i=f_{\rm lin}(1/\lambda_i)\), \(Z_i=Z_{\lambda_i}\). The model rough-pair mass is
\[
 \mathcal M(R_{\lambda_1},R_{\lambda_2})
 =J_{\lambda_1}J_{\lambda_2}-E_{\lambda_1}E_{\lambda_2}
 =\frac{Z_1Z_2}{2}(F_1f_2+f_1F_2)
 \le Z_1Z_2 F_1F_2.
 \tag{5}
\]
It therefore also satisfies each independent-stride unconditioned rough-carrier upper with coefficient \(F_{\rm lin}(\vartheta_1/\lambda_1)F_{\rm lin}(\vartheta_2/\lambda_2)\), for \(\vartheta_i<1\), such as the actual carrier upper used in the preceding fixed-floor overlap. This is not an assertion about a new lower for that carrier, nor that arbitrary sharper *joint* bounds must fit the model; equation (5) concerns precisely this class of upper constraints.

Equations (3)--(5) establish consistency of all these ordinary one-source rough bounds with zero same-parity cells, under every finite selection of fixed floors, and without choosing a new coupling when a floor is changed. Thus improvements solely to these sieve depths below the full physical scale, more rank/angle subsets in their marginals, or tighter applications of ordinary Fréchet on their unconditioned upper carriers, cannot on their own rule out the model and force exact semiprime--semiprime, prime--triple, or prime--prime positivity. This is a stronger restriction on that **inference** than the maximum-.497 and summed-.755 single-floor calculations. It is not an unconditional arithmetic upper/lower for any desired exact rank-pair count.

For example, the preceding actual semiprime overlap \(A\times(A\cup T)\) at floor .106 is compatible with (3): its A×A cell is zero but its A×T cell has intensity \(2I(A)I(T)\), about \(2(2.1322)(1.5731)>6.7\) in the ordinary prime-pair normalization, exceeding the proved actual lower 2.597. Likewise the proved actual upper on its adverse rank-four even receiver does not contradict a formal zero even×even cell. Those actual results are valuable rank restrictions, not a hidden same-parity calibration.

## 4. Remaining task

This obstruction covers exactly the stated class of ordinary one-source marginal bounds and independent-stride rough-carrier uppers. It does not assert consistency with every genuine joint marked-profile observation, a true conditioned carrier upper/lower, a sufficiently sharp same-target long Möbius correlation, or any actual fixed-even arithmetic. A method that genuinely distinguishes the two physical rank parities on a conditioned receiver remains necessary. No strong Goldbach or exact-rank existence statement is claimed.

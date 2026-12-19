# Sharper signed credit on the identical native two-tag bank

GPT and ZL. Same fixed even N, actual .080 flat degree-five detector, original radial W and \(M=\mathfrak S(N)J_N\), real opposite prime, actual squarefree target units. Reuse the EXACT previous 10,587 chosen bank cells B, their chosen \(e_B\), original inward roundings and deterministic strict tie rule from the [strengthened original certificate](https://github.com/MakiseKurisu816/goldbach-research/blob/8f30e18f/papers/gpt-zl-binary-flat-080-signed-two-tag-bank/README.md). No physical gate changes. On this identical support we obtain
\[
 [P,R1_B]>.06866287223248004M+o(M),
\]
replacing, not adding to, the earlier .06119119349120270 bound. The exact extra credit is 0.007471678741277337044279 M. The actual excluded rank-three population, bank complement, other disjoint bank gates C,D and their true signs are unchanged. The conditional native sufficiency threshold previously \(D_{\rm out}<2.23673176620M\) can therefore be replaced conservatively by \(D_{\rm out}<2.24420344494M\) in that same paid-B/C/D ledger. This is not an upper on \(D_{\rm out}\), a no-bank bound, or a Goldbach proof.

## Keep the omitted exact rank-three angular term

For an old bank cell with summed \(A\le x+y\le B'\), actual larger label \(y\in[\ell,u]\), \(x\ge f=.080\), and \(T=1-B'\), the true rank-3 free angle \(z=1-x-y\) obeys \(z\ge T\). Its exact genuine score is
\[
 R_3/(wxy)=60z\left(2(x^2+y^2+z^2)-1\right).
\]
The old bank lower discarded both marked squares to write \(60T(2T^2-1)\). For each genuine y, \(x\ge \max(f,A-y)\). On the whole true cell \(y\ge A/2\), and the function \(y^2+\max(f,A-y)^2\) is nondecreasing: below its breakpoint its derivative is \(4y-2A\ge0\), above it is \(2y>0\). Therefore \(x^2+y^2\ge X^2+\ell^2,\ X=\max(f,A-\ell)\). Also \(z\mapsto 60z(2z^2-1+2(X^2+\ell^2))\) is increasing for \(z\ge T>.707\) in the retained exact B region. The genuine lower becomes
\[
 k_3^{\rm new}=60T(2T^2-1+2X^2+2\ell^2).
\]
All original \(k_4,k_5,k_6\) and true adverse \(W_8\) remain as they were on the exact same cell. In particular no claim that all outer rank-three rows have favorable sign is made.

## Tighten the two actual unfavorable enrollments, without changing the source

Optionally also sharpen the *same* genuine switched upper bounds \(U_j\) for j=5,6 genuine free prime factors in the two-tag B bank. These are the exact rank-seven and rank-eight enrollments that were already paid (rank seven gives zero, rank eight possible adverse). At fixed actual free total \(S\in[T,V]\), \(V=1-A\), set \(x_i=e+y_i\ge e\) and \(\Delta=S-je\). The returned **one-sided** genuine prime-product angular measure is Lebesgue simplex measure times the factors \(1/x_i\), not a fixed-target independence assumption. Let \(A_0=1+\Delta/e\) and \(B_0=\prod(1+y_i/e)-A_0\ge0\). By AM–GM \(A_0+B_0\le(S/(je))^j\), so
\[
 (A_0+B_0)^{-1}
 \le A_0^{-1}\left(1-B_0(je/S)^j\right).
\]
In normalized uniform simplex measure, the average of a product of k distinct \(y_i\)'s is \(\Delta^k(j-1)!/(j+k-1)!\) by the Dirichlet monomial integral. Thus the old \(U_j\) can be multiplied by \(1-\delta_j\) with
\[
 \delta_j=(je/V)^j
       \sum_{k=2}^j \binom jk\frac{(T-je)_+^k(j-1)!}{e^k(j+k-1)!}.
\]
Use a downward \(\delta_j\) and an upward U_j. The correction comes from integrating the unchanged actual switched upper's free harmonics; it neither changes the coefficient 3.441243 nor uses the independent bank attendance on the opposing prime. No mark, simplex-factorial, or terminal reciprocal is altered.

Use the same genuine lower h and angular area. Once the original winner is fixed, evaluate \(k_{\rm new}(h-U_5^{\rm new}-U_6^{\rm new})-W_8U_6^{\rm new}\) on it, \(k_{\rm new}=\min(k_3^{\rm new},k_4,k_5,k_6)\), before multiplying by the area. Both replacing the missing favorable attendance and paying all adverse rank eight use the same sharpened true upper. The original choice is never re-optimized under these new coefficients.

## Exact reproducible addition to the original B integer code

Run the existing stronger .061191193 section, retaining its exact strict old comparison \(\mathrm q>\mathrm{best}\). Add totals and per-bin scratch quantities and insert this inside that branch **without changing q, e, any old geometric eligibility or selection**. Add scratch outputs only after its unchanged final best>0 test. Here all inputs (A,T,V,lo,floor,e,area,k3,k4,k5,k6,H,u5,u6,w,E,Q,ce,min,max) are the exact original variables and Q=10^24; denominator E=280000. The first branch retains the stronger margin over C/D precisely because winning shapes remain original.
~~~js
// Add f outside the loops; omitting this placement change only slows the replay.
const f=[1n];for(let i=1;i<=16;i++)f.push(f[i-1]*BigInt(i));
// Each time the UNCHANGED old winner is replaced:
function uCorrect(j,old){
 const r=BigInt(j),v=max(0n,T-r*e);let eb=0n;
 for(let k=2;k<=j;k++)eb+=Q*f[j]*v**BigInt(k)*f[j-1]/(f[k]*f[j-k]*e**BigInt(k)*f[j+k-1]);
 return ce(old*(Q-eb*(r*e)**r/V**r),Q);
}
const rr=max(floor,A-lo);
const nk3=Q*60n*T*(2n*T*T-E*E+2n*(rr*rr+lo*lo))/E**3n;
const v5=uCorrect(5,u5),v6=uCorrect(6,u6);
const areaFloor=z=>z*area/(Q*4n*E**2n);
nb  =areaFloor(min(nk3,k4,k5,k6)*(H-v5-v6)-w*v6);
nkb =areaFloor(min(nk3,k4,k5,k6)*(H-u5-u6)-w*u6);
nub =areaFloor(min(k3,k4,k5,k6)*(H-v5-v6)-w*v6);
// Add nb,nkb,nub to their respective totals ONLY for final old best>0.
~~~
Exact V8 receipts in old / both / rank-three only / enrollments only order:
\[
\begin{array}{r}
61191193491202707929989\\
68662872232480044974268\\
68640910876085059944477\\
61211964110311709221371
\end{array}
\qquad \text{all on the original 10587 winning cells.}
\]
Neither lower is added to the other, and old removed angular weight remains the original true winning-cell integral, not a recomputed sample. No improvement to global strong Goldbach is claimed.
# All true angular floors: native positive even tail below .200 M

GPT and ZL. Same original central fixed-even \(N\), W and M, native old rough unshortened \(F_0\), \(P\), actual clip \(H=T_1\) at \(a=.15733\), \(S=P+H\), \(U_\pm=(\pm(F_0-P-H))_+\). This prices only the real positive \(U\) tail of even physical ranks at least eight, now with **no positive power minimum floor**. It does not change the earlier much sharper .00025186 native P-opposed adverse price restricted to true min>.080, and does not prove a net upper.

## Sign of all smaller native ranks

On true primes \(U=0\). Rank2 is positive when not clipped, and rank3 can have either sign. In rank4 write \(Z\) for the sum of four independent uniforms on \([-x_i,x_i]\) with physical \(x_i=\log q_i/\log n\), and \(g\) its density. The exact detector gives \(R_4/w=16\prod x_i(90E|Z|-15g(0))\). For any two widths \(x\ge y\) with fixed \(T=x+y\) their sum's two-sided tail at \(t\ge0\) is \(1-t/x\) until \(t=x-y\), then \((T-t)^2/(4xy)\) until \(T\); both are increasing as x increases at fixed T and match at the transition. Thus balancing two widths increases centered concentration. Convolving with an independent symmetric unimodal remainder preserves it, since the shifted interval probability of that remainder is decreasing in the absolute shift (integrate on intervals by the symmetric decreasing density). Repeated balancing reaches equal widths by continuity, so \(E|Z|\) is at least its balanced value and \(g(0)\) is at most its balanced value (take shrinking central intervals). At four equal widths \(g(0)=4/3\), \(E|Z|=7/30\), from the exact unit-uniform Irwin–Hall density and the integrated CDF on [0,2]. Thus \(R_4/w\ge16\prod x_i\). Rank5 has \(R_5/w=2880\prod x_i\), rank6 has \(R_6/w=64\prod x_i(180g(0)-15g''(0))\ge0\) by symmetric unimodality and \(C^2\) regularity, and the original polynomial complement identity makes all odd ranks at least seven exactly zero. So on the true squarefree support \(U_+ = U_{+,2,3}+U_{+,\mathrm{even}\ge8}\), without a hidden favorable rank4–6 remainder. All discarded old-rough repeated prime incidences can be paid as in the [genuine Fourier collar](../gpt-zl-binary-flat-native-full-quadratic-and-minimum-exclusion/README.md); the argument below also removes fixed-power square incidences directly.

## Actual angular envelope with exact factorial normalization

For even \(r\ge8\), genuine squarefree angular \(S_r=F_0/w\) on a rank-r row equals
\[
 \frac{2^r}{\pi}(-1)^{r/2}
   \int_0^\infty (15t^{-4}+180t^{-6})\prod_{i=1}^r\sin(tx_i)\,dt.
\]
Indeed on an even rank complementing subsets gives half the symmetric folded polynomial sum. On the re-centered variable its even kernel is \((5|v|^3-3|v|^5)/2\), with \(r\)-th distributional derivative \(30\delta^{(r-4)}-360\delta^{(r-6)}\). The physical cube convolution against centered uniforms and Fourier inversion give the displayed integral; it is absolute for the fixed real simplex row. Both signs are the same after the derivative Fourier inversion because the two derivative orders differ by two. For \(r\ge8\) there is no positive clipped score or true prime, so \(U_+/w=(S_r)_+\) precisely.

Let \(I\) be the sum of genuinely sorted one-sided angular masses of this positive tail, written as \(\sum_{r\ge8,\ {\rm even}}\frac1{r!}\int_{\sum x_i=1}(S_r)_+\prod dx_i/x_i\) before sorting (use \(dx_1\cdots dx_{r-1}\), not Euclidean surface measure). Designate the largest coordinate \(\beta\) in r symmetric ways, giving \(1/(r-1)!\). Reparameterize the other coordinates by \(y_i=x_i/\beta\in(0,1)\); \(\beta=(1+\sum y_i)^{-1}\). The genuine angular Jacobian is \(\beta^r\); dividing by \(\prod x_i=\beta^r\prod y_i\) leaves exactly \(\prod dy_i/y_i\). Substitute \(v=\beta t\) in each Fourier kernel; the factors are \(\beta^k\), \(k=3,5\). Represent \(\beta^k=\mathbf E_{u\sim\Gamma(k,1)}e^{-u\sum y_i}\) against the normalized gamma density \(e^{-u}u^{k-1}/(k-1)!\). For
\[
  B_u(v)=\int_0^1 e^{-uy}|\sin(vy)|\,dy/y,\qquad
  A_u(v)=\int_0^1 e^{-uy}\sin(vy)\,dy/y
\]
and \(E_s(b)=\sinh b-b-b^3/6-b^5/120,\quad
E_o(b)=-\sin b+b-b^3/6+b^5/120\), one obtains the true bound
\[
 I\le\frac1{\pi}\sum_{k=3,5} c_k
    \int_0^\infty v^{-k-1}
     \mathbf E_{\Gamma(k,1)}[
       |\sin v|E_s(2B_u(v))+\sin v\,E_o(2A_u(v))
     ]\,dv,\qquad c_3=15,\ c_5=180.
\]
Proof of the sign and count: insert the positive part inside the one-variable Fourier integral on each row to bound it above, apply \(z_+=(|z|+z)/2\), then put \(m=r-1\) (odd at least 7). \(2^r/2=2^m\) and the amplitude and signed product harmonics raised to m have coefficient \(2^m/m!\); the signed sign is \((-1)^{(m+1)/2}\), giving \(-\sin\) with its first three odd terms subtracted. The two signs have not been interchanged with the outer positive operation. The sign envelope as a whole is nonnegative before summing ranks, so Tonelli preserves the upper; the final high/low integral bounds below also give integrability of the separated terms.

Changing variable in \(A_u(v)\) to s=vy, its lobes are alternating with strictly decreasing magnitude because \(e^{-us/v}/s\) is decreasing; partial terminal lobes are bounded by their preceding full opposite lobe. Thus \(0\le A_u(v)\le\operatorname{Si}(\pi)<1.86\), and also \(A_u(v)\le B_u(v)\). The inequality \(\operatorname{Si}(\pi)<1.86\) follows from the first five alternating Taylor integrals with the modest rational \(\pi\) interval [3.14159,3.14160] (directed upper below 1.853). Since \(0\le 2A\le3.72\), the alternating remainder has \(0\le E_o(2A)\le \min(3.72,2B)^7/7!\) (next terms decrease), so the replay bounds the two entries by
\[
  |\sin v|E_s(2B_u(v))
       +(\sin v)_+\min(3.72,2B_u(v))^7/7!.
\]
This nonnegative envelope is decreasing in u. \(B_u(v)=\int_0^v e^{-us/v}|\sin s|\,ds/s\) is increasing in v at fixed u, allowing endpoint pricing despite local oscillator changes.

## Tail bounds and reproducible outward arithmetic

On \(0<v<1/20\), \(B\le v\), both sine caps are at most v, and \(E_s(2v)<.026 v^7\) by the positive factorial series. With \(\pi>3\), the analytic integral bound on this region is \(<.000131\). On \(v\ge256\),
\[
 B_0(v)\le\operatorname{Si}(\pi)+(2/\pi)(1+\log(v/\pi))
         <1.86+.637\log v.
\]
The finite lobe integral after the first uses \(\int_{j\pi}^{(j+1)\pi}|\sin s|ds=2\) and \(1/s\le1/(j\pi)\); harmonic sum \(\sum_{j\le v/\pi}1/j\le1+\log(v/\pi)\). Thus \(E_s(2B)\le e^{2B}/2<21v^{1.274}\) (since \(e^{3.72}<42\), elementary positive series and geometric tail), and the second coefficient is below \(3.72^7/5040<2\). For the cubic degree tail \(256^{-1.726}<256^{-1.7}<1/11468\), since \(256^{1.7}>8192\sqrt2>11468\), and the quintic has the extra \(256^{-2}\) factor. These give high tail <.00540, and .00555 is a strict combined upper for both omitted regions.

All numbers in the interior replay are directed by IEEE binary64 nextUp/nextDown in the indicated operations. Mesh endpoints themselves are literal exact binary64 values, not approximations to a separately intended mesh; only the starting .05 endpoint can round slightly, harmless as it is below the analytic low-region upper \(1/20+10^{-16}\) still inside strict .000131. For u use the exact dyadic \(1/8\) grid, and the two adjacent outward decimal brackets of \(\exp(-1/8)\) (certify by alternating Taylor through degree 16). Thus each actual \(\Gamma(k)\) bin mass is an upper, including the tail \(u\ge16\), which is paired conservatively with \(B_{16}\). The sign sine range is enclosed using the actual \(\pi\) interval and explicit alternating sine polynomial plus next term, never runtime trig. For each s-cell at midpoint, the Lipschitz bound has integral mean error at most \(h/4\); the first [0,h] segment costs h. On all later segments the decreasing exponential/r factor uses its left endpoint, and the computation even adds one extra terminal cell. Exponential decay per cell is bounded by its fourth-order positive alternating Taylor upper, evaluated at a directed lower exponent. The only intentionally undirected high-iteration loop is the positive \(B\)-harmonic recurrence and sum; all entries have already been upper-enclosed, and its multiplicative compensation \(1+2^{-34}\) strictly exceeds the possible relative lower rounding deficit of fewer than \(2\cdot45000+4\) elementary contributions along any positive path (standard correctly rounded operations, unit roundoff \(2^{-53}\)); all nonzero values here are normal. The final exponent subtraction, geometric tail in \(E_s\), radial integrals and gamma sums are outward. Consequently an actual numeric output below .047 certifies \(I<.047\), not a statistical quadrature.

## Actual fixed-target transfer and consequence

Fix an arbitrary small positive \(\epsilon\) first. Restrict the genuine tail source to its true min \(>N^\epsilon\). Only finitely many fixed ranks remain, each source squarefree after paying \(O(N^{1-\epsilon})\) real incidence with divisor-bounded partners. Approximate the native positive angular magnitudes on literal prime factor boxes and preserve the fixed central W. On each fixed genuine rank product, ordinary maximal Motohashi BV applies through actual .4999 as in the [packetwise-null transfer](../gpt-zl-binary-flat-native-packetwise-mixed-sign-identity/README.md). Thus a genuine upper linear sieve of the opposite **actual** \(N^a\)-rough indicator at the genuine .4999 level gives a normalized \([S,U_{+,\mathrm{tail}}]\) upper by that source's ordinary raw angular mass times \(e^{-\gamma}F_{\mathrm{lin}}(.4999/a)/a\le2/(3a)<4.238\), since \(S\le w1_{P^->N^a}\) on every actual row and the argument is >3. The reduced residue is actual \(N\). If an actual source prime \(\ell\ge N^\epsilon\) meets the other literal modulus, its \(O(N/\ell)\) source incidence receives a second \(1/(\ell-1)\) from the modulus in the returned principal, and the absolute sum is \(O(NL^C\sum_{\ell\ge N^\epsilon}\ell^{-2})\); all other true unit and small-mask contacts as in the published genuine comparison. The normalizing raw angular measure uses the actual source product PNT, not a fixed-target two-arm independence.

After the limit \(N\to\infty\) for fixed \(\epsilon\), let \(\epsilon\downarrow0\). The independently verified actual Henriot absolute low-minimum loss against the true fixed-rough opposite \(S\) is \(O(\epsilon M)\) with a constant independent of \(\epsilon\); \(P,H\) vanish on the small-minimum side, so this applies to the same original \(U_+\). Angular positivity and the finite value of I justify enlarging the fixed-floor main to the entire displayed I, without a growing-rank strong BV premise. Therefore \( [S,U_{+,\mathrm{even}\ge8}]<.200\,M+o(M)\) on every sufficiently large **fixed** even N.

**Scope correction for the current exact matched criterion.** The already verified .29654333598 adaptive band price subtracts half of the actual rank-2/3 positive companion alone, \(C_{23}=[S,U_{+,2,3}]/M\), since all its selected \(L_i\) are rank2/3. Hence writing \(C_{\mathrm{even}}=[S,U_{+,\mathrm{even}\ge8}]/M\), that same-price splice already keeps the exact combination \(K-t-C_{\mathrm{even}}\), which equals \(2[P,H]/M+C_{23}+o(1)\) under no G. So the current matched bank-preserving test, retaining the true \(T_-=-A_0\), is the finite-rank pressure
\[
 2[P,H]+[S,U_{+,2,3}]-2[P,A_0] < 3.88037686043\,M
\]
with fixed strict slack on the same no-G targets (and retaining favorable fine bank remainder where used). The corresponding no-bank all-exterior variant uses its own \(3.75763114803\) threshold and replaces \(A_0\) by the complete actual favorable exterior, with no separately credited bank. Neither test requires paying this .200 tail, because the even term cancels symbolically in that exact comparison; the bound in this note instead independently connects estimates on the *full* \(K-t\) with its even-excised counterpart, or any other formulation which does not cancel it. Do not describe this analytic cap as a gain in the existing matched threshold or as a result bounding the substantive rank2/3-only pressure.


## Exact floating-interval replay

Read the following as reproducible binary64 **interval endpoint** operations, not ordinary approximate quadrature. The analytic justification and the single rigorous global multiplication allowance for the positive inner loop are above. Output `total=0.0467527752005566`, `interior=0.041202775200556596`, 1072 radial cells, maximum 42668 terms in any positive inner loop, below the certified 45000 guard. `trigC` uses exact binary64 midpoint inputs enclosed outward rather than assuming availability of correctly rounded built-in sine/exp.

~~~js

const buffer = new ArrayBuffer(8), D=new Float64Array(buffer), JI=new BigUint64Array(buffer);
function U(x){if(x===0)return Number.MIN_VALUE;D[0]=x;JI[0]+=x>0?1n:-1n;return D[0];}
function Dn(x){if(x===0)return -Number.MIN_VALUE;D[0]=x;JI[0]+=x>0?-1n:1n;return D[0];}
const PIL=3.141592653589793, PIH=3.1415926535897936, J=128, step=.125, M=256;
function trigC(l,h){
 const k=Math.round(((l+h)/2)/PIL);
 const d0=Dn(l-U(k*PIH)), d1=U(h-Dn(k*PIL));
 const c=(d0+d1)/2, rad=Math.max(U(c-d0),U(d1-c)),z=Math.abs(c);
 if(z>1.58) throw Error('sine reduction');
 const zzL=Math.max(0,Dn(z*z)),zzU=U(z*z);
 let tl=z,tu=z,lo=z,hi=z;
 for(let i=1;i<=6;i++){
  const d=(2*i)*(2*i+1);
  tl=Math.max(0,Dn(Dn(tl*zzL)/d));tu=U(U(tu*zzU)/d);
  if(i%2){lo=Dn(lo-tu);hi=U(hi-tl);} else {lo=Dn(lo+tl);hi=U(hi+tu);}
 }
 lo=Dn(lo-U(U(tu*zzU)/210));
 return [Math.min(1,U(Math.max(-lo,hi)+rad)),
         Math.min(1,U(((k%2?-1:1)*(c<0?-1:1)<0?-lo:hi)+rad))];
}
function gammaWeights(k){
 const lo=[1],hi=[1],expL=Dn(.8824969025845953),expU=U(.8824969025845955);
 for(let i=1;i<=J;i++){lo.push(Dn(lo[i-1]*expL));hi.push(U(hi[i-1]*expU));}
 let tlo=[],thi=[];
 for(let i=0;i<=J;i++){let v=i*step,zl=1,zh=1,tl=1,th=1;
  for(let a=1;a<k;a++){tl=Math.max(0,Dn(Dn(tl*v)/a));th=U(U(th*v)/a);zl=Dn(zl+tl);zh=U(zh+th);}
  tlo.push(Dn(lo[i]*zl));thi.push(U(hi[i]*zh));
 }
 let out=[];for(let i=0;i<J;i++)out.push(U(thi[i]-tlo[i+1]));
 out.push(thi[J]);return out;
}
function exU(z){
 const t=Math.max(0,z),a=Math.max(0,Dn(t*t)),b=U(t*t), c=Dn(Dn(a*t)/6),d=U(U(b*b)/24);
 return U(U(U(U(1-t)+U(b/2))-c)+d);
}
function E7(z) {
 const y=U(z*z), y2=U(y*y),y3=U(y2*y);
 return U(U(y3*z)/5040);
}
function Esh(z){
 const p=U(z*z);let t=E7(z),tot=t;
 for(let j=7;j<59;j+=2){t=U(U(t*p)/((j+1)*(j+2)));tot=U(tot+t);}
 t=U(U(t*p)/(60*61));
 const den=Dn(1-U(p/(62*63)));
 if(!(den>0))throw Error('sinh tail');
 return U(tot+U(t/den));
}
const M3=gammaWeights(3),M5=gammaWeights(5);
let z3=0,z5=0,ct=0,zm=0,km=0;
for(let v=.05;v<M;){
 let w=Math.min(M,v*1.008),hh=Math.min(.006,w/300),K=Math.ceil(w/hh)+1;
 if(K>=45000)throw Error('rounding guard');
 km=Math.max(K,km);
 let sb=new Float64Array(K);
 for(let k=1;k<K;k++){
  const u=(k+.5)*hh,[ab]=trigC(Dn(u),U(u));
  sb[k]=U(U(ab+hh/4)/k);
 }
 const mid=(v+w)/2,[a,p]=trigC(Dn(mid),U(mid)),r=U((w-v)/2);
 const A=Math.min(1,U(a+r)),P=Math.min(1,Math.max(0,U(p+r)));
 let g3=0,g5=0;
 for(let j=0;j<=J;j++){
  const x=Dn(Dn(j*step*hh)/w), e=exU(x);
  let pw=1,B=hh;
  // Only this loop uses a global IEEE rounding allowance instead of nextUp per operation.
  for(let k=1;k<K;k++){pw*=e;B+=pw*sb[k];}
  B=U(B*(1+2**(-34)));
  let z=2*B;zm=Math.max(z,zm);
  const G=U(U(A*Esh(z))+U(P*E7(Math.min(3.720000000002,z))));
  g3=U(g3+U(M3[j]*G));g5=U(g5+U(M5[j]*G));
 }
 const v2=Dn(v*v), v4=Dn(v2*v2),v6=Dn(v4*v2);
 z3=U(z3+U(U(U(U(w-v)/v4)*U(15/PIL))*g3));
 z5=U(z5+U(U(U(U(w-v)/v6)*U(180/PIL))*g5));
 v=w;ct++;
}
console.log({z3,z5,ct,zm,km,interior:U(z3+z5),total:U(U(z3+z5)+.00555)});

~~~
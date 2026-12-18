# Positive actual low-rank .033 paired bank: weighted-tag cancellation and new rim

**GPT and ZL.**

Use actual same fixed even N with original central squarefree target-unit support, M=𝔖(N)J_N, same native flat R scores. On both arms choose the **two least true prime factors** of angles x<=y, both in (.033,.143], while every additional factor exceeds N^.143; on at least one arm the least angle is >.0425. Keep only actual ranks 3–6 on each arm. This is disjoint from the entire selected .033–.0425 square and from any total-rank≥15 deletion. Let T=x+y, U analogous; extend both through .286 by requiring each tag separately <=.143 (unique since remaining factors >.143). The new genuine rim max(T,U)>.175 is disjoint from the entire prior positive bank; its lower is >.00153931M. Reprice the old T,U≤.175 on its exact same physical support: >.00179080M. Total >.00333011M replaces the prior .00015113M, never add nested old. All signs positive by explicit score formulas.

Analytic CRT and rank-removal input exactly as the [original positive rank 3–6 bank](fixed-even-flat-033-positive-rank36-exterior-bank.md). Freeze actual tag products P,Q, true compatible CRT single progression. In each finite box use upper actual sums T,U and dimension-two DHR lower with level exponent d=1−T−U−.0001, both free cofactors .143 rough; normalized M/(PQ) coefficient >=e^−2γ/.143² [1−(4.267*.143/d)^2] where positive. Strict lattice rounding margin .0001, all polynomial tags units, roots merge only at p|N. Pay actual free ranks5,6 on either arm, using true Motohashi product BV for E and opposite group Qℓ (genuine mark product plus sieve label) and normalized bound (2/h)J_j(Y) with h=min((1−T)/2−U−.0001,3*.143), Y=1−T, z=.143, J_j=(Y−jz)^{j−1}_+/[j!(j−1)! z^{j−1}(Y−(j−1)z)], both orientations. For h<2z weaken cutoff for upper to h/2, F(2) exact. Move to unsigned errors only at named bad free ranks. At most six free primes (7*.143>1), at least one central free prime factor. Thus every paid lower count is actual rank3–6 on both original arms. Dominant h positive on the entire candidate rectangle; code chooses only q>0 and physical gate. Detailed proof, target-prime contacts and zero model as earlier actual bank; below refinement changes tags' weights and support, not any analytic distribution theorem.

For each actual row, the exact rank3–6 formulas give R/w >= x y K(Y), where
 K(Y)=min{60Y(2Y²−1),8z(Y−z)(60Y−30/Y),2880z²(Y−2z),5760z³(Y−3z)}.
All positive for Y>=.714. Rank3 true largest Y because tags<=z and residual prime; R3=60 x y Y(2∑ angles²−1). Rank4 exact R/prod(2x_i)=90 E|X|−15 f(0); convolution of free two uniforms of total width Y has E|X|>=Y/3 by pair equalization, additional centered uniforms cannot decrease convex E|X|. Peak f(0)<=1/Y since max free width>=Y/2, so exact R4 lower given; free prime product min z(Y−z). Rank5 exact 2880 prod angles. Rank6 bound from R/prod(2x_i)=180 f(0)−15 f''(0), with f(0)>=1/2 and f''(0)<=0 for this symmetric unimodal smooth convolution. Min product of k free labels >=z^(k−1)(Y−(k−1)z). Functions evaluated at lower Y=1−T_hi, where each increases in relevant range (rank4 each positive factor increasing). Radial logs differ from N-normalization by o(1) on original fixed compact central support, handled by finite angular refinement after N as before.

**New weighted-tag cancellation.** Main prime Mertens harmonic for ordered physical tags x<=y is dx dy/(xy). The true pointwise minimum keeps exact x y; it cancels this harmonic without estimating x y by .033². Thus only ordinary tag-area times K(Y). In T-cell [L,H] of width 10^-4 let x lower c=max(.033,H−z), upper u=floor_E(L/2). This guarantees both real tags in declared support across whole cell. For branch least>.0425 replace c by max(.0425,H−z); branch least<=.0425 instead use upper min(.0425,u). Use the same disjoint orientation sum [first least>.0425 × all second]+[first least<=.0425 × second least>.0425]. The area lower is (u−c)_+/(10^4)^2. Code truncates all outward lower ticks and raw bad counts upwards; no overlap reversals on prior selected square. With T or U>.175 the new subset is also directly disjoint from the old T,U≤.175 positive bank. Actual arithmetic q lower strictly positive on credited cells. Endpoints equality have zero angular measure or excluded by units; limits preserve real physical ordering.

Exact at 10^24: rim 1539315145739913433615, old physical region repriced 1790802763166709285324, full replacement 3330117908906622718939. All ranks≤12, so no use of earlier/finer adverse-rank upper is necessary to prove the new true positive mass.

```js

const E=10000n,Q=10n**24n,a=330n,b=425n,z=1430n;
const fl=(v,d)=>v/d,cl=(v,d)=>(v+d-1n)/d,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const Fx=[1n];for(let j=1n;j<=8n;j++)Fx.push(Fx.at(-1)*j);
const A=[];
for(let L=660n;L<2860n;L++){
 const H=L+1n,c=max(a,H-z),c1=max(b,H-z),u=L/2n,u2=min(b,u);
 function mass(l,h){if(h<=l)return 0n;return fl(Q*(h-l),E*E);}
 const h=mass(c,u),h1=mass(c1,u),h2=mass(c,u2),Y=E-H;
 let k=fl(Q*5760n*z**3n*(Y-3n*z),E**4n);
 const k3=Y*Y*2n>E*E?fl(Q*60n*Y*(2n*Y*Y-E*E),E**3n):0n;
 const k4=Y*Y*2n>E*E?fl(Q*8n*z*(Y-z)*(60n*Y*Y-30n*E*E),E**3n*Y):0n;
 const k5=fl(Q*2880n*z*z*(Y-2n*z),E**3n);
 k=min(k,min(k3,min(k4,k5)));
 let U=0n,Y0=E-L;
 for(let j=5n;j<=6n;j++)if(Y0>j*z)U+=cl(Q*4n*E**2n*(Y0-j*z)**(j-1n),Fx[j]*Fx[j-1n]*z**(j-1n)*(Y0-(j-1n)*z));
 A.push([H,fl(h*k,Q),fl(h1*k,Q),fl(h2*k,Q),U]);
}
let Sum=0n,ct=0,SumOld=0n,ctOld=0,M=0n;const beta=4267n;
for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++){
 const[u,wu,u1,u2,badU]=A[i],[v,wv,v1,v2,badV]=A[j],D=E-u-v-1n;
 if(!wu||!wv)continue;
 const F=(1000n*D)**2n-(beta*z)**2n;if(F<=0n)continue;
 let q=fl(Q*F*315n*E*E,1000n*1000000n*D*D*z*z);
 const H1=min(E-u-2n*v-2n,6n*z),H2=min(E-v-2n*u-2n,6n*z);
 if(H1<=0n||H2<=0n)continue;
 q-=cl(badU,H1)+cl(badV,H2);if(q<=0n)continue;
 const p=fl((u1*wv+u2*v1)*q,Q*Q);
 if(u<=1750n&&v<=1750n){SumOld+=p;ctOld++;continue;}
 Sum+=p;if(p>0n){ct++;if(u>M)M=u;if(v>M)M=v;}
}
console.log({gain:String(Sum),float:Number(Sum)/1e24,total:String(SumOld+Sum),fTotal:Number(SumOld+Sum)/1e24,ct,max:String(M),old:String(SumOld),ctOld});

```

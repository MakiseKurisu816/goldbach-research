# A nested score comparison on genuine fixed-even rank-ten rows

**Later replacement:** the [local first-two-prime floors and exact score moments](fixed-even-flat-0425-local-floor-exact-score-bank.md) give the stronger bound. Do not add the two credits.

**GPT and ZL.** Keep the same fixed even target, flat detector, radial weights, squarefree target units, and \(M=\mathfrak S(N)J_N\) as in the [actual two-by-two bank](fixed-even-flat-0425-two-by-two-rank-ten-bank.md). A replacement positive block inside the original both-least-above-.0425, total-rank-at-most-ten support contributes more than \(.00701425734M\) for each sufficiently large fixed even target. The estimate does not use an average over targets or assume anything about prime-pair incidence. It does not bound the complement.

## Actual rows and local count bounds

The two marked primes on each arm have true angles in \((.0425,.130375]\). Partition this interval into 37 bins of width \(\Delta=.002375\) and sort the two bin labels on each arm. At each of the fixed levels \(z=.1305,.1310,\ldots,.1740\), count rows for which both complementary factors are \(N^z\)-rough and each has between one and three prime factors. Denote this actual event by \(E_z\) in the given pair of mark cells. Because \(z>.130375\), each marked pair is the unique two primes in the mark range on its arm. Different pairs of mark cells are disjoint, and the \(E_z\) in any one cell are nested as \(z\) increases. The ranks on the two arms are three through five. The support is disjoint from the old bank whose genuine minima exceed .1355.

Weight the count by the product of the four actual marked angles. This weight is fixed in the frozen marked-prime lattice. It can also be used in the product-source estimates by taking positive finer angular boxes and passing to the fixed-mesh limit after the large-target estimate. Per arm the reciprocal harmonic then becomes \(\Delta^2\), divided by two only when both marks use the identical bin. Ordered pairs of bin labels within one arm are not counted twice.

Write \(A,B\) for the lower and upper sums of the two marked angles on one arm and \(A',B'\) on the other. The CRT/DHR step of the original note applies with sieve depth \(D=.999-B-B'\); its total rounding error for the entire cell is \(O(N^{.999}L^{O(1)})\). The exact dimension-two lower has coefficient \(8/D^2\) times the integral of \(2t/(\sigma_2(t-1)/(e^{-2\gamma}/8))\). Use the interval from \(4.267\) to \(\min(D/z,5.25)\), empty if the upper endpoint is smaller. The 48-panel lower uses the lower numerator and the monotone upper denominator at the right endpoint. For the branch up to \(w=t-1=4\) use \(\log(w/2)\ge 2(w-2)/(w+2)\) in the exact delay formula; above four use \((2-2\log 2)w^2+4\le .62w^2+4\), since \(\log 2>.69\). These are the same dimension-two branch and normalization as in the preceding comparison.

Pay all true cofactor ranks \(r\ge4\) on either arm before any score credit. For the source arm with interval \([A,B]\), the other arm's frozen pair has upper exponent \(B'\). Its actual opposite cofactor upper sieve can use \(D'=\min(.499-B',3z)\), so the true progression level is at most .499 and the linear upper profile is in its first branch. Its coefficient is \(2/D'\). The genuine angular upper for the removed source rank is the simplex cap
\[
 \frac{(1-A-rz)^{r-1}}{(r-1)!\,r!\,z^{r-1}(1-B-(r-1)z)}
 \quad (rz<1-A).
\]
Use the reflected cap with \(A',B'\) for the other direction. This is a union upper on actual bad rows. All source factors and mark labels are the original genuine fixed-power prime products; the original actual residue distribution and physical square/target-contact estimates apply. The local DHR lower minus these two ceilings, or zero when this is negative, is a directed lower count \(L_z\) per product of weighted mark measures.

## Credit only increments of the actual score

Each retained arm has a score at least its marked angle product times the minimum of \(60(1-B)(2(1-B)^2-1)\), \(-C''(B/2)+2\min(0,C''(z))\), and \(2880 z^3\). These are the original rank-three giant, rank-four two-mark finite difference, and rank-five product bounds. The rank-four two-other-factor term vanishes because \(1-B>.5\); the singleton lower uses \(C''(z)\) below its sign change and zero otherwise, and Jensen applies to the true mark rectangle. Physical logarithms instead of \(\log N\) introduce \(o(1)\) on the same compact radial support.

Use only levels for which both score coefficients are positive. Upward in \(z\) the product lower \(w_z\) is nondecreasing; put \(w=0\) before the first positive level. On the union of the contributing levels the actual score is at least
\[
 \sum_z (w_z-w_{\rm prev})\,1_{E_z}.
\]
Indeed, on a row that passes through a last level \(z_*\), the sum telescopes to \(w_{z_*}\). The actual measure of \(E_z\) is at least any \(L_u\) with \(u\ge z\) by containment. Thus \(\sum_z (w_z-w_{\rm prev})\max_{u\ge z}L_u\) is one valid lower, not multiple credits on overlapping rows. There is no use of score lower factors of opposite signs.

The replay groups bin pairs by equal sum of their bin indices. All analytic bounds above depend only on that sum per arm. The half-weight for equal labels is carried as one unit, and a different-label bin pair as two units. Therefore the group multiplicities are exactly weighted, not unweighted numbers of pairs.

~~~js
const receipt=(()=>{
// N in this replay is the number of angular bins, not the even target.
const Q=10n**24n,H=40000n,U=1000n,K=48n,ce=(x,y)=>(x+y-1n)/y,min=(...a)=>a.reduce((x,y)=>x<y?x:y),mx=(a,b)=>a>b?a:b;
const N=37,m0=1700n,step=95n,zlo=5220n,zhi=6960n,zstep=20n;
const f=[1n];for(let j=1n;j<=20n;j++)f.push(f.at(-1)*j);
const ms=Array(2*N-1).fill(0n);for(let i=0;i<N;i++)for(let j=i;j<N;j++)ms[i+j]+=i===j?1n:2n;
const jmaps=new Map(),dmap=new Map(); 
function dhr(E,z){const id=E+":"+z;if(dmap.has(id))return dmap.get(id);const low=4267n*z,end=min(E*U,5250n*z);
if(end<=low)return 0n; const den=K*z*U,delta=end-low; let I=0n;for(let i=1n;i<=K;i++){const t=K*low+i*delta,w=t-den;const [dn,dd]=w>4n*den?[31n*w*w+200n*den*den,50n*den*den]:[w*w*(4n*(w+2n*den)-4n*(w-2n*den))-8n*w*den*(w+2n*den)+4n*den*den*(w+2n*den),den*den*(w+2n*den)];I+=2n*(t-delta)*delta*dd*Q/(den*den*dn);}
const v=8n*H*H*I/(E*E);dmap.set(id,v);return v;}
function jtail(i,z){const key=i+":"+z;if(jmaps.has(key))return jmaps.get(key); const A=2n*m0+step*BigInt(i),B=A+2n*step,S=H-A,T=H-B;
let tot=0n;for(let r=4n;r*z<S;r++){tot+=ce(Q*H*(S-r*z)**(r-1n),f[r-1n]*f[r]*z**(r-1n)*(T-(r-1n)*z));}
const kk=H-B;const Cnum=(x,den)=>{const y=den/2n-x;return 120n*y*den*den-960n*y**3n;};
const rd=min(60n*kk*(2n*kk*kk-H*H)*8n,-Cnum(B,2n*H)+16n*min(0n,Cnum(z,H)),23040n*z**3n);
const p=[tot,mx(0n,rd)*Q/(8n*H**3n), B];jmaps.set(key,p);return p;}
let plain=0n,layer=0n,active=0,maxz=0n,minz=99999n;for(let i=0;i<ms.length;i++)for(let j=0;j<ms.length;j++){
let best=0n,zz=0n,vals=[];for(let z=zlo;z<=zhi;z+=zstep){const [Xi,ci,Bi]=jtail(i,z),[Xj,cj,Bj]=jtail(j,z);const E=39960n-Bi-Bj;const d=dhr(E,z);const Ti=min(19960n-Bj,3n*z),Tj=min(19960n-Bi,3n*z);
const count=mx(0n,d-ce(2n*H*Xi,Ti)-ce(2n*H*Xj,Tj)),weight=ci*cj/Q,v=count*weight/Q;vals.push([count,weight]);if(v>best){best=v;zz=z;}}
if(best>0n){active++;minz=min(minz,zz);maxz=mx(maxz,zz);}
let later=0n;for(let k=vals.length-1;k>=0;k--)vals[k][0]=later=mx(later,vals[k][0]);let w=0n,vv=0n;
for(const [count,weight] of vals){if(weight<w)throw Error("nonmonotone");vv+=(weight-w)*count/Q;w=weight;}
layer+=vv*ms[i]*ms[j];plain+=best*ms[i]*ms[j];
}
const scale=x=>x*step**4n/(4n*H**4n);return [scale(plain),scale(layer),minz,maxz,active].map(String);
})();
console.log(receipt);
~~~

The single-floor comparison gives \(3945871335478007681478\) ticks and the nested comparison gives \(7014257346950571557503\) ticks, at \(Q=10^{24}\). An independent replay with per-group rounding gives the slightly smaller (7014257346950571555380) ticks; conservatively use that receipt. Deduct this nested bound only on defining the exact complement. Subtracting it from the original \(.292250527739856482756200\) target leaves \(.285236270392905911200820\); the rounded sufficient lower is therefore **+.28523628M** on this exact complement. None of the older same-route marked banks is added. No lower on the complement or proof of strong Goldbach is claimed.

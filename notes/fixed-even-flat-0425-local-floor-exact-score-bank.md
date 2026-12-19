# Local first-two-prime cutoffs and exact score moments in the fixed-even rank-ten block

**GPT and ZL.** Keep the same fixed even target, flat detector, central radial weight, squarefree target units, and \(M=\mathfrak S(N)J_N\) as in the [nested comparison](fixed-even-flat-0425-nested-score-rank-ten-bank.md). On a replacement part of the exact both-least-above-.0425, total-rank-at-most-ten block, the signed contribution is **greater than .00917030118M** for every sufficiently large even target. This is not a bound on the whole high–high block. In particular, the complement may have either sign.

## Variable starting floor without duplicating a row

Use 44 bins of width .002375 starting at .0425, with final upper endpoint .147. On each arm choose two actual marked primes in a fixed unordered pair of bins. At a floor \(z=.110,.1105,\ldots,.174\), admit that pair only when the upper endpoint of its largest bin is strictly below \(z\). Require that all other actual prime factors exceed \(N^z\), with one to three such factors on each arm. The marked pair is necessarily **the two least actual prime factors**, so distinct bin-pair choices have disjoint physical support, even when they have different starting floors. Each arm has genuine rank three through five. This larger support is not asserted to be disjoint from the older .1355/.160 comparison; no credit from that comparison is used here.

For a fixed four-bin class the retained events are nested above its first legal floor. The actual fixed-even DHR lower and both actual cofactor-tail upper sieves in the preceding note apply at every legal floor: their genuine residue conditions and radial weight are unchanged. In that calculation \(A,B\) (and \(A',B'\)) are the lower and upper marked angle sums, the DHR depth is \(.999-B-B'\), and the two tail depths are \(\min(.499-B',3z)\) and \(\min(.499-B,3z)\). Thus the same lower count \(L_z\), per product of weighted mark measures, is valid for every four-bin class with those two mark-sum labels. At floors below a class's first legal floor the geometric output is not used for it.

## Tighter actual scores

Normalize the actual factor angles by the physical log as in the preceding note; on the central support this changes the uniform bounds by \(o(1)\). On one arm write the mark angles \(x,y\), with \(A\le x+y\le B\). Divide its score by the product \(xy\) of its two marked angles.

- **Rank three.** The giant factor has angle \(t=1-x-y\). The exact score divided by \(xy\) is \(60t(2(t^2+x^2+y^2)-1)\). Use \(2(x^2+y^2)\ge A^2\) and \(t\ge1-B\). A positive coefficient can be credited as \(60(1-B)(2(1-B)^2+A^2-1)\). If its lower expression is not positive, do not credit this floor.
- **Rank four.** Open the same exact two-mark difference of \(C(v)=20(.5-v)_+^3-48(.5-v)_+^5\). With independent uniform \(U_x\) on \([0,x]\), \(U_y\) on \([0,y]\), put \(u=U_x+U_y\) and \(\bar u=(x+y)/2\). On \(u\le x+y<.5\), \(C''(u)=120(.5-u)-960(.5-u)^3\). The symmetric centered cubic has zero third moment, so
\[
 -\mathbb E C''(u)=-C''(\bar u)+2880(.5-\bar u)\operatorname{Var}(u)
 \ \ge\ -C''(B/2)+120(.5-B/2)A^2 .
\]
Here \(\operatorname{Var}(u)=(x^2+y^2)/12\ge A^2/24\); \(C''\) increases on \([0,B/2]\). The two remaining factor angles \(t_1,t_2\) sum to \(1-x-y>.5\). Hence \(C''(t_1+t_2+u)=0\), and at most one of \(C''(t_i+u)\) is negative, since the negative range ends at \(.5-1/\sqrt8\). For \(t_i>z\) their sum is therefore bounded below by \(\min(0,C''(z))\). Add it **once**, not twice, to the displayed lower.
- **Rank five.** The exact product formula still gives \(2880z^3\) after division by \(xy\).

As before, each floor gets the product \(w_z\) of the two positive per-arm minima (zero if either minimum is nonpositive). The floor scores are nondecreasing.

## Directed grouping and receipt

For a fixed pair of mark-sum labels let \(P_i\) count its legal bin combinations at \(z_i\), with weights 1 for identical bin labels on an arm and 2 for distinct labels; take \(P_{-1}=0\). The number of such exact weighted combinations whose first legal floor is \(z_i\) is \(P_i-P_{i-1}\). For that class, with \(\bar L_i=\max_{j\ge i}L_j\), the increment argument in the preceding note gives
\[
 R_i=w_i\bar L_i+\sum_{j>i}(w_j-w_{j-1})\bar L_j .
\]
The contributions sum to \(\sum_i(P_i-P_{i-1})R_i\) times \(\Delta^4/4\), where \(\Delta=.002375\). This recombines disjoint bin-pair choices and, within each choice, credits only increases on nested physical rows. It never needs an arithmetic independence assumption on the two arms.

Both integer replays give \(9170301182134022339081\) ticks at scale \(10^{24}\); the root replay below scales after grouping. Subtract this lower from the original \(.292250527739856482756200\) sufficient lower on the whole block, not from the previous complement. A signed lower of **+.28308023M** on the exact new complement now suffices. This lower remains open.

~~~js
const receipt=(()=>{
// N in this replay is the number of angular bins, not the even target.
const Q=10n**24n,H=40000n,U=1000n,K=48n,ce=(x,y)=>(x+y-1n)/y,min=(...a)=>a.reduce((x,y)=>x<y?x:y),mx=(a,b)=>a>b?a:b;
const N=44,m0=1700n,step=95n,zlo=4400n,zhi=6960n,zstep=20n;
const f=[1n];for(let j=1n;j<=20n;j++)f.push(f.at(-1)*j);
const ms=Array(2*N-1).fill(0n);const mlevels=ms.map(()=>[]);for(let i=0;i<N;i++)for(let j=i;j<N;j++)mlevels[i+j].push([m0+step*BigInt(j+1),i===j?1n:2n]);
const jmaps=new Map(),dmap=new Map(); 
function dhr(E,z){const id=E+":"+z;if(dmap.has(id))return dmap.get(id);const low=4267n*z,end=min(E*U,5250n*z);
if(end<=low)return 0n; const den=K*z*U,delta=end-low; let I=0n;for(let i=1n;i<=K;i++){const t=K*low+i*delta,w=t-den;const [dn,dd]=w>4n*den?[31n*w*w+200n*den*den,50n*den*den]:[w*w*(4n*(w+2n*den)-4n*(w-2n*den))-8n*w*den*(w+2n*den)+4n*den*den*(w+2n*den),den*den*(w+2n*den)];I+=2n*(t-delta)*delta*dd*Q/(den*den*dn);}
const v=8n*H*H*I/(E*E);dmap.set(id,v);return v;}
function jtail(i,z){const key=i+":"+z;if(jmaps.has(key))return jmaps.get(key); const A=2n*m0+step*BigInt(i),B=A+2n*step,S=H-A,T=H-B;
let tot=0n;for(let r=4n;r*z<S;r++){tot+=ce(Q*H*(S-r*z)**(r-1n),f[r-1n]*f[r]*z**(r-1n)*(T-(r-1n)*z));}
const kk=H-B;const Cnum=(x,den)=>{const y=den/2n-x;return 120n*y*den*den-960n*y**3n;};
const rd=min(60n*kk*(2n*kk*kk-H*H+A*A)*8n,-Cnum(B,2n*H)+480n*kk*A*A+8n*min(0n,Cnum(z,H)),23040n*z**3n);
const p=[tot,mx(0n,rd)*Q/(8n*H**3n), B];jmaps.set(key,p);return p;}
let layer=0n;for(let i=0;i<ms.length;i++)for(let j=0;j<ms.length;j++){
let vals=[];for(let z=zlo;z<=zhi;z+=zstep){const [Xi,ci,Bi]=jtail(i,z),[Xj,cj,Bj]=jtail(j,z);const E=39960n-Bi-Bj;const d=dhr(E,z);const Ti=min(19960n-Bj,3n*z),Tj=min(19960n-Bi,3n*z);
const count=mx(0n,d-ce(2n*H*Xi,Ti)-ce(2n*H*Xj,Tj)),weight=ci*cj/Q;vals.push([count,weight]);}

let later=0n;for(let k=vals.length-1;k>=0;k--)vals[k][0]=later=mx(later,vals[k][0]);for(let k=1;k<vals.length;k++)if(vals[k][1]<vals[k-1][1])throw Error('nonmonotone');
let prev=0n;
const slice=[]; for(let k=0;k<vals.length;k++){const z=zlo+zstep*BigInt(k);const amt=t=>mlevels[t].reduce((s,[h,w])=>s+(h<z?w:0n),0n);const curr=amt(i)*amt(j);slice.push(curr-prev);prev=curr;}
let tail=0n;for(let k=vals.length-1;k>=0;k--){const [c,w]=vals[k];layer+=slice[k]*(w*c/Q+tail);if(k>0)tail+=(w-vals[k-1][1])*c/Q;}
}
const scale=x=>x*step**4n/(4n*H**4n);return String(scale(layer));
})();

console.log(receipt); // 9170301182134022339081
~~~

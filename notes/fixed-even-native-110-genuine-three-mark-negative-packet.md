# A genuine three-mark packet with a certified negative native score

**GPT and ZL.** Keep the same actual fixed even \(N\), original central weights and \(M\), and original \(b=.110\) exterior of the [user checkpoint](../papers/gpt-zl-binary-flat-24h-checkpoint-20261219/README.md). The mark here is a lower on the true score, not on an angular model. It does not prove an upper on measured pressure. It is a subset of the already measured exterior; **do not add** it on top of an old selected credit without a literal overlap check.

The three marks are the true first three prime factors, in the disjoint physical angle intervals
\[
 (.11001,.11020],\quad (.11021,.11040],\quad (.11041,.11060],
\]
and every free cofactor prime has angle \(>e=.11061\). Keep all squarefree and target-unit gates. On the same target, the genuine total-rank-four through six portion of this packet has
\[
 [P,A_b1_{\rm packet,\ 4\le rank\le6}]
   \ge (1.7140214161\cdot10^{-11}+o(1))M.
\]
It is a very small favorable component, not a net bound on the full exterior. In particular the higher ranks are paid as a **count** subtraction before the retained native score is certified.

## Genuine attendance, then subtraction of higher ranks

Use the [moving-residue lower](fixed-even-flat-070-marked-lower-rim.md), based on [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), at total \(D=.55962\), with the actual product of the first two literal marks as the entire middle. The middle angle \(m\in[.22022,.22060]\) meets the three walls of that proof with reserve at least \(.0001\): the raw caps are \(.61011,.559725,.56550\). The outer total is at least \(.33902\), so the actual third mark of angle at most \(.11060\) can be preloaded in one outer group. After this preload at least \(d=.22842\) remains, and \(d>2e=.22122\). Now use the actual lower even-Rosser squared-prefix packing for the free word, with the original small-prime sign split, not a product of two putative lower weights. This is the same preload mechanism as the two-mark proof: at a first failure both residual bins would be smaller than the next free factor, contradicting its squared-prefix certificate. No-short transfer below \(.61\) and finite fine allocation boxes retain the original hypotheses. Each of the three named labels is unique, since the intervals are disjoint below the free floor. Thus actual total attendance, with triple reciprocal angular harmonic factored out, is at least \(2\log(d/e-1)/d\); the code uses just the first positive term of the atanh series, \(4(d-2e)/d^2\). The central size rules out a unit free cofactor.

The cofactor has at most six true primes. For its ranks \(r=4,5,6\), use the [actual whole-product upper transfer](fixed-even-flat-033-whole-source-collar-asymmetric-levels.md): finite literal factor boxes on the whole product, then product-source BV and an upper linear sieve on the opposite prime, with factor \(2/(.5-\epsilon)\) before taking \(\epsilon\downarrow0\). This is not BV for each frozen triple modulus. If \(t\) is the cofactor angle and \(u=t/e\), its \(r\)-factor angular coefficient is \(A_r(u)/t\). Here \(A_1(u)=1\) for \(u\ge1\) and
\[
 A_r(u)=\int_{r-1}^{u-1} A_{r-1}(v)\frac{dv}{v}\quad (u\ge r).
\]
Indeed multiplying the unordered reciprocal simplex density by \(u\) marks one of its \(r\) factors and cancels its reciprocal. For the upper, evaluate \(A_r\) at the largest possible \(u\) and divide by the smallest \(t\), then multiply by four. The directed net is greater than .0730976481774 per triple reciprocal harmonic. No assertion is made about the score on the ranks discarded by this count subtraction.

## Retained actual score and exact replay

Use the native complement-subset formula for rank four and six from the [six-phase exterior](../papers/gpt-zl-binary-flat-native-six-phase-favorable-exterior-lower/README.md). The kernel is \(\Phi(v)=20|1/2-v|^3-48|1/2-v|^5\), with \(|\Phi'|\le15/4\) on the entire physical interval. In rank six, grid the fourth and fifth true angles \(u\le v\) with \(u+2v\le1-\sum x_i\), using the three lower marked endpoints to enlarge the allowed domain, and leave the sixth fixed by the exact sum. When flooring both \(u,v\), the order inequality is maintained. The derivative loss per independent angle is bounded by \(16(15/4)\) times its cell radius; the total radius is \(.000785\). Rank four uses its exact complement with three independent marked angles; rank five is \(2880\) times its five true angles multiplied. All retained score bounds exceed .046 with fixed slack. Using exact physical \(\log m\) rather than the central \(\log N\) is accomplished by the usual inside/outside fixed refinements before taking the limit; the strict sieve and score margins are unaffected.

~~~js
const E=2000000n,Q=10n**24n;
const lo=[220020n,220420n,220820n],hi=[220400n,220800n,221200n];
const z=221220n,D=1119240n,step=1000n;
const X=lo.reduce((a,b)=>a+b),Y=hi.reduce((a,b)=>a+b),S=E-X,T=E-Y,d=D-Y;
const ce=(a,b)=>(a+b-1n)/b,imax=Number(ce(10000n*S,z));
const A=Array.from({length:7},()=>Array(imax+1).fill(0n));
for(let i=10000;i<=imax;i++) A[1][i]=Q;
for(let r=2;r<=6;r++)for(let i=r*10000+1;i<=imax;i++)
  A[r][i]=A[r][i-1]+ce(A[r-1][i-10000],BigInt(i-10001));
const L=4n*E*(d-2n*z)*Q/d**2n,us=[4,5,6].map(r=>ce(4n*E*A[r][imax],T));
function ph(v){const u=v<E/2n?E/2n-v:v-E/2n;return 20n*u**3n*E**2n-48n*u**5n;}
function sc(a){
  let sum=0n;
  for(let j=0;j<(1<<a.length);j++){
    let s=0n,c=-1n;
    for(let k=0;k<a.length;k++)if((j>>k)&1){s+=a[k];c=-c;}
    if(s<0n||s>E)throw Error("subset outside derivative interval");
    sum+=c*ph(s);
  }
  return sum;
}
const ac=lo.map((x,i)=>(x+hi[i])/2n);
let mn=99n*E**5n,nb=0;
for(let u=z;u*3n<=S;u+=step)for(let v=u;u+2n*v<=S;v+=step){
  const s=sc([...ac,u+step/2n,v+step/2n]);if(s<mn)mn=s;nb++;
}
const gap6=mn-60n*(570n+step)*E**4n;
const gap4=sc(ac)-15n*570n*E**4n;
const gap5=2880n*lo[0]*lo[1]*lo[2]*z*z;
if([gap4,gap5,gap6].some(g=>1000n*g<=46n*E**5n))throw Error("score floor");
const net=L-us.reduce((a,b)=>a+b,0n);
const receipt=net*46n*(hi[0]-lo[0])*(hi[1]-lo[1])*(hi[2]-lo[2])/
  (1000n*hi[0]*hi[1]*hi[2]);
console.log([imax,nb,...[gap4,gap5,gap6].map(g=>g*Q/E**5n),L,...us,net,receipt].map(String));
~~~
The mesh counts are \(60517,38307\); the rank-four through six floors at scale \(10^{24}\) exceed respectively \(.27902,.04716,.05370\). The normalized count lower and three upper tails in ticks are \(551981132732902056674800\), \(472673673252466607614259\), \(6209811153140805901298\), and \(149866032104139\). The final score receipt is \(17140214161036\) ticks. The sign survives the genuine higher-rank subtraction, not an average or an assertion about every broad-marked row.

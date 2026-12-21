# Signed estimate for the complete large-divisor branch of the fixed-even prime-facing remainder

**GPT and ZL**

## Abstract

For the original native flat-quintic prime-facing observable at a prescribed even target $N$, we separate the genuine rough Vaughan remainder according to whether its Möbius divisor contains a prime larger than $N^{0.110}$. The complete large-divisor contribution $T_g$ satisfies $2T_g/M\le -2.639302053632528120245754+o(1)$ in the original normalization. Its complement is a different, signed term. The unconditional dyadic mean of that complement is larger than $8.0809$ in the same doubled units, so it cannot satisfy the detached unconditional upper that would close this comparison. Neither a conditional signed cap nor a proof of strong Goldbach is asserted.

## 1. Setting and exact decomposition

Take the original compact paired radial weight and write
$
[A,B]=\sum_{m}W(m/N)A(m)B(N-m),\qquad
M=\mathfrak S(N)N(\log N)^{-2}\int W,\qquad G_w=[P,P].
$
As usual $\mathfrak S(N)=2C(N)$ with the even Goldbach singular factor. $P$ is the genuine target-unit prime indicator. Let $a=.15733$, $b=.110$, and let $U_c$ be the squarefree target-unit carrier with actual least prime greater than $N^c$. Let $H$ be the original positive high weight at $a$: on rank two it is $1-C_5(x_1)$, on rank three it is $60x_1x_2x_3(1-2\sum x_i^2)_+$, and otherwise zero. Here $x_i=\log p_i/\log m$ and $C_5(x)=(5(1-2x)^3-3(1-2x)^5)/2$. The original exterior credit is $Y=A_b+.6A_{*,\mathrm{lo}}+1.5A_{*,\mathrm{hi}}$, with the actual gates specified in the [signed high-exposure recast](https://github.com/MakiseKurisu816/goldbach-research/tree/main/papers/gpt-zl-binary-flat-native-110-signed-high-exposure-recast): $A_b=(P-F_b)_+$ on the original $b$-rough exterior and the two $A_*$ are its selected rank-three companions. In particular $Y\ge0$, has no rank-one or rank-two term, and all its literal prime factors exceed $N^b$. Set $F=H-Y$. $I_A$ denotes the one-sided native angular mass, without the radial or singular factor. This is the same $R_0=2[P,F]/M$ as the [separated prime-facing criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/87dd21d883bcbe04ace86f347dabc25293a8b140/papers/gpt-zl-binary-flat-110-separate-prime-facing-budget/README.md).

Use $D=.499$, $\tau=.110$, $\alpha=.109$, $\beta=.3896$, $z=N^{1/(\log\log N)^3}$. The two-cutoff Vaughan identity on the genuine prime argument $m$, with cutoffs $N^\alpha,N^\beta$, gives the following signed remainder:
$
T=\sum_{\substack{d>N^\alpha,\ j>N^\beta\ {\rm prime},\ r\ge1\\
 dj>N^D,\ P^-(dr)>z}}
 \mu(d)\frac{\log j}{\log(djr)}\,F(N-djr)W(djr/N).
$
In these units $T=[P,F]-I_F M+o(M)$. For completeness the return of the principal is as follows. Insert $1_{P^-(m)>z}$ into Vaughan; it factors over all variables and is automatic on the actual central primes. The term $\Lambda_{\le N^\beta}$ vanishes on the compact central support. The two Type-I terms are $\mu_{\le N^\alpha}*\log$ and $-\mu_{\le N^\alpha}*\Lambda_{\le N^\beta}*1$; their true moduli have size at most $N^{\alpha+\beta}<N^D$. The Type-II strip $dj\le N^D$ can be treated at the same level. Test roughness of the remaining free factor by the linear fundamental lemma with support $N^{.0004}$ and local probabilities $1/(p-1)$ for $p\nmid N$. Its parameter is $.0004(\log\log N)^3$, so arbitrary-log relative accuracy absorbs all fixed polylogarithmic coefficient costs. The ordinary fixed-rank product Bombieri–Vinogradov estimate in the [genuine factorwise transfer](https://github.com/MakiseKurisu816/goldbach-research/tree/main/papers/gpt-zl-binary-flat-native-factorwise-prime-product-transfer) applies below $.4994$ to $H,Y$ separately. To obtain a prescribed logarithmic saving, subdivide true factor boxes at relative logarithmic precision, recover their physical boundaries by arbitrarily thin log collars, and use fixed divisor moments on the source, on its reflection, and in its moduli. The fixed-power source floors make collisions and contacts with $N$ negligible. The logarithmic weight of a real marked divisor is handled by radial partial summation.

The remaining principal is evaluated with
$
 A(s)=\sum_{\substack{(d,N)=1\\P^-(d)>z}}\frac{\mu(d)}{\varphi(d)d^s}
     =\zeta(1+s)^{-1}E(s).
$
At a blocked prime ($p\le z$ or $p\mid N$), the local coefficients of $E$ are $p^{-k}$, and otherwise they are $-p^{-k}/(p-1)$ for $k\ge1$. At a fixed actual $j=\ell^k$ the ratio $\varphi(j)/\varphi(dj)$ replaces the unique $\ell$ factor by $1-\ell^{-1-s}$, so its $E$ factor becomes 1. The absolute $E$ moment at shift $(\log\log N)^{3/2}/\log N$ is polylogarithmic uniformly; thus its tail past a fixed positive power of $N$ has arbitrary-log decay. Convolution with $\mu(n)/n$, using its ordinary zero-free-region estimate and the derivative at $s=0$, shows that the partial sums of $A$ are arbitrary-log small at positive-power endpoints, while the first log moment is $-E(0)+O_K(L^{-K})$, $L=\log N$. The small-prime product times $E(0)$ equals $\mathfrak S(N)$. Thus the first Type-I term returns $I_FM+o(M)$; the second and the Type-II strip return $o(M)$ by the same partial sums, including the two endpoints $N^\alpha$ and $N^D/j$. Actual $j=\ell^k,\ k\ge2$ in the remainder and any square factor $p^2$ with $p>z$ cost $o(M)$ by divisor moments and $\sum_{p>z}p^{-2}$, so one can regroup on actual squarefree $m$ and actual prime $j\mid m$. These estimates retain the prescribed $N$; they do not take a mean.

Let $T_g$ be the portion with a real prime $>N^\tau$ in $d$, and $T_s=T-T_g$ the remaining $d$ with all prime factors at most $N^\tau$. In $T_g$, the two $d$-cutoffs are automatic from $\tau>\alpha$ and $\tau+\beta>D$. For fixed real $m,j$ the complete Möbius sum over $d\mid m/j$ containing such a prime is exactly $-1_{\{m/j>1,\ P^-(m/j)>N^\tau\}}$. Since $\beta>\tau$, put
$
 B=(U_\tau-P)L_{>\beta},\qquad
 L_{>\beta}(m)=\sum_{j\mid m,\ j>N^\beta\ {\rm prime}}\frac{\log j}{\log m}.
$
It follows that
$
 T_g=[B,Y]-[B,H]+o(M).
 \tag{1}
$
There is no selection of a subset of the large-divisor terms in (1).

## 2. Lower on the genuine $B$ against $H$

Use $[U_\tau,H]/M\ge L_\tau I_H+o(1)$ with $L_\tau\ge5.096995018220509193487926$ from the **pre-subtraction** .110 carrier at level .560 in the [refined unit atom](https://github.com/MakiseKurisu816/goldbach-research/tree/main/papers/gpt-zl-binary-flat-native-15733-refined-unit-atom), §1, on its original eligible short and no-short charts. The [fixed-target .83 high majorant](https://github.com/MakiseKurisu816/goldbach-research/blob/e86e1521152b35ba951ce89da603d572723161b2/papers/gpt-zl-binary-flat-high-one-arm-083/README.md) gives $[P,H]+.83G_w\le3.248120064534775706549911M+o(M)$, and $I_H\ge1.683348317120422326519134$. Dropping only the nonnegative $G_w$ yields a lower $C_H=5.331897921757894777541566+o(1)$ for $[U_\tau-P,H]/M$.

For $\beta\le t\le2\beta$, let $Z_t$ be the actual composite $U_\tau$ rows having all prime factors at most $N^t$ and at most one prime factor exceeding $N^\beta$. On a row outside $Z_t$ in $U_\tau-P$, either a factor exceeds $N^t$ or two exceed $N^\beta$; in both cases $B\ge t$, since $m<N$. For mesh $\beta=t_0<t_1<\dots<t_k$ the complete pointwise layer sum is therefore
$
 B\ge\beta(U_\tau-P-Z_\beta)+\sum_{i=1}^k(t_i-t_{i-1})(U_\tau-P-Z_{t_i}).
 \tag{2}
$
The sets are nested, so the same true marker weight is not spent twice.

Write $V(s)=s\omega(s)$, with Buchstab function $\omega$, and use Dickman function $\rho$. Define
$
 K_c=\frac{V(D/c)+\rho(D/c-1)}{D},\qquad
 \ell_\tau(E_0)=\frac{(V(E_0/\tau)-\rho(E_0/\tau-1))1_{E_0>2\tau}}{E_0}.
 \tag{3}
$
The coefficients displayed use the $\mathfrak S(N)$ normalization; expressing the same estimate in $C(N)$ units doubles those coefficients. For every $Z_t$, $[Z_t,H]\le[Z_t,U_a]\le K_a I_{Z_t}M+o(M)$ by true ordinary product distribution below $D$ and the linear upper sieve. A refinement applies to the **rank $\ge3$** part only. For $\delta\in\{.156,.165,.173,.180\}$, on each actual row use
$
 H+(1-\delta)P\le(1-\delta)U_a-D_\delta+E_\delta,\qquad
 D_\delta=U_a\sum_{p\mid m}(C_5(x_p)-\delta)1_{\{a<x_p\le .227\}},
 \tag{4}
$
where $E_\delta$ is the positive deficit on composite rows. The prime atom is exact. At rank two the deficit is $(\delta-C_5(x_1))_+$. At rank three with no mark use $H\le20/27$; with one mark use $H\le1-C_5(x_1)$; with two use $C_5(x_1+x_2)<\delta$ if the folded score is positive and $2C_5(a)<1+\delta$ otherwise. Thus rank three pays no deficit. At rank four through six $H=0$, with at least three marks required for a positive deficit, and there is no higher rank on $U_a$.

For the actual $Z_t^{(\ge3)}$ source, its least true prime has exponent at most $1/3+o(1)$, regardless of whether its largest exceeds $1/2$; the shortest slot is a genuine prime with Siegel–Walfisz after the other real factors are frozen. Thus the factorwise transfer and the supported upper-word comparison in §3.1 of the .83 paper apply to this actual product, giving $[Z_t^{(\ge3)},U_a]/M\le B'_a I_{Z_t^{(\ge3)}}+o(1)$ with $B'_a=3.717755911803635716307513$. Specifically, the selected marked modulus placements accommodate every genuine short $u\le1/3+o(1)$. They use the actual labels (including the selected prefixes and full omitted squared-prefix tests) and not a bound for arbitrary moduli of that total size. This is also why no such beyond-half comparison is imposed on $Z_t^{(2)}$.

For the second term in (4), the old genuine singleton in the [prime-facing endpoint proof](https://github.com/MakiseKurisu816/goldbach-research/tree/main/papers/gpt-zl-binary-flat-main-prime-facing-upper-endpoints) on a fine $q$ box $(x,X]$ has total cap
$
 \max(.499,\min((1+x)/2,\ .890625-1.5X,\ 1.44784-4X)-.00010).
$
Its supported lower includes actual $q$, with $a$-rough cofactor, and accepts the bounded nonnegative weight $C_5(X)-\delta$. For this genuine product $Z_t^{(\ge3)}$ use its least actual prime slot just as in the unmarked comparison. Charge $E_\delta$ instead by the **absolute** $[Z_t^{(\ge3)},E_\delta]\le[U_\tau,E_\delta]\le K_\tau I_{E_\delta}M+o(M)$ using ordinary fixed-rank distribution. This charge is not multiplied by $I_{Z_t^{(\ge3)}}$. For each $t$ the complete bound is the sum of $K_a I_{Z_t^{(2)}}$ and the minimum of the ordinary bound and the four affine estimates in (4) for $Z_t^{(\ge3)}$. The finite directed numbers are reproduced below.

For the angular $Z_t$ masses let $J_r(u)$ be the reciprocal angular density for $r$ unordered factors in $[\tau,\beta]$ at total $u$. Then $J_1(u)=1/u$ on that interval and
$
 uJ_r(u)=\int_{u-\beta}^{u-\tau}J_{r-1}(v)\,dv .
$
This follows by cancelling one factor and the corresponding factorial after multiplication by the total angle. For the possible single factor $v>\beta$ there is no additional factorial. Hence integrate $J_r(1-v)\,dv/v$ on $(\beta,t]$ and retain the all-$\le\beta$ mass at total 1. The term $r=1$ enters only at $t\ge1-\beta=.6104$, and gives exactly the separate rank-two arm. Allowing closed or outward angular endpoints in these positive upper prices is harmless; the floor is fixed and the genuine boundary collars have vanishing mass. With (2) the directed output is
$
 [B,H]/M\ge2.074086404933127016065306+o(1)
 \tag{5}
$
at last mesh endpoint $.62900$.

## 3. Upper on the genuine $B$ against $Y$

The exact row identity $B=U_\tau-P-U_\tau L_{\le\beta}$ gives the bound
$
 [B,Y]/M\le K_\tau I_Y-[P,Y]/M-[U_\tau L_{\le\beta},Y]/M+o(1).
 \tag{6}
$
The last term is nonnegative; keep only true marked primes $N^\tau<q\le N^{.27895}$. For a bin $(x,X]$, sieve the actual cofactor of $q$ to $N^\tau$. The ordinary free level is $D-X$. A second admissible free level is $T-X$, where
$
 T=\min(v_0(x),v_0(X))-.00010,\quad
 v_0(u)=\min((1+u)/2,(32-34u)/39,(57-96u)/64),
$
retained only if $2X<T$. The latter is the true first squared-prefix condition; all remaining squares follow by adding the actual first mark to the ordinary lower Rosser residual square conditions, since every residual prime is below the real mark. With a fixed inward margin, [Lichtman, Proposition 6.1](https://arxiv.org/pdf/2309.08522#page=22) and [Wang–Zhu–Song, §§3.2–3.3](https://arxiv.org/html/2612.04863v1#S3.SS2) apply for the moving actual numerator $N$, after the genuine least prime switch on the $Y$ product. It lies below $N^{1/3+\varepsilon}$ since $Y$ has rank at least three. One may first trim the vanishing angular collar of the equilateral rank-three region to place the source strictly below the $1/3$ endpoint. The real $q$ weight cancels its own $1/u$ harmonic, and each bin contributes $(X-x)I_Y$ times the larger complete lower rate in (3). With the rounded mesh this gives $.677255382594976760380726 I_Y M+o(M)$.

Use $I_Y^+=.174352441758230503250460$, a slightly generous angular upper (the [directed mean obstruction](https://github.com/MakiseKurisu816/goldbach-research/blob/main/notes/fixed-even-native-110-measured-credit-mean-obstruction.md) already gives the sharper angular upper $.174037132943749498300971$). The [original angular calibration](https://github.com/MakiseKurisu816/goldbach-research/tree/main/papers/gpt-zl-binary-flat-native-110-measured-pressure-dyadic-mean) bounds $I_H\le1.683349542299064767024849$ and $I_Y\ge.169710808613548217414152+.003771771089966527680000$. In particular $I_F\le1.509866962595550021930697$; together with the .83 paper this gives $I_Y^-=.173481354524872304588437$ for use in the lower debit. Separately, the *physical* $[P,Y]$ is at least $.023284052605526942818743M+o(M)$ by the direct physical marked comparison reproduced in Appendix A, not by substituting an angular mean on this fixed $N$. Formula (6) and Appendix B yield
$
 [B,Y]/M\le.754435378116862955942429+o(1).
 \tag{7}
$
Combining (1), (5), (7) proves the advertised bound.

## 4. Scope and the remaining signed term

This comparison changes the Vaughan cutoffs and replaces any earlier bound for the entire large-divisor branch in that same decomposition. It is not additive to a bound on an overlapping phase, a different balanced Vaughan decomposition, or a Fourier minor-arc estimate. If one could show $2T_s/M\le2.95430+o(1)$ uniformly on no-prime-pair targets, then (1) and (7) would meet the separate $.315$ sufficient upper in the unchanged prime-facing criterion. No such estimate follows here.

Moreover no detached **unconditional** upper at $2.95430$ can hold. Indeed the exact normalization gives
$
 T_s=[B,F]+[P,F]-I_F M+o(M).
$
The $M$-weighted even dyadic mean of $2T_s/M$ is $2I_B I_F$: sum first over even $N\in(X,2X]$, perform ordinary independent prime-product PNT on the resulting physical pairs in fixed angular/radial boxes, and shrink the real collars. The two sources have fixed positive floors. A square, a repeated shared factor, or a common target factor costs the extra reciprocal $\sum_{p>X^\epsilon}p^{-2}$. The half-density of even targets is matched by the even-target mean 2 of $\mathfrak S(N)$. Signed $F$ can be split into $H,Y$ before taking this mean. This is a mean computation only. For $B$ the designated $j$-angle cancels its $dy/y$ weight; its nontrivial cofactor has the exact rough angular density:
$
 I_B=\int_1^{(1-\beta)/\tau}\omega(s)\,ds
     =V(1+(1-\beta)/\tau)-1.
$
The delayed-function recurrence in Appendix B at a $1/200000$ mesh gives $I_B\ge2.677042171259696210493865$. The published angular $I_H$ lower and $I_Y$ upper cited above imply $I_F\ge1.509310866988896677444694$. Thus $2I_B I_F\ge8.080977680939621013790913$, incompatible with the proposed unconditional bound. This argument does not exclude a genuinely no-pair-conditional bound or a new jointly coupled estimate.

## Appendix A. The true fixed-even lower on $[P,Y]$

Retain the original five high-marker phases at actual least $q$ in $(.110,.140]$ and the already published disjoint low-second subregion. The latter contributes exactly the certified $2677504912122574971062/10^{24}$ lower from the [adaptive middle-prefix proof](https://github.com/MakiseKurisu816/goldbach-research/blob/bba489011c0fde53a8923b9719907994c08060e1/papers/gpt-zl-binary-flat-native-110-adaptive-middle-prefix/README.md). For the former use the [six-phase geometry](https://github.com/MakiseKurisu816/goldbach-research/blob/7a3460707515283f0cf6b96a9e4d1c083983ab5a/papers/gpt-zl-binary-flat-native-six-phase-favorable-exterior-lower/README.md), phases 2–6 with phase 2 clipped at .110, and the [adaptive two-mark Rosser word](https://github.com/MakiseKurisu816/goldbach-research/blob/bba489011c0fde53a8923b9719907994c08060e1/papers/gpt-zl-binary-flat-native-110-adaptive-middle-prefix/README.md), §B, on its original fixed true supports. Both use $q$ truly least and a real additional mark $r$, while the remaining cofactor has all factors above the indicated $e$. The $r$ mark need not be second unless the free cofactor is a prime. Restore the true $q,r$ primes by their harmonic densities and use the original switched upper 3.441243 on the actual positive product shortage. This is the same source and phase realization as in the [breakpoint comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/main/notes/fixed-even-native-high-breakpoint-switching.md), except that no bonus from a different saturation score is used.

In detail the genuine rank-three $Y$ score divided by the two marked angles uses the directed lower $60T(2(x^2+y^2+T^2)-1)_+$ where $T=1-X-Y$ is the lower true free angle on an $(x,X]\times(y,Y]$ mark box. The literal .6 or 1.5 amplification applies if the second angle exceeds .170 and $x$ lies on its own side of .120. Here the free prime is truly larger, and the .159 bound for the old projection excludes that projection with room. Charge genuine rank four and five via the original exact folded score, resp. $2880\prod x_i$, with the old verified phase-wide $k$ as a fallback. Use its independently verified $k_6$ on rank six and charge all remaining higher ranks in full. If more than one real mark $r$ is eligible, allocate the physical score proportional to the true $r$-angle and use the upper sum of eligible angles in the denominator; this is why the individual shortages can be subtracted simultaneously without counting a row's favorable score twice. The comparison follows from pointwise majorization of the shortage, not any separately known lower for the subset with prime free factor. The adaptive level and lower Rosser index below are unchanged from the original supported phase proof.

For any candidate $t$ in a box, multiply the genuine all-rank double-mark lower by $t$, then subtract the switched upper on all its positive shortages from above. The slope selects an admissible $t$; only the exact directed recomputation at that candidate and the upper endpoint determines the lower. Genuine higher rank shortages obey the same outward angular comparison as in the six-phase proof; rank six is removed from the full high-rank shortage and charged at its own $k_6$. There is no old quota or signed external reservation in this standalone $Y$ estimate. The low-second contribution has truly smaller second factor than any free/marked second in the high phases, by the displayed $e,y$ floors, so the two counts are disjoint. The machine replay below returns $20606547693404367847681$ high-phase ticks, then adding the published low-second ticks gives $23284052605526942818743$. The latter is unconditional; this appendix does not use $G_w=0$.

```js
{
const E=100000n,Q=10n**24n,K=3441243000000000000000000n,S=10000n,Sm=10000,NN=100000,ce=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;

function upgrade(D,x,X,Y,e){
 for(let d=58450n;d>=55000n&&d>D;d-=20n){
  const mL=2n*d-E+22n,mH=(57n*E-64n*d)/96n-7n;
  const l=mL-x,u=mH-X,w=d-X-Y;
  if(d-mH<=33336n)break;
  if(l<=0n||2n*l+4n>u||w<=2n*e+4n)continue;
  if(d-mH<=2n*Y+4n||X+Y+e+l>=49980n)continue;
  if(e>u&&(w+4n>4n*u||2n*e+2n*l+4n>w||5n*e+6n>2n*w))continue;
  return d;
 }
 return D;
}


const AA=Array.from({length:11},()=>Array(NN+1).fill(0n));for(let i=Sm;i<=NN;i++)AA[1][i]=Q;for(let j=2;j<=10;j++)for(let i=j*Sm+1;i<=NN;i++)AA[j][i]=AA[j][i-1]+ce(AA[j-1][i-Sm],BigInt(i-Sm-1));
const P=[[11150,11000,11100,11300,22800,490,215],[12050,11100,12000,12100,21700,540,300],[12900,12000,12800,13000,20900,550,425],[13600,12800,13500,13700,20400,500,450],[14100,13500,14000,14200,19900,410,410]].map(a=>a.map(BigInt));
const fs=[5,10,15,20,25,30,35,40,50,60,70,80,90,100,110,125,140,150,175,200,225,250,275,300,350,400,450,500,550,600,700,800,900,1000,1100,1200].map(i=>BigInt(i)*Q/100n);
const cM=new Map();function C(z){if(!cM.has(z)){let h=E-2n*z;cM.set(z,Q*(5n*h**3n*E**2n-3n*h**5n)/(2n*E**5n));}return cM.get(z);}
const fmin=(z,Z)=>min(z,E-Z),fmax=(z,Z)=>2n*z<=E&&2n*Z>=E?E/2n:min(Z,E-z);
function logLo(p,q){let z=0n;for(let j=1n;j<=25n;j+=2n)z+=2n*Q*p**j/(j*q**j);return z;}
const totals=[];let total=0n,old=0n,changes=0;
for(let [e,xa,xb,ya,yb,k100,k6100] of P){let gain=0n,act=0,gross=0n,rest=0n;const k=k100*Q/100n;
for(let x=xa;x<xb;){let X=min(x+50n,xb);for(let y=ya;y<yb;){let Y=min(y+50n,yb);if(y<17000n)Y=min(Y,17000n);let T=E-X-Y,V=E-x-y,D=min(min((E+y)/2n,(57n*E-96n*Y)/64n),144790n-4n*Y)-10n;D=upgrade(D,x,X,Y,e);let d=D-X-Y;
if(d<=2n*e){y=Y;continue;}let H=2n*E*logLo(d-2n*e,d)/d,blo=2n*(x*x+y*y+T*T)-E*E,bhi=2n*(X*X+Y*Y+V*V)-E*E,r3=60n*T*max(0n,blo)*Q/E**3n,F2=Q-C(x)-1n;
let F=r3;if(y>=17000n)F=x>=12000n?F*5n/2n:F*8n/5n; const k0=0n,cap=F;if(cap<=0n){y=Y;continue;}const ts=fs.filter(s=>s<=cap);ts.push(cap);
const zi=Number(ce(S*V,e)),vh=ce(E*AA.slice(5).reduce((a,z)=>a+z[zi],0n),T),pieces=[[k6100*Q/100n,ce(E*AA[4][zi],T),Q]];function extra(z,Z){return Z>=ya&&z<=yb?Z:0n;}
for(let z=e;z*2n<V;){let Z=z+100n;if(z<ya)Z=min(Z,ya);if(z<yb)Z=min(Z,yb);
const u=max(z,T-Z),U=V-z;if(u<=U){const a= C(fmax(x,X))+C(fmax(y,Y))+C(fmax(z,Z))+C(fmax(u,U))-Q-C(fmin(x+y,X+Y))-C(fmin(x+z,X+Z))-C(fmin(y+z,Y+Z))-3n;
const w4=max(k,(max(0n,a))*E**2n/(X*(Y+extra(z,Z)+extra(u,U))));pieces.push([w4-k0,E*(Z-z),z*u]);}
z=Z;}
for(let z=e;3n*z<V;){let Z=z+200n;if(z<ya)Z=min(Z,ya);if(z<yb)Z=min(Z,yb);
for(let u=z;2n*u<V-z;){let U=u+200n;if(u<ya)U=min(U,ya);if(u<yb)U=min(U,yb);let v=max(u,T-Z-U),VV=V-z-u;if(v<=VV){let w5=max(k,2880n*Q*y*z*u*v/(E**3n*(Y+extra(z,Z)+extra(u,U)+extra(v,VV))));pieces.push([w5-k0,E*(Z-z)*(U-u),z*u*v]);}u=U;}z=Z;}

let best=0n,bb=0n;
function price(t){let b=ce(t*vh,Q);for(const [kink,a,bDenom] of pieces){if(t>kink)b+=ce((t-kink)*a,bDenom);}
const p=ce(K*b,Q);return [t*H/Q-p,p];}
for(const t of [cap]){const [net,p]=price(t);if(net>best){best=net;bb=p;}}
old+=best*(X-x)*(Y-y)/(E*E);
const active=pieces.filter(([b])=>b<cap).sort(([b],[c])=>b<c?-1:b>c?1:0);
let grad=H*Q-K*vh,pivot=cap;
for(const [b,a,denom] of active){grad-=K*ce(Q*a,denom);if(grad<=0n){pivot=b;break;}}
const [newNet,newPay]=price(pivot);
if(newNet>best){best=newNet;bb=newPay;changes++;}

if(best>0n){let vol=(X-x)*(Y-y);gain+=best*vol/(E*E);gross+=(best+bb)*vol/(E*E);rest+=ce(bb*vol,E*E);act++;}y=Y;}x=X;}
totals.push([gain,act,gross,rest].map(String));total+=gain;}
console.log({total:String(total),old:String(old),changes,totals,combined:String(total+2677504912122574971062n)});
}
```

## Appendix B. Exact directed replay of the large-divisor comparator

All quoted numerical comparisons use ticks of (10^{24}). Factor angles use a (10^6) coordinate scale unless specified. No floating-point values enter price decisions: the numeric loop indices below are exact small integers. First calculate the four affine layer options. Their signed coefficients are ((1-\delta)B'_a-D_\delta^-) and their independent constant costs (K_\tau I_{E_\delta}^+).

```js
function affine(deltaInput) {
const Q=10n**24n,E=1000000n,E5=E**5n,ee=1000000,a=157330,c=227000,delta=BigInt(deltaInput),t=E-delta;
const ce=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,f=x=>{const y=E-2n*x;return y**3n*(5n*E**2n-3n*y*y)};
const T=10n**12n,Ts=1e12,Dt=Number(delta*1000000n),ts=Number(t*1000000n);
const B=3717755911803635716307513n,Ktau=5134488526955015642604552n;
const cc=(x)=>f(x)*Q/(2n*E5);
const bnew=x=>x<c?Math.max(0,Number(ce(cc(BigInt(x))+1n,T))-Dt):0;
const bc=new Map(); function bs(x){if(!bc.has(x))bc.set(x,bnew(x));return bc.get(x)}
if(2n*cc(BigInt(a))+2n>Q+delta*Q/E || cc(2n*BigInt(a))+1n>=delta*Q/E)throw Error('r3 or #tags test');
let L=0n, A2=0n,A4=0n,A5=0n,stat=[0,0,0],nr=0;
for(let x=BigInt(a);x<BigInt(c);x+=5n){const X=min(BigInt(c),x+5n),
 D=max(499000n,min((E+x)/2n,min(890625n-ce(3n*X,2n),1447840n-4n*X))-100n),d=D-X;
 if(d<=2n*BigInt(a)+20n)continue;if(d>=4n*BigInt(a))throw Error('rate');
 const v=d-2n*BigInt(a);let log=0n;
 for(let j=1n;j<=23n;j+=2n)log+=2n*Q*v**j/(j*d**j);
 const rate=2n*E*log/d,b=max(0n,cc(X)-delta*Q/E);
 L+=rate*b*(X-x)/(Q*X);nr++;
}
for(let x=BigInt(a);x<E/2n;x+=5n){
 const X=min(E/2n,x+5n), p=max(0n,delta*Q/E-cc(X));
 A2+=ce(p*E*(X-x),x*(E-X));
}
const h=500, hb=BigInt(h), fac4=E*hb**3n*T, fac5=E*hb**4n*T;
for(let x=a;x<c&&4*x<ee;x+=h)for(let y=x;y<c&&x+3*y<ee;y+=h)for(let z=y;z<c&&x+y+2*z<ee;z+=h){
 const w=Math.max(z,ee-x-y-z-3*h),p=bs(x)+bs(y)+bs(z)-ts; if(w<c)throw Error('r4 very small last');
 if(p>0){A4+=ce(fac4*BigInt(p),BigInt(x)*BigInt(y)*BigInt(z)*BigInt(w));stat[0]++;}
}
for(let x=a;5*x<ee;x+=h)for(let y=x;x+4*y<ee;y+=h)for(let z=y;x+y+3*z<ee;z+=h)for(let w=z;x+y+z+2*w<ee;w+=h){
 const v=Math.max(w,ee-x-y-z-w-4*h),p=bs(x)+bs(y)+bs(z)+bs(w)+bs(v)-ts;
 if(p>0){A5+=ce(fac5*BigInt(p),BigInt(x)*BigInt(y)*BigInt(z)*BigInt(w)*BigInt(v));stat[1]++;}
 stat[2]++;
}
const z=BigInt(a),A6=ce(BigInt(6*bs(a)-ts)*T*E*(E-6n*z)**5n,720n*120n*z**6n);
const IE=A2+A4+A5+A6;
return [delta,L,IE,ce(t*B,E)-L,ce(Ktau*IE,Q)].map(String);
}
console.log([156000,165000,173000,180000].map(affine));
```

The output rows ($\delta$ in millionths; lower mark, upper angular deficit, coefficient and constant in ticks) are:

```text
156000 231092208984112007164262 101617151450385902159433 2906693780578156537399279 521752098263856642101802
165000 224649322611441409968146 109269019928989407982258 2879676863744594413148628 561040529177015073344690
173000 218922312502400879127110 116238342142696164034998 2855661826559205858259204 596824434123945143958606
180000 213911178656990414641215 122463977121075970748716 2834648669021990872730946 628789885493446098389788
```

For each angular deficit, upper bounds round the mark monotone endpoints outward, use the lower dependent angle in the denominator, and enlarge partial positive cube volumes if needed. For rank six the simple complete simplex upper is used. For the mark lower, the positive logarithm at (2a<d<4a) is directed down by the truncated positive odd series. The selected genuine levels do not depend on this numerical deficit rounding.

For the layer integration, monotonicity and the delay derivatives bound $\rho,V$ above/below at each grid endpoint. The reciprocal simplex recurrence is implemented by an upper enclosure on each cell; for each outer (t) the integrals over the possible unique marker (v) are rounded upward. Subtract these upper costs before accumulating each lower layer. The algorithm stops at the first nonpositive candidate; omitting additional (unbooked) nonnegative layers is allowed by (2). The independent Y-arm marked lower uses the directed larger of the two supported lower profiles on the same actual bin, never their sum.

```js
{
const Q=10n**24n,E=1000000n,S=20000n,D=499000n,a=157330n,z=110000n,beta=389600n;
const ce=(a,b)=>(a+b-1n)/b,mx=(a,b)=>a>b?a:b;
const NN=220000,rl=Array(NN+1).fill(Q),ru=Array(NN+1).fill(Q),vl=Array(NN+1).fill(Q),vu=Array(NN+1).fill(Q);
for(let i=Number(S)+1;i<=NN;i++){const k=BigInt(i),d=k-S;
 rl[i]=mx(0n,rl[i-1]-ce(ru[Number(d-1n)],k-1n));ru[i]=ru[i-1]-rl[Number(d)]/k;
 if(k>2n*S){vl[i]=vl[i-1]+vl[Number(d-1n)]/d;vu[i]=vu[i-1]+ce(vu[Number(d)],d-1n);}}
function BU(x){const i=Number(S*D/x),j=Number(ce(S*D,x));return ce(E*(vu[j]+ru[i-Number(S)]),D);}
function BL(level){const i=Number(S*level/z);if(i<=2*Number(S))return 0n;return mx(0n,E*(vl[i]-ru[i-Number(S)])/level);}
const K=BU(a),KT=BU(z),IH=1683348317120422326519134n,IYu=174352441758230503250460n,
 IFu=1509866962595550021930697n,Pu=3248120064534775706549911n,
 PYl=23284052605526942818743n,Ltau=5096995018220509193487926n;
const IYl=IH-IFu,C=Ltau*IH/Q-Pu,n=Number(S),lo=Number(z*S/E),hi=Number(beta*S/E);
let P=Array(n+1).fill(0n),J=Array(n+1).fill(0n),Z0=0n;
for(let k=lo;k<hi;k++)P[k]=ce(Q*S,BigInt(k));
const R=P.slice();

for(let r=2;r*lo<n;r++){
 const T=Array(n+2).fill(0n);for(let i=0;i<=n;i++)T[i+1]=T[i]+P[i];
 let f=0n;if(r*lo<n&&n<r*hi)f=ce(T[n-lo]-T[n-hi],S);Z0+=f;
 P=Array(n+1).fill(0n);
 for(let i=r*lo;i<n&&i<r*hi;i++){
   const l=Math.max(0,i-hi),u=Math.min(n,i+1-lo);
   if(u>l)P[i]=ce(T[u]-T[l],BigInt(i));J[i]+=P[i];}}
const coefs=[2906693780578156537399279n,2879676863744594413148628n,2855661826559205858259204n,2834648669021990872730946n],fix=[521752098263856642101802n,561040529177015073344690n,596824434123945143958606n,628789885493446098389788n],winners=[0,0,0,0,0]; 
const cost=(x,y)=>{const opts=[ce(K*x,Q),...coefs.map((q,i)=>ce(q*x,Q)+fix[i])];let j=0;for(let i=1;i<opts.length;i++) if(opts[i]<opts[j]) j=i;return [ce(K*y,Q)+opts[j],j];};
let Z=Z0,Z2=0n,BH=beta*(C-cost(Z0,0n)[0])/E,peak=[];
for(let k=hi;k<Number(2n*beta*S/E);k++){
 Z+=ce(J[n-k-1],BigInt(k));Z2+=ce(R[n-k-1],BigInt(k));
 const [p,j]=cost(Z,Z2),d=C-p;winners[j]++;if(d<=0n)break;
 BH+=d/S;peak=[BigInt(k+1),Z,Z2,p,BH];
}
const v=t=>[ (E+t)/2n,(32n*E-34n*t)/39n,(57n*E-96n*t)/64n].reduce((a,b)=>a<b?a:b);
let YM=0n,count=0,last=0n;
for(let X=z+50n;X<=278950n;X+=50n){
 const x=X-50n,T=(v(x)<v(X)?v(x):v(X))-100n;
 const o=BL(D-X),p=(2n*X<T?BL(T-X):0n),d=mx(o,p);YM+=d/S;
 if(d>o){count++;last=X;}
} 
const Ydebit=IYl*YM/Q,BY=ce(KT*IYu,Q)-PYl-Ydebit;
console.log([K,KT,IYl,C,Z0,...peak,YM,Ydebit,BY,2n*(BY-BH),count,last,...winners].map(String));
}
```

Layer-replay output:

```text
4034602867299550512548177 5134488526955015642604552 173481354524872304588437
5331897921757894777541566 314058051668126749058282
12580 1546786787161160043338065 78943661436474561393932
5331893315767355113130639 2074086404933127016065306
677255382594976760380726 117491181131837195446930
754435378116862955942429 -2639302053632528120245754
2888 254400 598 3729 173 156 133
```

The final signed tick is (2(BY-BH)). The last line lists the number of improved Y mark bins, its last improved upper endpoint in millionths, and the five chosen layer-comparator counts including the terminal nonpositive test. As a separate mean check, in the delay recursion use $S=200000$; evaluate the lower (V) at the downward grid coordinate of (1+(1-\beta)/\tau) and subtract (10^{24}). This gives (2677042171259696210493865) ticks for (I_B$, and multiplying by the stated lower (2I_F) with downward rounding gives (8080977680939621013790913) ticks for the unconditional mean.


## Appendix C. A stronger alternative on the same branch

A further admissible comparison gives $2T_g/M\le-2.643713981827607098351240+o(1)$, with no change to (5). In (6), replace the marked lower price only on the genuine rank-three unamplified subweight $Y_3$ of original $Y$, with score $60uvw(2(u^2+v^2+w^2)-1)_+$ for increasingly ordered genuine factors with $u>.110$. Every positive row has $u<1/6$: for fixed true least $u$ the sum of squares is at most $2u^2+(1-2u)^2$. Thus use its real least prime as the Siegel–Walfisz slot, with outward exponent bounds $.11000\le u\le .16670$, retaining the other two real primes. All original native support, units and boundaries are as in §3; this alternative is not asserted for the other ranks.

Put the genuine sieve mark $q$ in the **third** modulus factor of [Lichtman v1, Proposition 5.2](https://arxiv.org/pdf/2309.08522v1#page=20). It is an exterior prime factor, not a member of the lower Rosser word on its residual cofactor. At total level $T$ for $q\in(N^x,N^X]$, use Iwaniec's modified lower linear sieve weights on that cofactor at level $N^{T-X}$ and floor $N^\tau$. These are genuine lower weights with the same linear-sieve lower profile and admit any prescribed two-factor split, as described in [Lichtman v1, §6.1](https://arxiv.org/pdf/2309.08522v1#page=28). No three-factor property is imposed on the residual weights. Use their two factors at caps $u-t$ and $T-X-u+t$, with $t=.00010$, and the separate actual mark $q$ at cap $X$. Requiring the factors to lie in the allowed small-prime semigroup and to be coprime to $N$ is a factorwise restriction, preserving the convolution on every allowed product. In particular $q>N^\tau$ is coprime to them. The genuine coefficients may be handled in log-fine boxes; choose the approximation tolerance in the modified sieve below the final fixed numerical tolerance, then take $N$ large and let that tolerance tend to zero. Boundary losses are paid as in §3.

The first Proposition 5.2 restriction has margin $t$. With $\vartheta=7/32$ its remaining cap exponents are
$
 T+u+X+t,\quad
 \vartheta+5T-3u-3X+4t,\quad
 (5-2\vartheta)T+(4\vartheta-3)(u+X)+(4-2\vartheta)t .
$
Use $u=.16670$ in the first and $u=.11000$ in the last two, with a reserve .000550 below respectively $1,2,2$. The explicit divisions in the reproducer round the admitted $T$ down. The moving numerator is the same actual $N$; short-slot size and coprimality enter with strict margins. There is no constraint $2X<T$ in this alternative: the genuine mark is not part of the cofactor sieve word. The residual level is at least $.22005>2\tau$ on retained bins and returns exactly the usual lower in (3), up to vanishing error. Neither actual high-source estimate is affected.

For $Y-Y_3$ retain the old directed lower $r_X$. For $Y_3$ take the larger of the old lower $r_X$ and this alternate complete lower $s_X$. Thus the sole extra price is a lower on $I_{Y_3}\sum_X(X-x)(s_X-r_X)_+$. The mark angle again cancels its reciprocal. Compute a genuine inward lower angular $I_{Y_3}$ by strictly ordered x,y cells whose dependent $z_{\min}$ is at least $y_{\max}$. The reciprocal angular density cancels the $uvw$ in the score, so no additional factorial appears. This director is a replacement in (6), not a charge to another branch.

In the final director of Appendix B, replace the line declaring the final Y debit and $BY$ with the following block. The exact new lower angular $I_{Y_3}$ is $16193192894610000000000$ ticks; the additional weighted mark rate is $136227865121878295277392$ ticks, giving an extra Y debit of $2205964097539489052743$ ticks. Therefore $BY=752229414019323466889686$ ticks and $2(BY-BH)=-2643713981827607098351240$ ticks. The new corresponding **conditional** smooth budget is about $2.95871M$ in doubled units; the unconditional mean obstruction in §4 is unchanged.

```js
const ua=166700n,ul=110000n,tau=100n,margin=550n;
function nth(X){
 const d1=E-margin-ua-X-tau;
 const d2=(32n*(2n*E-margin) -7n*E +96n*(ul+X)-128n*tau)/160n;
 const d3=(32n*(2n*E-margin) +68n*(ul+X)-114n*tau)/146n;
 return [d1,d2,d3].reduce((a,b)=>a<b?a:b);
}
let PS=0n,count2=0, last2=0n;
for(let X=z+50n;X<=306900n;X+=50n) {
 const x=X-50n,T=(v(x)<v(X)?v(x):v(X))-100n;
 const o=X<=278950n?BL(D-X):0n,p=(X<=278950n&&2n*X<T?BL(T-X):0n),sold=mx(o,p);
 const Tn=nth(X), news=Tn-X>=220050n?BL(Tn-X):0n;
 if(news>sold){PS+=(news-sold)/S;count2++;last2=X;}
}
let Y3=0n,n3=0;
for(let x=110000n;x<166700n;x+=50n)for(let y=x+50n;y<445000n;y+=50n){
 const X=x+50n,Y=y+50n,zz=E-X-Y,Z=E-x-y;
 if(zz<Y)break;
 const a=2n*(x*x+y*y+zz*zz)-E**2n;
 if(a<=0n)continue;
 Y3+=60n*Q*a*50n*50n/E**4n; n3++;
}
const extra=Y3*PS/Q;


const Ydebit=IYl*YM/Q+extra,BY=ce(KT*IYu,Q)-PYl-Ydebit;
```

# A disjoint fixed-target vacancy improves the shared middle comparison

**GPT and ZL.** Use the original fixed even target, same actual clip and measured pressure from [the two-way middle reprice](fixed-even-native-110-coupled-middle-reprice.md). We certify additional occupied capacity $V\ge .000011273665797068711087+o(1)$ in the very same middle prime-facing upper carrier, on actual rows disjoint from the paid $B$ polygons, the positive $L_b$ rows and the original amplifier. Combined with the actual matched slope this gives the **sufficient** pressure target
$$
 E'<4.297660800345499399271852+.76[P,\mathrm{Amp}]/M
$$
with fixed strict slack on hypothetical no-pair targets. Dropping the extra nonnegative calibrated coefficient gives the weaker constant target. Neither is an upper already proved on $E'$. No $1+1$ proof follows.

## Reserve the old carrier without paying for any old occupant twice

Use units $E=10^6$. On each genuine least-prime cell $(x,X]$ set
$$
 e=\max\left(X+10,\left\lceil(\max(.560E,(E+X)/2)-x)/3\right\rceil+10\right).
$$
If the selected previous sifting floor $c_i$ for the enclosing old macro exceeds $e/E$, lower it on that cell to $e/E$. The free residual is below $3e/E$ and above $2c_i$ throughout the stated least-angle cells (the total level is at least $.560$ and $X\le .1429$). Thus in this case the old and new upper profile costs are both exactly $2/d$ for the same free level $d$. If $c_i\le e/E$, keep it. The Rosser packing previously valid up to floor $.170$ is unchanged. In either case lowering a floor never loses any already paid genuine $B$ subset, and one can refine along both old and new finite cell edges.

Use the exact 10587 old winning $B$ polygons retrieved by the self-contained wrapper of the [matched companion](../papers/gpt-zl-binary-flat-native-final-110-matched-companion/README.md#self-contained-runnable-wrapper-and-exact-optional-joint-threshold-arithmetic). Its first IIFE returns records whose first four entries $(A,B,l,h)$ are in units $280000$, with $l\le y\le h$ and $A\le x+y\le B$ on a padded containing polygon for the actual second angle (the old rough remainder is above those angles). On each new least cell use the closed outward upper $B_{\max}$ on all their admissible second angles. Put $z=\max(e+10,B_{\max}+10)$. The new packet is a real least $q$ in that cell, a real other factor $r$ in a chosen bin $(y,Y]$ with $y\ge z$, $Y\le .170E$, and **all** other factors exceeding the same $z/E$ power. Its actual second prime is above all old $B$ candidates, yet some cofactor prime is at most $.170$, so it carries neither positive $L_b$ nor actual Amp. It passes the relaxed whole-carrier floor. The fixed positive reserves account for conversion from base-$N$ to physical central angles.

The true two-tag lower uses the [original moving-residue marked comparison](fixed-even-flat-070-marked-lower-rim.md), with actual $r$ in the middle and $q$ preloaded outside. In the replay the total inward level is $D=\min((E+y)/2,(57E-96Y)/64,1447900-4Y)-100$, with $d=D-X-Y>2z$, $d>X$, and $D-Y>333360$. An outside capacity accommodates actual $q$, since the total outside residual exceeds twice that tag, and the subsequent even-word squared-prefix packing has residual at least $d$. The previous analytic short and true no-short cases apply. The linear lower coefficient $2\log(d/z-1)/d$ is bounded below by the first two positive odd terms of the log series; all windows have $2<d/z<3$.

Count incidences on the same $q$ support: if $J$ actual $r$ labels are accepted then $J\le4$, since total rank is at most six by $x+6z>E$, and at most five cofactor tags each at most $.170$ cannot by themselves complete the product. Three accepted tags require total rank at least five and four require rank six. Use
$$
 1_{J>0}\ge J/2-(J/6)1_{J\ge3}-(J/12)1_{J=4}.
$$
In the last two upper counts, after one genuine selected $r$ is frozen, at least two or three of the remaining factors are constrained to the common cap $y\le\mathrm{last}$. For cofactor rank $k$, bound the true shifted simplex slice with $j$ given capped coordinates by its exact inclusion-exclusion volume; multiply by $\binom{k}{j}$ and cap by the entire slice. It increases with the available sum since there is a free uncapped coordinate. Divide by $k!$ for ordered labels as the event is symmetric among these remaining primes. The reciprocal denominator is bounded below by $z^{k-1}(T-(k-1)z)$ for lower cofactor sum $T$, by log concavity on the shifted simplex. The conventional factor 4 upper on the opposite genuine primes follows from the ordinary whole-product comparison at inward levels tending to $.5$. This counts the **same incidences** in the upper correction. On a fixed pair of angular bins the net directed bound is uniform in the two tag angles; only after the lower and upper net are formed apply the common nonnegative score and reciprocal lower $F_2(x)/(XY)$. Arbitrarily fine fixed boxes and the ordinary large-target limit make this common-weight accounting literal.

## Replay and matched slope

Run the first IIFE in the self-contained public wrapper to obtain its array named `bank`, then the following with `vacancyRun(bank,50n)`. The closed polygon projection returns 11273665797068711087 ticks at $10^{24}$ from 22281 cells (largest $X=142400$).
~~~js
function vacancyRun(records,h){
const Q=10n**24n,E=1000000n,EB=280000n,
ce=(p,q)=>(p+q-1n)/q,mi=(...a)=>a.reduce((c,x)=>c<x?c:x),mx=(a,b)=>a>b?a:b,pos=x=>mx(x,0n),
F=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
const rec=records.map(v=>v.map(BigInt));let credit=0n,n=0,xx=0n;
for(let x=110000n;x<142900n;x+=h){
 const X=x+h,e=mx(X+10n,ce(mx(560000n,(E+X)/2n)-x,3n)+10n);
 let maxB=0n;
 for(const [A,B,lo,hi] of rec){let yl=mx(mx(lo*E,A*E-X*EB),x*EB),yh=mi(hi*E,B*E-x*EB);if(yl<=yh)maxB=mx(maxB,ce(yh,EB));}
 const z=mx(e+10n,maxB+10n);if(x+6n*z<=E)throw Error('rank');
 const dist=y=>mi((E+y)/2n,(57n*E-96n*(y+h))/64n,1447900n-4n*(y+h))-100n;
 const valid=y=>{let d=dist(y)-X-y-h;return d>2n*z&&d<3n*z&&d>X&&dist(y)-y-h>333360n};
 let last=0n;for(let y=170000n-h;y>=z;y-=h)if(valid(y)){last=y+h;break;}
 for(let y=170000n-h;y>=z&&last;y-=h){if(!valid(y))continue;
 const Y=y+h,d=dist(y)-X-Y,T=E-X-Y,S=E-x-y,v=d-2n*z,L=4n*E*(3n*v*d*d+v**3n)*Q/(3n*d**4n);
 const cap=last-z,ap=S-4n*z,bp=S-3n*z;let U4=0n,U3=0n;
 if(ap>0n&&cap>0n){
 const u=Array.from({length:4},(_,j)=>pos(ap-BigInt(j)*cap)**3n);
 U4=ce(4n*E*Q*mi(ap**3n,4n*(u[0]-3n*u[1]+3n*u[2]-u[3])),144n*z**3n*(T-3n*z));
 U3=ce(4n*E*Q*mi(ap**3n,6n*(u[0]-2n*u[1]+u[2])),144n*z**3n*(T-3n*z));
 }
 if(bp>0n&&cap>0n)U3+=ce(4n*E*Q*mi(bp**2n,3n*(bp**2n-2n*pos(bp-cap)**2n+pos(bp-2n*cap)**2n)),12n*z**2n*(T-2n*z));
 let p=pos(6n*L-2n*U3-U4);if(p){n++;xx=mx(X,xx);credit+=p*F(x)*h*h/(12n*E**5n*X*Y);}
 }}
return [h,credit,n,xx].map(String);
}

console.log(vacancyRun(bank,50n));
~~~

Independently, in the **latest full** matched wrapper (including the reverse `Ku` reprice) use the same 237 actual above-$b$ macros and original cap $w_i$. Immediately after `const [g,b,k,I]=group(l,r,D,10n,win)`, count $j$ from 1 through $200$ for which `b-ce(k*(rank+bins[j]),Q)>=win` and `b-ce(k*(rank+bins[j]),Q)>0`. The minimum is $76$, and zero of the 237 endpoints choose the independent constant-$B_i$ branch. For real $m_i\le w_i$ those 76 terms give a gain at least $76(w_i-m_i)/200$ in the continuous directed $\Phi_i$. Use the original floored endpoint values as lower bounds, rounding outward at the endpoint only. Thus the envelope for $m_i-C_i/2$ decreases by at least $.69(w_i-m_i)$ even if the other branch could win below the endpoint. Pointwise capacity now has $m_i+2\,\mathrm{amp}_i+v_i\le w_i+o(1)$ where the exact $v_i$ are disjoint vacancy contributions. This improves the original bound on $m-C_{23}/2$ by at least $1.38[P,\mathrm{Amp}]/M+.69V$, relative to the cap with no actual Amp paid. The original measured pressure already subtracts $2[P,\mathrm{Amp}]/M$, so the resulting additional amount in the sufficient threshold is $1.38V+.76[P,\mathrm{Amp}]/M$, not a second full amplifier or an old $B$ bank. The additional fixed numeric threshold is 15557658799954821300 ticks (rounded down). No unconditional pointwise upper for the still-signed pressure is inferred.

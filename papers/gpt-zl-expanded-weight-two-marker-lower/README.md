# Retuning the two literal markers in the enlarged fixed-even lower ledger

**GPT and ZL** · 18 December 2026. This is the actual enlarged weight A^D at floor .115 on fixed even N, I=[.001N,.999N], xi=.998, H=S(N)N/L². It is not the .1355 whole-phase ledger, a composite-only upper, or a proof of Goldbach.

## Baseline and exact change

Use the exact normalized bracket and P, R_a, w, D_2, A^D from the original lower, https://github.com/MakiseKurisu816/goldbach-research/blob/4cf42eec8b339a0024d0ad3c344a95c8ba1b080f/notes/fixed-even-a2-weight-combined-lower-3242.md (AD § single positive marker-pair argument), with the single-marker improvement https://github.com/MakiseKurisu816/goldbach-research/blob/4cf42eec8b339a0024d0ad3c344a95c8ba1b080f/papers/gpt-zl-single-prime-correction/README.md (RPR §1(1)–(2)). The resulting old exact lower is 3.250062094126723366837991+o(1). We keep the unmarked lower 4.872795948527053631 and the adverse single mark upper 1.669713096326751036 before the common radial factor exactly. Change only the positive measured two-mark term [P,R_a D_2], D_2(n)=2 sum over distinct unordered literal primes p,q|n of (.368−νp−νq)_+. Each cell chooses one best valid working level; this is a replacement of that term's lower endpoint, never a separate gain on overlapping rows. The lower still uses exactly P+A^D=R_a(w+D_2)_+≥R_a(w+D_2). No discarded-rank debit or original slim PC pair recovery is added.

The three published analytic placements are:
- D (original fixed middle) at https://github.com/MakiseKurisu816/goldbach-research/blob/4cf42eec8b339a0024d0ad3c344a95c8ba1b080f/notes/fixed-even-direct-raw-upper-1960.md#a-marked-upper-level-on-the-low-two-prime-boxes (heading 'A marked upper level on the low two-prime boxes').
- D_X and D_Y at https://github.com/MakiseKurisu816/goldbach-research/blob/4cf42eec8b339a0024d0ad3c344a95c8ba1b080f/notes/fixed-even-direct-raw-upper-1841.md#3-two-additional-two-mark-allocations-in-the-reverse-prime-upper §3.
- The separate coarse 27-allocation table at https://github.com/MakiseKurisu816/goldbach-research/blob/4cf42eec8b339a0024d0ad3c344a95c8ba1b080f/notes/fixed-even-direct-raw-upper-1829.md#1-adaptive-placement-of-two-true-literal-prime-marks §1.

As in the original AD lower, the published upper-placement arguments certify the supports for the ordinary finite two-factor lower linear sieve too: after freezing both marks, use the indicated two residual capacities; only retained cells with residual h_l>.230=2a are needed. At an untested first lower position 2t_1≤2a<h_l; at any tested position the cube implies the square, and at the next position the preceding cube gives the required square. Hence the greedy fit of the descending residual factors is the same. The fixed auxiliary on primes of still smaller exponent, tiny coprimality losses from the literal marks, radial factor, and the moving fixed residue N are unchanged from AD and the cited proofs. Labels never migrate between cells; the usual fine boxes and fixed strict insets cut off only limiting measure zero at the end.

## The analytic reserve in the three hand placements

Write u≤v for the two true marker angles, with interval endpoints lowercase for the lower endpoints and uppercase U,V for the upper endpoints. Tested short source n≤n_*=.3334, θ=7/32, fine short reserve δ=10^-6, smaller auxiliary reserve σ=10^-9 as in the repository. Replace .0005 by .00005 in the published formulas (the working inequalities and all other endpoint tests stay the same):
  D = min((1+v_l)/2, (2−θ−3v_h)/2)−.00005,
  D_X = min(D, 2−θ−n_*−4v_h−.00005),
  D_Y = min((1+u_l)/2, (2−θ−3v_h)/2)−.00005.
Their fixed factor allocations are not changed. In standard branch caps (n−δ,v,d−v−n+δ), the second and third walls are ≤.9999+2δ+2σ and ≤1.9999+4δ+2σ (the tiny fine subdivisions may be made much smaller). The fourth is weaker: n+q3−q2≤d−2v+δ+σ<.5. Place the smaller literal mark in whichever outside bin has room, using 2u_h+v_h+.0001<d. The fixed D has d−v_h>.334. If d=D_X and n−δ>d−v, retain caps (d−v,v,0) with all the remainder in bin one. The first wall now has the strict margin by the case test (at equality the common boundary can use the preceding ≤ branch); the second 2n+v≤.9058; third θ+n+d+4v≤1.99995; fourth n+d+4v+2θ(n−v)≤1.7812+(7/16)(.3334−.115)<1.877, before tiny losses. For d=D_Y when n−δ<v put v in middle as in the original proof; d>2v_h+.0001 ensures positive third cap. When n−δ≥v, put u in middle, v in bin one; d−u_h>.334 leaves third room. The second and third walls obey the same margins with v bound above u where necessary. The original upper for the fourth, (2+2θ)d+(3−4θ)v, is bounded by (1+θ)·1.78125−7θ·.115<1.995, because d≤(1.78125−3v)/2. Therefore none of the four strict spectral inequalities reaches its boundary. The original one- and two-long source ranges remain in their old setting, d<.61<5/8. Allocate once on the fine representatives with the stated small reserves; nothing uses arbitrary modulus distribution or zero hypotheses.

In the 27-table branch keep all the existing feasible caps, their exact outward margins and the eight tested bisections for each coarse cell. At final feasible ceiling d_cap, coarse upper literal exponents are (U_c,V_c). The total space left for the two allowed residual groups is exactly d_cap−U_c−V_c. An original fine-cell sum lower endpoint u_l+v_l previously paid the fixed .00205 worst-case reserve. Instead use working d=floor((d_cap−(U_c+V_c−u_l−v_l)−.00005)/.00001)·.00001. Since actual u+v≥u_l+v_l, the requested residual level d−u−v is at most d_cap−U_c−V_c−.00005. Keep the coarse-certified residual caps and replace each real mark by its actual (smaller) box exponent, improving all increasing exponent walls. The third marked-only cap can likewise shrink without changing the available residual groups. This is only reclaiming actual previously unused slack, not a new feasible allocation or presumed monotonic lookup. The ordinary .4999 option remains available everywhere at its original price.

## Exact replay

The program replays the exact baseline before taking a difference. LP comparisons use rational integer cross products within the exact integral range of Number (coefficients in the dozen affine rows have |A|,|B|≤10000 after elimination; their comparisons use products well below 2^53). BigInt is used for the directed model. All angles and model levels in the code are scaled by 10^6, except coarse indices and fine loop indices as stated. The angular integral floor, the .0001 diagonal half, the residual h_l>.230, the 24 positive atanh terms, and truncation of the weight at s_h<.368 are exactly the original AD rules. At retained thresholds h_l the lower price is 2 log(h/.115−1)/h. Throughout the working range h<.380 it is increasing (h/(h−a)>log(h/a−1)); high and low endorsements in the cell give the original directed product. New charges are before radial .998 applied once.

~~~js
const mats=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let f=0;f<3;f++){const r=f===0?1:0,s=3-f-r;mats.push({a,b,f,r,s});}
const cmp=(a,b)=>a[0]*b[1]-a[1]*b[0];
function cover(U,V,D){
 const int=[];
 for(const {a,b,f,r,s} of mats){
  let g=[0,0,0];g[a]+=U;g[b]+=V;
  if(g[0]+g[1]+g[2]>D)continue;
  const q0=[0,0,0],q1=[0,0,0];q0[f]=g[f];q0[s]=D-g[f];q1[s]=-1;q1[r]=1;
  let rows=[[0,-1,-g[r]],[0,1,D-g[f]-g[s]]];
  for(const [w,A,B] of [[[1,0,0],-1,-20],[[0,1,2],2,999800],[[1,5,2],1,1781049],[[16,73,39],23,31996800]]){
   let constt=w[0]*q0[0]+w[1]*q0[1]+w[2]*q0[2],ct=w[0]*q1[0]+w[1]*q1[1]+w[2]*q1[2];
   rows.push([A,ct,B-constt]);
  }
  let l=[50,1],u=[333400,1],good=true;
  const apply=(A,B)=>{if(A>0){const h=[B,A];if(cmp(h,u)<0)u=h;}else if(A<0){const h=[-B,-A];if(cmp(h,l)>0)l=h;}else if(B<0)good=false;};
  for(const [A,B,C] of rows)if(!B)apply(A,C);
  for(const [A,B,C] of rows)if(B>0)for(const [a,b,c] of rows)if(b<0)apply(a*B-A*b,c*B-C*b);
  if(good&&cmp(l,u)<=0)int.push([l,u]);
 }
 let c=[50,1];int.sort((a,b)=>cmp(a[0],b[0])||cmp(b[1],a[1]));
 for(const [l,h] of int){if(cmp(l,c)>0)break;if(cmp(h,c)>0)c=h;if(cmp(c,[333400,1])>=0)return true;}return false;
}
function build(){
 let all={},cnt=0,check=0,max=0;
 for(let i=115;i<=255;i++)for(let j=i;j<=285;j++){let U=1000*(i+1),V=1000*(j+1);
 if(U+V>470000||!cover(U,V,499000))continue;
 let lo=499000,hi=623000;for(let t=0;t<8;t++){const m=(lo+hi)>>1;if(cover(U,V,m))lo=m;else hi=m;}
 const W=Math.floor((lo-2050)/10)*10;all[i*1000+j]=lo;cnt++;check+=i+2*j+3*W/10;max=Math.max(max,W);
 }
 return {cnt,check,max,all};
}
function receipts(all){
const P=10n**24n,N=1000000n;const log={};
function l(h){if(log[h]!==undefined)return log[h];let a=BigInt(h-230000),b=BigInt(h),s=0n;for(let t=1n;t<48n;t+=2n)s+=2n*P*a**t/(t*b**t);return log[h]=s;}
function cost(h,w,m,n,s){if(h<=230000)return 0n;return 4n*BigInt(368000-s)*l(h)/(BigInt(w)*BigInt(m+1)*BigInt(n+1)*(m===n?2n:1n));}
let A=0n,B=0n,a=0,b=0,c=0;
for(let m=1150;m<=2530;m++)for(let n=m;n<=2530;n++){
 const u=100*m,v=100*n,U=u+100,V=v+100,s=U+V,sl=u+v;
 if(s>=368000)continue;
 let d=499900;
 const a0=Math.min((1000000+v)/2,(1781250-3*V)/2)-500;
 if(V<=222000&&a0-V>334000&&2*U+V+100<a0)d=Math.max(d,a0);
 const x=Math.min(a0,1781250-333400-4*V-500);
 if(V<=239000&&2*U+V+100<x)d=Math.max(d,x);
 const y=Math.min((1000000+u)/2,(1781250-3*V)/2)-500;
 if(V<=255000&&y>2*V+100&&y-U>334000&&2*U+V+100<y)d=Math.max(d,y);
 const i=Math.floor(m/10),j=Math.floor(n/10),k=all[i*1000+j];
 let d0=d,d1=d;
 const a1=Math.min((1000000+v)/2,(1781250-3*V)/2)-50;
 if(V<=222000&&a1-V>334000&&2*U+V+100<a1)d1=Math.max(d1,a1);
 const x1=Math.min(a1,1781250-333400-4*V-50);
 if(V<=239000&&2*U+V+100<x1)d1=Math.max(d1,x1);
 const y1=Math.min((1000000+u)/2,(1781250-3*V)/2)-50;
 if(V<=255000&&y1>2*V+100&&y1-U>334000&&2*U+V+100<y1)d1=Math.max(d1,y1);
 if(k){
   d0=Math.max(d0,Math.floor((k-2050)/10)*10);
   d1=Math.max(d1,Math.floor((k-(1000*(i+j+2)-sl)-50)/10)*10);
 }
 if(d0-s>230000)a++;
 if(d1-s>230000)b++;
 let ct0=cost(d0-s,d0-sl,m,n,s),ct1=cost(d1-s,d1-sl,m,n,s);
 if(ct1>ct0)c++;
 A+=ct0;B+=ct1;
}
return [a,b,c,String(A),String(B),String(B-A)];
}
const coarse=build();
console.log([coarse.cnt,coarse.check,coarse.max]);
console.log(receipts(coarse.all));
~~~

Expected first line: [7469,1271333454,595270]. Expected second: [368460,370187,370187,'53492392415652682392777','53777786962178910517060','285394546526228124283'] with the last three integers in units 10^-24. Multiplying the separately replayed difference by .998 gives .000284823757433175668034434. Adding this once to the RPR enlarged combined lower gives:

  G+[P,A^D] ≥ 3.250346917884156542506025434+o(1).

This changes a proved combined lower, not the unrelated .1355 phase bounds, and it leaves the independent upper/open correlation unresolved.
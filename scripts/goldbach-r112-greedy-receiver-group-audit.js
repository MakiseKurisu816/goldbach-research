'use strict';
// Finite independent greedy cut uniqueness and exact log-minus-ell factorization audit.
// No assertion about distribution or asymptotic coverage.
const fluid=[2n,3n,5n,7n,11n,13n,17n,19n,23n],bands=[[29n,31n],[37n,41n],[43n,47n]];
const prod=a=>a.reduce((x,y)=>x*y,1n);
const masks=(a,m)=>a.filter((_,i)=>m>>i&1);
const lim=[10n,50n,300n,3000n,50000n,200000n,1800000n],ell=[1n,4n,11n,37n,121n];
let feasible=0,checks=0,ellchecks=0,empty=0,ties=0,signchecks=0;
function direct(F,A,B,P){let g=[[],[],[]],s=P[0],t=P[1],i=0;if(s>=A||t>=B)return null;
 while(i<F.length&&s<A){g[0].push(F[i]);s*=F[i++];}if(s<A)return null;
 while(i<F.length&&t<B){g[1].push(F[i]);t*=F[i++];}if(t<B)return null;
 g[2]=F.slice(i);return g;}
function independent(F,A,B,P){let out=[];for(let i=0;i<fluid.length;i++)for(let j=i+1;j<fluid.length;j++){
 let p=fluid[i],q=fluid[j];if(!F.includes(p)||!F.includes(q))continue;
 let G=[F.filter(x=>x<=p),F.filter(x=>x>p&&x<=q),F.filter(x=>x>q)];
 let s=P[0]*prod(G[0]),t=P[1]*prod(G[1]);
 if(s>=A&&s/p<A&&t>=B&&t/q<B)out.push(G);
 }return out;}
const key=G=>G.map(g=>g.map(String).join(',')).join('/');
for(let m=0;m<(1<<fluid.length);m++){
 let F=masks(fluid,m);for(let j=0;j<64;j++){
 let P0=[prod(masks(bands[0],j&3)),prod(masks(bands[1],(j>>2)&3)),prod(masks(bands[2],(j>>4)&3))];
 // Assign band0 to q1 or q3 independently; band1 always q2, band2 other.
 for(let swap of [false,true]){let P=swap?[P0[2],P0[1],P0[0]]:P0;
 for(let A of lim)for(let B of lim){let D=direct(F,A,B,P);if(P[0]>=A||P[1]>=B)continue;let I=independent(F,A,B,P);checks++;
 if(!D){if(I.length)throw Error('wrong feasibility');continue;}feasible++;
 if(I.length!==1||key(D)!==key(I[0]))throw Error('cut uniqueness');
 if(!D[2].length)empty++;
 let q1=P[0]*prod(D[0]),q2=P[1]*prod(D[1]),b3=P[2]*prod(D[2]),b=prod(P0)*prod(F);
 if(q1*q2*b3!==b)throw Error('product');if((q1===A)||(q2===B))ties++;
 let count=F.length;for(let k=0;k<6;k++)count+=(j>>k)&1;let eq=(-1)**count;
 let c0=0,c1=D[0].length,c2=D[1].length,c3=D[2].length;for(let k=0;k<2;k++){c0+=(j>>k)&1;c2+=(j>>(2+k))&1;c3+=(j>>(4+k))&1;}if(swap){let a=D[0].length;a+=(j>>4)&1;a+=(j>>5)&1;c1=a;c3=D[2].length+c0;}else c1+=c0;if((-1)**c1*(-1)**c2*(-1)**c3!==eq)throw Error('mu sign');signchecks++;
 for(let e of ell){let q3=b3*e;if(q1*q2*q3!==b*e)throw Error('ell identity');ellchecks++;}
 }}}
}
let R={checks,feasible,emptyThird:empty,exactThresholdTies:ties,signchecks,ellchecks};if(checks!==2166784||feasible!==620304||empty!==285848||ties!==7584||ellchecks!==3101520)throw Error('R112 greedy cut exact receipt');
if(typeof text==='function')text(R);else console.log(R);
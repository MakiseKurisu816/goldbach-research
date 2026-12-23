"use strict";
const two=(()=>{
function ceilp(a,b){return (a+b-1n)/b;}
function sqrtdn(n){if(n<=1n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function pos(n){return n>0n?n:0n;}
// Exact central density of the reference box-spline. Endpoints are integer widths
// at the common integer scale G. All piecewise-affine signs are directed separately.
function rhoLower(Q,G,L,U){
 const d=L.length;let z=0n,den=1n,fac=1n;
 for(let i=0;i<d;i++){den*=L[i]>U[i]?L[i]:U[i];if(i)fac*=BigInt(i);}
 for(let mask=0;mask<1<<d;mask++){
  let sl=0n,su=0n,p=0;
  for(let i=0;i<d;i++)if((mask>>i)&1){p^=1;sl+=L[i];su+=U[i];}
  let lo=pos(G-2n*(sl>su?sl:su)),hi=pos(G-2n*(sl<su?sl:su));
  z+=p?-(hi**BigInt(d-1)):lo**BigInt(d-1);
 }
 return pos(z)*G*Q/(fac*(1n<<BigInt(d))*den);
}
const Q=10n**24n,E=1000000n,D=555700n;
function loglo(n,d){let z=0n;for(let j=1n;j<=31n;j+=2n)z+=2n*Q*n**j/(j*d**j);return z;}
const min=(...z)=>z.reduce((a,b)=>a<b?a:b),Y=s=>1000100n-s,R=s=>5n*(D-s);
function widths(s){const y=Y(s),T=E-s;return [5n*s,5n*T-3n*y,y,y,y];}
function scores(s,S) {
  const T=E-S,T0=E-s,y=Y(S),z=5n*E;
  const R4=30n*Q*T/E-ceilp(15n*Q*E,T)+15n*Q*s*s/(E*T0)-ceilp(3n*Q*S**3n,E*T*T)+5n*Q*s*E/(T0*T0);
  const rh=rhoLower(Q,z,widths(s),widths(S));
  return [
    60n*Q*T*T*(E-3n*S)/E**3n,
    16n*pos(R4)*y*(5n*T-y)/(z*z),
    2880n*Q*y*y*(5n*T-2n*y)/(z**3n),
    11520n*rh*y**3n*(5n*T-3n*y)/(z**4n)
  ];
}
const w=s=>min(5n*s-40000n,2n*Y(s)-5n*s-500n);
let head=0n,tail=0n,nhead=0,ntail=0;
for(let s=12000n;s<249000n;s+=25n){
  const S=s+25n, r=R(S),y=Y(S);
  const h=10n*E*loglo(r-2n*y,r)/R(s), v=min(w(s),w(S));
  if(v<=0n) continue;
  const u=h*min(...scores(s,S))*v*(S-s)/(Q*10n*E*E);
  if(s<106500n){head+=u;nhead++;}else{tail+=u;ntail++;}
}
return [nhead,ntail,head,tail,head+tail,...scores(249000n,249000n)];
})();
const three=(()=>{
function ceilp(a,b){return (a+b-1n)/b;}
function sqrtdn(n){if(n<=1n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function pos(n){return n>0n?n:0n;}
// Exact central density of the reference box-spline. Endpoints are integer widths
// at the common integer scale G. All piecewise-affine signs are directed separately.
function rhoLower(Q,G,L,U){
 const d=L.length;let z=0n,den=1n,fac=1n;
 for(let i=0;i<d;i++){den*=L[i]>U[i]?L[i]:U[i];if(i)fac*=BigInt(i);}
 for(let mask=0;mask<1<<d;mask++){
  let sl=0n,su=0n,p=0;
  for(let i=0;i<d;i++)if((mask>>i)&1){p^=1;sl+=L[i];su+=U[i];}
  let lo=pos(G-2n*(sl>su?sl:su)),hi=pos(G-2n*(sl<su?sl:su));
  z+=p?-(hi**BigInt(d-1)):lo**BigInt(d-1);
 }
 return pos(z)*G*Q/(fac*(1n<<BigInt(d))*den);
}
const E=1000000n,D=555700n,S0=12500n,S1=312000n,MESH=25n;
const Q=10n**24n,G=1000n*E,A=4000000n,tol=50000n;
const WZS=3391366285n,WS=1000000000n;
const a=[1n,-3n,3n,-1n];
const ceil=(n,d)=>(n+d-1n)/d;
function Y(s){return 173n*(E-s)+20000n;}
function Z(s,j){return pos(1000n*s-3n*A-j*(Y(s)-tol-A));}
function volume(s,t){
 let lo=0n,hi=0n;
 for(let j=0n;j<4n;j++){
  const n=Q*(Z(t,j)**3n-Z(s,j)**3n),d=36n*G*G*E*(1000n+173n*j),c=a[Number(j)];
  if(c>0n){lo+=c*(n/d);hi+=c*ceil(n,d);}
  else {lo+=c*ceil(n,d);hi+=c*(n/d);}
 }
 return [pos(lo),pos(hi)];
}
function widths(s){const y=Y(s),T=1000n*(E-s);return [1000n*s,T-2n*y,y,y];}
function score(s,t){
 const y=Y(t),T=1000n*(E-t),rh=rhoLower(Q,G,widths(s),widths(t));
 return [600n*Q-ceilp(1440n*Q*t,E)+720n*Q*t*t/(E*E),
         2880n*Q*y*(T-y)/(G*G),
         11520n*rh*y*y*(T-2n*y)/(G**3n)].reduce((a,b)=>a<b?a:b);
}
function loglo(n,d){
 let s=0n;
 for(let j=1n;j<=31n;j+=2n)s+=2n*Q*n**j/(j*d**j);
 return s;
}
function rawlower(s,t){
 const r=1000n*(D-t),y=Y(t);
 if(r<=2n*y||r>=4n*y)throw new Error('residual f-range');
 return 2n*E*loglo(r-2n*y,r)/(D-s);
}
function high(s,t){
 const y0=Y(s),y1=Y(t),T0=1000n*(E-s),T1=1000n*(E-t);
 let u=0n;
 if(T0>=6n*y0||T1>=6n*y1)throw new Error('unpriced rank');
 for(const [k,f] of [[4n,144n],[5n,2880n]]){
   const n=Q*WZS*G*pos(T0-k*y0)**(k-1n);
   const d=WS*f*y1**(k-1n)*(T1-(k-1n)*y1);
   u+=ceil(n,d);
 }
 return u;
}
let gross=0n,charge=0n,count=0n,minCut=Q;
for(let s=S0;s<S1;s+=MESH){
 const t=s+MESH,[vl,vu]=volume(s,t),F=rawlower(s,t),H=high(s,t);
 if(vl<=0n)throw new Error('volume missing');
 const B=score(s,t);
 gross+=vl*B*F/(Q*Q);
 charge+=ceil(vu*B*H,Q*Q);
 const gap=F-H;if(gap<minCut)minCut=gap;
 count++;
}
return [count,gross,charge,gross-charge,minCut];

})();
const bank=two[4]+three[3];
const low=(bank,input)=>{
const Q=10n**24n,E=1000000n,K=3391366285n,G=bank;
const ce=(a,b)=>(a+b-1n)/b;
function isqrt(n){if(n<=1n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const rows=[];
for(const t of input){
 let I2=ce(12n*Q*t**4n,E**4n)-24n*Q*t**3n/E**3n+ce(14n*Q*t*t,E*E)-2n*Q*t/E;
 for(let j=1n;j<=20n;j++)I2+=ce(2n*Q*t**j,j*E**j);
 I2+=ce(2n*Q*t**21n,21n*E**20n*(E-t));
 let I3=0n;
 for(let x=5n;x<=t;x+=5n){let z=2n*x*E-3n*x*x;I3+=ce(100n*z*(isqrt(z*Q*Q)+1n),E**4n);}
 const U=ce(K*(I2+I3),1000000000n);
 rows.push([t,I2,I3,U,G-U]);
}
return rows;
};
const eh=86310088536206643016659n;
const partial=low(bank,[77000n,77875n]);
const whole=low(bank-eh,[68500n,68740n]);
const e2="3780,5700,126251895670390416915449,182414031666815727585734,308665927337206144501183,8561535180000000000000000,8548870388448265497401596,29281993249259520000000000,16496796539395654014457827";
const e3="11980,90475071022043898524716,12422436446246867329008,78052634575797031195708,-25103846714385275691901";
const ep=[
 "77000,78723133450569789342074,32728109683648637811774,377971988386726103675289,8746573526277072021602",
 "77875,80408958799406876184825,33614432508961133484276,386695084984561306364344,23476928441869332547"
];
const ew=[
 "68500,63159825401737810166953,24793234050077474104944,298281040487486937127403,2127432889309595552829",
 "68740,63578671861264068101067,25000593038282536121999,300404732530406265348345,3740846390267331887"
];
if(two.map(String).join(',')!==e2 || three.map(String).join(',')!==e3 ||
bank!==386718561913003175696891n ||
partial.some((r,i)=>r.map(String).join(',')!==ep[i]) ||
whole.some((r,i)=>r.map(String).join(',')!==ew[i]))throw new Error('peaked original p5 certificate');
console.log("two-mark",two.map(String));
console.log("three-mark",three.map(String));
console.log("disjoint",String(bank));
for(const r of partial)console.log("selected union",r.map(String));
for(const r of whole)console.log("signed whole minus actual H_t",r.map(String));

"use strict";
const adaptive=(()=>{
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

const Q=10n**24n,E=1000000n,D=555700n,G=1000n*E,S0=12000n,S1=280000n,MESH=25n;
const A=4000000n,tol=50000n,WZS=3391366285n,WS=1000000000n;
const choices=[155n,160n,165n,170n,175n,180n,185n,190n,195n,200n];
const sign=[1n,-2n,1n],min=(...a)=>a.reduce((x,y)=>x<y?x:y);
function Y(s,l){return l*(E-s)+20000n;}
function Z(s,j,l){return pos(1000n*s-2n*A-j*(Y(s,l)-tol-A));}
function integral(s,t,l){
 let lo=0n,hi=0n;
 for(let j=0n;j<3n;j++){
  const n=Q*(Z(t,j,l)**2n-Z(s,j,l)**2n),
        d=4n*G*E*(1000n+l*j),c=sign[Number(j)];
  if(c>0n){lo+=c*(n/d);hi+=c*ceilp(n,d);}
  else {lo+=c*ceilp(n,d);hi+=c*(n/d);}
 }
 return [pos(lo),pos(hi)];
}
function widths(s,l){const y=Y(s,l),T=1000n*(E-s);return [1000n*s,T-3n*y,y,y,y];}
function price(s,t,l){
 const T=E-t,T0=E-s,y=Y(t,l);
 const R4=30n*Q*T/E-ceilp(15n*Q*E,T)+15n*Q*s*s/(E*T0)-ceilp(3n*Q*t**3n,E*T*T)+5n*Q*s*E/(T0*T0);
 const rh=rhoLower(Q,G,widths(s,l),widths(t,l));
 return min(60n*Q*T*T*(E-3n*t)/E**3n,
            16n*pos(R4)*y*(1000n*T-y)/G**2n,
            2880n*Q*y*y*(1000n*T-2n*y)/G**3n,
            11520n*rh*y**3n*(1000n*T-3n*y)/G**4n);
}
function loglo(n,d){let s=0n;for(let j=1n;j<=31n;j+=2n)s+=2n*Q*n**j/(j*d**j);return s;}
function parent(s,t,l){
 const r=1000n*(D-t),y=Y(t,l);
 if(1000n*(D-s)>=4n*Y(s,l)||r<=2n*y)return 0n;
 return 2n*E*loglo(r-2n*y,r)/(D-s);
}
function omitted(s,t,l){
 const y0=Y(s,l),y1=Y(t,l),T0=1000n*(E-s),T1=1000n*(E-t);
 if(T0>=7n*y0||T1>=7n*y1)throw Error("unpriced rank");
 let u=0n;
 for(const [k,f] of [[5n,2880n],[6n,86400n]]){
   if(T0<=k*y0)continue;
   const n=Q*WZS*G*pos(T0-k*y0)**(k-1n);
   const d=WS*f*y1**(k-1n)*(T1-(k-1n)*y1);
   u+=ceilp(n,d);
 }
 return u;
}
let gross=0n,charge=0n,count=0n,minl=1000n,maxl=0n,mins=E,maxs=0n;
const histogram=choices.map(()=>0n),schedule=[];let minIndex=4n*E,maxIndex=0n,maxSquare=0n,maxFloor=0n;
for(let s=S0;s<S1;s+=MESH){
 const t=s+MESH;let B=[0n,0n,0n,-1];
 for(let j=0;j<choices.length;j++){
  const l=choices[j],F=parent(s,t,l);if(F<=0n)continue;
  const [vl,vu]=integral(s,t,l);if(vl<=0n)continue;
  const H=omitted(s,t,l),w=price(s,t,l);
  const gl=vl*w*F/Q**2n,du=ceilp(vu*w*H,Q**2n);
  if(gl-du>B[0])B=[gl-du,gl,du,j];
 }
 if(B[3]===-1)continue;
 let ll=choices[B[3]];if(ll<minl)minl=ll;if(ll>maxl)maxl=ll;
 histogram[B[3]]++;if(s<mins)mins=s;if(t>maxs)maxs=t;
 const ii0=1000n*(D-t)*E/Y(t,ll),ii1=ceilp(1000n*(D-s)*E,Y(s,ll));
 if(ii0<minIndex)minIndex=ii0;if(ii1>maxIndex)maxIndex=ii1;
 const test=1000n*t+Y(s,ll);if(test>maxSquare)maxSquare=test;
 if(Y(s,ll)>maxFloor)maxFloor=Y(s,ll);
 schedule.push([s,t,ll]);
 gross+=B[1];charge+=B[2];count++;
}
return {rows:[count,mins,maxs,minl,maxl,...histogram,minIndex,maxIndex,maxSquare,maxFloor,gross,charge,gross-charge],schedule};

})();
const unchangedC3=(()=>{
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
const sum=adaptive.rows.at(-1)+unchangedC3[3];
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
const high=86310088536206643016659n;
const selected=low(sum,[88000n,89000n]);
const whole=low(sum-high,[81000n,81200n]);

const expectedA="10533,12000,275325,160,190,0,395,1298,1336,2918,2714,1223,649,0,0,2036007,3054039,413038000,182800000,429572538028816785679502,397150281519907308644,429175387747296878370858";
const expected3="11980,90475071022043898524716,12422436446246867329008,78052634575797031195708,-25103846714385275691901";
const es=[
  "88000,101010884247611325961554,44824318995261662737328,494580591444002120410575,12647430879091789155991",
  "89000,103152414336357462221255,46027198499604974358998,505922709381236242944721,1305312941857666621845"
];
const ew=[
  "81000,86554289904900004962721,36886586594002783123987,418633226749227755009762,2284707037659511540145",
  "81200,86954161874790932794939,37101693815194580144598,420718846443842280721578,199087343044985828329"
];
if(adaptive.rows.map(String).join(',')!==expectedA || unchangedC3.map(String).join(',')!==expected3 ||
   sum!==507228022323093909566566n ||
   selected.some((r,i)=>r.map(String).join(',')!==es[i]) ||
   whole.some((r,i)=>r.map(String).join(',')!==ew[i]))throw new Error("original degree-five adaptive signed receipt");

console.log("adaptive C2",adaptive.rows.map(String));
console.log("unchanged C3",unchangedC3.map(String));console.log("disjoint sum",String(sum));
for(const r of selected)console.log("selected union",r.map(String));
for(const r of whole)console.log("whole minus adverse H_t",r.map(String));

"use strict";
// Directed standalone replay for the original fixed-even p5 signed union.
// No package, floating point, or external input is used.
const two=(()=>{
const Q=10n**24n,E=1000000n,D=555700n;
function loglo(n,d){let z=0n;for(let j=1n;j<=31n;j+=2n)z+=2n*Q*n**j/(j*d**j);return z;}
const min=(...z)=>z.reduce((a,b)=>a<b?a:b),Y=s=>1000100n-s,R=s=>5n*(D-s);
function scores(s) {
  const T=E-s,y=Y(s),z=5n*E;
  return [
    60n*Q*T*T*(E-3n*s)/E**3n,
    16n*Q*y*(5n*T-y)*(30n*T*T-15n*E*E)/(z*z*T*E),
    2880n*Q*y*y*(5n*T-2n*y)/(z**3n),
    5760n*Q*y**3n*(5n*T-3n*y)/(z**4n)
  ];
}
const w=s=>min(5n*s-40000n,2n*Y(s)-5n*s-500n);
let head=0n,tail=0n,nhead=0,ntail=0;
for(let s=12000n;s<249000n;s+=25n){
  const S=s+25n, r=R(S),y=Y(S);
  const h=10n*E*loglo(r-2n*y,r)/R(s), v=min(w(s),w(S));
  if(v<=0n) continue;
  const u=h*min(...scores(S))*v*(S-s)/(Q*10n*E*E);
  if(s<106500n){head+=u;nhead++;}else{tail+=u;ntail++;}
}
return [nhead,ntail,head,tail,head+tail,...scores(249000n)];
})();
const three=(()=>{
const E=1000000n,D=555700n,S0=12500n,S1=312000n,MESH=25n;
const Q=10n**24n,G=1000n*E,A=4000000n,tol=50000n;
const WZS=3391366285n,WS=1000000000n;
const a=[1n,-3n,3n,-1n],pos=x=>x>0n?x:0n;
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
function score(s,up){
 const y=Y(s),T=1000n*(E-s),n=Q*5760n*y*y*(T-2n*y),d=G**3n;
 return up?ceil(n,d):n/d;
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
 gross+=vl*score(t,false)*F/(Q*Q);
 charge+=ceil(vu*score(s,true)*H,Q*Q);
 const gap=F-H;if(gap<minCut)minCut=gap;
 count++;
}
return [count,gross,charge,gross-charge,minCut];

})();
const bank=two[4]+three[3];
const low=((bank)=>{
const Q=10n**24n,E=1000000n,K=3391366285n,G=bank;
const ce=(a,b)=>(a+b-1n)/b;
function isqrt(n){if(n<=1n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const rows=[];
for(const t of [50000n,51500n,57500n,57585n]){
 let I2=ce(12n*Q*t**4n,E**4n)-24n*Q*t**3n/E**3n+ce(14n*Q*t*t,E*E)-2n*Q*t/E;
 for(let j=1n;j<=20n;j++)I2+=ce(2n*Q*t**j,j*E**j);
 I2+=ce(2n*Q*t**21n,21n*E**20n*(E-t));
 let I3=0n;
 for(let x=5n;x<=t;x+=5n){let z=2n*x*E-3n*x*x;I3+=ce(100n*z*(isqrt(z*Q*Q)+1n),E**4n);}
 const U=ce(K*(I2+I3),1000000000n);
 rows.push([t,I2,I3,U,G-U]);
}
return rows;
})(bank);
const expected2="3780,5700,64294438671138959895896,103069783492568105184385,167364222163707065080281,8561535180000000000000000,3691741506197560585885486,29281993249259520000000000,5864337179154549043200000";
const expected3="11980,48806080419146198159280,6605011530386313824526,42201068888759884334754,-25103846714385275691901";
const expectedLow=[
  "50000,34661588775101066852401,11649049427964651221597,157056337038710059915472,52508954013756889499563",
  "51500,36684711374886312537978,12510589854765725954017,166839285970660965623275,42726005081805983791760",
  "57500,45294769788692447267386,16311324564996314953260,208928831341628933578481,636459710838015836554",
  "57585,45422613617040728195768,16369293894846409369785,209558991821652275064974,6299230814674350061"
];
if(two.map(String).join(',')!==expected2 || three.map(String).join(',')!==expected3 ||
   bank!==209565291052466949415035n ||
   low.some((row,i)=>row.map(String).join(',')!==expectedLow[i]))
  throw new Error("directed p5 signed-union receipt mismatch");
console.log("two-mark",two.map(String));
console.log("three-mark",three.map(String));
console.log("disjoint favorable sum",String(bank));
for(const row of low)console.log("signed union",row.map(String));

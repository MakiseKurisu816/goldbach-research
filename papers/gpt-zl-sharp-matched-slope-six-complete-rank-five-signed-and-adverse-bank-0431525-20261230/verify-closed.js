
const Q=10n**30n,D=4096n,N=Number(18n*D);
const fd=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d), cd=(n,d)=>-fd(-n,d);
const ml=(a,b)=>fd(a*b,Q),mu=(a,b)=>cd(a*b,Q);
const cbL=x=>ml(ml(x,x),x), cbU=x=>mu(mu(x,x),x);
const PScale=10n**36n;
function atan(q,n){
 let l=0n,u=0n;
 for(let k=0n;k<n;k++){
  const d=(2n*k+1n)*q**(2n*k+1n);
  if(k%2n){l-=cd(PScale,d);u-=fd(PScale,d);}else{l+=fd(PScale,d);u+=cd(PScale,d);}
 }
 const d=(2n*n+1n)*q**(2n*n+1n);
 if(n%2n)l-=cd(PScale,d);else u+=cd(PScale,d);
 return [l,u];
}
const [l5,u5]=atan(5n,60n),[l239,u239]=atan(239n,30n);
const P1=16n*l5-4n*u239,P2=16n*u5-4n*l239;
if(P1!==3141592653589793238462643383279502364n||P2!==3141592653589793238462643383279503416n)throw Error('pi');
const PI2L=fd(Q*P1*P1,PScale**2n),PI2U=cd(Q*P2*P2,PScale**2n);
const hs=[[1n,1n,1n,1n,-2n],[3n,2n,9n,8n,8n],[11n,6n,251n,216n,-8n]].map(([x,y,z,w,c])=>[fd(Q*x,y),cd(Q*x,y),fd(Q*z,w),cd(Q*z,w),c]);

// Rational alphabet: 1, log(2), pi^2, zeta(3), pi^4, and pi^2*log(2).
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function f(a,b=1n){if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),add=(a,b)=>f(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
const Z=f(0n), b0=Array(6).fill(Z);
function bas(i,val=f(1n)){const a=b0.slice();a[i]=val;return a;}
function Vadd(a,b){return a.map((x,i)=>add(x,b[i]));}
function scale(a,b){return a.map(x=>mul(x,b));}
function timesPi(a){if(a.slice(3).some(x=>x[0]))throw Error('basis dimension');return [Z,Z,a[0],Z,a[2],a[1]];}
const J=[null,[bas(1),bas(2,f(1n,12n)),bas(3,f(3n,2n)),bas(4,f(7n,120n))]];
const h=[null,null,[f(1n),f(1n),-2n],[f(3n,2n),f(9n,8n),8n],[f(11n,6n),f(251n,216n),-8n]];
let out=b0.slice();const parts=[];
for(let j=2;j<=4;j++){
 const k=BigInt(j-1); J[j]=J[j-1].map((x,m)=>m?Vadd(x,scale(J[j-1][m-1],f(-BigInt(m),k))):Vadd(x,bas(0,f(-1n,k*(2n**k)))));
 const [H,H3,c]=h[j],H2=mul(H,H),Hc=mul(H2,H);
 let p=scale(J[j][3],f(1n,3n));
 p=Vadd(p,scale(J[j][2],H));
 p=Vadd(p,scale(J[j][1],mul(f(2n),H2)));
 p=Vadd(p,scale(J[j][0],add(mul(f(4n,3n),Hc),mul(f(2n,3n),H3))));
 p=Vadd(p,scale(timesPi(Vadd(J[j][1],scale(J[j][0],H))),f(-1n,3n)));
 out=Vadd(out,scale(p,f(c)));
 parts.push(p.map(x=>x.map(String).join('/')));
}
const outStr=out.map(x=>x.map(String).join('/'));
const expected=['3401/324','0/1','-65/54','0/1','1/60','0/1'];
if(JSON.stringify(outStr)!==JSON.stringify(expected))throw Error('closed form');
const n=x=>x**4n*54n*324n-65n*x*x*60n*324n*(PScale**2n)+3401n*60n*54n*(PScale**4n);
const d=60n*54n*324n*PScale**4n;
if(P2>=4n*PScale)throw Error('derivative sign');
const lo=fd(Q*n(P2),d),hi=cd(Q*n(P1),d);
const Bmin=3470451949765296265504977164801n,Bmax=8093354927222295538109283480777n;
const Nneg=98025828839643n,Dneg=(2n**22n)*(128n**4n);
const bank=fd(Bmin*lo*Dneg-(Bmax-Bmin)*Nneg*Q,Dneg*Q);
const low4=327540001984203479977880418024n,cap=416010081984945551891516000000n;
const low5=low4+bank,remaining=cap-low5;
if(lo!==240319059131985492997920699281n||hi!==240319059131985492997920699282n||bank!==431525354306624288071251797326n||low5!==759065356290827768049132215350n||remaining!==-343055274305882216157616215350n)throw Error('closed final receipt');
console.log(JSON.stringify({outStr,parts,lo:String(lo),hi:String(hi),bank:String(bank),low5:String(low5),remaining:String(remaining)}));

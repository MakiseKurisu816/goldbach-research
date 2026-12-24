"use strict";
const T=10n**24n,E=1000000n,B0=249980n,B=249990n;
const ts=[0n,48000n,60000n,72000n,84000n,96000n,108000n,B0],vs=[0n,242852n,297110n,348921n,398323n,445356n,490059n,E];
const gcd=(a,b)=>b?gcd(b,a%b):a;
let cn=0n,cd=1n,prev=null;
for(let i=1;i<ts.length;i++){
 let dx=ts[i]-ts[i-1],dy=vs[i]-vs[i-1];
 if(dx<=0n||dy<=0n)throw Error("monotonicity");
 if(prev&&prev[0]*dx<=dy*prev[1])throw Error("not strictly concave");
 if(dy*10n>51n*dx)throw Error("Lipschitz");
 prev=[dy,dx];
 const n=dy*dy,d=E*dx;cn=cn*d+n*cd;cd*=d;let g=gcd(cn,cd);cn/=g;cd/=g;
}
function uFloor(x){if(x>=B0)return E;for(let i=1;i<ts.length;i++)if(x<=ts[i])return vs[i-1]+(vs[i]-vs[i-1])*(x-ts[i-1])/(ts[i]-ts[i-1]);throw Error("u");}
function Hnum(x){return 30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n}
let margin=null,n=0,where=0n;
for(let x=48000n;x<B;x+=10n){
 let X=x+10n<=B?x+10n:B,u=uFloor(x)-51n,d=u*u*E**3n-Hnum(X);
 if(d<=0n)throw Error("pointwise smoothed semiprime dominance");
 if(margin===null||d<margin){margin=d;where=x}n++;
}
const ce=(n,d)=>(n+d-1n)/d,IJ=1114286779543707121256672n;
// Only the immutable public D2 debit is used.
const gross=ce(cn*IJ,cd),pub=164266250329745342249321n;
const out={n,where:String(where),margin:String(margin),marginTicks:String(margin*T/E**5n),energyNum:String(cn),energyDen:String(cd),energyUpper:String(ce(cn*T,cd)),gross:String(gross),upper:String(gross-pub),gainFromPriorPublic:String(4971329160877585682788334n-(gross-pub))};
if(JSON.stringify(out)!==JSON.stringify({n:20199,where:"53860",margin:"105177685005337563393600000",marginTicks:"105177685005337563393",energyNum:"347864449393237",energyDen:"85188000000000",energyUpper:"4083491212297941024557450",gross:"4550180272246501144301512",upper:"4385914021916755802052191",gainFromPriorPublic:"585415138960829880736143"}))throw Error("actual H-majorant exact replay");
console.log(JSON.stringify(out));

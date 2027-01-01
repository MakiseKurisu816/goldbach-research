// Directed composite-only enlarged exclusion on the fixed rough-.106 carrier.
// Imported outward constants: original fixed-floor semiprime giant certificate
// and scripts/verify_fixed_rough_rank24_double_tail_20270101.js.
const assert=require("node:assert/strict");
const H=100000,Q=10n**24n;
let maxi=Math.floor(1000*H/106),w=new Array(maxi+1);
for(let i=H;i<=2*H;i++)w[i]=Q;
for(let i=2*H;i<maxi;i++)w[i+1]=w[i]+w[i-H]/BigInt(i+1-H);
const all=w[maxi],I4=418843478571306214000000n,Zlo=5296787580819671408992443n,Zhi=5296787585233661061570925n,flo=996227408085954290684357n,F2hi=1005307437765005477961751n,eglo=1781072416505970972338123n;
const psi=(all-Q-I4)*Q/Zhi;
const ceil=(x,y)=>(x+y-1n)/y;
const ir=(n,d=1n)=>[n*Q/d,ceil(n*Q,d)];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const mul=(a,b)=>[a[0]*b[0]/Q,ceil(a[1]*b[1],Q)];
const scl=(a,n,d=1n)=>[a[0]*n/d,ceil(a[1]*n,d)];
function lg(n,d=1n){
 if(n<d)throw Error("negative log");if(n===d)return[0n,0n];
 let z=ir(n-d,n+d),z2=mul(z,z),t=z,ans=[0n,0n];
 for(let i=0;i<120;i++){ans=add(ans,scl(t,2n,BigInt(2*i+1)));t=mul(t,z2);}
 return[ans[0],ans[1]+ceil(2n*t[1]*Q,241n*(Q-z2[1]))];
}
function credit(t){
 let phi=eglo*106n*lg(49999n*(1000n-t),50001n*t)[0]/(1000n*Q);
 let margin=flo*(phi+psi)/Q-F2hi;
 if(margin<0n)return 0n;
 return margin*(Zlo*Zlo/Q)/Q;
}
let base=credit(106n),layer=0n;for(let j=107n;j<=240n;j++)layer+=credit(j);
let weighted=base*212n/1000n+layer*2n/1000n;
assert.equal(maxi,943396);
assert.equal(all,5296765440337820146549882n);
assert.equal(psi,732127142983296417599407n);
assert.equal(base,3509518228405260814765366n);
assert.equal(layer,129814734862815499262826112n);
assert.equal(weighted,1003647334147546291255909n);
console.log(JSON.stringify({maxi,all:String(all),psi:String(psi),base:String(base),layer:String(layer),weighted:String(weighted),den:String(Q)}));

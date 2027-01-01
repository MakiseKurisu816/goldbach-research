// Directed fixed rough-.106 double-tail upper for actual semiprime/rank-four debit.
// Source sieve constants are the outward receipts of
// papers/gpt-zl-fixed-rough-semiprime-giant-frechet-rank-four-debit-20270101/certificate.js.
const assert=require("node:assert/strict");
const H=1000,lo=106,S=10n**18n,Q=10n**24n,F=[1n,1n,2n,6n,24n],E=[1n,4n,1n];
let hist=Array(H+1).fill(0n),cnt=0,weighted=0n,mass=0n;
for(let d=1;d<4;d++){
 function rec(ix,left,min){
 if(ix.length===3){
 if(left<min||left>=H)return;let x=ix.concat(left),v=4*Math.max(0,Math.min(x[0]+1,H/2-x[3]));cnt++;if(v<=0)return;
 let rep=1n,c=1;for(let j=1;j<4;j++)if(x[j]===x[j-1])c++;else{rep*=F[c];c=1}rep*=F[c];
 let num=S*BigInt(H)*E[d-1],den=F[3]*rep*x.reduce((s,i)=>s*BigInt(i),1n);let hi=(num+den-1n)/den;hist[v]+=hi;mass+=hi;weighted+=(hi*BigInt(v)+BigInt(H)-1n)/BigInt(H);return;}
 for(let i=min;i<=Math.floor(left/(4-ix.length));i++)rec(ix.concat(i),left-i,i);
 }rec([],H-d,lo);
}
let tails=Array(H+1).fill(0n);for(let i=H;i>=1;i--)tails[i]=hist[i]+(tails[i+1]??0n);tails[0]=tails[1];
assert.equal(cnt,4043760);assert.equal(mass,418843478571306214n);assert.equal(weighted,168551092850272066n);
const ceil=(x,y)=>(x+y-1n)/y;
const ir=(n,d=1n)=>[n*Q/d,ceil(n*Q,d)];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const mul=(a,b)=>[a[0]*b[0]/Q,ceil(a[1]*b[1],Q)];
const scl=(a,n,d=1n)=>[a[0]*n/d,ceil(a[1]*n,d)];
function lg(n,d=1n){
 if(n<d)throw Error("Negative logarithm");if(n===d)return[0n,0n];
 let z=ir(n-d,n+d),z2=mul(z,z),t=z,ans=[0n,0n];
 for(let i=0;i<120;i++){ans=add(ans,scl(t,2n,BigInt(2*i+1)));t=mul(t,z2);}
 return[ans[0],ans[1]+ceil(2n*t[1]*Q,241n*(Q-z2[1]))];
}
// Shared cumulative upper for integral_3^s log(v-2)/(v-1) dv.
let cum=Array(5001).fill(0n);for(let i=3000;i<5000;i++)cum[i+1]=cum[i]+ceil(lg(BigInt(i+1-2000),1000n)[1],BigInt(i-1000));
// Fixed carrier factor F(.499/.106) * e^(-gamma)/.106 from the outside directed verifier.
let Csrc=ceil(1003829511656497084009564n*5296787585233661061570925n,Q),sum=0n,plain=0n;
for(let i=0;i<H;i++){
 let t=BigInt(Math.max(212,i)); // threshold t/2000=max(.106,u/2)
 let A=t*100000n>=49999n*2000n?0n:ceil(lg(49999n*(2000n-t),50001n*t)[1],10n**6n);
 let j0=Number(ceil(998000n,t)),Ctail=ceil(2000n*(Q+cum[Math.max(3000,j0)]),499n);
 if(Ctail>Csrc)Ctail=Csrc;
 let a=ceil(A*Csrc,Q);
 for(let j=0;j<H;j++){
 let b=ceil(tails[j]*Ctail,Q);sum+=a<b?a:b;
 let c=ceil(tails[j]*Csrc,Q);plain+=a<c?a:c;
 }
}
let total=ceil(sum,BigInt(H*H));
assert.equal(Csrc,5317071695033302408500441n);
assert.equal(sum,694684924221046294866128n);
assert.equal(total,694684924221046295n);
assert.equal(ceil(plain,BigInt(H*H)),831337579475159517n);
assert.ok(total<694685n*S/1000000n);
console.log(JSON.stringify({cnt,mass:String(mass),weighted:String(weighted),Csrc:String(Csrc),sum:String(sum),total:String(total),den:String(S)}));

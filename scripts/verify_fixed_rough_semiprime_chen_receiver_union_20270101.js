// Fixed rough-.106 actual semiprime source Chen-type receiver union, directed arithmetic.
// Source sieve constants reused from papers/gpt-zl-fixed-rough-semiprime-giant-frechet-rank-four-debit-20270101/certificate.js.
const assert=require("node:assert/strict");
const Q=10n**24n,ceil=(x,y)=>(x+y-1n)/y,ir=(n,d=1n)=>[n*Q/d,ceil(n*Q,d)],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]/Q,ceil(a[1]*b[1],Q)],scl=(a,n,d=1n)=>[a[0]*n/d,ceil(a[1]*n,d)];
function lg(n,d=1n){
 if(n<d)throw Error("negative log");if(n===d)return[0n,0n];
 let z=ir(n-d,n+d),z2=mul(z,z),t=z,ans=[0n,0n];
 for(let i=0;i<120;i++){ans=add(ans,scl(t,2n,BigInt(2*i+1)));t=mul(t,z2);}
 return[ans[0],ans[1]+ceil(2n*t[1]*Q,241n*(Q-z2[1]))];
}
const H=30000n,li=3180n,di=14970n,egHi=1781072417990197986730442n,Zlo=5296787580819671408992443n,Zhi=5296787585233661061570925n,flo=996227408085954290684357n,Fhi=1003829511656497084009564n;
let Ju=0n,Tu=0n;
for(let i=li;i<H/3n;i++){
 let j=di-i-3n*li;if(j<0n)j=0n;
 // F upper <=2e^gamma/s_right * [1+(positive(s_left-3))²/4].
 Ju+=ceil(2n*egHi*li*(4n*li*li+j*j),(di-i-1n)*4n*li*li*i);
 // log numerator and denominator both bounded at the left endpoint.
 Tu+=ceil(lg(2n*H-3n*i,H)[1]*H,i*(H-i));
}
let Ia=lg(49999n*894n,50001n*106n),Ic=lg(50001n,49999n);
let A1=flo*Zlo/Q*Ia[0]/Q;
let A2=ceil(Zhi*Ia[1]*Ju,2n*Q*Q);
let A3=ceil(Fhi*Zhi*Tu,2n*Q*Q);
let col=ceil(Fhi*Zhi*Ic[1],Q*Q);
let low=A1-A2-A3-col;
assert.equal(Ju,1546394993001358196940840n);
assert.equal(Tu,456960306297614410392755n);
assert.equal(A1,11251344332486184514585520n);
assert.equal(A2,8732455267527053409498834n);
assert.equal(A3,1214845355184396853156121n);
assert.equal(col,212682867829689812689n);
assert.equal(low,1303831026906904562117876n);
assert.ok(low>1303n*Q/1000n);
console.log(JSON.stringify({Ju:String(Ju),Tu:String(Tu),A1:String(A1),A2:String(A2),A3:String(A3),col:String(col),low:String(low),den:String(Q)}));

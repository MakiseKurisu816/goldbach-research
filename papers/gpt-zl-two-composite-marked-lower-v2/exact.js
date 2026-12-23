// GPT and ZL. Exact directed replay, Node.js 18+.
// Output rows: D, t, I_B lower, rough lower rate, rough lower mass,
// angular rank4+5 upper, high-rank debit, net lower. Nonexponent figures scale by 10^24.


const E=100000n,Q=10n**24n,QB=10n**8n,ce=(a,b)=>(a+b-1n)/b;
const fac=n=>{let h=1n;for(let i=2n;i<=n;i++)h*=i;return h;};
const choose=(n,k)=>fac(n)/(fac(k)*fac(n-k));
function angular(T,r){
 const C=E-r*T,Cn=Number(C);
 if(C<=0n)return [0n,0,[]];
 const top=ce(QB*E,T), bound=top**r*(C+1n)**(r-1n);
 const nh=bound.toString(16).length,bits=BigInt(4*nh),base=(1n<<bits)-1n;
 let ar=[];
 for(let j=Cn;j>=0;j--)ar.push(ce(QB*E,T+BigInt(j)).toString(16).padStart(nh,"0"));
 const packed=BigInt("0x"+ar.join(""))**r;
 let z=0n,co=[];
 for(let k=1n;k<r;k++){
  if(k>C)break;
  let v=0n;
  for(let j=0n;j<=k;j++)v+=(j%2n===0n?1n:-1n)*choose(r,j)*(k-j)**(r-1n);
  const a=(packed>>(bits*(C-k)))&base;
  co.push([k.toString(),v.toString(),a.toString()]);
  z+=a*v;
 }
 return [ce(Q*z,fac(r)*fac(r-1n)*E**(r-1n)*QB**r),nh,co];
}



function lo(n,d){let u=0n;for(let j=1n;j<=121n;j+=2n)u+=2n*Q*n**j/(j*d**j);return u;}
function up(n,d){let u=0n;for(let j=1n;j<=121n;j+=2n)u+=ce(2n*Q*n**j,j*d**j);return u+ce(2n*Q*n**123n*d*d,123n*d**123n*(d*d-n*n));}
function full(T,sym){
 const baseD=D, XN=7n*baseD-E,XD=E;
 const kt=(2n*E*lo(XN-XD,XN+XD))/baseD-4n*up(7n*T-E,5n*T+E);
 const A=angular(T,4n)[0]+angular(T,5n)[0];
 let I=1348168n*Q/1000000n,tariff=3578n*Q/1000n;
 if(sym){
  const P=x=>12n*x**4n-24n*E*x**3n+14n*E**2n*x*x-2n*E**3n*x;
  I=Q*(P(E/2n)-P(T))/E**4n+2n*lo(E/2n-T,3n*E/2n-T);
 }
 const L=I*kt/Q,high=ce(tariff*A,Q);
 return [T,I,kt,L,A,high,L-3248120064534775706549911n-high].map(String)
}

let D;
for(const row of [[56240n,18930n,false],[56240n,18200n,true],[55570n,18880n,false],[55570n,18160n,true]]){
  D=row[0];
  console.log(D.toString(),...full(row[1],row[2]));
}

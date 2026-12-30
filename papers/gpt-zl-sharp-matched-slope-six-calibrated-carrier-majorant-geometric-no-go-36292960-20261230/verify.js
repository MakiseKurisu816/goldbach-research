// Exact directed simple quadrature for the true x,y,z≤.45 nongiant chamber.
const S=10n**30n,N=10000n;function cd(n,d){return (n+d-1n)/d}
function logBound(A,B){let a=A-B,b=A+B,ap=a,bp=b,l=0n,h=0n;
  for(let j=0n;j<22n;j++){let q=(2n*j+1n)*bp,p=2n*S*ap;l+=p/q;h+=cd(p,q);ap*=a*a;bp*=b*b;}
  h+=cd(2n*S*ap*b*b,45n*bp*(b*b-a*a));return[l,h]}
let J=0n,V=0n;for(let i=1000n;i<4500n;i++){let j=i+1n;
 const lo=logBound(4500n,5500n-i)[0],hi=logBound(4500n,5500n-j)[1];
 J+=2n*i*(N-2n*j)**2n*lo/((N-i)*N**3n);
 V+=cd(N*hi,3n*i*(N-i));}
const L=logBound(9n,2n)[1];
if(!(L<1505n*S/1000n && 2n*V< L/2n && J>183n*S/10000n))throw Error("m=.45");
const allowance=2n*J*S/L;const cost=36n*S+12n*allowance;
const verifiedUpper=36209220355693093169289792000000n;
const sufficient=35798176069596777086020880000000n;
if(cost<=verifiedUpper||cost<=sufficient)throw Error("no separation");
if(J!==18359792250064029862893486313n||V!==309836522932952600247313944377n||L!==1504077396779285952766320083183n||allowance!==24413361027003340736084386764n||cost!==36292960332324040088833012641168n)throw Error("directed ledger");
console.log(JSON.stringify({J:String(J),V:String(V),L:String(L),allowance:String(allowance),cost:String(cost),gap:String(cost-verifiedUpper),intervals:"3500"}));
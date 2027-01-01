// GPT and ZL. Directed rational WZS weighted Chen reserve.
// finite floor layers, angular mesh 1/100000, sieve delay mesh 1/100000.
// Ftilde=F/(2e^gamma), ftilde=f/(2e^gamma).
const H=100000,D=100000n,S=10n**24n,CAP=1300000;
const ceil=(a,b)=>(a+b-1n)/b;
const Ul=new Array(CAP+1),Uh=new Array(CAP+1),Vl=new Array(CAP+1),Vh=new Array(CAP+1);
for(let i=H;i<=CAP;i++){
 if(i<=3*H){Ul[i]=Uh[i]=S;}else{
  let j=i-H-1;Ul[i]=Ul[i-1]+Vl[j]/BigInt(j+1);Uh[i]=Uh[i-1]+ceil(Vh[j+1],BigInt(j));
 }
 if(i<=2*H){Vl[i]=Vh[i]=0n;}else{
  let j=i-H-1;Vl[i]=Vl[i-1]+Ul[j]/BigInt(j+1);Vh[i]=Vh[i-1]+ceil(Uh[j+1],BigInt(j));
 }
}
function F(n,d,upper){
 if(n<d)throw Error("bad s");
 let k=upper?Number(ceil(n*BigInt(H),d)):Number(n*BigInt(H)/d);
 if(k>CAP)throw Error("s overflow");
 return upper?ceil(Uh[k]*d,n):Ul[k]*d/n;
}
function logUpper(n,d){
 if(n<d)throw Error("bad log");
 if(n===d)return 0n;
 let x=ceil((n-d)*S,n+d),x2=ceil(x*x,S),p=x,total=0n;
 for(let k=1n;k<=59n;k+=2n){total+=ceil(2n*p,k);p=ceil(p*x2,S);}
 return total+ceil(2n*p*S,61n*(S-x2));
}
// Precompute all log Jacobian and positive root-gain cell bounds.
const Jr=new Array(33335).fill(0n),Gr=new Array(12741).fill(0n);
for(let i=33333n;i>=9000n;i--)Jr[Number(i)]=Jr[Number(i+1n)]+ceil(logUpper(2n*D-3n*i,D)*D,i*(D-i));
for(let i=4000n;i<12740n;i++){
 const r=i+1n,d=F(D-2n*i,2n*i,false)-F(D-r,2n*r,true);
 Gr[Number(r)]=Gr[Number(i)]+(d>0n?2n*d*D/(r*r):0n);
}
function get(Z){
 let R=4n*Vl[Number(D*BigInt(H)/(2n*Z))],U=0n,J=Jr[Number(Z)],G=Gr[Number(Z)];
 for(let i=Z;i*3n<D;i++){
  const r=i+1n;let f;
  if(128n*r<=25n*D)f=F(D-r,2n*Z,true);
  else if(224n*r<57n*D)f=F(57n*D-160n*r,64n*Z,true);
  else f=F(D-2n*r,2n*Z,true);
  U+=ceil(2n*f*D,Z*i);
 }
 const bill=ceil(3391366285n*J,2n*10n**9n);
 return R+G-ceil(U,2n)-bill;
}
const floors=[];for(let i=10000n;i<=12700n;i+=100n)floors.push(i);floors.push(12740n);
let capNumer=0n, sum=0n;
// Common denominator 9D^2, cap min(2z(1-z),2/9).
const capDenom=9n*D*D;
for(const z of floors){
 const net=get(z);
 if(net<=0n)throw Error("nonpositive layer");
 let cap=18n*z*(D-z);if(cap>2n*D*D)cap=2n*D*D;
 const credit=(cap-capNumer)*net/capDenom;sum+=credit;capNumer=cap;
 console.log(String(z)+" "+String(net)+" "+String(credit));
}
console.log("reserve "+sum+" scale "+S);
if(sum<=158n*S/1000n)throw Error("reserve too small");
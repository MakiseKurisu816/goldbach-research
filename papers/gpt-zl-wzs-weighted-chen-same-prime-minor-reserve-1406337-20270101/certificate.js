// GPT and ZL. Directed rational WZS weighted Chen reserve.
// z=1157/10000, angular mesh 1/100000, sieve delay mesh 1/100000.
// Ftilde=F/(2e^gamma), ftilde=f/(2e^gamma).
const H=100000,D=100000n,Z=11570n,S=10n**24n,CAP=1300000;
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
let R=4n*Vl[Number(D*BigInt(H)/(2n*Z))],U=0n,J=0n,G=0n;
for(let i=Z;i*3n<D;i++){
 const r=i+1n;
 let f;
 if(128n*r<=25n*D)f=F(D-r,2n*Z,true);
 else if(224n*r<57n*D)f=F(57n*D-160n*r,64n*Z,true);
 else f=F(D-2n*r,2n*Z,true);
 U+=ceil(2n*f*D,Z*i);
 J+=ceil(logUpper(2n*D-3n*i,D)*D,i*(D-i));
}
for(let i=4000n;i<Z;i++){
 const r=i+1n;
 const d=F(D-2n*i,2n*i,false)-F(D-r,2n*r,true);
 if(d>0n)G+=2n*d*D/(r*r);
}
const bill=ceil(3391366285n*J,2n*10n**9n);
const net=R+G-ceil(U,2n)-bill;
const reserve=2n*Z*(D-Z)*net/(D*D);
console.log([R,G,U,J,bill,net,reserve].map(String).join("\n"));
if(reserve<=1405n*S/10000n)throw Error("reserve too small");
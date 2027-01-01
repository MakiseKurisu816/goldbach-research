// GPT and ZL. Directed piecewise affine charge, exact rank-three and true rank-two correction.
// finite floor layers, angular mesh 1/100000, sieve delay mesh 1/100000.
// Ftilde=F/(2e^gamma), ftilde=f/(2e^gamma).
const H=100000,D=336000n,S=10n**24n,CAP=1300000;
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

// d=9/250, lambda=39/200, total=231/1000. u=21/200, b=163/500.
// The profile h(x) is given exactly in the note; h=0 above 1/3.
const A0=D*9n/100n,Z=D*21n/200n,A=D*129n/500n,B=D*29n/100n,Y=D/3n,
      lamL=39n*S/200n,lamH=ceil(39n*S,200n),dL=9n*S/250n,dH=ceil(9n*S,250n);
const mx=(a,b)=>a>b?a:b,mn=(a,b)=>a<b?a:b;
const div=(n,d,u)=>u?ceil(n,d):n/d;
// All h calls take the cell's piece, not the neighboring piece on a discontinuous wall.
function h(i,part,upper){
 if(part===0)return div(9n*S,500n,upper);
 if(part===1){ // d*C*(b-x), C=500/83, b=163/500
   return div(9n*S*(163n*D-500n*i),250n*83n*D,upper);
 }
 if(part===2){
   return mn(div(9n*S,500n,upper),div((231n*D*D-1000n*i*(D-i))*S,1000n*D*D,upper));
 }
 return 0n;
}
function part(i){return i<Z?3:i<A?0:i<B?1:i<Y?2:3}
function Qnum(i){if(i<A0)return 0n;if(i*200n<31n*D)return 2n;if(i*128n<25n*D)return 3n;if(i*125n<29n*D)return 4n;if(i*100n<29n*D)return 5n;return 7n;}
function Fmark(r){
 if(128n*r<=25n*D)return F(D-r,2n*Z,true);
 if(224n*r<57n*D)return F(57n*D-160n*r,64n*Z,true);
 return F(D-2n*r,2n*Z,true);
}
// Exact rank-envelope constants, in denominators 1000 and 10000.
if(3n*326n-1000n+105n!==83n || 500n*(4n*326n-1000n)<=83000n)throw Error('rank affine');
if(2n*500n*(326n-258n)>83000n)throw Error('middle cap');
if(79n*20750n<=162n*9000n)throw Error('last envelope');
const Q0=994099642933808350000000n;
if(Q0!==(520025515n*10n**9n-678273257n*473563690n)*S/(2n*10n**17n))throw Error("Q receipt");
if(D%3n||D%128n||D%224n||D%1000n)throw Error("walls");
const R=4n*Vl[Number(D*BigInt(H)/(2n*Z))];let G=0n,U=0n,J1=0n,J2=0n,E2=0n;
for(let i=D/25n;i<Z;i++){
 const r=i+1n,d=F(D-2n*i,2n*i,false)-F(D-r,2n*r,true);
 if(d>0n)G+=2n*d*D/(r*r);
}
for(let i=Z;i<Y;i++){
 const r=i+1n,p=part(i),hh=h(i,p,true),hl=h(r,p,false);
 if(hh<hl||hl<0n)throw Error("h");
 U+=ceil(2n*hh*Fmark(r)*D,S*Z*i);
 const c=mx(0n,dH-hl);
 J1+=ceil(c*logUpper(2n*D-3n*i,D)*D,S*i*(D-i));
}
// Direct nonnegative rank two correction measured on the literal numeric lesser angle.
for(let i=A0;i<D/2n;i++){
 const q=Qnum(i),p=part(i),hl=h(i+1n,p,false);
 const root=i>=Z?dH:0n;
 const ex=mx(0n,ceil(lamH*q,7n)+root-hl-(i*(D-i)*S/(D*D)));
 E2+=ceil(ex*D,i*(D-i));
}
// Two-short rank-three cell integral, x<=y; diagonal cells use exact half area.
// Every cell is wholly within one monotone h piece.
const cell=[],cuts=[Z,A,B,Y],STEP=84n;
for(let j=0;j<3;j++)for(let a=cuts[j];a<cuts[j+1];a+=STEP){
 const b=mn(a+STEP,cuts[j+1]);
 cell.push({a,b,p:j,l:h(b,j,false)});
}
for(let i=0;i<cell.length;i++){
 const x=cell[i];
 for(let j=0;j<=i;j++){
   const y=cell[j], c=mx(0n,dH-x.l-y.l);
   if(!c)continue;
   const num=c*(x.b-x.a)*(y.b-y.a)*D;
   const den=x.a*y.a*(D-x.b-y.b)*(i===j?2n:1n);
   if(den<=0n)throw Error("triangle");
   J2+=ceil(num,den);
 }
}
const posQ=lamL*Q0/S,posRoot=dL*(R+G)/S,K=3391366285n,Kden=10n**9n;
const sw=ceil(K*(J1+J2),Kden),rank2=ceil(K*E2,Kden);
const net=posQ+posRoot-U-sw-rank2;
console.log([R,G,posQ,posRoot,U,J1,J2,E2,sw,rank2,net].join("\n"));
console.log("scale "+S+" cells "+cell.length);
if(net<=2185n*S/10000n)throw Error("reserve too small");

// Directed WZS .254 rough prime-facing lower; pure rational.
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a;};
function F(p,q=1n){p=BigInt(p);q=BigInt(q);if(q<0n){p=-p;q=-q};let g=gcd(p,q);return [p/g,q/g];}
const add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),
 sub=(x,y)=>add(x,F(-y[0],y[1])),mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]),
 div=(x,y)=>mul(x,F(y[1],y[0])),P=(x,n)=>F(x[0]**BigInt(n),x[1]**BigInt(n));
function lg(x,n=80){
 if(x[0]<x[1])throw 'log ratio';
 const z=div(sub(x,F(1)),add(x,F(1))),z2=P(z,2);let p=z,s=F(0);
 for(let i=0;i<n;i++){s=add(s,div(mul(F(2),p),F(2*i+1)));p=mul(p,z2);}
 return [s,add(s,div(mul(F(2),p),mul(F(2*n+1),sub(F(1),z2))))];
}
const a=F(3,20),m=F(25,128),z=F(127,500),th=F(127,250),A=F(57,64),bad=F(2,125);
const ratio=(x,y,m,c)=>div(div(y,sub(m,mul(c,y))),div(x,sub(m,mul(c,x))));
let G1=sub(mul(div(F(2),th),lg(ratio(a,m,th,F(1)))[0]),mul(F(4),lg(ratio(a,m,F(1),F(1)))[1]));
let G2=sub(mul(div(F(2),th),lg(ratio(m,z,th,F(1)))[0]),mul(div(F(2),A),lg(ratio(m,z,A,F(5,2)))[1]));
const G=add(G1,G2),Dmin=sub(F(1,2),div(bad,F(2)));
const lossCoarse=div(mul(mul(F(6),sub(F(1),lg(F(2))[0])),bad),P(Dmin,2));
const lossFine=div(mul(mul(F(200),F(607699,10n**14n)),bad),P(Dmin,2));
const coarse=sub(G,lossCoarse),fine=sub(G,lossFine);
const S=10n**24n,lo=x=>x[0]*S/x[1],hi=x=>(x[0]*S+x[1]-1n)/x[1];
if(lo(coarse)<=4195n*S/10000n||lo(fine)<=5412045n*S/10000000n)throw 'target';
console.log('Scale',S);console.log('G1 lower',lo(G1));console.log('G2 lower',lo(G2));console.log('gain lower',lo(G));console.log('classical loss upper',hi(lossCoarse));console.log('WZS D10 loss upper',hi(lossFine));console.log('classical net lower',lo(coarse));console.log('WZS net lower',lo(fine));

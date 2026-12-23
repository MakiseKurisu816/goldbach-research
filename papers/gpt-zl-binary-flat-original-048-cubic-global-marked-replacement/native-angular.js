
"use strict";
const T=10n**26n,E=1000000n,U=249825n,A=200000n;
const c=(a,b)=>(a+b-1n)/b;
function logs(a,b){
 const p=a-b,q=a+b,p2=p*p,q2=q*q;
 let x=p,y=q,L=0n,H=0n;
 if(a<b)throw Error("log");
 for(let j=0n;j<32n;j++){
  L+=2n*T*x/((2n*j+1n)*y);H+=c(2n*T*x,(2n*j+1n)*y);
  x*=p2;y*=q2;
 }
 H+=c(2n*T*x*q2,65n*y*(q2-p2));
 return [L,H];
}
function P2(x){return T*(12n*x**4n-24n*E*x**3n+14n*E*E*x*x-2n*E**3n*x)/E**4n;}
const L20=logs(E-A,E-U), i2=P2(U)-P2(A)+L20[1]+1n;
function P3(x){return T*(-10n*x*E**3n+75n*x*x*E*E-180n*x*x*x*E+135n*x**4n)/E**4n;}
const d=logs(U,A)[1];
let r=0n;
for(let x=A;x<U;x+=5n){
 const X=x+5n<U?x+5n:U;
 r+=(X-x)*logs(E-X-U,U)[0]/(E-X);
}
const i3=P3(U)-P3(A)+c(d*d,2n*T)-r+1n;
const sum=i2+i3,R1=3391366285n,cap=c(sum*R1,1000000000n);

const lower=17767779075004998170269781n*10n-cap;
const complete=lower-10035194212820027139494060n*10n;
const q=[i2,i3,r,cap,lower,complete].map(String);
if(q.join(",")!=="12376148039904998825915892,10297053269219139478839514,4773063017628472602236754,76893130492781465526424540,100784660257268516176273270,432718129068244781332670")throw Error("complete prime-opposed native D+ signed outside replay");
console.log(JSON.stringify(q));

"use strict";
// Exact rank-six bare first-excluded-five rows, with short quadratic sign certified.
const E=1000000,step=2000,d=249980,eta=5,b=48000,cut=111200,base=555200,epsN=2n,epsD=5n,P=1000000000n,S=10n**26n;
const Q=2496n,A=Array(d+eta+1).fill(0),B=Array(d+eta+1).fill(0),M=5n*BigInt(d)**2n,dd=BigInt(d);
const up=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function num(t){if(t>=d)return 0n;let x=BigInt(t);return (dd-x)*(5n*dd-2n*x);}
for(let t=0;t<A.length;t++){A[t]=Number(up(num(t-eta)*P,M));B[t]=Number(num(t+eta)*P/(M+2n*BigInt(eta)**2n));}
const caps=new Map();
function cap(x,X){const key=x+X;if(caps.has(key))return caps.get(key);
 const val=t=>[(BigInt(E+t))*Q/2n,(32n*BigInt(E)-34n*BigInt(t))*(Q/39n),57n*BigInt(E)*(Q/64n)-3n*BigInt(t)*Q/2n];
 let a=val(x),b=val(X),l=597400n*Q,h=l;for(let j=0;j<3;j++){l=min(l,min(a[j],b[j])-100n*Q);h=min(h,max(a[j],b[j])-100n*Q);}
 if(x<cut&&X>cut){l=min(l,BigInt(base)*Q);h=max(h,BigInt(base)*Q);}else if(X<=cut){l=BigInt(base)*Q;h=l;}
 const out=[Number(l/Q),Number(up(h,Q))];caps.set(key,out);return out;
}
const lo=[],hi=[],sumL=new Int32Array(32),sumH=new Int32Array(32),pc=new Int8Array(32);
for(let m=1;m<32;m++)pc[m]=1-pc[m&(m-1)];
let count=0,cert=0,mass=0n;
function work(j){
 if(j===3){let [d0]=cap(lo[0],hi[0]);if(3*hi[0]>=d0||hi[0]+hi[1]+3*hi[2]>=d0)return;}
 if(j<5){let m=j?lo[j-1]:198000;for(let x=b+(4-j)*step;x+step<=m;x+=step){lo[j]=x;hi[j]=x+step;work(j+1);}return;}
 let [_,d1]=cap(lo[0],hi[0]),a=lo.reduce((p,x)=>p+x,0);if(a+2*lo[4]<=d1)return;
 count++;
 let AL=Number(P),AH=Number(P);
 for(let m=1;m<32;m++){let q=m&-m,i=31-Math.clz32(q),p=m^q;
  let l=sumL[p]+lo[i],h=sumH[p]+hi[i]+1;sumL[m]=l;sumH[m]=h;
  const U=l<A.length?A[l]:0,L=h<B.length?B[h]:0;
  if(pc[m]){AL-=U;AH-=L;}else{AL+=L;AH+=U;}}
 if(AL < -Number(P)||AH > Number(P))return;
 const den=hi.reduce((p,x)=>p*BigInt(x),BigInt(E-a));
 mass+=S*BigInt(E)*BigInt(step)**5n/den;cert++;
}
work(0);
const c=343985746893970736861722553n,previous=213238716125047847346870747n,total=previous+mass;
const final=(2n*c*total-c*c)/S;
if(count!==1783975||cert!==1783975||mass!==1452136025914003252054311n||final!==293749921907004137390742207n)throw Error("exact five-prefix/direct square receipt mismatch");
console.log(JSON.stringify({count,cert,mass:String(mass),total:String(total),squareAdded:String(2n*c*mass/S),final:String(final)}));

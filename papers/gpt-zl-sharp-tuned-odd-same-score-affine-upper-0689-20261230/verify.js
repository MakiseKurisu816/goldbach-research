"use strict";
// Directed ordinary rank-three positive intensity on the actual nongiant carrier.
const Q=5000,q=BigInt(Q),S=10n**24n,up=(a,b)=>(a+b-1n)/b,T=[689n],ret=T.map(()=>0n),ct=T.map(()=>0);
for(let i=Math.floor(Q/3);i<Q;i++){
 let j0=Math.floor((Q-i-1)/2),j1=Math.min(i+1,Q-i);
 let a0=BigInt(i),rnum=a0*(q-a0),rden=q*(q+3n*a0);
 if(i>=Math.ceil(Q/3)&&2n*1000n*rden<=3n*675n*(rden-rnum))continue;
 for(let j=j0;j<j1;j++){
  if(i+1<j||i+2*j+3<Q||i+j>Q)continue;
  let a=BigInt(i+1),b=BigInt(j+1),c=BigInt(Q-i-j);
  let R=a*b*c,D=q*(a*b+a*c+b*c);if(9n*R>D){R=1n;D=9n}
  let d=D-R;if(d<=0n)throw Error("ratio");
  for(let k=0;k<T.length;k++){let num=2000n*D-3n*T[k]*d;if(num>0n){ret[k]+=up(S*num,1000n*d*q*q);ct[k]++}}
 }
}

// The actual soft Selberg f_t polynomial, eta=2499/10000, directed at 1e30.
const X=10n**30n, W=X/S, A=2499n,B=10000n,FD=1000n,kmax=40n;
const fact=[1n];for(let i=1n;i<=100n;i++)fact.push(fact[Number(i-1n)]*i);
const fac=a=>fact[Number(a)];
const tail=up(X*A*3n**41n*84n,B*2n**41n*fac(41n)*81n);
if(tail!==1n)throw Error("tail");
const g3=638473151731298153732414n,n3=244183798729816994221328n,
 k5=1409342510572611165046924n,kh=1411633249756655865124082n,ih=19933340493632937479615n;
const results=[];
for(let z=0;z<T.length;z++){
 const t=T[z], a=6n*t,b=24n*t-12000n;
 let gg=0n;
 for(let k=0n;k<=kmax;k++)for(let j=0n;j<=k;j++){
  const r=k+j+1n;
  const N=X*a**(k-j)*b**j*A**r,D=FD**k*B**r*fac(j)*fac(k-j)*fac(r);
  gg+=((k+j)%2n===0n)?N/D:-up(N,D);
 }
 gg-=tail;
 if(gg<=0n)throw Error("Selberg denominator");
 const kg=up(X*X,gg),pos=(ih+ret[z])*W, neg=2n*pos+(2n*t-1000n)*X/1000n;
 const k3=up(g3*(5000n-12n*(750n-t)),5000n)+up(n3*(1000n-12n*(750n-t)),1000n);
 const squareUpper=(12000n+8n*t)*X/1000n+up(kg*neg,X);
 const loss=8n*up((ih+ret[z])*(kh+k5+k3),S)*W;
 const need=(8000n+16n*t)*X/1000n-loss,gap=squareUpper-need;
 results.push({t:String(t),rank3:String(ret[z]),cells:ct[z],gg:String(gg),kg:String(kg),k3:String(k3),pos:String(pos),neg:String(neg),squareUpper:String(squareUpper),loss:String(loss),need:String(need),gap:String(gap)});
}
const expected={t:"689",rank3:"5938398368519224048194",cells:1594675,gg:"150342651405704329894553163074",kg:"6651472424159055418973896740989",k3:"610441940377427058477305",pos:"25871738862152161527809000000",neg:"429743477724304323055618000000",squareUpper:"20370426891545421508289169230558",loss:"710213941437201536613752000000",need:"18313786058562798463386248000000",gap:"2056640832982623044902921230558"};
for(const key in expected)if(results[0][key]!==expected[key])throw Error(key);
console.log(JSON.stringify(results));
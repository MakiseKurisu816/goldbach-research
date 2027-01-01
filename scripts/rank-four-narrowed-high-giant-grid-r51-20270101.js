"use strict";
const Q=10n**24n,D=57600;let I=0n,J=0n,n=0;
for(let i=25*D/192;6*i<=D;i++)for(let j=17*D/64;3*j<=D-i;j++){
 if(9*(j+1)<2*D+3*i||j+1<i)continue;
 const R=j+1-i;if(R<=0)continue;
 let den=2n*BigInt(D)*BigInt(i)*BigInt(j),denJ=BigInt(i)*BigInt(j); I+=(Q*BigInt(R)+den-1n)/den;J+=(Q+denJ-1n)/denJ;n++;
}
if(n!==1473501||I!==765730868441763810615n||J!==11274522813893932811099n)throw Error("rank4 narrowed grid receipt");console.log(D,n,I.toString(),J.toString());

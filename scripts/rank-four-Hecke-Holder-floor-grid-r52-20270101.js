"use strict";
const D=57600,Q=10n**24n;let I=0n,J=0n,n=0;
for(let i=19*D/128;6*i<=D;i++)for(let j=313*D/1152;3*j<=D-i;j++){
 if(9*(j+1)<2*D+3*i||j+1<i)continue;
 const R=j+1-i;if(R<=0)continue;
 const den=2n*BigInt(D)*BigInt(i)*BigInt(j),denJ=BigInt(i)*BigInt(j);
 I+=(Q*BigInt(R)+den-1n)/den;J+=(Q+denJ-1n)/denJ;n++;
}
if(n!==369251||I!==160077602159590087338n||J!==2595236038867279460215n)throw Error("R52 narrowed grid receipt");
console.log(D,n,I.toString(),J.toString());

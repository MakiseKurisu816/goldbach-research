"use strict";
const D=12000,Q=10n**24n;
let I=0n,J=0n,count=0;
for(let i=D/12;i<D/4;i++)for(let j=23*D/100;j<D/3;j++){
 if(j+1<i||3*j>D-i||112*(i+j)>55*D||(8883*(j+1)<1950*D+1297*i&&213*(j+1)<50*D+7*i)||128*(j+1)<25*D+32*i||13*(j+1)<2*D+7*i||34*i>7*D)continue;
 let R=Math.min(25*D,112*(j+1-i),112*D-224*(i+j),55*D-224*i);
 if(R<=0)continue;
 let d=224n*BigInt(D)*BigInt(i)*BigInt(j),d2=BigInt(i)*BigInt(j);
 I+=(Q*BigInt(R)+d-1n)/d;J+=(Q+d2-1n)/d2;count++;
}
if(I!==11655353977766340754493n||J!==163293780964515727349695n||count!==752249)throw Error("rank4 receipt");console.log("rank4",count,I.toString(),J.toString());
I=0n;J=0n;count=0;
for(let i=D/12;68*i<=7*D;i++)for(let j=i;34*(i+j)<=7*D;j++){
 let R=D-4*(i+j),d=6n*BigInt(D)*BigInt(i)*BigInt(j),d2=BigInt(i)*BigInt(j);
 I+=(Q*BigInt(R)+d-1n)/d;J+=(Q+d2-1n)/d2;count++;
}
if(I!==1635669953867873059915n||J!==42203644193736022812736n||count!==55696)throw Error("rank5 receipt");console.log("rank5",count,I.toString(),J.toString());
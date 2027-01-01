"use strict";
// Directed grid enclosure, with exact integer cell tests and BigInt sums.
const q=10n**24n;
for(const D of [1200,12000]){
  let I=0n,A=0n,count=0;
  for(let i=D/12;i<D/4;i++)for(let j=Math.floor(23*D/100);j<D/3;j++){
    if(j+1<i||3*j>D-i||112*(i+j)>55*D||(8883*(j+1)<1950*D+1297*i&&213*(j+1)<50*D+7*i))continue;
    const R=Math.min(25*D,112*(j+1-i),112*D-224*(i+j),55*D-224*i);
    if(R<=0)continue;
    const d=224n*BigInt(D)*BigInt(i)*BigInt(j),d2=BigInt(i)*BigInt(j);
    I+=(q*BigInt(R)+d-1n)/d; A+=(q+d2-1n)/d2; count++;
  }
  const expected=D===1200?[9401,12510446533659973378862n]:[915970,12146032492890331630188n];
  if(count!==expected[0]||I!==expected[1])throw Error("grid receipt mismatch");
  console.log(D,count,I.toString(),A.toString());
}

// Optional tighter projected domain using the exact old chart failure.
{
 const D=12000;let count=0,I=0n,J=0n;
 for(let i=D/12;i<D/4;i++)for(let j=23*D/100;j<D/3;j++){
  if(j+1<i||3*j>D-i||112*(i+j)>55*D||(8883*(j+1)<1950*D+1297*i&&213*(j+1)<50*D+7*i)||128*(j+1)<25*D+32*i)continue;
  let R=Math.min(25*D,112*(j+1-i),112*D-224*(i+j),55*D-224*i);
  if(R<=0)continue;
  let d=224n*BigInt(D)*BigInt(i)*BigInt(j),d2=BigInt(i)*BigInt(j);
  I+=(q*BigInt(R)+d-1n)/d;J+=(q+d2-1n)/d2;count++;
 }
 if(count!==859795||I!==12055216319509219442195n||J!==178297587335584577297392n)throw Error("projected grid receipt");
 console.log("projected",count,I.toString(),J.toString());
}

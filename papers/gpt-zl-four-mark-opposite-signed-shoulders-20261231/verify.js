'use strict';
// GPT and ZL. Each accepted unit cube is disjoint and contributes at least
// 1000/((a+1)(b+1)(j+1)kmax); all decimals were scaled by 1000.
const D=10n**22n; let number=0, floor=0n, band=0n;
for (let a=143; a<212; ++a)
for (let b=31; b<a; ++b)
for (let j=31; j<b; ++j) {
  const kmin=499-(a+b+j+3), kmax=501-(a+b+j);
  if (kmin<=30 || kmax>=j ||
      a+1+2*(b+1)>570 || a+1+b+1+2*(j+1)>570 ||
      501+kmax>570) continue;
  ++number;
  band += 1000000n*D/(BigInt(a+1)*BigInt(b+1)*BigInt(j+1)*BigInt(kmax)**2n);
  floor += 1000n*D/(BigInt(a+1)*BigInt(b+1)*BigInt(j+1)*BigInt(kmax));
}
if(number!==56252 || band!==65905066355830852454159n || floor!==3536737301875307250226n) throw Error("receipt mismatch");
console.log(number, floor.toString()+"/"+D.toString(), band.toString()+"/"+D.toString());
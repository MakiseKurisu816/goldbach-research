"use strict";
for (const [p,q] of [[929n,1000n],[92908n,100000n],[929081n,1000000n]]) {
  let fac=1n; for (let i=1n;i<=16n;i++) fac*=i;
  let den=fac*q**16n, P=0n, fi=1n;
  for (let j=0n;j<=16n;j++) {
    if (j) fi*=j;
    P+=(j%2n?-1n:1n)*(fac/fi)*p**j*q**(16n-j);
  }
  let n=(4n*q-3n*p)*den-(4n*q-p)*P;
  console.log((n*10n**24n/(p*den)).toString());
}

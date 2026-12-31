// Exact directed lower for the magnitude of the true signed prime-facing giant bank.
"use strict";
const gcd=(a,b)=>b?gcd(b,a%b):a;
// Integral area=(.003)(.0012)/2=.0000018. Plateau length=.001.
// Max xy=.043*.072, max translated z=.389. Convert decimal units exactly.
const n=1800n,d=43n*72n*389n**2n,s=gcd(n,d);
if(n/s!==25n || d/s!==6506803n || n*10n**16n/d!==38421326110n)throw Error("directed margin");
if((1120n+3700n+400n)<=5010n || 3890n!==5010n-1120n)throw Error("support");
console.log(String(n/s)+"/"+String(d/s),String(n*10n**16n/d));

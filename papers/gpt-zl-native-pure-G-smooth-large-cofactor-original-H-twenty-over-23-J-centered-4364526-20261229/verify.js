"use strict";
const h=2047193930481378745697345n, hj=1482664013833624366242955n, j=862379030531895879072280n;
const pJ=1765779820857730481926023n, iJ=1111229173761679735399338n;
const pZ=3340543462117505273199098598622n, iZ=3211815197973306753877877816268n;
const S=10n**30n, bridge=10n**6n, d=529n;
const FFin=d*h+920n*hj+400n*j;
const PFnum=23n*(pZ-iZ)-3n*(pJ-iJ)*bridge;
const n=-d*S+46n*PFnum+bridge*FFin;
const D=1000000n*10869000000000000n*23n*337561n;
const Gn=D-2n*988596n*(D/1000000n)-6n*966676081560000n*(D/(23n*10869000000000000n))+250000n*(D/337561n);
function gcd(a,b){return b?gcd(b,a%b):a<0n?-a:a;}
const g=gcd(Gn,D);
function need(a,b){if(a!==b)throw Error(a+" != "+b);}
need(FFin/d,5277822484242612712752979n);
need(PFnum/23n,43352092783844074122087956267n);
need(n/d,4364526669810300860997155317070n);
need(Gn/g,-91342966007464979n);need(D/g,351607757112500000n);
for(const [k,x] of [["FF floor @1e24",FFin/d],["PF excess floor @1e30",PFnum/23n],["center floor @1e30",n/d],["G numerator",Gn/g],["G denominator",D/g]])console.log(k,x.toString());
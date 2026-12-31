"use strict";
const cN=9n,cD=25n;
if(!(15n*cN**5n*1000000n*100n < 57n*499n**2n*cD**4n*(cD-cN)))throw Error("prefactor");
// log(50/9)<103/60, since exp(103/60)>50/9 by truncation from below.
let num=1n,den=1n,pow=1n;for(let j=1n;j<=10n;j++){num=num*60n*j+(pow*=103n);den*=60n*j;}
if(!(9n*num>50n*den))throw Error("exponential lower");
// Strict preceding bound gives a strict exponent even though rational endpoint equals .022.
if(1000n*(25n*60n-9n*163n)!==22n*25n*60n)throw Error("rate");
console.log("c=9/25; coefficient < 57/100; decay exponent > 22/1000; rank floor(c log(1/delta)).");
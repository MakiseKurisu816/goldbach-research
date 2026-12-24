"use strict";
// Tick scale 1e7 for angular inputs, 1e14 after squaring.
const C=10n**7n;
const sq=(l,u)=>u<=0n?[u*u,l*l]:l>=0n?[l*l,u*u]:[0n,l*l>u*u?l*l:u*u];
const [a,b]=sq(-9852790n,-9842170n),[c,d]=sq(-16629090n,-16628730n);
const [e,f]=sq(9986799n,9997441n),[g,h]=sq(9967889n,9968271n);
const lower=a-d-f+g,upper=b-c-e+h;
if(lower!==-180248339351360n||upper!==-179806918165760n||lower<=-1803n*C*C/1000n||upper>=-1798n*C*C/1000n)throw Error("abstract angular obstruction");
console.log([lower,upper].map(String).join(","));

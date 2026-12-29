"use strict";
const D=1000000n, X=518400n, l=37000n;
const B=[4n*(2n*X-D-l),8n*X+6n*X-8n*D-2n*l,6n*(2n*X-D-l),6n*(2n*X-D)-2n*X,4n*X+11n*X-8n*D+6n*l];
if(B.some(t=>t>=0n))throw Error("nonnegative wall");
const exact=[-800n,-816400n,-1200n,-816000n,-2000n];
if(B.some((t,i)=>t!==exact[i]))throw Error("wrong exact ticks");
if(2n*X+X>=2n*D || 518300n + 100n!==X)throw Error("physical reserves");
console.log(JSON.stringify({strideCap:"0.518300", enlargedCap:"0.518400", amplifier:"0.037000", squaredErrorDenominator:String(4n*D), squaredErrorNumerators:B.map(String), trueDoubleFrequencyA2Margin:String(2n*D-3n*X), trialReserveTicks:"100"}));
"use strict";
const K=3391366285n,d=1000000n,l=174101n,scale=10n**30n;
const A=4849524938204518090331652n*10n**6n;
const IE=(173457071408615240120898n+15958142921829715385454n)*10n**6n;
const lo=1898517388953548023349698900000n,v=5211268700096899564938000000n;
const ceil=(a,b)=>a>=0n?(a+b-1n)/b:a/b;
const out={scale:scale.toString(),coeffG:(1018626n-l).toString(),scaleG:d.toString(),upper:(A+ceil(K*IE,1000000000n)+ceil(l*(v-lo),d)).toString()};
if(JSON.stringify(out)!==JSON.stringify({scale:"1000000000000000000000000000000",coeffG:"844525",scaleG:"1000000",upper:"5162274821108591867382168618693"})) throw Error("direct prime-facing consequence");
console.log(JSON.stringify(out));

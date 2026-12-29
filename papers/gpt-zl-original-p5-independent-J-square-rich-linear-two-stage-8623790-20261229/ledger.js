"use strict";
const Q=10n**24n, U_Q=13524000000000000000000000n;
const c=1941694039866339588512522n,tau=15311112742478026201266n,alpha=850000000000000000000000n,t=-70000000000000000000000n;
const IU=1111229173761679735399338n,K=1102587078587515501217273n;
const low=162824158266275515666674n,loEx=4516608234213935n;
const M1=[-2980963412366368510061n,-2909248882366050300743n], M2=[2604281484088300628112n,2855422997608819592221n], N7=[62411976941480482167985n,62428680439647224371406n];
const s8=[-4061402925023852493411n,-4008891869608593652741n], s82=[3148613973425968451969n,4025569004892485731914n], N8=[9571281609318494593441n,9574828299654711273441n];
const ce=(a,b)=>a>=0n?(a+b-1n)/b:a/b, fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
function root(n){if(n<0n)throw Error("negative root");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2)),y=(x+n/x)/2n;while(y<x){x=y;y=(x+n/x)/2n}return x*x===n?x:x+1n;}
const I7=ce(M1[1]+root(M2[1]*N7[1]),2n);
const I8=ce(s8[1]+root(s82[1]*N8[1]),2n);
const ex7=ce(M2[1]*Q*Q-2n*t*M1[1]*Q+t*t*N7[1],4n*(alpha-t)*Q);
const gross=fl(IU*K,Q);
const costs=[ce(c*(low+I7),Q),ce((U_Q-c)*(loEx+ex7),Q),ce(U_Q*I8,Q),ce(tau*alpha,Q)];
const cost=costs.reduce((a,b)=>a+b,0n),total=gross-cost;
const report={I7,I8,ex7,gross,main:costs[0],excess:costs[1],high:costs[2],terminal:costs[3],cost,total};
console.log(JSON.stringify(report,(_,x)=>typeof x==="bigint"?x.toString():x));
if(total!==862379030531895879072280n)throw Error("complete exact ledger");

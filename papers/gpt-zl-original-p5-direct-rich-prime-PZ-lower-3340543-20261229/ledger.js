"use strict";
const Q=10n**30n,L=10n**6n,up=(a,b)=>(a+b-1n)/b;
function T(s){let [p,t=""]=s.split(".");return BigInt(p.padStart(1,"0")+t.padEnd(30,"0"))}
const r2={I:"1088795771766281811514",straddle:45,active:54};
const I=48868736601004514742931n-1383366074599726411773n+BigInt(r2.I),eh=15214207541391486266590n,E=I+eh;
const debit=up(3391366285n*E*L,10n**9n),K=-3477056012528341146719060n*L+debit,lambda=42119n;
const Plo=T("1.9002512744844835050118956"),Vm=T(".005211268700096899564938");
const lo=lambda*(Plo-Vm)/L-K,ph=(lo+Plo-Vm)/2n;
const o={r2,I:String(I),Eh:String(eh),E:String(E),debit:String(debit),K:String(K),PZ:String(lo),PH:String(ph)};
const expected={"r2":{"I":"1088795771766281811514","straddle":45,"active":54},"I":"48574166298171070142672","Eh":"15214207541391486266590","E":"63788373839562556409262","debit":"216329740414468452954781808532","K":"-3260726272113872693764278191468","PZ":"3340543462117505273199098598622","PH":"2617791733950945939323028099311"};if(JSON.stringify(o)!==JSON.stringify(expected))throw Error("actual PZ and PH lower ledger");console.log(JSON.stringify(o));

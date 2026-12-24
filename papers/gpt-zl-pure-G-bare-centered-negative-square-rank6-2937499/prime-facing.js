"use strict";
const S=10n**32n,cL=343974439925762495678326330299199n,cU=343985746893970736861722552312576n,I=214690852150961850598925058n*10n**6n,K=3391366285n;
const rest=cU-S-I, upper=(K*rest+999999999n)/1000000000n;
const vp=cL-S-upper,vm=vp+S;
if(vp!==144624721571698419351275258305049n||vm!==244624721571698419351275258305049n)throw Error("exact sign receipts");
const f=x=>{let s=x.toString().padStart(33,"0");return s.slice(0,-32)+"."+s.slice(-32);};
console.log(JSON.stringify({remainderUpper:f(rest),primeRemainderUpper:f(upper),primePositiveLower:f(vp),primeNegativeAffineLower:f(vm)}));
// Directed consequences of the actual E_- bound. GPT and ZL.
const B=2531219895032600n,S=10n**15n;
const check=(en,ed,rn,rd)=>3n*B*((2n*B-S)*ed+8n*en*S)*rd*rd<ed*(4n*rn*S+2n*B*rd)**2n;
if(!check(3n,2n,1495422n,1000000n)||!check(4n,3n,1378344n,1000000n))throw Error("directed bound");
console.log("debit ceilings: 1495422, 1378344 at 1e-6");

// Exact joint positive-array Bessel constant, GPT and ZL.
const B=2531219895032600n,S=10n**15n;
const num=(1142n*B-1681n*S)*30n,den=900n*S*8n*41n;
const up=(num*10n**18n+den-1n)/den;
if(num<=0n||up!==122932227655206220n||num*10n**6n>=122933n*den)throw Error("joint debit check");
console.log("upper ticks",String(up),"scale",String(10n**18n));
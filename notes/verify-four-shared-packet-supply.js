// GPT and ZL. Directed replay for the true four-mark box.
const Q=10n**24n;
function loglo(n,d){if(n<d||d<=0n)throw Error("log");const x=n-d,y=n+d;let r=x,s=y,S=0n;
 for(let j=1n;j<=101n;j+=2n){S+=2n*Q*r/(j*s);r*=x*x;s*=y*y}return S;}
const F=200000000n*loglo(2617n,2490n)/(5167n*7119n);
const Pi=loglo(1155n,1151n)*loglo(220n,173n)*loglo(3n,1n)*loglo(8n,4n)/(Q**3n);
const Z=998n*F*Pi/(1000n*Q);
if(Z<=17138n*10n**16n)throw Error("strict threshold");
console.log([F,Pi,Z].map(String).join(' '));
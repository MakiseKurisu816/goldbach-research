"use strict";
const S=10n**24n;
const cd=(n,d)=>(n+d-1n)/d;
const sqrt=(n)=>{let l=0n,h=1n;while(h*h<n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m*m>=n)h=m;else l=m;}return n===0n?0n:h;};
const expHi=(n,d)=>{if(n<0n)throw Error('negative exponent');let z=S,p=1n,q=1n;for(let k=1n;k<=30n;k++){p*=n;q*=d*k;z+=S*p/q;}return cd(S*S,z);};
function rec([desc,cn,den,theta,noJ,approx,one]){
 if(approx){cn*=96n*96n;den*=95n*95n;}if(one)den*=2n;
 if(noJ){cn*=255n;den*=1000n;}
 let t=BigInt(theta),E=expHi(44n*(200000n-(noJ?972n:486n)*t),10000n*t);
 let bound=cd(sqrt(cd(cn*S*E,den)),2n);
 return [desc,theta,noJ?1:0,bound.toString(),cd(bound,10n**18n).toString()];
}
let out=[
["general 9 exact",5219082n,1000000n,119,0,0,0],
["general 9 approx",5219082n,1000000n,118,0,1,0],
["general 9 approx",5219082n,1000000n,107,1,1,0],
["cube 9 exact",4803416n,1000000n,120,0,0,0],
["cube 9 approx",4803416n,1000000n,120,0,1,0],
["cube 9 approx",4803416n,1000000n,108,1,1,0],
["cube 32+ approx",15498959n*929n,3000000000n,120,0,1,0],
["cube 32+ approx",15498959n*929n,3000000000n,108,1,1,0],
["general one-sided 9 approx",5219082n,1000000n,130,0,1,1],
["general one-sided 9 approx",5219082n,1000000n,117,1,1,1],
["cube one-sided 9 approx",4803416n,1000000n,132,0,1,1],
["cube one-sided 9 approx",4803416n,1000000n,118,1,1,1],
].map(rec);const expected=[
["general 9 exact",119,0,"82474558915884246425113","82475"],
["general 9 approx",118,0,"80771695516861813760171","80772"],
["general 9 approx",107,1,"80983445792015910206727","80984"],
["cube 9 exact",120,0,"81598028202125728020658","81599"],
["cube 9 approx",120,0,"82456954814779683052455","82457"],
["cube 9 approx",108,1,"80706823292722625207857","80707"],
["cube 32+ approx",120,0,"82423430514075966199928","82424"],
["cube 32+ approx",108,1,"80674010538249887746807","80675"],
["general one-sided 9 approx",130,0,"80580056874266135840608","80581"],
["general one-sided 9 approx",117,1,"81380602215886070525883","81381"],
["cube one-sided 9 approx",132,0,"81372399286825997985934","81373"],
["cube one-sided 9 approx",118,1,"80600918683711412487304","80601"]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("receipt mismatch");
for(let r of out)console.log(r.join("\t"));
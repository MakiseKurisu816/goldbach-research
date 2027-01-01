"use strict";
const S=10n**24n, Q=3n*10n**6n, F=8n*10n**6n,G=7498959n;
const cd=(n,d)=>(n+d-1n)/d;
const sqrt=(n)=>{let l=0n,h=1n;while(h*h<n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m*m>=n)h=m;else l=m;}return n===0n?0n:h;};
const expHi=(n,d)=>{if(n<0n)throw Error('negative exponent');let z=S,p=1n,q=1n;for(let k=1n;k<=30n;k++){p*=n;q*=d*k;z+=S*p/q;}return cd(S*S,z);};
function C(m){let a=m*Q/F,b=m*Q/G,u=m*Q-a*F,v=m*Q-b*G;return [a*F*F+u*u+b*G*G+v*v,m*Q*Q];}
function rec(m,th,numJ){let t=BigInt(th),k=numJ?972n:486n;let E=expHi(44n*(200000n-k*t),10000n*t);let [cn,den]=C(m);if(numJ){cn*=255n;den*=1000n;}
let bound=cd(sqrt(cd(cn*S*E,den)),2n);
return [m.toString(),th,numJ?1:0,bound.toString(),cd(bound,10n**18n).toString()];}
let out=[];for(let x of [[2,123,0],[4,122,0],[8,119,0],[16,119,0],[2,111,1],[4,110,1],[8,108,1],[16,108,1]])out.push(rec(BigInt(x[0]),x[1],x[2]));
let expected=[
["2",123,0,"81428025439708475884006","81429"],
["4",122,0,"82434110067612492144093","82435"],
["8",119,0,"81056452783738260926576","81057"],
["16",119,0,"81308342569629819511372","81309"],
["2",111,1,"81365019771188055746764","81366"],
["4",110,1,"81819108659910574544391","81820"],
["8",108,1,"81818625269768560330624","81819"],
["16",108,1,"82072883571154262587400","82073"]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("receipt mismatch");
for(let r of out)console.log(r.join("\t"));
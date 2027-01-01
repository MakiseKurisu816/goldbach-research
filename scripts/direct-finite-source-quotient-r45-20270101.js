"use strict";
const S=10n**24n, Q=10n**6n, F=3n*Q,G=2611151n;
const cd=(n,d)=>(n+d-1n)/d;
const sqrt=(n)=>{let l=0n,h=1n;while(h*h<n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m*m>=n)h=m;else l=m;}return n===0n?0n:h;};
const expHi=(n,d)=>{if(n<0n)throw Error('negative exponent');let z=S,p=1n,q=1n;for(let k=1n;k<=30n;k++){p*=n;q*=d*k;z+=S*p/q;}return cd(S*S,z);};
function C(m){let a=m*Q/F,b=m*Q/G,u=m*Q-a*F,v=m*Q-b*G;return [a*F*F+u*u+b*G*G+v*v,m*Q*Q];}
function rec(m,th,numJ){let t=BigInt(th),k=numJ?972n:486n;let E=expHi(44n*(200000n-k*t),10000n*t);let [cn,den]=C(m);if(numJ){cn*=255n;den*=1000n;}
let bound=cd(sqrt(cd(cn*S*E,den)),2n);
return [m.toString(),th,numJ?1:0,bound.toString(),cd(bound,10n**18n).toString()];}
let out=[];for(let x of [[2,123,0],[4,120,0],[8,118,0],[16,118,0],[2,111,1],[4,109,1],[8,107,1],[16,107,1]])out.push(rec(BigInt(x[0]),x[1],x[2]));
const expected=[
["2",123,0,"81428025439708475884006","81429"],
["4",120,0,"80601029047764232194879","80602"],
["8",118,0,"80625484128227089884035","80626"],
["16",118,0,"81594912999260178361749","81595"],
["2",111,1,"81365019771188055746764","81366"],
["4",109,1,"81894756762966012553808","81895"],
["8",107,1,"80836851097056168031688","80837"],
["16",107,1,"81808821413194129022440","81809"]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("receipt mismatch");
for(let r of out)console.log(r.join("\t"));
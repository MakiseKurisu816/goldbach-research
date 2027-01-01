"use strict";
const S=10n**24n, Q=10n**6n;
const cd=(n,d)=>(n+d-1n)/d;
function check(b){if(!b)throw Error("directed check");}
let out=[];
for(let [m,c] of [[10n,4785n],[16n,4690n],[32n,4645n]]){
 let D=6000n*m*m,N=D-9870n;
 check(4626n*D*D<c*N*N); // 2*.2313/sinc²<c/1e4
 for(let G of [2611151n,2499653n]){
  let val=cd(S*c*G*96n*96n,10000n*Q*16n*95n*95n);
  out.push([m.toString(),G.toString(),val.toString(),cd(val,10n**18n).toString()]);
 }
}
let expected=[["10","2611151","79742381608421052631579","79743"],["10","2499653","76337325346038781163435","76338"],["16","2611151","78159199528421052631579","78160"],["16","2499653","74821746263933518005541","74822"],["32","2611151","77409271174736842105264","77410"],["32","2499653","74103840382936288088643","74104"]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("receipt mismatch");for(let r of out)console.log(r.join("\t"));
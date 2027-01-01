"use strict";
const check=(v,m)=>{if(!v)throw Error(m);};
function add([a,b],[c,d]){return [a*d+c*b,b*d];}
function mul([a,b],n,d=1n){return [a*n,b*d];}
function lt([a,b],[c,d]){return a*d<c*b;}
function series(xn,xd,kind,K){let z=[0n,1n],fact=1n;for(let j=0n;j<=K;j++){let M=2n*j+(kind===1?1n:0n);if(j===0n){fact=kind===1?1n:1n;}else fact*=(M-1n)*M;
z=add(z,[(j%2n?-1n:1n)*xn**M,xd**M*fact]);}return z;}
let cl=series(17n,10n,0,9n),cu=series(17n,10n,0,10n),sl=series(17n,10n,1,9n),su=series(17n,10n,1,10n);
let Hlo=add(mul(cl,9n,2n),mul(sl,10n,17n)),Hhi=add(mul(cu,9n,2n),mul(su,10n,17n));
check(lt([-36n,10000n],Hlo),"H lower");check(lt(Hhi,[36n,10000n]),"H upper");
// u*>1.7 (H_a condition follows), cos1.698 upper <−.126; cos decreases on (0,pi).
let cosleft=series(1698n,1000n,0,10n);check(lt(cosleft,[-126n,1000n]),"cos lower magnitude");
// cosh(.001) <= 1/(1−(.001)^2/2) < 1.000001.
check(lt([2000000n,1999999n],[1000001n,1000000n]),"cosh");

check(5n*100n<23n**2n,"distance exact");
// .0036 + 5*1.000001*.0023 < .0152
check(lt(add([36n,10000n],[5n*1000001n*23n,1000000n*10000n]),[152n,10000n]),"residual");
check(lt([152n*1000n,10000n*126n],[121n,1000n]),"ratio");
// general D_B<=56, cube-free D_B<=67
let rec1=[121n**2n*2n*56n,1000000n*20n],rec2=[121n**2n*5n*67n,1000000n*3n*20n];
check(lt(rec1,[82685n,1000000n]),"general tariff");
check(lt(rec2,[82685n,1000000n]),"cube tariff");
if(JSON.stringify([rec1.map(String),rec2.map(String)])!==JSON.stringify([["1639792","20000000"],["4904735","60000000"]]))throw Error("receipt mismatch");for(let r of [rec1,rec2])console.log(r.map(String).join("/"));
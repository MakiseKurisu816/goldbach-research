"use strict";
const check=(v,m)=>{if(!v)throw Error(m)};
function add([a,b],[c,d]){return [a*d+c*b,b*d];}
function mul([a,b],n,d=1n){return [a*n,b*d];}
function lt([a,b],[c,d]){return a*d<c*b;}
function series(xn,xd,kind,K){let z=[0n,1n],fact=1n;for(let j=0n;j<=K;j++){let M=2n*j+(kind===1?1n:0n);if(j===0n){fact=1n;}else fact*=(M-1n)*M;z=add(z,[(j%2n?-1n:1n)*xn**M,xd**M*fact]);}return z;}
function expSum(n,d,K){let z=[1n,1n],fact=1n;for(let i=1n;i<=K;i++){fact*=i;z=add(z,[n**i,d**i*fact]);}return z;}
function expUpper(n,d,K){let z=expSum(n,d,K),f=1n;for(let i=1n;i<=K+1n;i++)f*=i; // tail first * geometric ratio <=n/(d*(K+2))
let first=[n**(K+1n),d**(K+1n)*f],ratioDen=d*(K+2n);return add(z,mul(first,ratioDen,ratioDen-n));}
check(lt(series(168n,100n,0,10n),[-108n,1000n]),"cos1.68");
check(lt([-149n,1000n],series(172n,100n,0,9n)),"cos1.72");
check(lt([172n*574n,100n*1000n],series(172n,100n,1,9n)),"sinc1.72");
check(lt([1000n,193n],expSum(165n,100n,30n)),"e^-1.65");
check(lt(expUpper(35n,10n,30n),[100n,3n]),"e^-3.5");
check(lt([4401n,3599n],[123n,100n]),"CP"); // 2/(1−.401/4)−1=(4000+401)/(4000−401)
check(lt([2401n,1599n],[123n**2n,10000n]),"I bound");
check(lt([123n,50000n],[496n**2n,10000n**2n]),"sqrt");
let self=[2n*30n*108n*276n,1000n**3n],pmax=[2n*193n*149n,1000000n];
let pdebit=mul(pmax,496n,20000n),udebit=mul(pmax,123n,100000n);
let net=add(self,add(mul(pdebit,-1n),mul(udebit,-1n)));
check(lt([29n,100000n],net),"full net");
check(net[0]===582781160000000000000000000n && net[1]===2000000000000000000000000000000n,"exact net");console.log(net.map(String).join("/"));
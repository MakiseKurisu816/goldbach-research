"use strict";
const check=(v,m)=>{if(!v)throw Error(m);};
function add([a,b],[c,d]){return [a*d+c*b,b*d];}
function mul([a,b],n,d=1n){return [a*n,b*d];}
function lt([a,b],[c,d]){return a*d<c*b;}
function series(xn,xd,kind,K){let z=[0n,1n],fact=1n;for(let j=0n;j<=K;j++){let M=2n*j+(kind===1?1n:0n);if(j>0n)fact*=(M-1n)*M;z=add(z,[(j%2n?-1n:1n)*xn**M,xd**M*fact]);}return z;}
function expSum(n,d,K){let z=[1n,1n],fact=1n;for(let i=1n;i<=K;i++){fact*=i;z=add(z,[n**i,d**i*fact]);}return z;}
function expUpper(n,d,K){let z=expSum(n,d,K),f=1n;for(let i=1n;i<=K+1n;i++)f*=i;let ratioDen=d*(K+2n);return add(z,mul([n**(K+1n),d**(K+1n)*f],ratioDen,ratioDen-n));}
check(lt([1n,999n],[101n,100000n]),"gap epsilon");
check(lt(series(165n,100n,0,10n),[-791n,10000n]),"cos lower s");
check(lt([-991n,10000n],series(167n,100n,0,9n)),"cos upper s");
check(lt([995n,1000n],series(167n,100n,1,9n)),"sin lower");
let central=add(mul([-991n,10000n],31416n*100n-167n*10000n,2n*167n*10000n),[995n*100n,1000n*334n]);
check(lt([2542n,10000n],central),"central integral");
check(lt([2n*10000n*167n-31415n*100n,10000n*167n],[119n,1000n]),"outer length");
let W=add([2542n,10000n],add([-119n*991n,1000n*10000n],[-(2n*101n*100000n+101n**2n),100000n**2n]));
check(lt([24n,100n],W),"product W");
check(lt([10000n,184n],expSum(4n,1n,40n)),"e^-4 upper");
check(lt(expUpper(82n,10n,40n),[1000000n,274n]),"e^-8.2");
check(lt([4401n,3599n],[123n,100n]),"CP");check(lt([2401n,1599n],[123n**2n,10000n]),"I squared");
check(lt([123n,1000000n],[111n**2n,10000n**2n]),"sqrt");
let m=4n;
let self=[274n*m*m*78n*(240n*m-101n),2n*1000000n*1000n*1000n];
let pmax=[184n*101n*m,10000000n];
let res=mul(pmax,11100n+123n,2n*1000000n);
let net=add(self,mul(res,-1n));
check(lt([105n,1000000n],net),"net positive");
console.log('strict rational net above .000105');
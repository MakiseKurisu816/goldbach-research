/* All output ticks are outward at 10^30, except the exact reference h. */
const S=10n**60n,U=10n**30n;
function ceil(n,d){return n>=0n?(n+d-1n)/d:n/d}
function floor(n,d){return n>=0n?n/d:-ceil(-n,d)}
function assert(q,msg){if(!q)throw Error(msg)}
function at(q){let lo=0n,hi=0n,p=q;for(let k=0n;k<128n;k++){let d=(2n*k+1n)*p;if(k%2n===0n){lo+=S/d;hi+=ceil(S,d)}else{lo-=ceil(S,d);hi-=S/d}p*=q*q}
hi+=ceil(S,257n*p);return [lo,hi]}
const a=at(5n),b=at(239n), pl=16n*a[0]-4n*b[1],pu=16n*a[1]-4n*b[0];
assert(3n*S<pl&&pl<pu&&pu<4n*S,"pi");
const dF=1620n*S**4n;
function numF(p){return 27n*p**4n-3750n*p*p*S*S+35035n*S**4n}
const low=numF(pu),high=numF(pl);
const c=12288n*30n**3n+27232n*30n**2n+44832n*30n+30800n;
assert(c===357660560n,"ordinary polynomial");
const dD=10n**39n,nD=c*10n**26n+800n,d=dD*dF;
const rL=dD*low-dF*nD,rU=dD*high+dF*nD;
const ticks=[
 floor(low*U,dF),ceil(high*U,dF),
 floor(rL*U,d),ceil(rU*U,d),
 floor(-6n*rU*U,d),ceil(-6n*rL*U,d)];
const h=368049439603286611170642918707n;
const beta=floor(6n*rL*U,d)-h;
const expected=["403721576440105546144782551271","403721576440105546144782551272","403685810384105546144782551271","403757342496105546144782551272","-2422544054976633276868695307628","-2422114862304633276868695307627"];assert(ticks.every((x,i)=>String(x)===expected[i]),"outward values");assert(beta===2054065422701346665698052388920n,"beta");console.log(JSON.stringify({ticks:ticks.map(String),beta:String(beta)}));
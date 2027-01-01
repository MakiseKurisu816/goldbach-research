"use strict";
const S=10n**24n,N=1000n;
const cd=(n,d)=>(n+d-1n)/d;
const sqrt=(n)=>{let l=0n,h=1n;while(h*h<n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m*m>=n)h=m;else l=m;}return n===0n?0n:h;};
const check=(v)=>{if(!v)throw Error("assert");};
const max=(...a)=>a.reduce((x,y)=>x>y?x:y);
function cap(tNum,tDen,theta){return [6n*tNum*1000n,3n*tNum*1000n-theta*tDen];}
function lom(n,d,order10){if(order10)return cd(n*S*10000n*100000n,d*31415n*98355n);
 check(n>=2n*d && n<5n*d/2n);
 let r=3n*d-n,L3=sqrt(cd((n*n+r*r-n*r)*S*S,9n*d*d));
 r=4n*d-n;let L4=sqrt(cd((n*n+r*r)*S*S,16n*d*d));
 r=5n*d-2n*n;let L5=sqrt(cd((1619n**2n*n*n+1000000n*r*r)*S*S,25n*1000000n*d*d));
 return max(L3,L4,L5,cd(n*S,3n*d));
}
function rec(theta,order10){let sum=0n,nUse=0;for(let i=0n;i<N;i++){
 let [qnum,qden]=cap(2n*N-i-1n,2n*N,theta);
 let a=sqrt(cd((qnum-qden)*S*S,qden));
 let L=lom(qnum,qden,order10);if(L>S)L=S;
 let val=a;
 if(3n*i*1000n>theta*2n*N){let [pnum,pden]=cap(i,2n*N,theta);let b=sqrt(cd((pnum-pden)*S*S,pden));let z=cd(L*b,S);if(z<val){val=z;nUse++;}}
 sum+=val;}
 let avg=cd(sum,N),tariff=cd(avg*avg,8n*S);
 return [theta.toString(),order10?10:3,avg.toString(),tariff.toString(),cd(tariff,10n**18n).toString(),nUse];}
check(5n*1000000n<2238n**2n); // sqrt5<2.238 gives 2cos(pi/5)<1.619.

function expHi(n,d){if(n<0n)throw Error("bad exponent");let z=S,p=1n,q=1n;for(let k=1n;k<=30n;k++){p*=n;q*=d*k;z+=S*p/q;}return cd(S*S,z);}
function source([theta,order10,noJ,cube]){let tt=cube? (3n*theta/4n+1n):(theta+1n);let u=BigInt(rec(tt,order10)[2]);let [n,d]=cap(1n,1n,tt);let P=sqrt(cd((n-d)*S*S,d));let R=P+u;let E=expHi(44n*(200000n-(noJ?972n:486n)*theta),10000n*theta);if(noJ)E=cd(E*255n,1000n);let v=cd(R*sqrt(E*S),2n*S);return [theta.toString(),tt.toString(),order10?10:3,noJ?1:0,cube?1:0,R.toString(),v.toString(),cd(v,10n**18n).toString()];}
let out=[[125n,1,0,0],[113n,1,1,0],[124n,0,0,0],[112n,0,1,0],[126n,1,0,1],[113n,1,1,1],[125n,0,0,1],[113n,0,1,1]].map(source);const expected=[["125","126",10,0,0,"1909751210531408175030781","82333747287478584601063","82334"],["113","114",10,1,0,"1889003380116757307708004","82434686388903158283745","82435"],["124","125",3,0,0,"1929552263024749681260083","80859169197580916326030","80860"],["112","113",3,1,0,"1911117957597139092054609","80550087175793313769567","80551"],["126","95",10,0,1,"1855274556878880920625221","82251144181085435203871","82252"],["113","85",10,1,1,"1837016862925390133013355","80166033888738339138471","80167"],["125","94",3,0,1,"1882536514747586283452065","81160459440970396874722","81161"],["113","85",3,1,1,"1869192365470030590245761","81570148613778614597808","81571"]];if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("receipt mismatch");for(let r of out)console.log(r.join("\t"));
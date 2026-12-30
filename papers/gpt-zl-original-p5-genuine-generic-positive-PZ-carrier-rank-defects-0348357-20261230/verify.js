
"use strict";const P=10n**24n,S=10n**20n,mu=1000000n,D=499800n,cN=3n,cD=25n,lN=47n,lD=400n;
const floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b);
const mn=(...a)=>a.reduce((x,y)=>x<y?x:y),mx=(...a)=>a.reduce((x,y)=>x>y?x:y);
function lnup(i){let n=BigInt(i);return ceil(S,n)-floor(S,2n*n*n)+ceil(S,3n*n**3n)-floor(S,4n*n**4n)+ceil(S,5n*n**5n);}
function logLower(a,b,K=60){a=BigInt(a);b=BigInt(b);let n=a-b,d=a+b,v=0n;for(let j=0;j<K;j++){let k=BigInt(2*j+1);v+=floor(2n*P*n**k,k*d**k)}return v}
function vcap(l,h,den){ // microtick downward at actual outward endpoints
return mn(floor(mu*(den+l),2n*den),floor(mu*(32n*den-34n*h),39n*den),floor(mu*(57n*den-96n*h),64n*den))-51n;
}
function rate(Rnum,Rden,xnum,xden){ // normalized upper: 2/R or 2/(3x)
if(Rnum<=0n||xnum<=0n)throw Error("invalid actual residual");
return mx(ceil(2n*P*Rden,Rnum),ceil(2n*P*xden,3n*xnum));
}
let lam=ceil(P*lN,lD);
if(!(5760n*cN**5n*(cD-5n*cN)*1000n*lD>lN*cD**6n*482n))throw Error("rank6");
if(!((5n*cN*cN+(cD-5n*cN)**2n)*1000000n<482n**2n*cD*cD))throw Error("rank6 variance");
let rank2=30n*cN*cN*cD**3n-100n*cN**3n*cD*cD+120n*cN**4n*cD-48n*cN**5n;
if(!(rank2*lD>lN*cD**5n))throw Error("rank2");
if(!(2880n*cN**4n*(cD-4n*cN)*lD>lN*cD**5n))throw Error("rank5");
// Nongiant rank3: min product c(.5-c)/2, max sumsq c²+(.5-c)²+.25.
let ngNum=60n*cN*(cD-2n*cN)*(cD*cD-(2n*cN)**2n-(cD-2n*cN)**2n);
let ngDen=16n*cD**4n;
if(!(ngNum*lD>lN*ngDen))throw Error("rank3 nongiant");

// Rank4 lower conditional on the true first-angle bin.
let q=512n,nb=Number(q),i0=Number(floor(cN*q,cD)),G=2n*q**5n,mins=Array(nb/4+2).fill(null),ct=0;
for(let i=i0;i<=nb/4;i++)for(let j=i;j<=(nb-i)/3;j++)for(let k=j;k<=(nb-i-j)/2;k++){
let l=nb-i-j-k;if(l<k)continue;let xs=[i,j,k,l].map(BigInt),s=0n;
for(let m=0;m<16;m++){let t=0n,r=0;for(let b=0;b<4;b++)if(m>>b&1){t+=xs[b];r++;}let v=q-2n*t;if(v<0n)continue;let z=5n*v**3n*q*q-3n*v**5n;s+=(r%2?1n:-1n)*z;}
if(mins[i]===null||s<mins[i])mins[i]=s;ct++;
}
let d4=0n,n4=0;
for(let j=i0;j<nb/4;j++){let i=BigInt(j),h=i+1n;
 let lower=floor(P*mn(mins[j],mins[j+1]),G)-ceil(120n*P,q*q);
 let def=mx(0n,lam-lower);if(!def)continue;
 let cap=vcap(i,h,q);
 if(cap<=D||2n*h*mu>=cap*q)cap=D;
 const rr=rate(cap*q-mu*h,mu*q,i,q);
 d4+=ceil(def*lnup(i)*rr,P*S);n4++;
}
// Rank3 giant defect, actual p<=q, true h<=.5.
let zq=2500n,NQ=Number(zq),ic=Number(cN*zq/cD),d3=0n,n3=0;
const logs=Array.from({length:NQ/2+2},(_,i)=>i?lnup(i):0n);
for(let ii=ic;ii<=NQ/4;ii++)for(let jj=ii;jj<=NQ/2-ii;jj++){
let i=BigInt(ii),j=BigInt(jj),h=i+j,H=h+2n,z=zq-H;
// true g= -1+4h-4h²+4xy; evaluate outward signs.
let gl=-zq*zq+4n*h*zq-4n*H*H+4n*i*j;
let gh=-zq*zq+4n*H*zq-4n*h*h+4n*(i+1n)*(j+1n);
let lower=floor(60n*i*j*z*mx(0n,gl,-gh)*P,zq**5n);
let def=mx(0n,lam-lower);if(!def)continue;
let cap=D,full=mx(2n*(j+1n),j+1n+2n*(i+1n)),a=vcap(i,i+1n,zq),b=vcap(j,j+1n,zq),ab=vcap(h,H,zq);
if(a*zq>full*mu&&a*zq>(i+1n+2n*(j+1n))*mu)cap=mx(cap,a);
if(b*zq>full*mu&&b*zq>(j+1n+2n*(i+1n))*mu)cap=mx(cap,b);
if(ab*zq>full*mu)cap=mx(cap,ab);
const rr=rate(cap*zq-H*mu,mu*zq,i,zq),rep=i===j?2n:1n;
d3+=ceil(def*logs[ii]*logs[jj]*rr,P*S*S*rep);n3++;
}
// Actual rank7 and rank8 positive subset upper: EKR for triples with threshold (1-(r-6)c)/2.
const tq=2000n,iq=Number(tq*cN/cD),max=Number(44n*tq/100n),dp=Array(max+1).fill(0n);
let a0=dp.slice();a0[0]=1n;
for(let k=1;k<=3;k++){let a=dp.slice();for(let j=(k-1)*iq;j<=max-iq;j++){if(!a0[j])continue;for(let i=iq;i+j<=max;i++)a[i+j]+=a0[j]*lnup(i);}a0=a;}
let dt=0n,trec=[];
for(let r of [7,8]){
let T=Number((cD-BigInt(r-6)*cN)*tq/(2n*cD)),lamS=r===7?20n:35n;
let u=0n;for(let j=3*iq;j<=T;j++){u+=a0[j]*rate(D*tq-BigInt(j+3)*mu,tq*mu,cN,cD);}
let val=ceil(u,6n*lamS*S**3n);dt+=ceil(lam*val,P);trec.push(String(val));
}
// f_1(4)/c = log3/(2c), true ordinary D/c>4.
if(!(D*cD>4n*mu*cN))throw Error("ordinary index");
let rate0=floor(logLower(3,1)*cD,2n*cN),gross=floor(lam*rate0,P);
let net=gross-d3-d4-dt;
if(net!==348357260110258535828328n)throw Error('unexpected directed rate');
console.log(JSON.stringify({ct,n3,n4,rank4min:String(mn(...mins.slice(i0,nb/4+1))),rank4Den:String(G),
 rate0:String(rate0),gross:String(gross),d3:String(d3),d4:String(d4),tail:trec,dt:String(dt),net:String(net)}));

"use strict";
// Verify fixed-threshold complete actual Z-only carrier. Counts at 1e24.
const ordinary=(function(){"use strict";
// Directed ordinary F/f from the same actual product-sieve recurrence.
const J=96000,S=10n**20n,bi=BigInt;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const RR=up(5n*S,12n*bi(J)**3n), OO=up(S,6n*bi(J)**3n);
let a0=[],a1=[],o0=[],o1=[],b0=S,b1=S;
for(let i=0;i<=750000;i++){
 if(i<=J){a0[i]=a1[i]=S}else{
 let aa=a0[i-J-1]*bi(J)/bi(i-1),ab=a0[i-J]*bi(J)/bi(i),
     ba=up(a1[i-J-1]*bi(J),bi(i-1)),bb=up(a1[i-J]*bi(J),bi(i));
 a0[i]=max(0n,a0[i-1]-up(ba+bb,2n*bi(J))-RR);
 a1[i]=min(S,a1[i-1]-(aa+ab)/(2n*bi(J))+RR);
 }
 if(i<J){o0[i]=o1[i]=0n}else{
 if(i>2*J){b0=max(S,b0+(o0[i-J-1]+o0[i-J])/(2n*bi(J))-OO);
 b1+=up(o1[i-J-1]+o1[i-J],2n*bi(J))+OO;}
 o0[i]=b0*bi(J)/bi(i);o1[i]=min(S,up(b1*bi(J),bi(i)));
 }
}
const f=j=>max(0n,o0[j]-up(a1[j-J]*bi(J),bi(j)));
const F=j=>min(S,o1[j]+up(a1[j-J]*bi(J),bi(j)));



const j0=Math.floor(499800*J/64000);if(j0!==749700)throw Error("physical index");return [f(j0),S];})();
const result=(function(CN,CD,LN,LD){
"use strict";const P=10n**24n,S=10n**20n,mu=1000000n,D=499800n,cN=CN,cD=CD,lN=LN,lD=LD;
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
let rank2=30n*cN*cN*cD**3n-100n*cN**3n*cD*cD+120n*cN**4n*cD-48n*cN**5n;
if(!(rank2*lD>lN*cD**5n))throw Error("rank2");
// Nongiant rank3: min product c(.5-c)/2, max sumsq c²+(.5-c)²+.25.
let ngNum=60n*cN*(cD-2n*cN)*(cD*cD-(2n*cN)**2n-(cD-2n*cN)**2n);
let ngDen=8n*cD**4n;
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
let gl=-zq*zq+4n*h*zq-4n*h*h+4n*i*j;
let gh=-zq*zq+4n*H*zq-4n*H*H+4n*(i+1n)*(j+1n);
let lower=floor(60n*i*j*z*mx(0n,gl,-gh)*P,zq**5n);
let def=mx(0n,lam-lower);if(!def)continue;
let cap=D,full=mx(2n*(j+1n),j+1n+2n*(i+1n)),a=vcap(i,i+1n,zq),b=vcap(j,j+1n,zq),ab=vcap(h,H,zq);
if(a*zq>full*mu&&a*zq>(i+1n+2n*(j+1n))*mu)cap=mx(cap,a);
if(b*zq>full*mu&&b*zq>(j+1n+2n*(i+1n))*mu)cap=mx(cap,b);
if(ab*zq>full*mu)cap=mx(cap,ab);
const rr=rate(cap*zq-H*mu,mu*zq,i,zq),rep=i===j?2n:1n;
d3+=ceil(def*logs[ii]*logs[jj]*rr,P*S*S*rep);n3++;
}


let d6=0n,n6=0, d5=0n,n5=0;
const qr=1000n,Q6=Number(qr),iflo=Number(floor(cN*qr,cD));
const lg6=Array.from({length:Q6/2+2},(_,j)=>j?lnup(j):0n);
for(let ii=iflo;ii<=Q6/6;ii++)for(let jj=ii;ii+5*jj<=Q6;jj++)for(let kk=jj;ii+jj+4*kk<=Q6;kk++){
 const i=BigInt(ii),j=BigInt(jj),k=BigInt(kk),iu=i+1n,ju=j+1n,ku=k+1n,o=qr-i-j-3n*k;
 const zmi=mx(k,qr-iu-ju-3n*ku), varu=iu*iu+ju*ju+3n*ku*ku+o*o;
 const N6=5760n*440n*i*j*k**3n*zmi*P,D6=qr**4n*(400n*varu+121n*qr*qr);
 const def=mx(0n,lam-floor(N6,D6));if(!def)continue;
 const R=D*qr-(i+j+k+3n)*mu,rr=rate(R,mu*qr,k,qr);
 const equ=i===j&&j===k?6n:i===j||j===k?2n:1n;
 d6+=ceil(def*lg6[ii]*lg6[jj]*lg6[kk]*rr,P*S**3n*equ);n6++;
}
for(let ii=ic;ii<=NQ/5;ii++)for(let jj=ii;ii+4*jj<=NQ;jj++){
 const i=BigInt(ii),j=BigInt(jj), zmi=mx(j,zq-(i+1n)-3n*(j+1n));
 const low=floor(2880n*P*i*j**3n*zmi,zq**5n);
 const de=mx(0n,lam-low);if(!de)continue;
 const rr=rate(D*zq-(i+j+2n)*mu,mu*zq,j,zq);
 d5+=ceil(de*logs[ii]*logs[jj]*rr,P*S*S*(i===j?2n:1n));n5++;
}
// Actual rank 7..floor(1/c), EKR for k=floor((r−1)/2).
const tq=2000n,iq=Number(floor(tq*cN,cD)),umax=Number(tq/2n),v=Array(umax+1).fill(0n);
const bern=(n,k)=>{let T=1n;for(let i=1;i<=k;i++)T=T*BigInt(n-i+1)/BigInt(i);return T;};
const fac=n=>bern(n,n)*Array.from({length:n},(_,i)=>BigInt(i+1)).reduce((a,b)=>a*b,1n);
const ps=[v.slice()];ps[0][0]=1n;
for(let j=1;j<=Math.floor((Number(cD/cN)-1)/2);j++){let pm=ps[j-1],a=v.slice();for(let w=(j-1)*iq;w<=umax-iq;w++){if(!pm[w])continue;for(let i=iq;i+w<=umax;i++)a[i+w]+=pm[w]*lnup(i);}ps.push(a);}
let dt=0n,trec=[];
for(let r=7;r<=Number(cD/cN);r++){
let k=Math.floor((r-1)/2), T=Number(floor((cD-BigInt(r-2*k)*cN)*tq,2n*cD)),lamS=bern(r-1,k);
let u=0n;for(let j=k*iq;j<=T;j++)u+=ps[k][j]*rate(D*tq-BigInt(j+k)*mu,tq*mu,cN,cD);
let val=ceil(u,fac(k)*lamS*S**BigInt(k));dt+=ceil(lam*val,P);trec.push(String(val));
}
// f_1(4)/c = log3/(2c), true ordinary D/c>4.
if(!(D*cD>4n*mu*cN))throw Error("ordinary index");
let rate0=floor(ordinary[0]*P*cD,ordinary[1]*cN),gross=floor(lam*rate0,P);
const prime=3391366285n*10n**15n,pdebit=ceil(lam*prime,P);let net=gross-pdebit-d3-d4-d5-d6-dt;

return {cn:String(cN),cd:String(cD),ln:String(lN),ld:String(lD),fTick:String(ordinary[0]),rk4min:String(mn(...mins.slice(i0,nb/4+1))),gain5:String(d5),net:String(net), gross:String(gross),pdebit:String(pdebit),d3:String(d3),d4:String(d4),d5:String(d5),npos5:n5,d6:String(d6),dt:String(dt),n3,n4,n6,ct,rate0:String(rate0)};
})(64n,1000n,60n,1000n);
const expected={net:"173125543058002360736741",gross:"526368072973256031065625",pdebit:"203481977100000000000000",d3:"108786633587808916977832",d4:"0",d5:"1238089411087694217627",d6:"7585017431030977796987",dt:"32150812385326081336438",n3:48517,n4:0,npos5:434,n6:26785,ct:408769,rate0:"8772801216220933851093750"};for(const k of Object.keys(expected))if(result[k]!==expected[k])throw Error("wrong "+k);console.log(JSON.stringify(result));
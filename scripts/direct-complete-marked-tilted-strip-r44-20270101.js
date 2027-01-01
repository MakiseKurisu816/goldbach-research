'use strict';
// R44 widened COMPLETE marked short strip via exact positive tilted mark convolution.
const S=10000n,Q=10n**80n,ceil=(a,b)=>(a+b-1n)/b;
const fc=[1n];for(let j=1n;j<=4999n;j++)fc.push(fc.at(-1)*j);
function expLowerRat(n,d,K=256){const D=d**BigInt(K)*fc[K];let N=0n,nn=1n;for(let j=0;j<=K;j++){N+=nn*d**BigInt(K-j)*fc[K]/fc[j];nn*=n;}return [N,D];}
function expUpper(n,d){ // at Q, terms through40 and geometric tail
 let a=0n,nn=1n,dd=1n;
 for(let j=0;j<=40;j++){a+=ceil(Q*nn,dd*fc[j]);nn*=n;dd*=d;}
 if(n>=42n*d)throw Error('exp tail');
 return a+ceil(Q*nn*42n*d,dd*fc[41]*(42n*d-n));
}
function logCertified(B,ln,ld){const [p,q]=expLowerRat(ln,ld,40);if(2n*p<=B*q)throw Error('log upper');}
function tilt(B,tau,ln,ld,E,M){ // b=B/S, marker min a=2/S, c=4950/S
 const a=2n,c=4950n,d0=5000n-c,z=tau*B;
 logCertified(B,ln,ld);
 let L=ceil(Q*ln,ld);
 for(let j=1;j<=40;j++)L+=ceil(Q*z**BigInt(j),S**BigInt(j)*BigInt(j)*fc[j]);
 if(z>=42n*S)throw Error('tilt series tail');
 L+=ceil(Q*z**41n*42n*S,S**41n*41n*fc[41]*(42n*S-z));
 if(L>=E*Q)throw Error('tilt lambda upper');
 const v1=expUpper(tau*a,S),v2=expUpper(tau*B,S);
 if(v1*S>M*a*Q||v2*S>M*B*Q)throw Error('tilt sup density');
 // g_xi(v-s) first region governed by d0=50 xi, q=49.
 const gHigh=ceil(Q*B*S,2n*d0*fc[Number(d0-1n)]);
 // exp[-(tau*c/S−E)] upper via reciprocal of 256-term exact exp lower.
 const x=tau*c-E*S;if(x<=0n)throw Error('not damping');
 const [p,q]=expLowerRat(x,S,256);
 const gLow=ceil(Q*2n*M*q,E*p);
 const total=ceil((gHigh+gLow)*500n*3n*S,32n)+1n;
 if(Q*500n*3n*S*2n>=32n*fc[4999])throw Error('baseline tick');
 return {B:B.toString(),tau:tau.toString(),lambdaUpper:E.toString(),maxDensity:M.toString(),tiltedLambdaAudit:L.toString(),gHigh:gHigh.toString(),gLow:gLow.toString(),total:total.toString()};
}
const a=[tilt(200n,239n,4606n,1000n,37n,6000n),tilt(250n,182n,4829n,1000n,32n,6000n),tilt(300n,144n,5011n,1000n,28n,6000n),tilt(320n,133n,5076n,1000n,27n,6000n),tilt(350n,118n,5165n,1000n,25n,6000n)];
console.log("Q",Q.toString(),"complete tilted bounds",a);

const mant=[7441n,1040n,3212n,2838n,6957n],pow=[31n,20n,14n,12n,10n];
for(let j=0;j<a.length;j++){if(BigInt(a[j].total)>=mant[j]*10n**(80n-pow[j]))throw Error("tilt receipt");}

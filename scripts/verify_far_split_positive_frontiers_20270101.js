// Exact directed positive 5-prime Rosser frontier using a real split-modulus bank.
"use strict";
const S=10n**24n,logs=new Map(),assert=(x,m)=>{if(!x)throw Error(m)};
for(let i=20;i<=164;i+=2){let n=2n,d=BigInt(2*i+2),s=0n;for(let k=0;k<18;k++){let j=BigInt(2*k+1);s+=2n*S*n**j/(j*d**j);}logs.set(i,s);}
let count=0,sum=0n;
for(let q=52;q<=90;q+=2)for(let d=20;d<=164;d+=2){
for(let c=d;c<=164;c+=2){
for(let b=c;b<=164;b+=2){
for(let a=b;a<=164;a+=2){
 let p=[a,b,c,d,q].sort((a,b)=>b-a),Z=p[4]+2,E=Math.min(449-(a+b+c+d+8),3*Z);
 if(3*(p[0]+2)>=499||p[0]+p[1]+3*p[2]+10>=499||p.reduce((s,v)=>s+v,0)+2*p[4]<=500||E<=2*Z)continue;
 let h=logs.get(q),f=1n,k=0,old=-1;for(let x of [a,b,c,d]){h=h*logs.get(x)/S;if(x!==old){old=x;k=0}k++;f*=BigInt(k)}h/=f*BigInt(p.filter(x=>x>=52&&x<92).length);
 h=h*2000n*BigInt(E-2*Z)/(BigInt(E)*BigInt(E-Z));sum+=h;count++;
}}}}
console.log({count,sum:String(sum),scale:String(S)});
assert(count===321452,"grid5");assert(sum===3256064519497945911257n,"lower5");

let count3=0,sum3=0n;
for(let q=52;q<=90;q+=2)for(let b=20;b<=164;b+=2){for(let a=b;a<=164;a+=2){
 let p=[a,b,q].sort((a,b)=>b-a),Z=p[2]+2,E=Math.min(449-(a+b+4),3*Z);
 if(3*(p[0]+2)>=499||p.reduce((s,v)=>s+v,0)+2*p[2]<=500||E<=2*Z)continue;
 let h=logs.get(q)*logs.get(a)/S;h=h*logs.get(b)/S;if(a===b)h/=2n;h/=BigInt(p.filter(x=>x>=52&&x<92).length);
 h=h*2000n*BigInt(E-2*Z)/(BigInt(E)*BigInt(E-Z));sum3+=h;count3++;
}}
console.log({count3,sum3:String(sum3),combined:String(sum+sum3)});
assert(count3===1778,"grid3");assert(sum3===11949843510019697882536n,"lower3");assert((sum+sum3)*10000n>152n*S,"combined lower");

// Directed normalized linear-sieve Fbar,fbar recurrence for far hard-floor log tag comparison.
{const D=10000n,C=10n**15n,ceil=(a,b)=>(a+b-1n)/b;
let lF=[],uF=[],lf=[],uf=[],pLF=[0n],pUF=[0n],pLf=[0n],pUf=[0n];
for(let i=0;i<=46126;i++){
 let I=BigInt(i)+D;
 lF[i]=(2n*C*D+(i>=20000?pLf[i-10000]-pLf[10000]:0n))/(I+1n);
 uF[i]=ceil(2n*C*D+(i>=20000?pUf[i-9999]-pUf[10000]:0n),I);
 lf[i]=i>=10000?pLF[i-10000]/(I+1n):0n;
 uf[i]=i>=10000?ceil(pUF[i-9999],I):0n;
 pLF[i+1]=pLF[i]+lF[i];pUF[i+1]=pUF[i]+uF[i];pLf[i+1]=pLf[i]+lf[i];pUf[i+1]=pUf[i]+uf[i];
}
let rough=lf[46125]*1000n/80n,res=rough*910n/1000n;
let upper=0n,vals={};
for(let j=800;j<=4329;j++){
 let E=4490-j-1;
 // s=E/800, interval starts at floor(D*(s-1)).
 let term=E>=800?ceil(uF[Math.floor(10000*(E-800)/800)],800n):ceil(2n*C,BigInt(E));
 upper+=term;
 if([4299,4319,4329].includes(j))vals[j]={upper:String(upper),net:String(res-upper)};
}
console.log("sieve",String(lf[46125]),String(rough),String(res),vals);
assert(res-upper>0n,"positive .433 cutoff");
}

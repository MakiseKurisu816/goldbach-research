// Exact directed positive 5-prime Rosser frontier using a real split-modulus bank.
"use strict";
const S=10n**24n,logs=new Map(),assert=(x,m)=>{if(!x)throw Error(m)};
for(let i=20;i<=164;i+=2){let n=2n,d=BigInt(2*i+2),s=0n;for(let k=0;k<18;k++){let j=BigInt(2*k+1);s+=2n*S*n**j/(j*d**j);}logs.set(i,s);}
let count=0,sum=0n;
for(const q of [88,90])for(let d=20;d<=164;d+=2){if(d===88||d===90)continue;
for(let c=d;c<=164;c+=2){if(c===88||c===90)continue;
for(let b=c;b<=164;b+=2){if(b===88||b===90)continue;
for(let a=b;a<=164;a+=2){if(a===88||a===90)continue;
 let p=[a,b,c,d,q].sort((a,b)=>b-a),Z=p[4]+2,E=Math.min(449-(a+b+c+d+8),3*Z);
 if(3*(p[0]+2)>=499||p[0]+p[1]+3*p[2]+10>=499||p.reduce((s,v)=>s+v,0)+2*p[4]<=500||E<=2*Z)continue;
 let h=logs.get(q),f=1n,k=0,old=-1;for(let x of [a,b,c,d]){h=h*logs.get(x)/S;if(x!==old){old=x;k=0}k++;f*=BigInt(k)}h/=f;
 h=h*2000n*BigInt(E-2*Z)/(BigInt(E)*BigInt(E-Z));sum+=h;count++;
}}}}
console.log({count,sum:String(sum),scale:String(S)});
assert(count===54621,"grid");assert(sum*1000000n>1736n*S,"lower");

let count3=0,sum3=0n;
for(const q of [88,90])for(let b=20;b<=164;b+=2){if(b===88||b===90)continue;for(let a=b;a<=164;a+=2){if(a===88||a===90)continue;
 let p=[a,b,q].sort((a,b)=>b-a),Z=p[2]+2,E=Math.min(449-(a+b+4),3*Z);
 if(3*(p[0]+2)>=499||p.reduce((s,v)=>s+v,0)+2*p[2]<=500||E<=2*Z)continue;
 let h=logs.get(q)*logs.get(a)/S;h=h*logs.get(b)/S;if(a===b)h/=2n;
 h=h*2000n*BigInt(E-2*Z)/(BigInt(E)*BigInt(E-Z));sum3+=h;count3++;
}}
console.log({count3,sum3:String(sum3),combined:String(sum+sum3)});
assert(count3===492,"grid3");assert((sum+sum3)*100000n>548n*S,"combined lower");

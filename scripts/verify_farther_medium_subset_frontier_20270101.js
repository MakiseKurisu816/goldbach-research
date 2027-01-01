// Round 22 farther-slab selected-divisor prime majorant.
const edges=[65,115,165,215,265,315,365,415,450,481],lo=edges.slice(0,-1),hi=edges.slice(1);const terms=[["D",-6],["C",-24],["CD",3],["CC",12],["B",-24],["BD",3],["BC",12],["BB",12],["A",-36],["AD",6],["AC",24],["AB",24],["AA",36],["AAC",-16],["AAB",-16],["AAA",-36],["AAAA",72]];
const assert=(v,m)=>{if(!v)throw Error(m)},ceil=(a,b)=>(a+b-1n)/b;
let words=terms.map(([w,c])=>{let j=lo.map(()=>0);for(let ch of w)j[ch.charCodeAt(0)-65]++;assert(j.reduce((z,v,i)=>z+v*hi[i],0)<=481,"short support");return [j,c]});
function choose(n,k){if(k>n)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z;}
let cnt=0,min=Infinity;
function visit(k,L,H){if(k.length===lo.length){if(L===0||!(H>=1000||L<=519))return;cnt++;let s=36+words.reduce((z,[j,c])=>z+c*j.reduce((p,v,i)=>p*choose(k[i],v),1),0);if(s<min)min=s;assert(s>=0,"nonnegative");return}let i=k.length;for(let j=0;j*lo[i]+L<=1000;j++)visit([...k,j],L+j*lo[i],H+j*hi[i])}
visit([],0,0);console.log(cnt,min);assert(cnt===948&&min===0,"enumeration");
const C=10n**20n;function log(a,b){let n=BigInt(b-a),d=BigInt(b+a),l=0n,u=0n;for(let k=0;k<24;k++){let j=BigInt(2*k+1);l+=2n*C*n**j/(j*d**j);u+=ceil(2n*C*n**j,j*d**j)}let j=49n;u+=ceil(2n*C*n**j*d*d,j*d**j*(d*d-n*n));return [l,u]}
let logs=lo.map((v,i)=>log(v,hi[i])),sl=36n*C,su=36n*C,abs=36n*C;
for(let [j,c] of words){let l=C,u=C,f=1n;for(let i=0;i<j.length;i++)for(let k=1;k<=j[i];k++){l=l*logs[i][0]/C;u=ceil(u*logs[i][1],C);f*=BigInt(k)}l/=f;u=ceil(u,f);let a=BigInt(Math.abs(c));if(c<0){sl-=a*u;su-=a*l}else{sl+=a*l;su+=a*u}abs+=a*u}
console.log("harmonic /1e20",String(sl/36n),String(ceil(su,36n)),String(ceil(abs,36n)));
assert((561459n*su+282n*abs)*1000n*1000n<3526n*65n*1000000n*36n*C,"prime principal <3.526");

// Reproduce Buchstab enclosure on [7.9846,15.385].
{const S=1000000000n,B=1000n,lo=Array(15386).fill(0n),hi=Array(15386).fill(0n),pL=Array(15387).fill(0n),pU=Array(15387).fill(0n);let mn=10n**20n,mx=0n;
for(let j=1000;j<=15385;j++){let n=BigInt(j);if(j<2000){lo[j]=B*S/(n+1n);hi[j]=ceil(B*S,n)}else{lo[j]=(B*S+pL[j-1000])/(n+1n);hi[j]=ceil(B*S+pU[j-999],n)}pL[j+1]=pL[j]+lo[j];pU[j+1]=pU[j]+hi[j];if(j>=7984){if(lo[j]<mn)mn=lo[j];if(hi[j]>mx)mx=hi[j]}}
assert(mn>=561178850n&&mx<=561740573n,"Buchstab farther");
console.log("Buchstab farther",String(mn),String(mx));
}
// Directed positive Rosser stop at five actual selected primes.
{const S=10n**24n,L=new Map(),fact=n=>{let z=1n;while(n>1)z*=BigInt(n--);return z};
for(let i=42;i<=166;i+=2){let n=2n,d=BigInt(2*i+2),z=0n;for(let k=0;k<18;k++){let j=BigInt(2*k+1);z+=2n*S*n**j/(j*d**j)}L.set(i,z)}
let count=0,sum=0n;
for(let m=42;m<=56;m+=2)for(let d4=m+2;d4<=166;d4+=2)for(let c=d4;c<=166;c+=2)for(let b=c;b<=166;b+=2)for(let a=b;a<=166;a+=2){
 if(3*(a+2)>=507||a+b+3*c+10>=507||a+b+c+d4+3*m<=507)continue;
 let z=L.get(m),f=1n,arr=[a,b,c,d4],k=0,old=-1;
 for(let x of arr){z=z*L.get(x)/S;if(x!==old){old=x;k=0}k++;f*=BigInt(k)}
 z=z/f;z=z*530n/BigInt(m+2);sum+=z;count++;
}
console.log("frontier count",count,"sum",String(sum),"scale",String(S));
assert(count===623033&&sum>53299n*S/1000000n,"frontier bound");
}

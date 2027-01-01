// Round 22 farther-slab selected-divisor prime majorant.
const edges=[70,120,170,220,270,320,370,420,460,496],lo=edges.slice(0,-1),hi=edges.slice(1);const terms=[["D",-6],["C",-24],["CD",3],["CC",12],["B",-24],["BD",3],["BC",12],["BB",12],["A",-36],["AD",6],["AC",24],["AB",24],["AA",36],["AAC",-16],["AAB",-16],["AAA",-36],["AAAA",72]];
const assert=(v,m)=>{if(!v)throw Error(m)},ceil=(a,b)=>(a+b-1n)/b;
let words=terms.map(([w,c])=>{let j=lo.map(()=>0);for(let ch of w)j[ch.charCodeAt(0)-65]++;assert(j.reduce((z,v,i)=>z+v*hi[i],0)<=496,"short support");return [j,c]});
function choose(n,k){if(k>n)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z;}
let cnt=0,min=Infinity;
function visit(k,L,H){if(k.length===lo.length){if(L===0||!(H>=1000||L<=504))return;cnt++;let s=36+words.reduce((z,[j,c])=>z+c*j.reduce((p,v,i)=>p*choose(k[i],v),1),0);if(s<min)min=s;assert(s>=0,"nonnegative");return}let i=k.length;for(let j=0;j*lo[i]+L<=1000;j++)visit([...k,j],L+j*lo[i],H+j*hi[i])}
visit([],0,0);console.log(cnt,min);assert(cnt===826&&min===0,"enumeration");
const C=10n**20n;function log(a,b){let n=BigInt(b-a),d=BigInt(b+a),l=0n,u=0n;for(let k=0;k<24;k++){let j=BigInt(2*k+1);l+=2n*C*n**j/(j*d**j);u+=ceil(2n*C*n**j,j*d**j)}let j=49n;u+=ceil(2n*C*n**j*d*d,j*d**j*(d*d-n*n));return [l,u]}
let logs=lo.map((v,i)=>log(v,hi[i])),sl=36n*C,su=36n*C,abs=36n*C;
for(let [j,c] of words){let l=C,u=C,f=1n;for(let i=0;i<j.length;i++)for(let k=1;k<=j[i];k++){l=l*logs[i][0]/C;u=ceil(u*logs[i][1],C);f*=BigInt(k)}l/=f;u=ceil(u,f);let a=BigInt(Math.abs(c));if(c<0){sl-=a*u;su-=a*l}else{sl+=a*l;su+=a*u}abs+=a*u}
console.log("harmonic /1e20",String(sl/36n),String(ceil(su,36n)),String(ceil(abs,36n)));
assert((561459n*su+282n*abs)*1000n*1000n<3360n*70n*1000000n*36n*C,"prime principal <3.36");

// Directed Buchstab recurrence on the farther residual range.
{const S=1000000000n,B=1000n;
let l=Array(14289).fill(0n),u=Array(14289).fill(0n),pL=Array(14290).fill(0n),pU=Array(14290).fill(0n),mn=10n**20n,mx=0n;
for(let j=1000;j<=14287;j++){const J=BigInt(j);
 if(j<2000){l[j]=B*S/(J+1n);u[j]=ceil(B*S,J);}
 else{l[j]=(B*S+pL[j-1000])/(J+1n);u[j]=ceil(B*S+pU[j-999],J);}
 pL[j+1]=pL[j]+l[j];pU[j+1]=pU[j]+u[j];
 if(j>=7200){if(l[j]<mn)mn=l[j];if(u[j]>mx)mx=u[j];}
}
console.log("Buchstab",String(mn),String(mx));assert(mn>=561178850n&&mx<=561740573n,"Buchstab interval");
}

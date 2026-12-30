function factties(inds){let z=1,r=1;for(let i=1;i<inds.length;i++)if(inds[i]===inds[i-1]){r++;z*=r;}else r=1;return z;}
function iv(rad,ls){ls=ls.filter(x=>x>0);let k=ls.length;if(!k)return [1,1];
 let sum=ls.reduce((a,b)=>a+b,0),den=ls.reduce((a,b)=>a*b,1)*(k===3?6:k===2?2:1);
 function cdf(t){t+=sum/2;if(t<=0)return 0;if(t>=sum)return den;let out=0;
 for(let j=0;j<1<<k;j++){let a=t,b=0;for(let l=0;l<k;l++)if(j>>l&1){a-=ls[l];b^=1}if(a>0)out+=(b?-1:1)*a**k;}if(!Number.isSafeInteger(out)||out<0||out>den)throw Error('CDF');return out;}
 return [cdf(rad)-cdf(-rad),den];}
const Q=10n**24n,ka=15n,kb=100n;
for(let n of [2048]){
let N=BigInt(n),mass=0n,count=0,ct=0;
for(let i=0;i<n/4;i++)for(let j=i;j<n/3+1;j++)for(let k=j;k<n/2+1;k++){
 let wmin=n-i-j-k-3,wmax=n-i-j-k;
 if(wmax<k||wmax<n/4)break;if(wmin>n/2)continue;
 wmin=Math.max(wmin,k,n/4);wmax=Math.min(wmax,n/2);
 if(wmin>wmax)continue;ct++;
 // Symmetric unimodal averaging: true widths >= lower edges, and P(w)/w nonincreasing in w.
 let [num,den]=iv(2*wmin,[4*i,4*j,4*k]);
 let a=BigInt(n)*BigInt(num)-2n*BigInt(wmin)*BigInt(den);if(a<=0n)continue;
 let A=48n*a*kb-96n*ka*BigInt(wmin)*BigInt(den);if(A<=0n)continue;
 let f=BigInt(factties([i,j,k])),B=BigInt(wmin)*BigInt(den)*kb*f*N**3n;
 mass+=(Q*A+B-1n)/B;count++;
}
if(ct!==30307868||count!==12174069||mass!==8645806374831240820340n)throw Error('actual rank4 receipt');console.log(JSON.stringify({n,ct,count,mass:String(mass)}))
}

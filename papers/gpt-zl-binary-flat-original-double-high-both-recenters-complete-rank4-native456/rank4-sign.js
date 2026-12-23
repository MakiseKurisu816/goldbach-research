const D=10n**12n,S=10n**24n,a=157330000000n, cm=499749000000n,cp=499751000000n;
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,ce=(a,b)=>(a+b-1n)/b;
function C(x){const u=D-2n*x,p=5n*u**3n*D*D-3n*u**5n,q=2n*D**5n;return [p*S/q,ce(p*S,q)];}
const Al=x=>(S-C(x)[1])*D/(D-x);
const st=[[[a,a,a,a],[250000000000n,281000000000n,343000000000n,D-cm],0]];const target=6n*S/100n;
let nodes=0,yes=0,no=0,deep=0,low=S,high=-S,fail=0;
const partitions=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
while(st.length){
 const [L,H,d]=st.pop();nodes++;
 for(let t=0;t<3;t++){
  for(let j=0;j<3;j++)L[j+1]=max(L[j+1],L[j]);
  for(let j=2;j>=0;j--)H[j]=min(H[j],H[j+1]);
  for(let j=0;j<4;j++){
   H[j]=min(H[j],D-L.reduce((s,x,i)=>i===j?s:s+x,0n));
   L[j]=max(L[j],D-H.reduce((s,x,i)=>i===j?s:s+x,0n));
  }
 }
 if(L.some((x,i)=>x>H[i])){no++;continue;}
 let cap=-S+H.reduce((s,x)=>s+(x>cm?0n:C(x)[0]),0n);
 for(const pp of partitions){
   let c=0n;for(const [i,j] of pp)if(L[i]+L[j]<=cp){
     c=max(c,max(C(L[i]+L[j])[1],C(L[i])[1]+C(L[j])[1]-S));
   }cap-=c;
 }
 let up=-S+L.reduce((s,x)=>s+(x>cp?0n:C(x)[1]),0n);
 for(const pp of partitions){
   let c=0n;for(const [i,j] of pp)if(H[i]+H[j]<=cm){
     c=max(c,max(C(H[i]+H[j])[0],C(H[i])[0]+C(H[j])[0]-S));
   }up-=c;
 }
 if(cap>target && up<38n*S/100n){yes++;deep=Math.max(deep,d);low=min(low,cap);high=max(high,up);continue;}
 if(d>=42||nodes>=5000000)throw Error("Uncertified: "+[L,H,d,cap]);
 let k=H.reduce((i,h,j)=>h-L[j]>H[i]-L[i]?j:i,0),mid=(L[k]+H[k])/2n;
 if(mid<=L[k]||mid>=H[k])throw Error("Zero split");
 const hu=H.slice(),ll=L.slice();hu[k]=mid;ll[k]=mid;
 st.push([ll,H.slice(),d+1],[L.slice(),hu,d+1]);
}
console.log([nodes,yes,no,deep,low,high].map(String).join("\n"));

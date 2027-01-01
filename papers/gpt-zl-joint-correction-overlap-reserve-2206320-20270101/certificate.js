// GPT and ZL. Directed angular lower saving in one combined positive correction.
const M=3200n,S=10n**18n,OUT=10n**24n,MI=Number(M);
const bounds=[[21n,200n],[31n,200n],[25n,128n],[29n,125n],[129n,500n],[29n,100n],[1n,3n],[1n,1n]];
const ceil=(a,b)=>(a+b-1n)/b;
const starts=[],ends=[],base=[];
for(let j=0;j+1<bounds.length;j++){
 const a=Number(ceil(bounds[j][0]*M,bounds[j][1])), b=Number(bounds[j+1][0]*M/bounds[j+1][1]);
 starts.push(a);ends.push(b);const arr=[];
 for(let i=a;i<b;i++)arr.push(S/BigInt(i+1));
 base.push({offset:a,v:arr});
}
const fact=[1n];for(let i=1;i<=11;i++)fact.push(fact[i-1]*BigInt(i));
const eu=[[1n]];
for(let n=1;n<=9;n++){
 let row=[];for(let m=0;m<n;m++)row.push(BigInt(m+1)*(eu[n-1]?.[m]??0n)+BigInt(n-m)*(m?eu[n-1]?.[m-1]??0n:0n));eu.push(row);
}
// k=2 uses Eulerian row n=1; n=0 initialization only.
const cache=new Map(),zero=new Array(base.length).fill(0);
cache.set(zero.join(","),{offset:0,v:[S]});
function conv(a,b){
 const off=a.offset+b.offset,len=Math.min(MI-off+1,a.v.length+b.v.length-1);
 if(len<=0)return {offset:off,v:[]};
 let out=new Array(len).fill(0n);
 for(let i=0;i<a.v.length&&i<len;i++)if(a.v[i])
  for(let j=0;j<b.v.length&&i+j<len;j++)out[i+j]+=a.v[i]*b.v[j];
 for(let i=0;i<len;i++)out[i]/=S;
 return {offset:off,v:out};
}
function get(v){
 const key=v.join(",");let o=cache.get(key);if(o)return o;
 let j=v.length-1;while(!v[j])j--;
 const w=v.slice();w[j]--;o=conv(get(w),base[j]);cache.set(key,o);return o;
}
function getMass(v,k){
 const C=get(v);let val=0n;
 for(let j=1;j<=k-1;j++)val+=(C.v[MI-j-C.offset]??0n)*eu[k-1][j-1];
 let denom=fact[k-1];for(let x of v)denom*=fact[x];
 return OUT*M*val/(S*denom);
}
const lam=39n*OUT/200n,d=9n*OUT/250n;
const hmin=[9n*OUT/500n,9n*OUT/500n,9n*OUT/500n,9n*OUT/500n,162n*OUT/20750n,79n*OUT/9000n,0n];
const dH=ceil(9n*OUT,250n);
let total=0n;
for(let k=4;k<=9;k++){
 let v=new Array(base.length).fill(0),sum=0n,nn=0;
 function walk(i,left){
  if(i===v.length-1){
   v[i]=left;let lo=0,hi=0;
   for(let j=0;j<v.length;j++){lo+=v[j]*starts[j];hi+=v[j]*ends[j]}
   if(lo>=MI||hi<=MI)return;
   const r=v[0],b=v[1],D=r+b,s=D+v[2],t=s+v[3]+v[4];
   const W=6+Number(r===0)-2*t-D-s+r*(D+s-r-1)+b*(b-1)/2;
   if(W<=0)return;
   let neg=-dH;for(let j=0;j<v.length;j++)neg+=BigInt(v[j])*hmin[j];
   if(neg<=0n)return;
   const pos=lam*BigInt(W)/7n,c=pos<neg?pos:neg;
   const mass=getMass(v,k);if(mass===0n)return;
   sum+=mass*c/OUT;nn++;
   return;
  }
  for(let j=0;j<=left;j++){v[i]=j;walk(i+1,left-j)}
 }
 walk(0,k);total+=sum;console.log(k.toString()+" "+nn.toString()+" "+sum.toString());
}
const gain=3391366285n*total/10n**9n,old=218519913362018587492557n;
console.log("saving "+total+" gain "+gain+" total "+(old+gain)+" cache "+cache.size);
if(gain<=1n*OUT/1000n)throw Error("saving below 0.001");

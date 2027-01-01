// Round 22: exact rank-2 and rank-4 density domination; see companion note.
// Exact directed partition-Mobius density certificate, 6 atoms.
const assert=(x,m)=>{if(!x)throw Error(m)};
const T=20000n,a=1730n,b=9480n,d=b-a;
const pos=x=>x>0n?x:0n;
function C(n,k){let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n-i+1)/BigInt(i);return c}
function Nu(l,L,H){if(l===1)return H<a||L>b?0n:1n;let z=0n;for(let j=0;j<=l;j++){let q=pos((j%2?L:H)-BigInt(l)*a-BigInt(j)*d)**BigInt(l-1);z+=(j%2?-1n:1n)*C(l,j)*q}return pos(z)}
let m2=0n,at=0n;
for(let i=a;i<T/2n;i++){let h=i+1n,s=0n;for(let l=1;l<=5;l++)s+=C(6,l)*Nu(l,i,h)*Nu(6-l,T-h,T-i);let v=s*h*(T-h);if(v>m2){m2=v;at=i}}
assert(m2*10000n<258n*T**6n,"rank 2");
console.log("rank2 max numerator",m2.toString(), "at",at.toString());
const A_num=(T-6n*a)**5n-6n*(T-5n*a-b)**5n;
assert(5000n*A_num*100000n>99628n*129n*T**5n,"exact prime uplift");
const A=Number(A_num)/Number(120n*T**5n);
const t=5000/129;assert(120*t*A>.99628,"prime uplift");
assert(720/6**6<129/5000,"rank6");
let nodes=0,maxU=0n;
function check(L,H){
 nodes++;
 for(let it=0;it<16;it++){
  let sl=L.reduce((x,y)=>x+y,0n),sh=H.reduce((x,y)=>x+y,0n);
  if(sl>T||sh<T)return;
  let change=false;
  for(let i=0;i<4;i++){
   let l=[L[i],T-sh+H[i],i?L[i-1]:a].reduce((x,y)=>x>y?x:y);
   let h=[H[i],T-sl+L[i],i<3?H[i+1]:T].reduce((x,y)=>x<y?x:y);
   if(l>h)return;if(l!==L[i]||h!==H[i])change=true;
   L[i]=l;H[i]=h;
  }
  if(!change)break;
 }
 let sa=0n,sb=0n;for(let i=0;i<4;i++){sa+=pos(H[i]-3n*a)**2n;for(let j=i+1;j<4;j++)sb+=pos(H[i]-2n*a)*pos(H[j]-2n*a)}
 let num=60n*H.reduce((x,y)=>x*y,1n)*(2n*sa+3n*sb);
 if(num*10000n<=258n*T**6n){if(num>maxU)maxU=num;return}
 let k=0;for(let i=1;i<4;i++)if(H[i]-L[i]>H[k]-L[k])k=i;
 assert(H[k]-L[k]>1n,"grid resolution inadequate");
 let m=(L[k]+H[k])/2n,H1=H.slice(),L2=L.slice();H1[k]=m;L2[k]=m;
 check(L.slice(),H1);check(L2,H.slice());
}
check(Array(4).fill(a),Array(4).fill(T-3n*a));
console.log("rank4",nodes,maxU.toString(),"prime uplift",120*t*A);

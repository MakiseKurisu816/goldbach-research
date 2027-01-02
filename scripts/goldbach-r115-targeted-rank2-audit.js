// R115 exact targeted giant sign and rational directed budget checks.
function* parts(D,k,min=1,p=[]){if(k===0){if(D===0)yield p;return;}if(k===1){if(D>=min)yield [...p,D];return;}for(let a=min;a*k<=D;a++)yield*parts(D-a,k-1,a,[...p,a]);}
function marker(D,q,small,H){let den=D-2*q,s=0n;for(let mask=0;mask<1<<small.length;mask++){let u=0,k=0;for(let i=0;i<small.length;i++)if(mask>>i&1){u+=small[i];k++}let v=den-2*u;if(v>0)s+=(k%2?-1n:1n)*BigInt(v)**BigInt(H);}return s;}
let count=0,bad=0,rank2=0,rank2bad=0;
for(let D of [101,201,401])for(let q=Math.floor((45*D+99)/100);q<=Math.floor(49*D/100);q++)for(let H of [8,12,16])for(let r=2;r<=8;r++){for(let t=(r===2?0:r-2);t<=Math.floor((D-2*q-1)/2);t++){if(r===2&&t!==0)break;for(const small of parts(t,r-2)){let s=marker(D,q,small,H);count++;if(s<0n)bad++;if(r===2){rank2++;if(s!==BigInt(D-2*q)**BigInt(H))rank2bad++;}}}}
function gcd(a,b){if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a;}
function R(a,b){let g=gcd(a,b);return[a/g,b/g];}
function add(x,y){return R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);}
function sub(x,y){return add(x,[-y[0],y[1]]);}
function mul(x,y){return R(x[0]*y[0],x[1]*y[1]);}
function div(x,y){return R(x[0]*y[1],x[1]*y[0]);}
function expMinusLower(h){let s=[1n,1n],t=[1n,1n];for(let j=1;j<=21;j++){t=mul(t,[-1n,BigInt(h*j)]);s=add(s,t);}return s;}
function lnLower(y){let z=div(sub(y,[1n,1n]),add(y,[1n,1n])),z2=mul(z,z),s=[0n,1n],t=z;for(let j=0;j<31;j++){s=add(s,mul(t,[2n,BigInt(2*j+1)]));t=mul(t,z2);}return s;}
function floorScale(x,Q=1000000n){return x[0]*Q/x[1];}
let weak=mul([2n,1n],lnLower(add([1n,1n],expMinusLower(1))));
let band=[];for(let h of [1,12]){let y=div(add([1n,2n],mul([1n,20n],expMinusLower(h))),[51n,100n]),z=mul([2n,1n],lnLower(y));band.push(floorScale(z));}
let cost=mul([2n,1n],lnLower([5n,1n]));
if(count!==17751||bad||rank2!==84||rank2bad||floorScale(weak)!==626523n||band[0]!==32649n||band[1]!==136424n||floorScale(cost)!==3218875n||490000+5000>=500000)throw Error("audit");
console.log(JSON.stringify({count,bad,rank2,rank2bad,weak:String(floorScale(weak)),band:band.map(String),cost:String(floorScale(cost)),level:495000}));
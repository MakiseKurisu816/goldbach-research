// Exact directed ordinary hard-.147 rank4–6 reciprocal simplex integrals.
const assert=require('node:assert/strict');
const H=1000,lo=147,S=10n**15n,N=10n**18n;
const fac=[1n,1n,2n,6n,24n,120n,720n],eul={2:[1n],3:[1n,1n],4:[1n,4n,1n],5:[1n,11n,11n,1n],6:[1n,26n,66n,26n,1n]},co=[0,0,0,0,6,36,150];
let vals=[];
for(let K=2;K<=6;K++){
 let D=H-K*lo;
 const wlo=Array.from({length:D+1},(_,i)=>S/BigInt(lo+i+1)),
       whi=Array.from({length:D+1},(_,i)=>(S+BigInt(lo+i)-1n)/BigInt(lo+i));
 let L=Array(D+1).fill(0n),U=L.slice();L[0]=U[0]=1n;
 for(let k=1;k<=K;k++){
  let l=Array(D+1).fill(0n),u=l.slice();
  for(let i=0;i<=D;i++)for(let j=0;j<=D-i;j++){l[i+j]+=L[i]*wlo[j];u[i+j]+=U[i]*whi[j];}
  L=l;U=u;
 }
 let sl=0n,su=0n;
 for(let d=1;d<K;d++){sl+=L[D-d]*eul[K][d-1];su+=U[D-d]*eul[K][d-1];}
 let den=fac[K]*fac[K-1]*S**BigInt(K), a=N*BigInt(H)*sl/den,b=(N*BigInt(H)*su+den-1n)/den;
 vals.push({K,a:String(a),b:String(b)});
}
const a=vals.reduce((s,v)=>s+BigInt(v.a)*BigInt(co[v.K]),0n),
      b=vals.reduce((s,v)=>s+BigInt(v.b)*BigInt(co[v.K]),0n);
assert.deepEqual(vals,[{K:2,a:"1753761746762060951",b:"1762908805461901852"},{K:3,a:"898939265270894134",b:"908646155568964837"},{K:4,a:"150038525607820874",b:"152710393018516368"},{K:5,a:"5888290462537134",b:"6043887821997430"},{K:6,a:"12476498449442",b:"12938104575884"}]);
assert.equal(a,1114081085065678368n);assert.equal(b,1135783035389388288n);
// A rank-only signed perturbation at scale 36 preserves T1,T2,T3 exactly.
const delta=[-36n,60n,-25n,0n,1n,0n],t2=[0n,1n,3n,7n,15n,31n],t3=[0n,0n,2n,12n,50n,180n];
for(const row of [Array(6).fill(1n),t2,t3])assert.equal(row.reduce((s,v,i)=>s+v*delta[i],0n),0n);
assert.ok(36n*BigInt(vals[1].a)>25n*N);
console.log(JSON.stringify({vals,lower:String(a),upper:String(b),denominator:String(N)}));

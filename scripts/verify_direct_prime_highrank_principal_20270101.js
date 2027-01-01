// Exact directed ordinary hard-.147 rank4–6 reciprocal simplex integrals.
const assert=require('node:assert/strict');
const H=1000,lo=147,S=10n**15n,N=10n**18n;
const fac=[1n,1n,2n,6n,24n,120n,720n],eul={4:[1n,4n,1n],5:[1n,11n,11n,1n],6:[1n,26n,66n,26n,1n]},co=[0,0,0,0,6,36,150];
let vals=[];
for(let K=4;K<=6;K++){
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
assert.deepEqual(vals,[{K:4,a:"150038525607820874",b:"152710393018516368"},{K:5,a:"5888290462537134",b:"6043887821997430"},{K:6,a:"12476498449442",b:"12938104575884"}]);
assert.equal(a,1114081085065678368n);assert.equal(b,1135783035389388288n);
console.log(JSON.stringify({vals,lower:String(a),upper:String(b),denominator:String(N)}));

// Directed genuine Selberg-8 upper integral for original prime-facing hard-.147 ranks 5,6.
const assert=require("node:assert/strict");
const H=1000,lo=147,S=10n**18n,F=[1n,1n,2n,6n,24n,120n,720n],E={5:[1n,11n,11n,1n],6:[1n,26n,66n,26n,1n]};
let rows=[];
for(let K=5;K<=6;K++){
 let cnt=0,neg=0,total=0n;
 for(let d=1;d<K;d++){
 function rec(ix,left,min){
  if(ix.length===K-1){
   if(left<min||left>=H)return;
   let x=ix.concat(left),a=0;
   for(let i=0;i<K;i++)for(let j=i+1;j<K;j++)if(x[i]+x[j]+Math.max(0,d-K+2)>=H/2)a++;
   cnt++;let w=Math.max(0,3-a);if(!w)return;neg++;
   let rep=1n,c=1;for(let j=1;j<K;j++)if(x[j]===x[j-1])c++;else{rep*=F[c];c=1}rep*=F[c];
   let max=x[K-1],num=8n*S*BigInt(H)*E[K][d-1]*BigInt(w)*BigInt(K===5?H:H/2-max),den=F[K-1]*rep*BigInt(max)*x.reduce((s,i)=>s*BigInt(i),1n);
   total+=(num+den-1n)/den;
   return;
  }
  for(let i=min;i<=Math.floor(left/(K-ix.length));i++)rec(ix.concat(i),left-i,i)
 }
 rec([],H-d,lo)
 }
 rows.push({K,cnt,neg,total:String(total)});console.log(JSON.stringify(rows.at(-1)));
}
assert.deepEqual(rows,[
 {K:5,cnt:7379100,neg:7183900,total:"486540522245285750"},
 {K:6,cnt:1795266,neg:1795266,total:"489494504575665"}
]);
let total=rows.reduce((s,r)=>s+BigInt(r.total),0n);
assert.equal(total,487030016749861415n);
assert.ok(total<488n*S/1000n);
console.log(JSON.stringify({total:String(total),den:String(S),upper:"0.488"}));

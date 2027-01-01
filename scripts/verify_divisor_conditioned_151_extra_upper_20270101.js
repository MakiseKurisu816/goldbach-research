// Exact extra lower debit on the divisor-conditioned .151 anchor band.
// Disjoint from every R29 full-profile-eligible cell; same residual W-6C.
// Requires the actual target divisor condition of the accompanying R30 note.
const assert=require("node:assert/strict");
const coeff=require("./hard147_prime_output_positive_majorant_20270101.json");
const H=1000,lo=147,S=10n**18n,F=[1n,1n,2n,6n,24n,120n,720n],
 eul={4:[1n,4n,1n],5:[1n,11n,11n,1n],6:[1n,26n,66n,26n,1n]};
const E=coeff.edges,bin=Array.from({length:1000},(_,x)=>E.findIndex((v,i)=>i<E.length-1&&v<=x&&x<E[i+1]));
const words=new Set(["BBC","BBB","ABD","ABC","ABB","AAD","AAC","AAB","AAA"]);
for(let w of words)assert.ok(coeff.plain.some(x=>x[0]===w));
let out=[];
for(let K=4;K<=6;K++){
 let cnt=0,old=0,margin=Infinity,add=0n,mass=0n,N=1<<K;
 for(let d=1;d<K;d++){
  function rec(ix,left,min){
   if(ix.length===K-1){
    if(left<min||left>=H)return;
    let x=ix.concat(left),a=Array(N).fill(0),z=Array(N).fill(0);
    // Min-angle cell entirely in new [.147,.151] anchor band.
    assert.ok(x[0]>=147&&x[0]+Math.min(d,1)<=151);
    for(let u=1;u<N;u++){let l=u&-u,id=31-Math.clz32(l);a[u]=a[u-l]+x[id];z[u]=z[u-l]+1;}
    let picked=0,eligible=false;
    for(let u=1;u<N-1;u++){
     let n=z[u],b1=a[u]+Math.max(0,d-(K-n)),b2=a[u]+Math.min(d,n);
     if(n===3){let s="";for(let i=0;i<K;i++)if(u>>i&1)s+=String.fromCharCode(65+bin[x[i]]);if(words.has(s))picked++;}
     if(!eligible&&b1>=502&&b2<=532)eligible=true;
     // Exactly the old R29 eligibility tests; do not credit these cells again.
     if(!eligible&&n>=2&&b1>=514&&b2<=549){
      for(let v=(u-1)&u;v>0;v=(v-1)&u){
       let t=z[v],m1=a[v]+Math.max(0,d-(K-t)),m2=a[v]+Math.min(d,t);
       if(2*m2>b1)continue;
       if(3*b2-m1-1499<=-2&&7*b2+m2<=3996&&8*b2-2*m1+1003-6000<=-4&&8*b2+1003-6000<=-4){eligible=true;break;}
      }
     }
    }
    cnt++;if(eligible){old++;return}
    let g=({4:6,5:36,6:150})[K],res=g-6*picked;
    assert.ok(res>=0);margin=Math.min(margin,res);
    let rep=1n,c=1;for(let j=1;j<K;j++)if(x[j]===x[j-1])c++;else{rep*=F[c];c=1}rep*=F[c];
    let num=S*BigInt(H)*eul[K][d-1],den=F[K-1]*rep*x.reduce((s,i)=>s*BigInt(i+1),1n);
    add+=num*BigInt(res)/den;mass+=num/den;
    return;
   }
   let hi=ix.length===0?150:Math.floor(left/(K-ix.length));
   for(let i=min;i<=hi;i++)rec(ix.concat(i),left-i,i);
  }
  rec([],H-d,lo);
 }
 let row={K,cnt,old,margin,add:String(add),mass:String(mass)};
 out.push(row);console.log(JSON.stringify(row));
}
assert.deepEqual(out,[
 {K:4,cnt:165668,old:109375,margin:0,add:"34437597004307319",mass:"6469885889057248"},
 {K:5,cnt:1955489,old:1831182,margin:12,add:"3118905786639747",mass:"100757557493404"},
 {K:6,cnt:1175226,old:1174197,margin:54,add:"223278693497",mass:"2908935622"}
]);
let extra=out.reduce((a,b)=>a+BigInt(b.add),0n);
assert.equal(extra,37556726069640563n);
let old=800925426082103497n,fp=2125973931872601970n;
let W=old+extra,upper=fp-W;
assert.equal(W,838482152151744060n);
assert.equal(upper,1287491779720857910n);
assert.ok(upper<1289n*S/1000n);
console.log(JSON.stringify({extra:String(extra),Wlower:String(W),primeUpper:String(upper),den:String(S)}));

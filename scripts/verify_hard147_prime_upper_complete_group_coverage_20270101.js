// Exact lower bound for the hard-.147 high-rank debit on actual complete-profile cells.
// Use only selected triple words plus disjoint remaining slack on the calibrated union.
// The dynamic internal-split check below uses strict .001 margins in every squared exponent.
const assert=require("node:assert/strict");
const coeff=require("./hard147_prime_output_positive_majorant_20270101.json");
const H=1000,lo=147,S=10n**18n,F=[1n,1n,2n,6n,24n,120n,720n],eul={4:[1n,4n,1n],5:[1n,11n,11n,1n],6:[1n,26n,66n,26n,1n]};
const E=coeff.edges;
const bin=Array.from({length:1000},(_,x)=>E.findIndex((v,i)=>i<E.length-1&&v<=x&&x<E[i+1]));
const words=new Set(["BBC","BBB","ABD","ABC","ABB","AAD","AAC","AAB","AAA"]);
// All nine words are in the independently audited actual selected bank.
for(let w of words)assert.ok(coeff.plain.some(x=>x[0]===w));
for(let w of words)assert.ok(w.split("").reduce((s,c)=>s+E[c.charCodeAt(0)-64],0)<1000);
let out=[];
for(let K=4;K<=6;K++){
 let cnt=0,covered=0,margin=Infinity,add=0n,mass=0n,base=0n,N=1<<K;
 for(let d=1;d<K;d++){
  function rec(ix,left,min){
   if(ix.length===K-1){
    if(left<min||left>=H)return;
    let x=ix.concat(left),a=Array(N).fill(0),z=Array(N).fill(0);
    for(let u=1;u<N;u++){let l=u&-u,id=31-Math.clz32(l);a[u]=a[u-l]+x[id];z[u]=z[u-l]+1;}
    let picked=0,eligible=false;
    for(let u=1;u<N-1;u++){
     let n=z[u],b1=a[u]+Math.max(0,d-(K-n)),b2=a[u]+Math.min(d,n);
     if(n===3){let s="";for(let i=0;i<K;i++)if(u>>i&1)s+=String.fromCharCode(65+bin[x[i]]);if(words.has(s))picked++;}
     if(!eligible&&b1>=502&&b2<=532)eligible=true;
     // Additional FR/Irving frequency-averaged grouped comparison, exact conservative milliangle inequalities.
     if(!eligible&&n>=2&&b1>=514&&b2<=549){
      for(let v=(u-1)&u;v>0;v=(v-1)&u){
       let t=z[v],m1=a[v]+Math.max(0,d-(K-t)),m2=a[v]+Math.min(d,t);
       if(2*m2>b1)continue;
       // Source modulus angle max .5015; double the F3,F4 tests to keep integer arithmetic.
       if(3*b2-m1-1499<=-2&&7*b2+m2<=3996&&8*b2-2*m1+1003-6000<=-4&&8*b2+1003-6000<=-4){eligible=true;break;}
      }
     }
    }
    cnt++;
    let g=({4:6,5:36,6:150})[K],res=g-6*picked;
    margin=Math.min(margin,res);assert.ok(res>=0);
    let rep=1n,c=1;for(let j=1;j<K;j++)if(x[j]===x[j-1])c++;else{rep*=F[c];c=1}rep*=F[c];
    let num=S*BigInt(H)*eul[K][d-1],den=F[K-1]*rep*x.reduce((s,i)=>s*BigInt(i+1),1n);
    base+=num*BigInt(picked*6)/den;
    if(eligible){covered++;add+=num*BigInt(res)/den;mass+=num/den;}
    return;
   }
   for(let i=min;i<=Math.floor(left/(K-ix.length));i++)rec(ix.concat(i),left-i,i);
  }
  rec([],H-d,lo);
 }
 let row={K,cnt,covered,margin,base:String(base),add:String(add),mass:String(mass)};
 out.push(row);console.log(JSON.stringify(row));
}
assert.deepEqual(out,[
 {K:4,cnt:1488968,covered:977253,margin:0,base:"107984972689942049",add:"505867012578822686",mass:"96349835100565663"},
 {K:5,cnt:7379100,covered:6115217,margin:6,base:"84389722811954721",add:"100812467452021052",mass:"4949051896681516"},
 {K:6,cnt:1795266,covered:1794203,margin:30,base:"1479523404033236",add:"391727145329753",mass:"12473557364222"}
]);
let low=out.reduce((s,v)=>s+BigInt(v.base)+BigInt(v.add),0n);
assert.equal(low,800925426082103497n); // floor at 1e18 independently per disjoint cell
// F_plus upper from the directed H=10000 Eulerian replay, rank principal upper endpoints.
const fp=1000000000000000000n+6n*151503143940869523n+36n*5973489580218012n+150n*12729622263576n;
assert.equal(fp,2125973931872601970n);
const upper=fp-low;
assert.ok(upper<1326n*S/1000n);
console.log(JSON.stringify({Wlower:String(low),FplusUpper:String(fp),primeUpper:String(upper),den:String(S)}));

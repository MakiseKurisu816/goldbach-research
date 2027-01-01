// Exact unconditional .1475 half-cell extension of the R30 optimized pair/C4 certificate.
// Keeps the same whole-bank selected words and complete-profile predicates.
// Uses exact symmetric half-slice volume on additional actual anchor support,
// then independently directs covered and uncovered harmonic masses downward.
const assert=require("node:assert/strict");
const H=1000,lo=147,S=10n**18n,F=[1n,1n,2n,6n,24n,120n,720n],eul={4:[1n,4n,1n],5:[1n,11n,11n,1n],6:[1n,26n,66n,26n,1n]};
const conditional=false;
const pairs=52*52,id=(a,b)=>(a-lo)*52+b-lo;
let low=Array(pairs).fill(0n),cross=Array(pairs).fill(0n),out=[],constTotal=0n;
const fullSlice={},halfSlice={};
function comb(n,k){return F[n]/(F[k]*F[n-k])}
for(let K=4;K<=6;K++)for(let d=1;d<K;d++){
const scale=2n**BigInt(K-1),full=scale*eul[K][d-1];fullSlice[K+":"+d]=full;
for(let m=1;m<=K;m++){let none=0n;for(let i=0;i<=m;i++)for(let j=0;j<=K-m;j++){let w=2*d-m-i-2*j;if(w>0)none+=((i+j)%2?-1n:1n)*comb(m,i)*comb(K-m,j)*BigInt(w)**BigInt(K-1)}
assert.ok(none>=0n&&none<=full);halfSlice[K+":"+d+":"+m]=full-none;}}

for(let K=4;K<=6;K++){
 let cnt=0,covered=0,partial=0,partialMass=0n,wa=0n,base=0n,N=1<<K,lowCount=0n,crossCount=0n;
 for(let d=1;d<K;d++){
  function rec(ix,left,min){
   if(ix.length===K-1){
    if(left<min||left>=H)return;
    let x=ix.concat(left),a=Array(N).fill(0),z=Array(N).fill(0);
    for(let u=1;u<N;u++){let l=u&-u,i=31-Math.clz32(l);a[u]=a[u-l]+x[i];z[u]=z[u-l]+1;}
    let eligible=conditional&&x[0]>=147&&x[0]+1<=151;
    for(let u=1;u<N-1&&!eligible;u++){
     let n=z[u],b1=a[u]+Math.max(0,d-(K-n)),b2=a[u]+Math.min(d,n);
     if(b1>=502&&b2<=533){eligible=true;break;}
     if(n>=2&&b1>=514&&b2<=549){
      for(let v=(u-1)&u;v>0;v=(v-1)&u){
       let t=z[v],m1=a[v]+Math.max(0,d-(K-t)),m2=a[v]+Math.min(d,t);
       if(2*m2>b1)continue;
       if(3*b2-m1-1499<=-2&&7*b2+m2<=3996&&8*b2-2*m1+1003-6000<=-4&&8*b2+1003-6000<=-4){eligible=true;break;}
      }
     }
    }
    cnt++;
    let rep=1n,c=1;for(let j=1;j<K;j++)if(x[j]===x[j-1])c++;else{rep*=F[c];c=1}rep*=F[c];
    let num=S*BigInt(H)*eul[K][d-1],den=F[K-1]*rep*x.reduce((s,i)=>s*BigInt(i+1),1n),weight0=num/den;let weight=weight0;
    let g=({4:6,5:36,6:150})[K];
    if(eligible){covered++;wa+=BigInt(g)*weight;return;}
if(x[0]===147){partial++;let m=x.filter(v=>v===147).length,hs=halfSlice[K+":"+d+":"+m],fs=fullSlice[K+":"+d],scale=2n**BigInt(K-1),baseNum=S*BigInt(H),denN=den*scale;let wA=baseNum*hs/denN;wa+=BigInt(g)*wA;partialMass+=wA;weight=baseNum*(fs-hs)/denN;}
    let baseWeight=0,C3=0,C4=0;
    for(let u=1;u<N-1;u++){
      let n=z[u];
      if(n===4&&a[u]+4<=599){baseWeight+=6;C4++;}
      if(n===3&&a[u]+3<=599){
        C3++;
        let t=[];for(let i=0;i<K;i++)if(u>>i&1)t.push(x[i]);
        let [i,j,k]=t;
        let lowOK=k<=198&&j+k-i-1<=198,crossOK=j<=198&&i+k+2>=401&&k+1>=203;
        assert.ok(!(lowOK&&crossOK));
        if(lowOK){
          low[id(i,j)]+=weight;low[id(i,k)]+=weight;low[id(j,k)]+=weight;lowCount+=3n*weight;
        }else if(crossOK){baseWeight+=5;cross[id(i,j)]+=weight;crossCount+=weight;}
        else baseWeight+=6;
      }
    }
    assert.ok(K===4?C3<=1&&C4===0:K===5?C3<=7&&C4<=1&&(C4===0||C3<=4):C3<=20&&C4<=5);
    base+=BigInt(baseWeight)*weight;
    return;
   }
   for(let i=min;i<=Math.floor(left/(K-ix.length));i++)rec(ix.concat(i),left-i,i);
  }
  rec([],H-d,lo);
 }
 constTotal+=wa+base;
 let row={K,cnt,covered,partial,partialMass:String(partialMass),wa:String(wa),base:String(base),lowCount:String(lowCount),crossCount:String(crossCount)};
 out.push(row);console.log(JSON.stringify(row));
}
let added=0n,chosen=[];
for(let i=lo;i<=198;i++)for(let j=i;j<=198;j++){let z=id(i,j),a=2n*low[z],b=cross[z]; if(a>b){added+=a;chosen.push([i,j]);}else added+=b;}
let total=constTotal+added;
const fp=2125973931872601970n;
assert.deepEqual(out,[
 {K:4,cnt:1488968,covered:977674,partial:14467,partialMass:"843166548803573",wa:"583430802604937952",base:"139988451601652249",lowCount:"2877599681523777",crossCount:"7616125131841513"},
 {K:5,cnt:7379100,covered:6115553,partial:34251,partialMass:"14349689911579",wa:"178690658907629196",base:"24411538228675505",lowCount:"805379173076721",crossCount:"759184860928555"},
 {K:6,cnt:1795266,covered:1794203,partial:607,partialMass:"1235558552",wa:"1871218938416100",base:"129088882060",lowCount:"39937483398",crossCount:"6968515934"}
]);
assert.equal(constTotal,928392799370193062n);
assert.equal(added,10870912568083020n);
assert.equal(chosen.length,429);
assert.equal(total,939263711938276082n);
assert.equal(fp-total,1186710219934325888n);
assert.ok(fp-total<1188n*S/1000n);


console.log(JSON.stringify({constTotal:String(constTotal),added:String(added),chosen:chosen.length,Wlower:String(total),FplusUpper:String(fp),primeUpper:String(fp-total),den:String(S)}));

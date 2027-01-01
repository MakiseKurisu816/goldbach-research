// Exact directed lower certificate for the hard-.147 high-rank debit.
// Uses all fixed literal 3- and 4-factor selected words through .5992,
// complete profile union A through .533, and pair-dependent C7 weights.
const assert=require("node:assert/strict");
const H=1000,lo=147,S=10n**18n,F=[1n,1n,2n,6n,24n,120n,720n],eul={4:[1n,4n,1n],5:[1n,11n,11n,1n],6:[1n,26n,66n,26n,1n]};
const conditional=process.argv.includes("--target-divisor");
const pairs=52*52,id=(a,b)=>(a-lo)*52+b-lo;
let low=Array(pairs).fill(0n),cross=Array(pairs).fill(0n),out=[],constTotal=0n;
for(let K=4;K<=6;K++){
 let cnt=0,covered=0,wa=0n,base=0n,N=1<<K,lowCount=0n,crossCount=0n;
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
    let num=S*BigInt(H)*eul[K][d-1],den=F[K-1]*rep*x.reduce((s,i)=>s*BigInt(i+1),1n),weight=num/den;
    let g=({4:6,5:36,6:150})[K];
    if(eligible){covered++;wa+=BigInt(g)*weight;return;}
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
 let row={K,cnt,covered,wa:String(wa),base:String(base),lowCount:String(lowCount),crossCount:String(crossCount)};
 out.push(row);console.log(JSON.stringify(row));
}
let added=0n,chosen=[];
for(let i=lo;i<=198;i++)for(let j=i;j<=198;j++){let z=id(i,j),a=2n*low[z],b=cross[z]; if(a>b){added+=a;chosen.push([i,j]);}else added+=b;}
let total=constTotal+added;
const fp=2125973931872601970n;
if(!conditional){assert.equal(constTotal,926679012306454560n);assert.equal(added,11191727518558430n);assert.equal(chosen.length,432);assert.equal(total,937870739825012990n);assert.equal(fp-total,1188103192047588980n);}
if(conditional){assert.equal(constTotal,939957660304763924n);assert.equal(added,9031307226349119n);assert.equal(chosen.length,364);assert.equal(total,948988967531113043n);assert.equal(fp-total,1176984964341488927n);}
if(process.argv.includes("--print-pairs"))console.log(JSON.stringify(chosen));
console.log(JSON.stringify({constTotal:String(constTotal),added:String(added),chosen:chosen.length,Wlower:String(total),FplusUpper:String(fp),primeUpper:String(fp-total),den:String(S)}));

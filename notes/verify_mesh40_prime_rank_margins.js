// Exact replay: node notes/verify_mesh40_prime_rank_margins.js
const fs=require("fs");
const source=fs.readFileSync(require("path").join(__dirname,
    "verify_rank5_h4_mesh40_escape.py"), "utf8");
const data=source.split("DATA = [")[1].split("]")[0].match(/-?\d+/g).map(BigInt);
const f=[1n,1n,2n,6n,24n,120n], S=15, s0=15n;
const scale=120n*24n*s0**4n*10000000000n;
const choose=(n,k)=>f[n]/(f[k]*f[n-k]);
const check=(x,why)=>{if(!x)throw new Error(why);};
function* partitions(n,blocks=[]){
    if (!n) {yield blocks.map(b=>b.slice());return;}
    const j=blocks.reduce((v,b)=>v+b.length,0);
    for(const b of blocks){b.push(j);yield* partitions(n-1,blocks);b.pop();}
    blocks.push([j]);yield* partitions(n-1,blocks);blocks.pop();
}
function* cells(h,a=[],floor=0,t=0,n14=0){
    if (!h) {if(0<40-t && 40-t<a.length)yield a.slice();return;}
    for (let x=floor;x<=14;x++){
        if(n14&&x===14)continue;
        if(t+h*x>=40)break;
        a.push(x);yield* cells(h-1,a,x,t+x,n14+(x===14?1:0));a.pop();
    }
}
// Cap each output block below by threshold T/(15*40).
// Truncate its signed box-spline polynomial, expand at the truncation,
// and convolve integer monomials over the remaining simplex.
const memo=new Map();
function volume(h,sp,sizes,bases,T){
    const blocks=sizes.map((d,j)=>[d,Math.max(0,T-S*bases[j])])
        .sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    if (blocks.reduce((v,b)=>v+b[1],0)>=S*sp)return 0n;
    const key=h+";"+sp+";"+blocks.map(b=>b.join("_")).join(",");
    if(memo.has(key))return memo.get(key);
    let sum=0n;
    function integrate(i,L,e,coef){
        if(i===blocks.length){
            const R=BigInt(S*sp-L), ex=e+blocks.length-1;
            if(R>0n)sum+=coef*(24n/f[ex])*R**BigInt(ex);
            return;
        }
        const [d,t0]=blocks[i];
        for(let k=0;k<=d;k++){
            const l=Math.max(k*S,t0),w=BigInt(l-k*S);
            if(l+L>=S*sp)continue;
            for(let j=0;j<d;j++){
                if(!w && j<d-1)continue;
                const c=choose(d,k)*choose(d-1,j)*f[j]*w**BigInt(d-1-j)*(k%2?-1n:1n);
                integrate(i+1,L+l,e+j,coef*c);
            }
        }
    }
    integrate(0,0,0,(h-blocks.length)%2?-1n:1n);
    sum*=s0**BigInt(5-h);
    memo.set(key,sum);
    return sum;
}
const cuts=[0,80,180], result=Object.fromEntries(cuts.map(T=>[T,Array(6).fill(0n)]));
let idx=0;
for(let h=3;h<=5;h++){
    const P=[...partitions(h)];
    for(const a of cells(h)){
        const dm=[...new Set(a)].reduce((t,v)=>t*f[a.filter(x=>x===v).length],1n);
        const z=data[idx++]*(120n/dm),sp=40-a.reduce((v,x)=>v+x,0);
        for(const p of P){
            const sizes=p.map(b=>b.length),bases=p.map(b=>b.reduce((v,j)=>v+a[j],0));
            for(const T of cuts)result[T][p.length]+=z*volume(h,sp,sizes,bases,T);
        }
    }
}
const norm=-result[0][1];
check(idx===1778&&norm*120000000000n===scale*122018362907n,"prime normalization");
function exact(T,r,p,q){check(result[T][r]*q===norm*p,"rank correction");}
exact(80,2,2636256219799n,1464220354884n);
exact(80,3,-227249836530797n,237203697491208n);
exact(80,4,4279760262377n,26355966387912n);
exact(80,5,-568907973413n,118601848745604n);
exact(180,2,86643686363n,104587168206n);

// Directed harmonic angular mass for the three reference ranks.
const G=10n**17n,K=20000,Y=150000;
let lo=Array(Y+1).fill(G),hi=lo.slice();
for(let i=0;i<K;i++)lo[i]=hi[i]=0n;
const sum=[];
for(let rank=2;rank<=4;rank++){
    const a=Array(Y+1).fill(0n),b=a.slice();
    for(let j=rank*K;j<Y;j++){
        const x=BigInt(j-K+1),y=BigInt(j-K);
        a[j+1]=a[j]+lo[j-K]/x;
        b[j+1]=b[j]+(hi[j+1-K]+y-1n)/y;
    }
    lo=a;hi=b;
    sum.push([String(lo[Y]),String(hi[Y])]);
}
const a2=187178102325828900n,b2=187182333095169649n;
const a3=108952538136270736n,b3=108959750532179111n;
const a4=23346436518823238n,b4=23349911858435459n;
check(JSON.stringify(sum)===JSON.stringify([[a2,b2],[a3,b3],[a4,b4]].map(x=>x.map(String))),"angular mass");
// Allow the published normalization/trim tolerance 10^-14 per rank.
const tol=1000n;
check((b3+tol-13157n*10n**12n)*norm+G*result[80][3]<0n,"rank three upper");
const signed=(a2-b3+a4-3n*tol-113044n*10n**10n)*norm+
    G*(result[80][2]-result[80][3]+result[80][4]);
check(signed>39252n*10n**13n*norm,"signed mesh lower");
console.log({rankCorrections:result[80].slice(2).map(x=>[String(x),String(norm)]),
    angularReferenceNumerators:sum,angularScale:String(G)});

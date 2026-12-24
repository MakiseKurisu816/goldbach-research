
const S=10n**16n,M=1000000n,m=Number(M),R=6;
const cd=(x,y)=>(x+y-1n)/y;
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function cnum(i){const x=M-2n*BigInt(i);return (5n*M*M-3n*x*x)*x*x*x}
const denC=2n*M**5n;
const cL=new BigUint64Array(m/2+1),cU=new BigUint64Array(m/2+1);for(let i=0;i<=m/2;i++){let n=S*cnum(i);cL[i]=n/denC;cU[i]=cd(n,denC);}
function calc(B){
 const b=Number(B),lo=[null,new BigUint64Array(m)],hi=[null,new BigUint64Array(m)],g1=[S,S];
 const ends=[null,g1];
 for(let i=0;i<m;i++){lo[1][i]=i<b?0n:S*M/BigInt(i+1);hi[1][i]=i<b?0n:cd(S*M,BigInt(i)); if(hi[1][i]!== (i<b?0n:cd(S*M,BigInt(i))))throw Error('uint64 leaf overflow');}
 for(let r=2;r<=R;r++){
   let pl=0n,ph=0n;
   lo[r]=new BigUint64Array(m);hi[r]=new BigUint64Array(m);
   for(let i=0;i<m;i++){
     if(i<b)continue;
     ph+=hi[r-1][i-b];
     if(i>=r*b){lo[r][i]=pl/BigInt(i+1);hi[r][i]=cd(ph,BigInt(i)); if(hi[r][i]!==cd(ph,BigInt(i)))throw Error('uint64 convolution overflow');}
     pl+=lo[r-1][i-b];
   }
   ends[r]=[pl/M,cd(ph,M)];
 }
 let B0=[0n,0n],T=[0n,0n],rows=[],terms=[];
 for(let r=2;r<=R;r++){
   let v=[-ends[r][1],-ends[r][0]],line=[];
   for(let k=1;k<r;k++){
      let l=0n,u=0n;
      for(let i=k*b;i<m/2;i++){
        let j=m-i-1;
        if(j<(r-k)*b)break;
        l+=cL[i+1]*lo[k][i]*lo[r-k][j];
        u+=cU[i]*hi[k][i]*hi[r-k][j];
      }
      l/=M*S*S;u=cd(u,M*S*S);
      if(k%2){v[0]+=l;v[1]+=u}else{v[0]-=u;v[1]-=l}
      line.push([l,u].map(String));
   }
   B0[0]+=v[0];B0[1]+=v[1];
   if(r%2){T[0]-=v[1];T[1]-=v[0]}else{T[0]+=v[0];T[1]+=v[1]}
   rows.push(v.map(String));terms.push(line);
 }
 return {B:B0,T,rows,terms,ends:ends.map(x=>x?x.map(String):null)};
}
function mul(a,b){const v=a.flatMap(x=>b.map(y=>x*y));return [v.reduce(min)/S-1n,v.reduce(max)/S+1n]}
function sub(a,b){return [a[0]-b[1],a[1]-b[0]]}
const p=calc(48000n),a=calc(157330n);
const ans={scale:String(S),grid:String(M),rho:p,a,a0:sub(mul(p.B,p.B),mul(a.B,a.B)),a1:sub(mul(p.B,p.T),mul(a.B,a.T)),a2:sub(mul(p.T,p.T),mul(a.T,a.T))};
console.log(JSON.parse(JSON.stringify(ans,(k,v)=>k==='terms'||k==='ends'?undefined:typeof v==='bigint'?String(v):v)));

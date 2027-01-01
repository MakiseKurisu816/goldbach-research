"use strict";
const check=(x,m)=>{if(!x)throw Error(m);};
const a=[1,3,5,7], chars=[[1,1,1,1],[1,-1,1,-1],[1,-1,-1,1],[1,1,-1,-1]];
for(let N of [2,6]){
 let M=chars.map(X=>chars.map(Y=>a.reduce((s,c,j)=>s+X[j]*Y[a.indexOf((N-c+8)%8)],0)));
 let target=[[4,0,0,0],[0,4,0,0],[0,0,0,N===2?4:-4],[0,0,N===2?4:-4,0]];
 check(JSON.stringify(M)===JSON.stringify(target),"actual mod8 reflection");
 let Q=M.map((r,i)=>r.map((v,j)=>(i===j?4:0)-v)); // 8Q=4I−4C
 check(Q[0].every(x=>x===0)&&Q[1].every(x=>x===0),"unmatched plus exact");
 console.log(N,JSON.stringify(M),JSON.stringify(Q));
}
for(let N of [1,2]){let A=[1,2].filter(a=>a!==N);check(A.length===1&&(N-A[0]+3)%3===A[0],"mod3 fixed");}
check(4401n*100n<123n*3599n,"CP");check(2401n*10000n<15129n*1599n,"I squared");
check(11n*10000n<332n**2n,"sqrt Rp"); // .11*10^6=110000 <110224
check(929n*100n<305n**2n,"sqrt Ru"); // .0929*1e6
let debit=332n*637n,den=2n*1000000n;
check(debit*1000n<106n*den,"outer debit");
console.log("residual lower exceeds -0.056, exact upper debit",debit.toString(),den.toString());
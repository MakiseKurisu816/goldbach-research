"use strict";
const D=1000000n, cap=522850n, pre=522750n, eps=100n, k=128n;
function audit(x,y){
 const walls=[-k*eps, k*(x-D*3n/2n)+k*3n*y/2n-k*eps/2n, k*3n*(y-x-eps)/2n, k*(x-D*3n/2n)+k*3n*y/2n,696n*x+334n*y-547n*D+284n*eps,401n*x+295n*y-364n*D+117n*eps];
 if(walls.some(v=>v>=0n)||x<y||x+y<D)throw Error("bad walls");
 return {x:String(x), y:String(y), walls:walls.map(String),oldWeilWall:String(16n*x+11n*y-14n*D)};
}
const out={denom:String(k*D),trialReserve:String(cap-pre),receipt:[audit(cap,cap),audit(550000n,485000n),audit(540000n,498000n)]};
console.log(JSON.stringify(out));
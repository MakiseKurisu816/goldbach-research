
"use strict";
// GPT and ZL. Exact compatibility and replacements for the original .048 positive gap.
const Q=10n**24n,q=10n**16n;
const xs=[0n,48000n,60000n,72000n,84000n,96000n,108000n,249980n],
      ys=[0n,242852n,297110n,348921n,398323n,445356n,490059n,1000000n];
const ceil=(n,d)=>(n+d-1n)/d;
let energy=0n;
for(let i=1;i<xs.length;i++){
  const width=xs[i]-xs[i-1],height=ys[i]-ys[i-1],trim=i===1?10n:20n;
  energy+=q*height*height*(width-trim)/(1000000n*width*width);
}
const mul=(a,b)=>[a[0]*b[0],a[1]*b[1]],square=a=>mul(a,a);
const [n,d]=mul([2n*1000n**2n,48n**2n],
  square(mul([565n,48n],mul([509941n,141980n],[2644n**2n,2n*1000000n**2n]))));
const terminal=ceil(n*Q,d),tau=19000000000000000000n;
if(terminal>=tau)throw Error("terminal");
const price=39525830542055215n*(Q/q),gap=energy*(Q/q)-price;
const Jhi=1114286779543707121256672n,Jlo=1091692436758394166144817n;
const P_J_low=164266250329745342249321n, ZJ=ceil(tau*23n,20n);
const HJ=ceil(price*Jhi,Q)+ZJ-P_J_low;
const DJ=gap*Jlo/Q-ZJ;
const JJ=ceil((2215992325665997252160445n-gap)*Jhi,Q)
        +ceil((15311112742478026201266n+tau)*23n,20n);
const PJ=2219551181464245187423136n-gap;
const exact=["40812717754307563","18955413931900743969","128688721225234800000000",
 "4240066642019955167930916","140466653657698258909827",
 "2343484440976118853212623","2090862460239010387423136"];
const receipts=[energy,terminal,gap,HJ,DJ,JJ,PJ].map(String);
if(JSON.stringify(receipts)!==JSON.stringify(exact))throw Error("directed receipt mismatch");
console.log(JSON.stringify({receipts}));

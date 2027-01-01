// Exact outward bounds for the genuine WZS semiprime comparator.
// All arithmetic is BigInt and rounds in the needed direction at 10^30.
const S=10n**30n, ceil=(a,b)=>(a+b-1n)/b;
function logNearUpper(a,b) {
  // 0 <= (a-b)/(a+b) <= 1/3.
  const p=a-b,r=a+b;
  if(p<0n || 3n*p>r) throw Error("range");
  let num=p,den=r,ans=0n;
  for(let k=0;k<40;k++){
    ans+=ceil(2n*S*num,den*BigInt(2*k+1));
    num*=p*p;den*=r*r;
  }
  ans+=ceil(2n*S*num*r*r,den*81n*(r*r-p*p));
  return ans;
}
const log2=logNearUpper(2n,1n);
function logUpper(a,b){
  if(a<b) throw Error("requires nonnegative log");
  let h=0n;
  while(a>2n*b){b*=2n;h++;}
  return h*log2+logNearUpper(a,b);
}
const steps=[[9n,100n,2n],[31n,200n,1n],[25n,128n,1n],
             [29n,125n,1n],[29n,100n,2n]];
let I=0n,E=0n;
for(const [a,b,c] of steps){
  const i=ceil(c*logUpper(b-a,a),7n);
  const e=ceil(c*logUpper(a*((b-a)*100000n+b),
                        (a*100000n-b)*(b-a)),7n);
  I+=i;E+=e;
  console.log("step",a.toString()+"/"+b.toString(),String(i),String(e));
}
// (5.20025515 - 6.78273257 * .473563690)/2
const Q0=(520025515n*1000000000n-678273257n*473563690n)
          *(S/(2n*100000000n*1000000000n));
if(Q0!==994099642933808350000000000000n) throw Error("WZS arithmetic");
const H=Q0*S/(I+E);
console.log("I_step_upper",String(I),"shoulder_upper",String(E));
console.log("I_g_upper",String(I+E),"Q0",String(Q0),"quotient_lower",String(H),"scale",String(S));
if(H<=64868n*S/100000n)throw Error("threshold not reached");

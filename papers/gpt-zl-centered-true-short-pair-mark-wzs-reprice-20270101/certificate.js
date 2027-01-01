// Same true B_2 receiver. Directed WZS one-mark reprice, denominator 10^21.
const S=10n**21n,up=(a,b)=>(a+b-1n)/b;
function logBounds(a,b){
  let hn=a-b,hd=a+b,lo=0n,hi=0n;
  for(let k=1n;k<=159n;k+=2n){
    let num=2n*S*hn**k,den=k*hd**k;
    lo+=num/den;hi+=up(num,den);
  }
  hi+=up(2n*S*hn**161n*hd**2n,161n*hd**161n*(hd**2n-hn**2n));
  return [lo,hi];
}
let [l3]=logBounds(3n,1n),[,u15]=logBounds(150n,103n),[,u13]=logBounds(13184n,12101n);
const rough=4n*l3-up(2n*S,3n)-4n*u15-up(128n*u13,57n);
const kapHi=862590653188122166387n;
const direct=(S-kapHi)*rough/S;
console.log(rough.toString()+"\n"+direct.toString());
if(rough!==2031672482838350848087n || direct!==279170788802483867732n)throw Error("Receipt changed");

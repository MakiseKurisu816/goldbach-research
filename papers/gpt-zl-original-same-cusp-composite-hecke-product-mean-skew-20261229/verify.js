const E=1000000n,Q=128n*E;
function max(a,b){return a>b?a:b;}
function calc(x,y,a){
 const d=max(0n,x+y-E),k=max(0n,x+a-y),b=x-a;
 // denominator Q = 128E
 const e=-128n*b+128n*d+64n*k+128n*max(0n,250000n-a)+64n*max(0n,d+k-a)+14n*(a-d);
 const oldPoint=-128n*b+128n*d+64n*k+14n*E+14n*(a-d)+64n*max(0n,k-2n*a);
 const oldMean=-128n*b+128n*d+128n*k+128n*max(0n,250000n-a)+14n*(a-d);
 if(e>=0n||oldPoint<=0n||oldMean<=0n||a<=d)throw Error("not new");
 return {x:""+x,y:""+y,a:""+a,delta:""+d,kappa:""+k,product:""+e+"/"+Q,pointwise:""+oldPoint+"/"+Q,mean:""+oldMean+"/"+Q};
}
const receipt=[calc(564500n,585500n,206500n),calc(557000n,623000n,199500n)];
if(receipt[0].product!=="-137000/128000000"||receipt[1].product!=="-143000/128000000")throw Error("mismatch");
if(typeof console!=="undefined")console.log(receipt);

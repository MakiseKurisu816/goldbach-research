const E=1000000n,Q=50n*E,gamma=499800n;
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
let complete=0n,count=0n,last=0n,minXi=Q;
for(let h=47750n;h<500000n;h+=250n){
  const H=h+250n,d=max(50n*166500n,min(50n*h,50n*E-206n*H)-30000n);
  const xi=max(25n*(gamma-H),50n*20n);
  if(50n*H+xi>=Q/2n+d)throw Error("single");
  if(50n*H+2n*xi<=50n*gamma){complete++;last=H;}
  minXi=min(minXi,xi);count++;
}
const margin=500000n-gamma-10n;
if(count!==1809n||complete!==1808n||last!==499750n||minXi!==1000n||margin!==190n)throw Error("receipt");
const receipt={total:""+count,complete:""+complete,nonemptyComplete:""+(complete-1n),lastWhole:""+last+"/"+E,minimumXi:""+minXi+"/"+Q,spectralMargin:""+margin+"/"+(2n*E)};
if(typeof console!=="undefined")console.log(receipt);

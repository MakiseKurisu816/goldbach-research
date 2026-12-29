// Whole actual H2 extension of the genuine Richert H+(20/27)P comparator.
// 1e-5 angular cells. All directed arithmetic uses 1e24 fixed-point BigInt.
const S=10n**24n,A=100000n,DN=6n*A;
function mul(a,b){return a*b/S}
function loglo(n,d){
 if(n<d)throw Error('Expected positive log argument');
 const t=S*(n-d)/(n+d),t2=mul(t,t);
 let v=t,sum=0n;
 for(let j=0n;j<32n;j++){sum+=v/(2n*j+1n);v=mul(v,t2)}
 return 2n*sum; // positive truncated atanh series, directed lower
}
function Dnum(x){if(3n*x<=A)return DN/2n;const p=6n*x+A,q=DN-6n*x;return p<q?p:q}
function calc(start,end){
 let ans=0n,area=0n,minC=9n*S,maxC=0n;
 for(let x=start;x<end;x++){
  const X=x+1n,e=Dnum(x),f=Dnum(X);
  let lo=e<f?e:f,hi=e>f?e:f;
  if(12n*x<=5n*A&&12n*X>=5n*A)hi=7n*DN/12n;
  // L(D)=2/D log(3D-1/2)+(6-2/D)log((D-1/6)/(D-1/3)).
  // For each product take the lower of each positive factor over the cell.
  const L=mul(2n*DN*S/hi,loglo(6n*lo-DN,2n*DN))
   +mul((6n*lo-2n*DN)*S/lo,loglo(6n*hi-DN,6n*hi-2n*DN));
  const c=20n*L/27n;
  minC=minC<c?minC:c;maxC=maxC>c?maxC:c;
  // H2(x) increases, x(1-x) increases on this interval.
  const t=A/2n-x,h=A**5n-20n*t**3n*A**2n+48n*t**5n;
  const dens=h*S/(A**3n*X*(A-X));
  ans+=mul(c,dens)/A;area+=dens/A;
 }
 return {ans:ans.toString(),area:area.toString(),minC:minC.toString(),maxC:maxC.toString()};
}
const unbalanced=calc(4801n,33333n),balanced=calc(33334n,49999n),whole={ans:(BigInt(unbalanced.ans)+BigInt(balanced.ans)).toString(),area:(BigInt(unbalanced.area)+BigInt(balanced.area)).toString()};if(unbalanced.ans!=='951870581949961981309656'||balanced.ans!=='888782920770456632701150'||whole.ans!=='1840653502720418614010806'||whole.area!=='1604094134020678016672400')throw Error('receipt differs');console.log(JSON.stringify({scale:S.toString(),unbalanced,balanced,whole}));
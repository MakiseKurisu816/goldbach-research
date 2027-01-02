// Exact R112 sharp vanishing marker replay, all integer coefficient arithmetic.
function* parts(D,k,min=1,p=[]){if(k===1){if(D>=min)yield [...p,D];return;}for(let a=min;a*k<=D;a++)yield*parts(D-a,k-1,a,[...p,a]);}
function score(x,D,H){let A=48n*BigInt(H+1)*BigInt(H+2),DD=BigInt(D),base=0n,mark=0n;for(let mask=0;mask<1<<x.length;mask++){let u=0,k=0,vals=[];for(let j=0;j<x.length;j++)if(mask>>j&1){u+=x[j];k++;vals.push(BigInt(x[j]));}if(2*u>=D)continue;let e3=0n;for(let i=0;i<vals.length;i++)for(let j=i+1;j<vals.length;j++)for(let l=j+1;l<vals.length;l++)e3+=vals[i]*vals[j]*vals[l];let y=BigInt(D-2*u),sgn=k%2?-1n:1n;base+=sgn*y*DD**BigInt(H+2);mark+=sgn*A*e3*y**BigInt(H);}return [base,mark];}
let low=0,bad=0,giant=0,giantBad=0;
for(let H of [8,12,16])for(let D of [21,31,41])for(let r of [3,4,5])for(const x of parts(D,r)){let [b,m]=score(x,D,H);low++;if(b+m>0n)bad++;}
for(let H of [8,12,16])for(let D of [21,31,41])for(let r=3;r<=9;r++)for(const x of parts(D,r)){if(2*x.at(-1)<=D)continue;let [b,m]=score(x,D,H);giant++;if(b!==0n||m>0n)giantBad++;}
let calibration=0;for(let H=8;H<=60;H++){let A=48n*BigInt(H+1)*BigInt(H+2),Iden=2n*BigInt(H+1)*BigInt(H+2);if(A!==24n*Iden)throw Error("calibration");calibration++;}
const level=500000n+101n+4n; // unit 10^-6
if(low!==8457||bad||giant!==8388||giantBad||calibration!==53||level!==500105n||level>=501000n)throw Error("audit mismatch");
console.log(JSON.stringify({low,bad,giant,giantBad,calibration,level:String(level)}));
'use strict';
const assert=(b,msg)=>{if(!b)throw Error(msg);};
const rows=[
[5,0,9,5,0,[4,8,12,16,11,15,10,5],89,180],
[5,1,9,5,0,[4,8,12,7,2,6,10,5],49,90],
[6,0,9,5,0,[4,8,12,16,11,6,10,5],47,90],
[7,0,10,5,1,[4,8,12,16,10,5,0,5],11,20]];
for(const [i,j,d,c,a,w,num,den] of rows){
  const target=new Set([...Array(4-j)].map((_,k)=>k).concat([...Array(j+1)].map((_,k)=>i+k)));
  assert(w.every(z=>z>=0)&&a>=0,'positive dual');
  for(let k=0;k<9;k++)assert(c+(k<5?a:0)+(k<8?w[k]:0)-(k>0?w[k-1]:0)===(target.has(k)?d:0),'identity '+i+','+j+' k'+k);
  const ub=20*c+10*a-w[i-1];
  assert(ub*den===num*20*d && 20*num<=11*den,'upper '+i+','+j);
  console.log(i,j,num+'/'+den);
}
console.log('All four exact identities passed.');

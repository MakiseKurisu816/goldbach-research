'use strict';
function rank5VolumeSigned(E,g,v,S=10000){
 const D=6912n,N=BigInt(S),H=S/2,dg=BigInt(v-g),pos=x=>x>0n?x:0n;
 if(!Number.isInteger(H)||v<g||E.some(([s,c])=>!Number.isInteger(s)||s>=S/4||s<v||Math.abs(c)!==1))throw Error('legal endpoint range');
 let e=E.slice().sort((a,b)=>a[0]-b[0]),W=e.reduce((a,[s,c])=>a+s*c,0);
 if(W<0||e.reduce((a,[s,c])=>a+c,0)!==0)throw Error('endpoint charges');
 let m=new Map();for(let i=0;i<e.length;i++)for(let j=i;j<e.length;j++){let s=e[i][0]+e[j][0],c=e[i][1]*e[j][1]*(i===j?1:2);m.set(s,(m.get(s)||0)+c);}
 let c2=[...m].filter(([s,c])=>c!==0).sort((a,b)=>a[0]-b[0]);
 function prefix(E){let p=Array.from({length:6},()=>[0n]);for(let [s,c] of E){let x=BigInt(s),w=BigInt(c);for(let k=0;k<=5;k++){p[k].push(p[k].at(-1)+w);w*=x;}}return {E,p};}
 function query(P,q,k){let {E,p}=P,l=0,r=E.length;while(l<r){let m=(l+r)>>1;if(E[m][0]<q)l=m+1;else r=m;}let Q=BigInt(q);if(k===3)return Q**3n*p[0][l]-3n*Q*Q*p[1][l]+3n*Q*p[2][l]-p[3][l];if(k===4)return Q**4n*p[0][l]-4n*Q**3n*p[1][l]+6n*Q*Q*p[2][l]-4n*Q*p[3][l]+p[4][l];if(k===5)return Q**5n*p[0][l]-5n*Q**4n*p[1][l]+10n*Q**3n*p[2][l]-10n*Q*Q*p[3][l]+5n*Q*p[4][l]-p[5][l];throw Error('degree');}
 let p1=prefix(e),p2=prefix(c2);
 function cross(E,P,q,k){let F=0n;for(let [s,c] of E)F+=BigInt(c)*query(P,q-s,k);return F;}
 function evalR(r,q,k){return r===1?query(p1,q,k):r===2?query(p2,q,k):r===3?cross(e,p2,q,k):cross(c2,p2,q,k);}
 function diff(r,H,k,p){return evalR(r,H-k*g,p)-evalR(r,H-k*v,p);}
 let total=0n,neg=0n,res=0n,bin4=[0,4,6,4,1],bin3=[0,3,3,1],bin2=[0,2,1];
 for(let r=1;r<=4;r++){let k=5-r;total-=BigInt(bin4[r])*(D/(576n*BigInt(k)))*diff(r,S,k,4);}
 for(let r=1;r<=3;r++){let k=3-r;neg-=BigInt(bin3[r])*(k?D/(144n*BigInt(k))*diff(r,H,k,4):D/36n*dg*evalR(r,H,3));}
 res+=D/36n*BigInt(W)*(pos(BigInt(H-3*g))**3n-pos(BigInt(H-3*v))**3n);
 let C=BigInt(H-2*W);
 for(let r=1;r<=2;r++){let k=3-r,K=BigInt(k),b=BigInt(bin2[r]),F4=diff(r,H,k,4);
  res-=b*D/(96n*K)*F4;
  let wg=K*(C-2n*BigInt(g))*evalR(r,H-k*g,3)-2n*evalR(r,H-k*g,4);
  let wv=K*(C-2n*BigInt(v))*evalR(r,H-k*v,3)-2n*evalR(r,H-k*v,4);
  res-=b*D/(24n*K*K)*(wg-wv)+b*D/(16n*K*K)*F4;
 }
 let long=neg+res,positive=3n*total-long+neg;
 if(total<0n||neg<0n||res<0n||neg>total||long<4n*neg||long>4n*total||positive<0n||positive>3n*total)throw Error('geometry or score sign');
 let giant=0n;for(let r=1;r<=3;r++){let k=4-r;giant-=BigInt(bin3[r])*(D/BigInt(144*k))*diff(r,H,k,4);}
 if(giant<0n||giant>neg)throw Error('giant negative-star correction');
 let excess=0n;for(let r=1;r<=3;r++){let k=3-r,h=k+1,K=BigInt(k),J=BigInt(h),d5=diff(r,H,h,5),A=k?144n/K*diff(r,H,k,5):720n*dg*evalR(r,H,4),B=144n/J*d5,JJ=144n/(J*J)*d5+720n/J*(BigInt(g)*evalR(r,H-h*g,4)-BigInt(v)*evalR(r,H-h*v,4));excess-=BigInt(bin3[r])*(A-B-JJ);}if(excess<0n||excess>15n*BigInt(v)*(neg-giant))throw Error('excess moment');
 return [total,long,neg-giant,positive,D*N**4n,giant,excess];
}
return rank5VolumeSigned(E,g,v,S);
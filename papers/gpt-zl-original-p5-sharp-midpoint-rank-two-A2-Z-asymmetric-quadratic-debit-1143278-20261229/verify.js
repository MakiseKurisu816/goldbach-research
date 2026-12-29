"use strict";
const S=10n**24n,B=1000000n,d=249980n,eta=5n,bot=48000n,top=500000n,step=10n;
const ceil=(a,b)=>(a+b-1n)/b;
let I1=0n;
for(let l=bot;l<top;l+=step){
 const u=l+step,t=l-eta;
 const p=t>=d?1n:((7n*d*t-2n*t*t)**2n),q=t>=d?1n:25n*d**4n;
 const q0=B**4n,p0=32n*l*l*(B-l)**2n;
 let N=p,D=q;
 if(p*q0>p0*q){N=p0;D=q0;}
 I1+=S*step*B*N/(u*(B-u)*D);
}
const I2=2482256663182168882169305n, Is=I1+I2;
const cd=75n*d**3n,cn=79n*B*d**2n+84n*B*eta**2n;
const pos=2n*1048573399808638n*10n**8n+2n*48328051999232625975666n;
const Hn=cn*Is*cd-cn*cn*S+pos*cd*cd;
const HH=100n*Hn/(266n*cd*cd);
const IA=(4n*B**3n-24n*bot*bot*B+16n*bot**3n)*S/(3n*B**3n);
const kj=790623311366969591985532n, Elo=26427321647023681741607n, Ehi=6373953611615861372612n, Qhi=3809192926498283360909527n;
const JJ=kj*IA/S-ceil(Qhi*Elo,S)-ceil(1176n*Ehi,100n);
if(I1!==1834733923969967236979395n||ceil(cn*S,cd)!==4213670428759920881413917n||pos!==306370783960192851951332n||HH!==278845067696338861067148n||IA!==1315491157333333333333333n||JJ!==864433513728107082097216n||HH+JJ!==1143278581424445943164364n)throw Error('mixed receipts');
for(const [k,v] of Object.entries({n:(top-bot)/step,I1,I2,energyUpper:ceil(cn*S,cd),pos,HH,IA,JJ,total:HH+JJ}))console.log(k,v.toString());

"use strict";
const S=100000, H=1; // one outward unit is 10^-5
const data=[
    {L:[8000,30000,5000,3000],R:[21500,24000,14000,14500],xi:300},
    {L:[4900,37000,50,50],R:[21000,25000,18000,14900],xi:10},
];
function prove(ok, msg){if(!ok)throw Error(msg);}
function sum(a){return a.reduce((acc,v)=>acc+v,0);}
const reports=[];
for (const {L,R,xi} of data){
   const [p,a1,a2,u]=L, [r,b1,b2,v]=R;
   const x=sum(L),y=sum(R),d=x+y-S;
   const xl=x-4*H,xh=x+4*H,yl=y-4*H,yh=y+4*H,al=r-H,ah=r+H;
   const dl=xl+yl-S,dh=xh+yh-S;
   const mu=[S/2-xh,al-dh,S-ah-yh]; // alpha+delta<x iff alpha+y<1
   prove(mu.every(z=>z>0)&&xl<yl,"Parseval walls");
   prove(2*(a1-H)>xi && 2*(a2-H)>xi && 2*(b1-H)>xi && 2*(b2-H)>xi,"actual nonunit large pairs");
   prove(p+H+2*xi<30000 && r+H+2*xi<31000 &&
        3*30000<S && 3*31000<S &&
        2*30000<S-(r+H) && 2*31000<S-(p+H) &&
        p+r+2*H+4*xi<38850,"old original one-short assumptions");
   prove(xl>30000 && yl>31000 && u+H<S-xh && v+H<S-yh,"old highs and smaller-free roles");
   const half=x+y-u-v-6*H-49900;
   const vv=Math.min(2*yl-a1-a2-2*H,2*xl-b1-b2-2*H);
   const s0=dl;
   const z1=dl-(p+a2+u+3*H), z2=a1-H-yh+xl;
   const k=103*dl-25*(S-dl);
   const j=-(2*xh-yl-4*dl), g=2*dl-(yh-xl);
   const skew=yl+3*xl-2*S;
   // Branch §2 would need α+β>δ+(x/2+2δ).
   const fixedWeil2=xl+6*dl-2*yh; // twice that shortfall
   // Original Pouly: for k>=3, both group caps sum <=1.5(1-y);
   // for k=2 its complementary cap is already negative.
   const poulyOrig2=3*yl-2*S, poulyOrigHigh=2*xl-3*(S-yl);
   // Stronger retained moment: optimized necessary (k-1)δ+(1+1/k)y<1.
   // At k=2 fail, and it increases for all k>=2 if δ>y/6.
   const poulyFull2=2*dl+3*yl-2*S, poulyD=6*dl-yh;
   prove([half,vv,s0,z1,z2,k,j,g,skew,fixedWeil2,poulyOrig2,poulyOrigHigh,poulyFull2,poulyD].every(z=>z>0),"pinned priority exclusion");
   reports.push({x,y,d,margin:mu,half,vv,z1,z2,k,j,g,skew,fixedWeil2,poulyOrig2,poulyOrigHigh,poulyFull2,poulyD});
}
console.log(JSON.stringify(reports));

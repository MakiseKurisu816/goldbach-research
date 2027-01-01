'use strict';
function gapProject(rows,H=10){
 const BASE=2000,END=2400,TOP=2499,Q=10n**24n,S=10000n,A=(END-BASE)/H,X=Math.ceil((TOP-BASE)/H);
 if(!Number.isInteger(A))throw Error('coarse width');
 const AS=X,BS=X*X,AL=new Array((A+1)*AS).fill(0n),AU=AL.slice(),BL=new Array((A+1)*BS).fill(0n),BU=BL.slice();
 let sumL=0n,sumU=0n,rsL=[0n,0n],rsU=[0n,0n],gapCount=0,maxYes=0;
 function addRange(arrL,arrU,sz,i,j,key,l,u){arrL[i*sz+key]+=l;arrL[j*sz+key]-=l;arrU[i*sz+key]+=u;arrU[j*sz+key]-=u;}
 for(let [hex,eL,eU,oL,oU] of rows){let mask=BigInt('0x'+hex),hl=BigInt(eL)-BigInt(oU),hu=BigInt(eU)-BigInt(oL),h=new Int16Array(X),tail=0,at=TOP-1;
  while(at>=BASE){if(mask&(1n<<BigInt(at-BASE))){h[Math.floor((at-BASE)/H)]++;tail++;at--;continue;}let b=at+1;while(at>=BASE&&!(mask&(1n<<BigInt(at-BASE))))at--;let a=at+1,g=Math.max(BASE,a),v=Math.min(END,b);if(!tail||v<=g)continue;gapCount++;
   const len=BigInt(v-g),V=len*BigInt(tail);sumL+=hl*V;sumU+=hu*V;rsL[0]+=BigInt(eL)*V;rsU[0]+=BigInt(eU)*V;rsL[1]+=BigInt(oL)*V;rsU[1]+=BigInt(oU)*V;
   let ranges=[],p=Math.floor((g-BASE)/H),q=Math.floor((v-1-BASE)/H);if(p===q)ranges.push([p,p+1,v-g]);else{let u=BASE+(p+1)*H-g,w=v-(BASE+q*H);if(u)ranges.push([p,p+1,u]);if(q>p+1)ranges.push([p+1,q,H]);if(w)ranges.push([q,q+1,w]);}
   let yes=[];for(let j=0;j<X;j++)if(h[j])yes.push(j);maxYes=Math.max(maxYes,yes.length);
   for(let [i,j,d] of ranges){let l0=hl*BigInt(d),u0=hu*BigInt(d);
    for(let k=0;k<yes.length;k++){let x=yes[k],hx=BigInt(h[x]),l1=l0*hx,u1=u0*hx;addRange(AL,AU,AS,i,j,x,l1,u1);
     for(let t=k;t<yes.length;t++){let y=yes[t],hy=BigInt(h[y]*(x===y?1:2));addRange(BL,BU,BS,i,j,x*X+y,l1*hy,u1*hy);}
    }
   }
  }
 }
 let checkL=0n,checkU=0n,checkBL=0n,checkBU=0n,nn1=0,nn2=0;
 for(let i=0;i<A;i++){if(i){for(let j=0;j<AS;j++){AL[i*AS+j]+=AL[(i-1)*AS+j];AU[i*AS+j]+=AU[(i-1)*AS+j];}for(let j=0;j<BS;j++){BL[i*BS+j]+=BL[(i-1)*BS+j];BU[i*BS+j]+=BU[(i-1)*BS+j];}}
  for(let j=0;j<AS;j++){let p=i*AS+j;if(AL[p]>AU[p])throw Error('single interval');checkL+=AL[p];checkU+=AU[p];if(AL[p]||AU[p])nn1++;}
  for(let j=0;j<BS;j++){let p=i*BS+j;if(BL[p]>BU[p])throw Error('pair interval');checkBL+=BL[p];checkBU+=BU[p];if(BL[p]||BU[p])nn2++;}
 }
 if(checkL!==sumL||checkU!==sumU)throw Error('rank3 exact contact check');
 for(let j=0;j<AS;j++)if(AL[A*AS+j]+AL[(A-1)*AS+j]||AU[A*AS+j]+AU[(A-1)*AS+j])throw Error('single diff closing');
 for(let j=0;j<BS;j++)if(BL[A*BS+j]+BL[(A-1)*BS+j]||BU[A*BS+j]+BU[(A-1)*BS+j])throw Error('pair diff closing');
 return {H,A,X,AL,AU,BL,BU,sumL,sumU,rsL,rsU,gapCount,maxYes,nn1,nn2,checkBL,checkBU};
}
return gapProject(rows,H);
"use strict";
const S=10n**24n,NC=1000n;
const cd=(n,d)=>(n+d-1n)/d;
function sqrt(n){let l=0n,h=1n;while(h*h<n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m*m>=n)h=m;else l=m}return n===0n?0n:h}
function expHi(n,d){if(n<0n)throw Error("negative exponent");let z=S,p=1n,q=1n;for(let k=1n;k<=30n;k++){p*=n;q*=d*k;z+=S*p/q}return cd(S*S,z)}
function cap(tn,td,theta,K){return [2n*K*tn*1000n,K*tn*1000n-theta*td]}
function hull(ps){
  let p=ps[0],q=ps[1]||1n,m=p*q,pts=[];
  function B(k){
    if(ps.length===1) return k*(p-k);
    let a=k/p,r=k%p,b=k/q,s=k%q;
    let rows=(p-r)*a*a+r*(a+1n)**2n,cols=(q-s)*b*b+s*(b+1n)**2n;
    return k*m-p*rows-q*cols+k*k;
  }
  for(let k=0n;k<=m;k++){
    let v=B(k);while(pts.length>=2){let [a,x]=pts[pts.length-2],[b,y]=pts[pts.length-1];if((y-x)*(k-b)>(v-y)*(b-a))break;pts.pop()}
    pts.push([k,v])
  }return [m,pts]
}
function energy(Fn,Fd,h){
 let [m,pts]=h,x=m*Fd;
 for(let i=1;i<pts.length;i++){
   let [a,A]=pts[i-1],[b,B]=pts[i];if(x<=b*Fn){
      let n=Fn*(A*(b*Fn-x)+B*(x-a*Fn)),d=m*m*(b-a)*Fd*Fd;
      return [n,d]
   }
 }throw Error("mean outside hull")
}
function rec(ps,ks,theta,mode,T,K,conj){
 let tt=theta+1n,h=hull(ps);
 let [f,fd]=cap(1n,1n,tt,K),[en,ed]=energy(f,fd,h),P=sqrt(cd(en*S*S,ed)),I=0n;
 for(let i=0n;i<NC;i++){let [fn,den]=cap(2n*NC-i-1n,2n*NC,tt,K),[a,b]=energy(fn,den,h);I+=sqrt(cd(a*S*S,b))}
 I=cd(I,NC);
 let tau=S;for(let j=0;j<ps.length;j++){let p=ps[j],k=ks[j],pk=p**k,phi=pk-pk/p;tau=cd(tau*sqrt(cd(pk*S*S,phi*phi)),S)}
 let cn=125000n-64n*T*T,cs=125000n;
 let E1=cd(expHi(44n*(100000n-486n*theta),10000n*theta)*cs,cn);
 let E2n=expHi(44n*(200000n-(mode===1?972n:486n)*theta),10000n*theta)*cs,E2d=cn;
 if(mode===1){if(T===0n)E2n*=177n;else if(T===3n)E2n*=209n;else throw Error('spline constant');E2d*=1000n}
 let E2=cd(E2n,E2d),root=sqrt(E2*S);
 let factor=S;if(conj===1n){let z=cd(I*sqrt(cd(S*S,2n)),S);if(z<factor)factor=z}else if(conj===2n)factor=S/2n;
 let Pslot=cd(P*root,2n*S),Uslot=cd(cd(tau*E1,S)*factor,2n*S),Ualt=cd(I*root,2n*S);
 if(Ualt<Uslot)Uslot=Ualt;
 let v=Pslot+Uslot;
 return [ps.join(","),ks.join(","),theta,mode,T,K,conj,tau,P,I,factor,E1,E2,Pslot,Uslot,v,cd(v,10n**18n)].map(String)
}
const cases=[[[2n,3n],[6n,4n],142n,1,0n,4n,2n],[[2n,3n],[6n,4n],141n,1,0n,3n,1n],[[101n],[2n],141n,1,0n,4n,2n],[[2n,3n],[6n,4n],138n,1,3n,4n,2n],[[2n,3n],[6n,4n],137n,1,3n,3n,1n],[[101n],[2n],137n,1,3n,4n,2n]];const out=cases.map(c=>rec(...c));
if(JSON.stringify(out)!==JSON.stringify([["2,3","6,4","142","1","0","4","2","41666666666666666666667","964566894746248179129049","973433160443118107227052","500000000000000000000000","382819550136384730399979","25939493010092444859274","77675328450869957219369","3987703647254007608334","81663032098123964827703","81664"],["2,3","6,4","141","1","0","3","1","41666666666666666666667","971927532846279433574309","984004829424790744572323","695796487606581529920800","374498539504655470359059","24824100628128238929208","76566827174965115345507","5428641008356956113897","81995468183322071459404","81996"],["101","2","141","1","0","4","2","10000000000000000000000","1036110996744750612559530","1050525406688177764525199","500000000000000000000000","374498539504655470359059","24824100628128238929208","81623093225391024590110","936246348761638675898","82559339574152663266008","82560"],["2,3","6,4","138","1","3","4","2","41666666666666666666667","963938824084498735249045","972536185026515499135231","500000000000000000000000","351555689107811682504135","25711575712479362421335","77282973467744517349111","3662038428206371692752","80945011895950889041863","80946"],["2,3","6,4","137","1","3","3","1","41666666666666666666667","971072159477454610331599","982770611420005545939920","694923763685935385206032","343468394220214941410633","24542228284289220207657","76063884956926880933871","4972590608722423813531","81036475565649304747402","81037"],["101","2","137","1","3","4","2","10000000000000000000000","1035078908466895190364215","1049061735382603714755838","500000000000000000000000","343468394220214941410633","24542228284289220207657","81077520600872801868209","858670985550537353527","81936191586423339221736","81937"]]))throw Error('receipt mismatch');for(const r of out)console.log(r.join('\t'));

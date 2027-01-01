// Directed fixed-point upper quadrature for rank3 and rank4 one-giant receiver.
const S=10n**18n;
function up(n,d){return (n+d-1n)/d}
function ml(a,b){return a*b/S}
function mh(a,b){return up(a*b,S)}
function dl(a,b){return a*S/b}
function dh(a,b){return up(a*S,b)}
function mn(a,b){return a<b?a:b}
function mx(a,b){return a>b?a:b}
const zero=0n, one=S, half=S/2n;
function Hh(x){return 3n*mh(x,x)-2n*ml(ml(x,x),x)}
function tq(xl,tl,th){ // upper t(1-x-t), t in [tl,th], x>=xl
 const v=one-xl;
 return mn(mh(th,v-tl), up(mh(v,v),4n));
}
function calc(Bnum,Bden,J){
 const B=Bnum*S/Bden, jn=BigInt(J), step=S/jn;
 if(S%jn||B*Bden!==Bnum*S)throw new Error('grid or B not exact');
 let I3=0n,I4=0n;
 for(let i=0;i<J;i++){const ul=BigInt(i)*step,uh=ul+step;
 for(let j=0;j<J;j++){const ol=BigInt(j)*step,oh=ol+step;
 const dlo=half-dh(mh(oh,uh),2n*(2n*S+uh)),dhi=half-dl(ml(ol,ul),2n*(2n*S+ul));
 const yu=dh(one,2n*(one+ul))+dh(mh(oh,uh),2n*ml(one+ul,2n*S+ul));
 const xh=mn(up(S,3n),mh(uh,yu));
 const wgt=mn(one,Hh(xh)+Hh(mn(half,yu))+Hh(dhi));
 const jac=dh(one,ml(2n*S+ul,one+dl(ml(ol,ul),2n*S+uh)));
 const rec=dh(B,ml(dlo,dlo-B));
 I3+=mh(mh(wgt,jac),rec);
 }}
 for(let i=0;i<J;i++){const ul=BigInt(i)*step,uh=ul+step;
 for(let j=0;j<J;j++){const vl=BigInt(j)*step,vh=vl+step;
 const Dlo=2n*S+vl+ml(ul,vl),Dhi=2n*S+vh+mh(uh,vh);
 for(let k=0;k<J;k++){const ol=BigInt(k)*step,oh=ol+step;
 const wl=dl(ol,Dhi),wh=dh(oh,Dlo);
 const xl=ml(ml(ul,vl),wl),xh=mh(mh(uh,vh),wh);
 const yl=ml(vl,wl),yh=mh(vh,wh);
 const dlo=one-mh(oh,dh(Dhi-one,Dhi)),dhi=one-ml(ol,dl(Dlo-one,Dlo));
 let w=zero;
 if(dhi>=half)w=mx(w,12n*mh(vh,mh(wh,wh)));
 if(dlo<=half){
   if(yh+wh>=half){
    const star=mn(4n*S-2n*xl,6n*xh-4n*ml(xl,xl)+6n*(tq(xl,yl,yh)+tq(xl,wl,wh)+tq(xl,dlo,dhi)));
    w=mx(w,star);
   }
   if(yl+wl<=half){
    const el=mx(zero,half-dhi),eh=mx(zero,half-dlo);
    const frac=xl>zero?mn(one,dh(eh,xl)):one;
    const neg=xh>zero?4n*dl(ml(ml(el,el),el),xh):zero;
    const tri=mn(375n*S/100n,3n*frac-neg+12n*mh(yh,wh));
    w=mx(w,tri);
   }
 }
 const jac=dh(one,Dlo),rec=dh(B,ml(dlo,dlo-B));
 I4+=mh(mh(w,jac),rec);
 }}}
 const C3=up(8n*I3,jn*jn),C4=up(8n*I4,jn*jn*jn);
 return {B:String(B),grid:J,C3:String(C3),C4:String(C4),sum:String(C3+C4),den:String(S)};
}
console.log(calc(3n,1000n,80));console.log(calc(1n,400n,40));console.log(calc(1n,500n,40));
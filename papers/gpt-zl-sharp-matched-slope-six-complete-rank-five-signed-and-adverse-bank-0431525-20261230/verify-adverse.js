
const Q=2**22, QQ=Q*Q,lf=(a,b)=>Math.floor(a*b/Q),uf=(a,b)=>-Math.floor(-a*b/Q);
function divfloor(n,d){let k=Math.floor(n/d);if(k*d>n)k--;if((k+1)*d<=n)k++;return k;}
function divceil(n,d){return -divfloor(-n,d)}
const n=128;if(Q%n)throw Error('grid');const h=Q/n;
function d2(x,y,z,v,f){return f(x,y)+f(x,z)+f(x,v)+f(y,z)+f(y,v)+f(z,v)}
function d3(x,y,z,v,f){const a=f(x,y),b=f(z,v);return f(a,z)+f(a,v)+f(b,x)+f(b,y)}
function d4(x,y,z,v,f){return f(f(x,y),f(z,v))}
let total=0, ne=0, m=0;
const tm=Date.now();
for(let th=0;th<Q;th+=h)for(let al=0;al<Q;al+=h)for(let be=0;be<Q;be+=h){
  const tL=lf(be,Q+lf(Q-th-h,al)),tU=uf(be+h,Q+uf(Q-th,al+h));
  const zmL=divfloor(QQ,2*(2*Q+tU)),zmU=divceil(QQ,2*(2*Q+tL));
  const abL=lf(al,be),abU=uf(al+h,be+h),tabL=lf(th,abL),tabU=uf(th+h,abU);
  for(let ro=0;ro<Q;ro+=h){
    const zL=lf(ro,zmL), zU=uf(ro+h,zmU);
    const xL=lf(abL,zL),xU=uf(abU,zU),yL=lf(be,zL),yU=uf(be+h,zU);
    const uL=lf(tabL,zL),uU=uf(tabU,zU);
    const vL=Math.max(Q/8,Q/2-uf(ro+h,Q/2-zmL)),vU=Q/2-lf(ro,Q/2-zmU);
    const wL=Math.max(Math.floor(Q/3),Q/2-uU);
    const e2L=d2(xL,yL,zL,vL,lf),e2U=d2(xU,yU,zU,vU,uf);
    const u2=uf(uU,uU),u4=uf(u2,u2),cl=(256*uU-16*Q);
    const mul=lf(uL,Q+4*uL);
    const qi=Math.max(32*uf(e2L,e2L)-16*lf(e2L,mul),32*uf(e2U,e2U)-16*lf(e2U,mul));
    const e3=cl<0?d3(xL,yL,zL,vL,lf):d3(xU,yU,zU,vU,uf);
    const a=8*u2+32*u4+qi+uf(cl,e3)-832*d4(xL,yL,zL,vL,lf);
    if(a<=0)continue;ne++;
    const wv=lf(wL,vL),cost=divceil(Q*uf(zmU,a),wv);
    total+=cost;m=Math.max(m,cost);
  }
}
if(!Number.isSafeInteger(total))throw Error('sum overflow');
if(ne!==268191368||total!==98025828839643||m!==4358495)throw Error('adverse receipt');
console.log(JSON.stringify({Q,n,total,ne,upper:total/(Q*n**4),m,ms:Date.now()-tm}));
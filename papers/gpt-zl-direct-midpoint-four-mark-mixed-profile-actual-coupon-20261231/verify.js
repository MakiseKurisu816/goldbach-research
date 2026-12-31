"use strict";
// GPT and ZL. Entirely integer, directed-down lower bounds. Node >= 14.
const A=10n**12n, Q=10n**42n, z=48n*A/1000n, half=A/2n;
function min(...xs){return xs.reduce((a,b)=>a<b?a:b)}
function dec(x){const s=x.toString().padStart(43,"0");return s.slice(0,-42)+"."+s.slice(-42)}
function calc(d){
 const yl=half-49n*d/100n, yh=half-d/100n, dt1=A/10000n, dt2=A/500n, dt3=dt2, slack=A/100000n;
 let net=0n, Iup=0n, n=0n;
 for(let a=A*190n/1000n;a<A*199n/1000n;a+=dt1){
   const b=a+dt1;
   const T=min((A+a)/2n,(32n*A-34n*b)/39n,57n*A/64n-3n*b/2n)-slack;
   if(T>=3n*A/5n||T<=yh+2n*z||2n*b>=T)continue;
   // u=(T-yh-2z)/z, lower log(1+u) >= u-u²/2
   const v=T-yh-2n*z;
   if(v<=0n||v>=z)throw Error("sieve s");
   for(let c=A*100n/1000n;c<A*198n/1000n;c+=dt2){
     const e=c+dt2;if(e>=a||b+2n*e>=T)continue;
     for(let f=A*48n/1000n;f<A*160n/1000n;f+=dt3){
       const g=f+dt3;if(g>=c||b+e+2n*g>=T)continue;
       const lo=yl-b-e-g, hi=yh-a-c-f;
       if(lo<=z||hi>=f||yh+hi>=T)continue;
       if(yh>=half||yl<=half-d/2n||yl>=yh||g>=c||e>=a||hi<=lo)throw Error("ordering");
       const V=dt1*dt2*dt3*(yh-yl);
       // All coordinates scaled by A. 2 log(1+u)/(T-yl) >= A v(2z-v)/(z²(T-yl)).
       net+=Q*V*A*v*(2n*z-v)/(b*e*g*hi*z*z*(T-yl));
       // Buchstab bound 0.57 valid for u >= 2.
       const D=100n*z*a*c*f*lo, U=Q*V*57n*A;
       Iup+=(U+D-1n)/D;
       n++;
     }
   }
 }
 // Complete semiprime subcell .08<=x<=.499 contributes log(.499/.08).
 // Lower by positive log series log y=2(atanh((y-1)/(y+1))).
 const p=419n,r=579n; let lb=0n, pp=p,rr=r;
 for(let j=0n;j<110n;j++){lb+=2n*Q*pp/(rr*(2n*j+1n)); pp*=p*p;rr*=r*r;}
 console.log("d="+ (d*A/A).toString()+"/1e12; boxes="+n.toString()+"; P/Y4 lower="+dec(net)+"; I_Y4 upper="+dec(Iup)+"; L/Y4 upper="+dec(Iup-net)+"; minus D_ge3/Y4 lower="+dec(net*lb/Q));
}
for(const d of [10n**9n,10n**6n,10n**3n])calc(d);
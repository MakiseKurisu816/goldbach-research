
const K=8093354927222295538109283480777n,L0=771986767795287347675547485475n,U=416010081984945551891516000000n;
function fact(n){let a=1n;for(let i=2n;i<=n;i++)a*=i;return a;}
const exact=[
 [12n,28n,292382160n,2366352595267897569590754621n,769620415200019450105956730854n,-353610333215073898214440730854n],
 [13n,30n,357660560n,289467385554908546664566768n,771697300409732439128882918707n,-355687218424786887237366918707n],
 [14n,33n,472759760n,38262125329884299052456158n,771948505669957463376495029317n,-355938423685011911484979029317n]];
for(const [p,L,poly,ch,low,high] of exact){
 const n=12n,den=fact(n)*p**n;
 let s=0n;for(let j=0n;j<=n;j++)s+=L**j*p**(n-j)*(fact(n)/fact(j));
 if(s<=10n*den)throw Error('log bound');
 const D=10n**p, b=12288n*L**3n+27232n*L**2n+44832n*L+30800n;
 const d=(K*(D*D*b+800n)+D**3n-1n)/D**3n;
 if(b!==poly||d!==ch||L0-d!==low||U-low!==high)throw Error('fixed taper debit');
 console.log([p,L,poly,ch,low,high].map(String).join(' '));
}
// Round 26: exact directed positive-switch fixed-dyad giant lower.
// node scripts/verify_far_fixed_dyad_positive_switch_20270101.js
const C=10n**15n,D=10000n,ceil=(a,b)=>(a+b-1n)/b;
const assert=(x,m)=>{if(!x)throw Error(m)};
// Directed normalized linear sieve functions Fbar,fbar.
const Fl=[],Fu=[],fl=[],fu=[],PLF=[0n],PUF=[0n],PLf=[0n],PUf=[0n];
for(let i=0;i<=53000;i++){
 const d=D+BigInt(i);
 Fl[i]=(2n*C*D+(i>=20000?PLf[i-10000]-PLf[10000]:0n))/(d+1n);
 Fu[i]=ceil(2n*C*D+(i>=20000?PUf[i-9999]-PUf[10000]:0n),d);
 fl[i]=i<10000?0n:PLF[i-10000]/(d+1n);
 fu[i]=i<10000?0n:ceil(PUF[i-9999],d);
 PLF.push(PLF.at(-1)+Fl[i]);PUF.push(PUF.at(-1)+Fu[i]);
 PLf.push(PLf.at(-1)+fl[i]);PUf.push(PUf.at(-1)+fu[i]);
}
assert(fl[52375]===561402185800027n && Fu[52375]===561516816293449n,"sieve cell");
 // Directed Buchstab upper on [7.2,8.2]; the delay equation propagates
 // this uniform upper to all u>=8.2.
const S=10n**9n,B=1000n;
const wl=Array(8202).fill(0n),wu=Array(8202).fill(0n),
      PL=Array(8203).fill(0n),PU=Array(8203).fill(0n);
let mx=0n;
for(let j=1000;j<=8200;j++){
 const J=BigInt(j);
 if(j<2000){wl[j]=B*S/(J+1n);wu[j]=ceil(B*S,J);}
 else{wl[j]=(B*S+PL[j-1000])/(J+1n);wu[j]=ceil(B*S+PU[j-999],J);}
 PL[j+1]=PL[j]+wl[j];PU[j+1]=PU[j]+wu[j];
 if(j>=7200 && wu[j]>mx)mx=wu[j];
}
assert(mx<=562000000n,"Buchstab upper .562");
const total=fl[52375];
// .548 source: Y=.005, low p<=.4836, e=.0163, stripe through .501.
const low=ceil(Fu[22600]*4786n,10000n);
const stripe=ceil(C*2n*549n*562n*174n,1000n*1000n*478n);
const prime=ceil(C*401n*50n,100n*10000n);
const net=total-low-stripe-prime;
assert(low===297846516540285n && stripe===224625991631800n &&
       prime===20050000000000n && net===18879677627942n,"strict giant total");
assert(net>18000000000000n,"strict giant lower > .018 units P0/Y");
// .548 source: Y=.0055, low p<=.48225, e=.01765, stripe through .5.
const low2=ceil(Fu[22090]*47675n,100000n);
const stripe2=ceil(C*2n*549n*562n*1775n,1000n*1000n*4780n);
const prime2=ceil(C*401n*55n,100n*10000n);
const net2=total-low2-stripe2-prime2;
assert(low2===299981942045468n && stripe2===229144330543934n &&
       prime2===22055000000000n && net2===10220913210625n,"larger floor total");
assert(net2>9000000000000n,"larger floor lower > .009 units P0/Y");
// Independent literal mark at kappa=.7499, Y=.0001.
// q0 in [.0801,.0802], low p<=.4187, e=.0010, stripe through .501.
const mt=total*9198n/10000n;
const ml=ceil(C*4186n*562n,10000n*1000n);
const ms=ceil(C*2n*750n*562n*823n,1000n*1000n*2497n);
const mn=mt-ml-ms; // there is NO prime-output correction: literal q0 divides n.
assert(mn>3000000000000n,"marked source strict giant > .003 units marked P0/Y");
console.log("Buchstab max",String(mx));
for(const [name,values] of [["strict .005",[total,low,stripe,prime,net]],[".0055",[total,low2,stripe2,prime2,net2]],["marked .7499",[mt,ml,ms,0n,mn]]])console.log(name,values.map(String));
// Same positive switch at kappa=.7499, unmarked, larger fixed floor .019.
// Low cap .4378, e=.0621, stripe through .501, switched level .2497.
const largeLow=ceil(Fu[22684]*4188n,10000n);
const largeStripe=ceil(C*2n*750n*562n*632n,1000n*1000n*2497n);
const largePrime=ceil(C*401n*190n,100n*10000n);
const largeNet=total-largeLow-largeStripe-largePrime;
assert(Fu[22684]===621261768132719n && largeLow===260184428493983n &&
       largeStripe===213366439727674n && largePrime===76190000000000n &&
       largeNet===11661317578370n,"larger far floor .019");
assert(largeNet>10000000000000n,"larger far floor strict giant > .01");
console.log("larger far floor .019",[total,largeLow,largeStripe,largePrime,largeNet].map(String));
console.log("All certificates verified.");

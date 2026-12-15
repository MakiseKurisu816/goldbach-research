// Exact directed replay. Run with node verify_rank_six_seven_source_replacement.js.
const check = (yes, what) => { if (!yes) throw new Error(what); };
const G = 10n**17n;
const ceil = (a,b) => (a+b-1n)/b;

// Same directed trapezoids as the rank-five verifier, at k=16000.
const k = 16000, end = 5*k, pad = ceil(G, BigInt(k)**3n);
const fLo = Array(end+1).fill(G), fHi = Array(end+1).fill(G);
const lLo = Array(end+1).fill(0n), lHi = Array(end+1).fill(0n);
function step(old, array, j, upper) {
    const J = BigInt(j);
    const num = array[j-1]*J+array[j]*(J-1n), den = 2n*J*(J-1n);
    return old+(upper ? ceil(num,den)+pad : num/den-pad);
}
for (let i=2*k+1;i<=end;i++) {
    const j=i-k;
    if (i>3*k) {
        fLo[i]=step(fLo[i-1],lLo,j,false);
        fHi[i]=step(fHi[i-1],lHi,j,true);
    }
    lLo[i]=step(lLo[i-1],fLo,j,false);
    lHi[i]=step(lHi[i-1],fHi,j,true);
}
const price=Array(598).fill(0n);
for (let j=556;j<=597;j++) price[j]=ceil(2000n*fHi[3*j*k/400],BigInt(j));
const rebate=559152613025916n;
const oldFloor=2n*fLo[6669*k/1600]*100000n/55575n-rebate;
check(oldFloor===426692874737763266n,"old price floor");

// Rank-six cells: repeated floor bins restrict their coordinate order.
const L=3000, a=400, delta=3;
const fac=[1n,1n,2n,6n,24n,120n], x=Array(6).fill(0);
const mass=Array(598).fill(0n), pref=G*BigInt(L)*BigInt(delta)**5n;
let cells=0;
function tier(lo,hi) {
    if (hi>=1320) return 0;
    return Math.min(597,Math.floor((12*lo+21368)/60),Math.floor((59990-20*hi)/60));
}
function cell(total) {
    const z=L-total;
    if (z-5*delta<x[4]+delta) return;
    x[5]=z;
    cells++;
    let j=0;
    for (let i=0;i<6;i++) for (let h=i+1;h<6;h++) {
        const v=x[i]+x[h];
        j=Math.max(j,h===5?tier(v-4*delta,v):tier(v,v+2*delta));
        for (let m=h+1;m<6;m++) {
            const w=v+x[m];
            j=Math.max(j,m===5?tier(w-3*delta,w):tier(w,w+3*delta));
        }
    }
    if (j<556) return;
    let den=BigInt(z), repetitions=1;
    for (let i=0;i<5;i++) {
        den*=BigInt(x[i]+delta);
        if (i<4 && x[i+1]===x[i]) repetitions++;
        else { den*=fac[repetitions]; repetitions=1; }
    }
    mass[j]+=pref/den;
}
function visit(i,start,s) {
    if (i===5) { cell(s); return; }
    for (let z=start;s+(6-i)*z<=L;z+=delta) {
        x[i]=z;
        visit(i+1,z,s+z);
    }
}
visit(0,a,0);
let gain=0n, totalMass=0n;
for (let j=556;j<=597;j++) {
    totalMass+=mass[j];
    if (oldFloor>price[j]) gain+=(oldFloor-price[j])*mass[j];
}
const gain6=gain/G;
check(cells===4132096&&totalMass===17111417336659n,"rank six mass");
check(gain6===358365988858n,"rank six gain");

// All rank seven: harmonic density >=7^7, sorted excess simplex.
const factorial=(n)=>n<2n?1n:n*factorial(n-1n);
const mass7=G*7n**7n/(15n**6n*factorial(6n)*factorial(7n));
const gain7=(oldFloor-price[571])*mass7/G;
check(mass7===1992396145n&&gain7===18299269n,"rank seven");

// Same three terms of the global ledger, with one stronger [X,R] cap.
const tightH=427252029385407200n, gain5=29189785141747n;
const xcap=ceil((tightH-rebate)*161011n,10n**7n)-gain5-gain6-gain7;
const global=896229696063781532n+2n*(6841100000000000n-xcap);
check(xcap===6840676508769915n,"tail upper");
check(global===896230543046241702n,"global lower");
console.log({
    rankSixMass:String(totalMass), rankSixSaving:String(gain6),
    rankSevenMass:String(mass7), rankSevenSaving:String(gain7),
    tailUpper:String(xcap), globalLower:String(global), scale:String(G)
});

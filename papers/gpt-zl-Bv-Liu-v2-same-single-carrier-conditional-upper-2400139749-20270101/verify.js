"use strict";
const Q=10n**21n;
let kappa=840855343611220408013n; // / Q
let IR=2599610154052137727n*1000n; // / Q, downward
const KW=3391366285n*(Q/10n**9n);
const KL=3219803126031248500n*1000n; // / Q
const K1=6439606252062497000n*1000n; // / Q
const old=2528028176422233378n*1000n;
const lower=268884058990296857729n;
const ceil=(n,d)=>{if(n<0n)throw Error("nonnegative expected"); return (n+d-1n)/d;};
const assert=(x,msg)=>{if(!x)throw Error(msg);};
assert(KL*2n===K1,"K1/2");
assert(KW>KL && IR>Q && kappa<Q && KL*IR>KW*Q,"monotonicity");
const UcomNum=KL*Q*Q+(Q-kappa)*(KW*Q-KL*IR);
const UallNum=KL*(Q*Q-(Q-kappa)*(IR-Q));
const finalQ=10n**18n;
const uc=ceil(UcomNum*finalQ,Q**3n);
const ua=ceil(UallNum*finalQ,Q**3n);
const gap=ceil(ua*1000n-lower,1000n);
const gapc=ceil(uc*1000n-lower,1000n);
const saving=old/1000n-ua;
const savingc=old/1000n-uc;
console.log({compositeOnly:uc.toString(),bothTerms:ua.toString(),gapBoth:gap.toString(),gapComposite:gapc.toString(),savedUpperBudget:saving.toString(),savedCompositeBudget:savingc.toString(),denominator:finalQ.toString()});

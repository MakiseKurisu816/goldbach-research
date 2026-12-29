"use strict";
const A=(x,m)=>{if(!x)throw Error(m)};
const B=1000000n;
// Derivative lower times actual interval and y: 0.507*0.007*(.004)^2*(3-.112)/(144*(.140)^4)>29e-7.
const dnum=507000n*7000n*4000n**2n*(3n*B-8n*14000n);
const dden=144n*140000n**4n*B;
A(dnum*10000000n>29n*dden,"strict derivative");
// mass ratio u/eps=1e9, true tail <=80*2^-87 times this ratio.
const mass=10n**9n, tn=80n*mass,td=2n**87n;
const pnum=29n*(2n*mass-3n),pden=3n*10n**7n;
A((pnum-1933n*pden)*td>tn*pden,"whole conjunction magnitude");
const x=406000n, y=B-2n*x,cnum=5n*y**3n*B**2n-3n*y**5n,cden=2n*B**5n;
const IloN=4n*21000n*(cden-cnum),IloD=B*cden;
A(IloN*1000n>82n*IloD,"actual H2 source lower");
A(1933n*IloN>158n*IloD,"selected magnitude >158");
A(1923n*IloN>157n*IloD,"complement magnitude >157");
console.log("strict derivative: true; conjunction < -1933; I2 > .082; magnitude >158; complement >157");

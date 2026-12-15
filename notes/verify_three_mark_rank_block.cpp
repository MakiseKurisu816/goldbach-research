#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <cstdio>
#include <vector>
using i64=long long;
using i128=__int128_t;
using V=std::vector<i64>;
constexpr int K=200000, N=17*K;
constexpr i64 G=1000000000000000LL;
constexpr int AL=1071545, AU=1071546, BL=853290, BU=853291;
V Rl(AU+1,G), Ru(AU+1,G), Al(N+1), Au(N+1), Bl(N+1), Bu(N+1);
i64 down(i128 a, i128 b){return a/b;}
i64 up(i128 a, i128 b){return (a+b-1)/b;}
void setup(){
 for(int j=2*K;j<AU;++j){i64 k=j-2*K;
  Rl[j+1]=Rl[j]-up((i128)2*(k+1)*(k+1)*Ru[k],(i128)j*j*j);
  Ru[j+1]=Ru[j]-down((i128)2*k*k*Rl[k+1],(i128)(j+1)*(j+1)*(j+1));
  assert(Rl[j+1]>0&&Rl[j+1]<=Ru[j+1]);
 }
 i64 AH=up((i128)8*G*G,Rl[AU]), ALow=down((i128)8*G*G,Ru[AL]);
 for(int i=0;i<=N;++i){i64 j=i-1,p=i-K,q=j-K;
  if(i<=AL){Al[i]=down((i128)8*G*G,Ru[i]);Au[i]=up((i128)8*G*G,Rl[i]);}
  else{
   Al[i]=i<=AU?ALow:Al[j]+down((i128)2*j*Bl[q],(i128)p*p);
   Au[i]=std::max(Au[j],AH)+up((i128)2*i*Bu[p],(i128)q*q);
  }
  if(j>=BU)Bl[i]=Bl[j]+down((i128)2*j*Al[q],(i128)p*p);
  if(j>=BL)Bu[i]=Bu[j]+up((i128)2*i*Au[p],(i128)q*q);
  assert(Al[i]<=Au[i]&&Bl[i]<=Bu[i]);
 }
}
constexpr i64 S=1000000000000LL, D=1019900000000LL, B=135500000000LL;
constexpr int J=65536, M=180, END=7*J;
typedef std::array<i64,2> I;
V r3(END+1),r4(END+1),r5(END+1),r6(END+1);
constexpr i64 CLOW=2*S/15, CUP=(2*S+14)/15;
std::array<I,M+1> ang;
void ranks(){
 V prev(END+1),curr(END+1);
 for(int j=J;j<=END;j++)prev[j]=G;
 for(int r=2;r<=6;r++){
  std::fill(curr.begin(),curr.end(),0);
  for(int j=2*J;j<END;j++)curr[j+1]=curr[j]+up(prev[j+1-J],j-J);
  prev.swap(curr);
  if(r==3)r3=prev;
  if(r==4)r4=prev;
  if(r==5)r5=prev;
  if(r==6)r6=prev;
 }
 for(int i=0;i<=M;i++)ang[i]={CLOW+down((i128)(B-CLOW)*i,M),CUP+up((i128)(B-CUP)*i,M)};
}
i64 one_factor(i64 fnum,i64 den){return up((i128)fnum*S,den);}
i64 lower_joint(){
 i128 acc=0;
 for(int i=0;i<M;i++)for(int j=0;j<M;j++)for(int k=0;k<M;k++){
  i64 qlow=D-ang[i+1][1]-ang[j+1][1]-ang[k+1][1], qhigh=D-ang[i][0]-ang[j][0]-ang[k][0];
  int index=down((i128)qlow*K,B);
  i64 val=Bl[index];
  val=down((i128)val*S,qhigh);
  val=down((i128)val*S,qhigh);
  val=down((i128)val*S,ang[i+1][1]);
  val=down((i128)val*S,ang[j+1][1]);
  val=down((i128)val*S,ang[k+1][1]);
  acc+=val;
 }
 i64 rate=down(acc,2LL*M*M*M);
 for(int i=0;i<3;i++)rate=down((i128)rate*(B-CUP),S);
 return rate;
}
std::array<i64,4> tail(){
 i128 acc1=0,acc2=0,pr1=0,pr2=0;
 for(int i=0;i<M;i++){
  i64 t=ang[i][0],T=ang[i+1][1];
  int z=up((i128)(S-t)*J,B);
  i64 f=one_factor(r4[z]+r5[z]+r6[z],t);
  acc1+=one_factor(f,S-T);
  pr1+=one_factor(up((i128)4*G*S,S-T-400000000LL),t);
  for(int j=0;j<M;j++){
   i64 u=ang[j][0],U=ang[j+1][1];
   z=up((i128)(S-t-u)*J,B);
   i64 h=one_factor(one_factor(r3[z]+r4[z]+r5[z],t),u);
   acc2+=one_factor(h,S-T-U);
   i64 level=S/2-std::max(T,U)/2-std::min(T,U)-200000001LL;
   pr2+=one_factor(one_factor(up((i128)2*G*S,level),t),u);
  }
 }
 i64 mass1=up((i128)up(acc1,M)*(B-CLOW),S);
 i64 price1=up((i128)up(pr1,M)*(B-CLOW),S);
 i64 mass2=up((i128)up((i128)up(acc2,2*M*M)*(B-CLOW),S)*(B-CLOW),S);
 i64 price2=up((i128)up((i128)up(pr2,2*M*M)*(B-CLOW),S)*(B-CLOW),S);
 return {mass1,mass2,price1,price2};
}
int main(){
 setup();ranks();
 i64 base=lower_joint();
 auto a=tail();
 i64 charge=up((i128)a[0]*a[3],G)+up((i128)a[1]*a[2],G);
 printf("scale 10^15 raw %lld; tail masses %lld %lld prices %lld %lld; charge %lld net %lld\n",base,a[0],a[1],a[2],a[3],charge,base-charge);
 assert(base==10219235284LL && charge==9082689448LL);
 assert(base-charge>1136540000LL);
}

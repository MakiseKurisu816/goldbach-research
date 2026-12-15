// Exact six-depth first-opposite-color replay at working marked level 1.0259.
// Cutoffs c=.06, a=2/15; ancestors use ordinary level 1 in the limit.
// The separate marked transfer at admitted level 1.0260 is an arithmetic input.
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
constexpr i64 S=1000000000000LL, C=60000000000LL, DI=25900000000LL;
constexpr i64 OUTER=5357750000000LL;
constexpr int SLICES=6;
i64 Flo(int i){assert(i>0&&i<=N);return down((i128)Al[i]*K*K,(i128)i*i);}
i64 fhi(int i){assert(i>0&&i<=N);return up((i128)Bu[i]*K*K,(i128)i*i);}
i64 early_upper_der(int lo,int hi){
 hi=std::min(hi,AU);
 assert(lo>2*K&&hi>2*K);
 i64 v=up((i128)(hi-2*K)*(hi-2*K)*Ru[hi-2*K],(i128)K*K);
 v*=8;
 for(int j=0;j<4;j++)v=up((i128)v*K,lo);
 for(int j=0;j<2;j++)v=up((i128)v*G,Rl[hi]);
 return Flo(hi)-v;
}
i64 gain_der(bool lower,i64 qlo,i64 qhi,i64 zlo,i64 zhi){
 int sl=down((i128)qlo*K,zhi),sh=up((i128)qhi*K,zlo);
 i64 u=0;
 if(lower){
  if(sl<=BU)return 0;
  u=Flo(sh-K)-fhi(sh);
 }else{
  u=G;
  if(sl<=AU)u=std::min(u,early_upper_der(sl,sh));
  if(sh>=AL)u=std::min(u,Flo(sh)-fhi(sh-K));
 }
 if(u<=0)return 0;
 i64 v=down((i128)2*u*S,qhi);
 v=down((i128)v*S,zhi);
 return down((i128)v*S,zhi);
}
struct B {i64 lo,hi;};
template<int dep> class Quad {
 public:
 int M; i128 accum=0;
 std::array<B,dep> t;
 explicit Quad(int m):M(m){}
 void go(int j,i64 jac){
  if(!jac)return;
  if(j==dep){
   i64 qlo=S,qhi=S,denom=S;
   for(B v:t){qlo-=v.hi;qhi-=v.lo;denom=up((i128)denom*v.hi,S);}
   i64 sum=0;
   for(int k=0;k<SLICES;++k){
    i64 l=qlo+down((i128)DI*k,SLICES),h=qhi+up((i128)DI*(k+1),SLICES);
    sum+=gain_der(dep%2==0,l,h,t.back().lo,t.back().hi);
   }
   i64 g=down((i128)2*jac*S,denom);
   g=down((i128)g*DI,(i128)S*SLICES);
   accum+=down((i128)g*sum,S);
   return;
  }
  B top=j==0?B{down((i128)2*S,15),up((i128)2*S,15)}:t[j-1];
  // Root cutoffs: odd upper parents are opened only above alpha_2.
  // For the depth-three and depth-five gates, t_{j+1} < q/(1+alpha_hi).
  if ((dep>=4 && j==2) || (dep>=6 && j==4)){
   i64 qlo=S,qhi=S;
   for(int k=0;k<j;++k){qlo-=t[k].hi; qhi-=t[k].lo;}
   top.lo=std::min(top.lo,down((i128)qlo*S,S+OUTER));
   top.hi=std::min(top.hi,up((i128)qhi*S,S+OUTER));
  }
  if(top.lo<=C)return;
  i64 next=down((i128)jac*(top.lo-C),S);
  for(int i=0;i<M;++i){
   t[j]={C+down((i128)(top.lo-C)*i,M),C+up((i128)(top.hi-C)*(i+1),M)};
   go(j+1,next);
  }
 }
 i64 get(){
  go(0,S);
  i128 dem=G;
  for(int i=0;i<dep;++i)dem*=M;
  return down(accum*1000000000000LL,dem);
 }
};
// Directed upper endpoint of H(.55575,2/15), using the same
// trapezoid enclosure as the published rank-five source refinement.
i64 upper_h_endpoint(){
 constexpr int k=160000, e=6669*k/1600;
 constexpr i64 pscale=100000000000000000LL;
 const i64 pad=up(pscale,(i128)k*k*k);
 V F(e+1,pscale),f(e+1,0);
 auto advance=[&](const V& w,int j){return up((i128)w[j-1]*j+(i128)w[j]*(j-1),(i128)2*j*(j-1))+pad;};
 for(int i=2*k+1;i<=e;++i){const int j=i-k;
  if(i>3*k) F[i]=F[i-1]+advance(f,j);
  f[i]=f[i-1]+advance(F,j);
 }
 assert(F[e]==118722657665470004LL);
 return up((i128)2*F[e]*100000,55575);
}
int main(){
 setup();
 const i64 m2=Quad<2>(1000).get(), m3=Quad<3>(220).get(),
           m4=Quad<4>(62).get(), m5=Quad<5>(30).get(), m6=Quad<6>(15).get();
 assert(Bl[15*K/2]==17596698663989441LL && Bu[15*K/2]==17596875533231871LL);

 assert(m2==21358671005LL && m3==9952855972LL && m4==3752580294LL &&
        m5==1035474550LL && m6==178250275LL);
 const i64 total=m2+m3+m4+m5+m6;
 assert(total==36277832096LL);

 const i64 H=427252029385407200LL;  // 4.272520293854072 at scale 10^17.
 assert(upper_h_endpoint()<=H);
 const i64 price=2*(H-559152613025916LL+6841100000000000LL);
 assert(price==867067953544762568LL);
 const i64 lower=100*Bl[15*K/2]+100000*total-price;

 assert(lower==896229696063781532LL);
 assert(lower>896229696000000000LL);
 printf("raw lower/upper, at scale 10^15: %lld %lld\n",Bl[15*K/2],Bu[15*K/2]);
 printf("directed gains k2--k6: %lld %lld %lld %lld %lld; total %lld at scale 10^12\n",
        m2,m3,m4,m5,m6,total);
 printf("compatible debit upper at scale 10^17: %lld\n",price);
 printf("global lower comparison floor at scale 10^17: %lld\n",lower);
}

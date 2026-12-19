#include <algorithm>
#include <cmath>
using namespace std;
struct V {double x,y,z;
V operator-(V p)const{return {x-p.x,y-p.y,z-p.z};}
V cross(V b)const{return {y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
double dot(V b)const{return x*b.x+y*b.y+z*b.z;}
};
struct Tr{V p[3];};
bool hit(V a,V b,Tr t){
 V d=b-a,e=t.p[1]-t.p[0],f=t.p[2]-t.p[0],g=d.cross(f);
 double det=e.dot(g);if(abs(det)<1e-7)return false;
 V q=a-t.p[0],r=q.cross(e);
 double u=q.dot(g)/det,v=d.dot(r)/det,k=f.dot(r)/det;
 return u>=-1e-6&&v>=-1e-6&&u+v<=1.000001&&k>.0001&&k<.9999;
}
extern "C" int touch(Tr *a,int na,Tr *b,int nb,int *out,int limit){
 int n=0;
 V*lo=new V[nb], *hi=new V[nb];
 for(int j=0;j<nb;j++){
  V*d=b[j].p;
  lo[j]={min({d[0].x,d[1].x,d[2].x}),min({d[0].y,d[1].y,d[2].y}),min({d[0].z,d[1].z,d[2].z})};
  hi[j]={max({d[0].x,d[1].x,d[2].x}),max({d[0].y,d[1].y,d[2].y}),max({d[0].z,d[1].z,d[2].z})};
 }
 for(int i=0;i<na&&n<limit;i++){
  V*d=a[i].p;
  V l={min({d[0].x,d[1].x,d[2].x}),min({d[0].y,d[1].y,d[2].y}),min({d[0].z,d[1].z,d[2].z})};
  V h={max({d[0].x,d[1].x,d[2].x}),max({d[0].y,d[1].y,d[2].y}),max({d[0].z,d[1].z,d[2].z})};
  for(int j=0;j<nb&&n<limit;j++){
   if(h.z<lo[j].z||l.z>hi[j].z||h.x<lo[j].x||l.x>hi[j].x||h.y<lo[j].y||l.y>hi[j].y)continue;
   for(int k=0;k<3;k++)if(hit(d[k],d[(k+1)%3],b[j])||hit(b[j].p[k],b[j].p[(k+1)%3],a[i])){out[n*2]=i;out[n*2+1]=j;n++;break;}
  }
 } delete[]lo;delete[]hi;return n;
}

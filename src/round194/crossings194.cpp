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

// Bounding boxes reject disjoint groups before the original edge tests.
// Rows use local triangle indices, including when both meshes are identical.
#include <vector>
struct Bin {
 V lo,hi;
 bool misses(const Bin&o)const{return hi.z<o.lo.z||lo.z>o.hi.z||hi.x<o.lo.x||lo.x>o.hi.x||hi.y<o.lo.y||lo.y>o.hi.y;}
 void add(V v){
  lo={min(lo.x,v.x),min(lo.y,v.y),min(lo.z,v.z)};
  hi={max(hi.x,v.x),max(hi.y,v.y),max(hi.z,v.z)};
 }
};
extern "C" int touch(Tr *a,int na,Tr *b,int nb,int *out,int limit){
 if(!nb||!na)return 0;
 int n=0;
 const int size=24;
 vector<Bin> fine(nb),wide((nb+size-1)/size);
 Bin extent={b[0].p[0],b[0].p[0]};
 for(int j=0;j<nb;j++){
   V*d=b[j].p;
   Bin bb={d[0],d[0]};bb.add(d[1]);bb.add(d[2]);
   fine[j]=bb;
   auto &g=wide[j/size];
   if(j%size==0)g=bb;else{g.add(bb.lo);g.add(bb.hi);}
   extent.add(bb.lo);extent.add(bb.hi);
 }
 for(int i=0;i<na&&n<limit;i++){
   V*d=a[i].p;
   Bin aa={d[0],d[0]};aa.add(d[1]);aa.add(d[2]);
   if(aa.misses(extent))continue;
   for(int l=0;l<nb&&n<limit;l+=size){
     if(aa.misses(wide[l/size]))continue;
     for(int j=l;j<min(nb,l+size)&&n<limit;j++){
       if(aa.misses(fine[j]))continue;
       for(int k=0;k<3;k++)if(hit(d[k],d[(k+1)%3],b[j])||hit(b[j].p[k],b[j].p[(k+1)%3],a[i])){out[n*2]=i;out[n*2+1]=j;n++;break;}
     }
   }
 }
 return n;
}

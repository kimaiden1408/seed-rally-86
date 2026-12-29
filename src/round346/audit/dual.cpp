#include "fastwheel.cpp"
struct Rigid {
 V x,y,z,p;
 V vertex(V a) const {
   return {x.dot(a)+p.x,y.dot(a)+p.y,z.dot(a)+p.z};
 }
 Tr face(const Tr& t) const {return {vertex(t.p[0]),vertex(t.p[1]),vertex(t.p[2])};}
 Envelope bounds(const Envelope& e) const {
   V d=e.b-e.a,mid=vertex({e.a.x+d.x*.5,e.a.y+d.y*.5,e.a.z+d.z*.5});
   auto cover=[d](V w){return .5*(abs(w.x)*d.x+abs(w.y)*d.y+abs(w.z)*d.z)+1e-8;};
   V h={cover(x),cover(y),cover(z)};
   return {mid-h,{mid.x+h.x,mid.y+h.y,mid.z+h.z}};
 }
};
struct Dual {
 const Tree* fixed;const Tree* wheel;const Rigid& pose;int* data;int cap;
 int n=0;
 void test(const Tr& a,int i,const Tr& b,int j) {
   for(int h=0;h<3;h++){
     if(hit(a.p[h],a.p[(h+1)%3],b)||hit(b.p[h],b.p[(h+1)%3],a)){
       data[n*2]=i;data[n*2+1]=j;n++;break;
     }
   }
 }
 void find(int i,int j,const Envelope& eb) {
   const Branch& a=fixed->tree[i];const Branch& b=wheel->tree[j];
   if(n>=cap||!a.box.overlaps(eb))return;
   if(a.left>=0&&(b.left<0||a.end-a.i>b.end-b.i)){
     find(a.left,j,eb);find(a.right,j,eb);return;
   }
   if(b.left>=0){
     find(i,b.left,pose.bounds(wheel->tree[b.left].box));
     find(i,b.right,pose.bounds(wheel->tree[b.right].box));return;
   }
   for(int ia=a.i;ia<a.end&&n<cap;ia++){
     int m=fixed->index[ia];
     const auto& x=fixed->boxes[m];
     if(!x.overlaps(eb))continue;
     for(int ib=b.i;ib<b.end&&n<cap;ib++){
       int k=wheel->index[ib];const Tr tri=pose.face(wheel->tri[k]);
       if(x.overlaps(boxFor(tri)))test(fixed->tri[m],m,tri,k);
     }
   }
 }
};
extern "C" int atPose(const Tree* a,const Tree* b,const Rigid& pose,int* data,int cap){
 if(!a||!b||a->tree.empty()||b->tree.empty())return 0;
 Dual dual{a,b,pose,data,cap};
 dual.find(0,0,pose.bounds(b->tree[0].box));return dual.n;
}

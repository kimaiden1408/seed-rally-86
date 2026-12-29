// Use the same edge predicate as the original panel test.
#include "touch168.cpp"
#include <vector>
#include <numeric>
struct Envelope {
  V a,b;
  void add(Envelope t){
    a.x=min(a.x,t.a.x);a.y=min(a.y,t.a.y);a.z=min(a.z,t.a.z);
    b.x=max(b.x,t.b.x);b.y=max(b.y,t.b.y);b.z=max(b.z,t.b.z);
  }
  bool overlaps(const Envelope& f) const {
    return !(f.b.x<a.x||f.a.x>b.x||f.b.z<a.z||f.a.z>b.z||f.b.y<a.y||f.a.y>b.y);
  }
  double centre(int t) const {
    return t==0?a.x+b.x:t==1?a.y+b.y:a.z+b.z;
  }
};
Envelope boxFor(const Tr& tr){
  auto *p=tr.p;
  Envelope f{p[0],p[0]};
  for(int k=1;k<3;k++)f.add({p[k],p[k]});
  return f;
}
struct Branch { Envelope box;int i,end,left,right; };
struct Tree {
  const Tr *tri;
  vector<Branch> tree;
  vector<int> index;
  vector<Envelope> boxes;
  int build(int i,int j) {
    Envelope e=boxes[index[i]];
    for(int v=i+1;v<j;v++)e.add(boxes[index[v]]);
    int f=tree.size();tree.push_back({e,i,j,-1,-1});
    if(j-i>8){
      V size=e.b-e.a;
      int axis=size.x>size.y?(size.x>size.z?0:2):(size.y>size.z?1:2);
      int mid=(i+j)/2;
      nth_element(index.begin()+i,index.begin()+mid,index.begin()+j,
        [&](int a,int b){return boxes[a].centre(axis)<boxes[b].centre(axis);});
      int l=build(i,mid),r=build(mid,j);
      tree[f].left=l;tree[f].right=r;
    }
    return f;
  }
  Tree(Tr* data,int n):tri(data),index(n),boxes(n){
    iota(index.begin(),index.end(),0);
    for(int j=0;j<n;j++)boxes[j]=boxFor(data[j]);
    if(n)build(0,n);
  }
  void probe(int id,const Tr& t,const Envelope& b,int j,int* out,int& n,int limit) const{
    auto& node=tree[id];
    if(n>=limit||!node.box.overlaps(b))return;
    if(node.left>=0){
      probe(node.left,t,b,j,out,n,limit);
      probe(node.right,t,b,j,out,n,limit);
      return;
    }
    for(int h=node.i;h<node.end&&n<limit;h++){
      int i=index[h];
      if(!boxes[i].overlaps(b))continue;
      const Tr& a=tri[i];
      for(int k=0;k<3;k++)if(hit(a.p[k],a.p[(k+1)%3],t)||hit(t.p[k],t.p[(k+1)%3],a)){
        out[n*2]=i;out[n*2+1]=j;n++;break;
      }
    }
  }
};
extern "C" Tree* makeTree(Tr *data,int n){return new Tree(data,n);}
extern "C" void releaseTree(Tree* t){delete t;}
extern "C" int evalPose(const Tree* t,const Tr* b,int nb,int* out,int lim){
  if(!t||t->tree.empty())return 0;
  int n=0;
  for(int j=0;j<nb&&n<lim;j++)t->probe(0,b[j],boxFor(b[j]),j,out,n,lim);
  return n;
}

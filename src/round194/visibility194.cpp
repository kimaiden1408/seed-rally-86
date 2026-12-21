#include <bits/stdc++.h>
using namespace std;
struct V{float x,y,z;};
struct T{V p[3];};
struct Item{
 int n[4],lo,hi,N,M;
 vector<T>P;vector<unsigned char>tag;vector<unsigned>vis,F,wrap;
 string key;
 Item(string path):key(path){
  ifstream f("geom/"+path+".bin",ios::binary);
  if(!f){N=0;return;}
  for(auto&i:n)f>>i;f>>lo>>hi;f.get();int lights=0;ifstream("geom/"+path+".lamps")>>lights;hi-=lights;
  M=n[0]+n[1]+n[2];N=M+n[3];
  P.resize(N);tag.resize(N);vis.assign(N,0);F.assign(N,0);wrap.assign(N,0);
  for(int j=0,k=0;j<4;j++){f.read((char*)&P[k],n[j]*sizeof(T));f.read((char*)&tag[k],n[j]);k+=n[j];}
 }
 void scan(float theta,float tilt,float dist,int res,unsigned mask,float eps){
  float s=sin(theta),c=cos(theta),st=sin(tilt),ct=cos(tilt),scale=res/5.6f;
  int W=res,H=res*3/4;
  vector<float>Z(W*H,-1e7);
  vector<int>owner(W*H,-1);
  for(int t=0;t<M;t++){
   if(tag[t]==1 || tag[t]>=5 || (eps && tag[t]!=3))continue;
   V q[3];
   for(int j=0;j<3;j++){
    auto p=P[t].p[j];float u=c*p.x-s*p.z,f=s*p.x+c*p.z, y=p.y-.65f;
    float v=ct*y-st*f,z=st*y+ct*f,r=dist/(dist-z);
    q[j]={u*scale*r+W*.5f,v*scale*r+H*.5f,z*r};
   }
   auto [x,y,z]=q[0];float dx=q[1].x-x, dy=q[1].y-y,ex=q[2].x-x,ey=q[2].y-y,det=dx*ey-ex*dy;
   if(tag[t]==3 && det<=0)continue; if(tag[t]==3)F[t]|=mask; if(fabs(det)<1e-7)continue;
   int l=max(0,int(min({x,q[1].x,q[2].x}))),r=min(W-1,int(max({x,q[1].x,q[2].x}))),top=max(0,int(min({y,q[1].y,q[2].y}))),bot=min(H-1,int(max({y,q[1].y,q[2].y})));
   float ax=ey/det,ay=-ex/det,bx=-dy/det,by=dx/det,za=q[1].z-z,zb=q[2].z-z;
   for(int j=top;j<=bot;j++){
    float h=j+.5f-y,a=ax*(l+.5f-x)+ay*h,b=bx*(l+.5f-x)+by*h;
    for(int i=l,k=j*W+l;i<=r;i++,k++,a+=ax,b+=bx){
     if(a<0||b<0||a+b>1)continue;
     float D=z+za*a+zb*b;
     if(D>Z[k]){Z[k]=D;owner[k]=t;}
    }
   }
  }
  for(int t:owner)if(t>=0)(eps?wrap:vis)[t]|=mask;
 }
 void run(int sectors,int mult,int quality){
  if(!N)return;
  for(int t=0;t<N;t++)if(tag[t]==1||t>=M)vis[t]=(sectors==32?~0u:(1u<<sectors)-1);
  // The aperture behind each cast face stays closed. Exclude the
  // outboard detailing only at long distance and only behind the wheel.
  // Keep both front rims through the steering cone plus a sector margin.
  for(int t=0;t<M;t++)if(tag[t]==5||tag[t]==7||tag[t]==8){
    auto p=P[t].p[0];int sign=p.x>0?1:-1;
    for(int a=0;a<sectors;a++){
      double across=sign*sin(a*2*M_PI/sectors);
      // Spare the steering sector and adjacent rays. A hidden sidewall
      // is culled only behind the tread, never at its silhouette.
      if(tag[t]==7)across=-across;
      const double margin=tag[t]==5?(p.z>0?.90:.64):(p.z>0?.966:.48);
      if(across>-margin)vis[t]|=1u<<a;
    }
  }
  for(int pass=0;pass<2;pass++){
  if(pass==1)mult=2;
  for(int a=0;a<sectors*mult;a++){
   float azi=1.f*a/mult; unsigned mask=0;
   for(int i=0;i<sectors;i++)if(abs(remainder(azi-i,float(sectors)))<=.5+(pass||quality>140?1.:0.)/mult+.0001)mask|=1u<<i;
   float th=azi*2*M_PI/sectors;
   if(pass==0){ for(float el:{-2.f,4.f,10.f})scan(th,el*M_PI/180,45,quality,mask,0); }
   else for(float el:{-2.f,2.f,6.f,10.f})scan(th,el*M_PI/180,45,74,mask,1);
  }
  }
  // Closest silhouette and trim first. Keep complete front hull where it fits.
  int over=0;
  vector<int>qs(sectors);
  for(int a=0;a<sectors;a++){
    unsigned bit=1u<<a;
    int total=0;for(int t=0;t<N;t++){
      
      if(vis[t]&bit)total++;
    }
    for(int pass=0;pass<3;pass++){
      vector<int>more;
      for(int t=0;t<M;t++)if(!(vis[t]&bit)&&((pass==0?wrap[t]:pass==1?F[t]:((vis[t]<<1)|(vis[t]>>1)|(vis[t]<<31)|(vis[t]>>31)))&bit))more.push_back(t);
      if(pass==0 && total+more.size()>hi)over=max(over,int(total+more.size()-hi));
      if(pass==0 || total<lo || (pass==1 && total+more.size()+96<=hi)){
        if(pass==0 && total+more.size()>hi) {
          sort(more.begin(),more.end(),[&](int x,int y){
            auto priority=[&](int t){
              unsigned A=pass==0?wrap[t]:F[t];
              return 100*__builtin_popcount(vis[t]&(((bit>>1)|(bit<<31))|((bit<<1)|(bit>>31))))+__builtin_popcount(A);};
            return priority(x)>priority(y);});
        }
        for(auto t:more)if(total<hi){vis[t]|=bit;total++;}
      }
    }
  }
  int count=0;for(auto v:vis){if(v)count++;for(int k=0;k<sectors;k++)qs[k]+=(v>>k)&1;}
  auto minmax=minmax_element(qs.begin(),qs.end());
  ostringstream r;r<<key<<" "<<lo<<" "<<hi<<" all="<<N<<" over="<<over<<" union="<<count<<" min="<<*minmax.first<<" max="<<*minmax.second<< " margin="<<hi-*minmax.second<<" sectors:";for(int v:qs)r<<" "<<v;r<<"\n"; 
  #pragma omp critical
  {cout<<r.str()<<flush;}
  ofstream f("geom/"+key+".vis",ios::binary);f.write((char*)vis.data(),vis.size()*sizeof(unsigned));
 }
};
int main(int argc,char**argv){
 int m=atoi(argv[1]),s=atoi(argv[2]),q=atoi(argv[3]);
 #pragma omp parallel for schedule(dynamic)
 for(int i=4;i<argc;i++){Item a(argv[i]);a.run(s,m,q);}
}

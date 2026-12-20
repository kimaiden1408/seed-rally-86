import numpy as np
from scipy.optimize import least_squares
import json,csv
from pathlib import Path
views=[]
def fit(label,width,az,el,w,rows):
 pts=np.asarray(rows,dtype=float)
 xyz=pts[:,:3]*.001
 xyz[:,2]=1.458-xyz[:,2];goal=pts[:,3:]
 def render(p):
  a,b,k,d,x,y=p
  s,c=np.sin(np.deg2rad(a)),np.cos(np.deg2rad(a))
  l,h=np.sin(np.deg2rad(b)),np.cos(np.deg2rad(b))
  targ=[x*c,y,.214-x*s]
  pos=(xyz-targ)@np.array([[c,0,-s],[-l*s,h,-l*c],[h*s,l,h*c]]).T
  return np.array([width*.5,width/3])+pos[:,:2]*[1,-1]*width/k*(d/(d-pos[:,2:3])),targ
 def error(p):
  v,t=render(p)
  return (v-goal).ravel()
 q=least_squares(error,[az,el,w,10,0,.7],bounds=([az-21,-6,w*.62,3.65,-1,.32],[az+21,28,w*1.4,60,1,1.35]),loss='soft_l1',f_scale=6)
 im,target=render(q.x);a,b,k,d,x,y=q.x;mean=np.mean(np.linalg.norm(goal-im,axis=1))
 print(label,'residual',mean.round(2),'camera',q.x.round(3),'target',np.round(target,3))
 print('deltas',np.round(im-goal).astype(int).tolist())
 views.append([label,*np.round([a,b,k,*target,d],4).tolist()])
 for r,(i,j) in zip(rows,im):out.writerow([label,width,*r,round(i,1),round(j,1)])
f=open('src/round190/photo-anchors190.csv','w');out=csv.writer(f,lineterminator='\n')
out.writerow(['photo','image_width_px','x_mm','height_mm','aft_mm','picked_x_px','picked_y_px','projected_x_px','projected_y_px'])
fit('Rear quarter',822,-147,4,3.5,[
 (-825,310,2430,552,404),(-742,310,0,734,359),(-853,211,2818,504,443),
 (-602,458,3076,433,394),(602,458,3076,95,378),(0,596,3005,258,337),
 (0,1282,2533,334,135),(-526,1261,2555,456,134),(526,1261,2555,205,141),
 (-723,848,1748,592,257),(-580,1239,1748,560,139),(-780,905,764,670,231),
 (662,632,2997,107,318),(-675,639,3008,457,331),(-840,515,2833,517,369)])
fit('Exhibition side',822,89,6,3.9,[
 (739,310,0,152,418),(832,310,2430,686,420),(735,800,1748,537,312),
 (731,810,524,280,315),(597,1238,1690,518,205),(712,856,1748,529,287),
 (0,1323,1546,480,179),(544,1260,1045,380,197),(551,1240,2525,690,201),
 (855,460,2840,796,390),(781,460,-460,45,376),(856,790,1970,602,318)])
fit('Oblique side',720,-111,4,4.1,[
 (-828,310,2430,269,345),(-745,310,0,636,340),(-740,800,1748,379,255),
 (-597,1238,1690,372,162),(-700,830,524,541,245),(-545,1265,1043,459,163),
 (-533,1267,2533,235,153),(0,1280,2534,187,155),(0,596,3009,87,288),
 (-783,460,-485,693,307),(-607,458,3076,143,317),(-850,213,2090,329,358)])
fit('Front works car',680,0,5,3.3,[
 (-492,643,-547,210,250),(492,643,-547,477,250),(-402,424,-719,227,304),(402,424,-719,457,304),
 (0,203,-575,341,369),(0,1323,1546,340,88),(0,1287,998,341,98),
 (-541,1251,1020,221,104),(541,1251,1020,456,104),(-794,916,762,181,184),(794,916,762,496,184),
 (-781,484,-517,138,291),(781,484,-517,550,291)])
f.close()
Path('calibration.json').write_text(json.dumps(views))
